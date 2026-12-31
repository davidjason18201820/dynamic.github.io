import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Mic,
  MicOff,
  PhoneCall,
  PhoneOff,
  RotateCcw,
  Send,
} from 'lucide-react';
import { trackEvent } from '../lib/analytics';

interface ChatTurn {
  role: 'user' | 'assistant';
  text: string;
}

interface BusinessSummary {
  businessName: string;
  businessType: string;
  isClinic: boolean;
  services: string[];
  openingHours: string;
  slots: string[];
}

type CardPhase = 'setup' | 'connecting' | 'live' | 'ended' | 'error';

const OPENING_MESSAGE = 'Tell me about your business and I’ll build your receptionist.';

const EXAMPLE_SETUP_PROMPT =
  'Bright Dental Clinic in London, dental checkups and emergency visits, open Mon–Fri 9am to 6pm, free slots Tomorrow 10am and Thursday 2pm.';

function downsampleTo16kHz(input: Float32Array, sourceRate: number): Float32Array {
  if (sourceRate === 16000 || sourceRate <= 0) {
    return input;
  }
  const ratio = sourceRate / 16000;
  const targetLength = Math.max(1, Math.round(input.length / ratio));
  const output = new Float32Array(targetLength);
  for (let i = 0; i < targetLength; i += 1) {
    const start = Math.floor(i * ratio);
    const end = Math.min(input.length, Math.floor((i + 1) * ratio));
    let sum = 0;
    let count = 0;
    for (let j = start; j < end; j += 1) {
      sum += input[j];
      count += 1;
    }
    output[i] = count > 0 ? sum / count : input[Math.min(start, input.length - 1)] || 0;
  }
  return output;
}

function floatTo16BitPcmBase64(input: Float32Array, sourceRate = 16000): string {
  const resampled = downsampleTo16kHz(input, sourceRate);
  const buffer = new ArrayBuffer(resampled.length * 2);
  const view = new DataView(buffer);
  for (let i = 0; i < resampled.length; i += 1) {
    const sample = Math.max(-1, Math.min(1, resampled[i]));
    view.setInt16(i * 2, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true);
  }
  const bytes = new Uint8Array(buffer);
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

function base64PcmToFloat32(base64: string): Float32Array<ArrayBuffer> {
  const binary = atob(base64);
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  const view = new DataView(bytes.buffer);
  const samples = Math.floor(len / 2);
  const float32 = new Float32Array(new ArrayBuffer(samples * 4));
  for (let i = 0; i < samples; i += 1) {
    float32[i] = view.getInt16(i * 2, true) / 0x8000;
  }
  return float32;
}

function formatSeconds(total: number): string {
  const clamped = Math.max(0, Math.floor(total));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

interface LiveReceptionistCardProps {
  onAiActiveChange?: (active: boolean) => void;
}

export function LiveReceptionistCard({ onAiActiveChange }: LiveReceptionistCardProps) {
  const [phase, setPhase] = useState<CardPhase>('setup');
  const [messages, setMessages] = useState<ChatTurn[]>([
    { role: 'assistant', text: OPENING_MESSAGE },
  ]);
  const [inputText, setInputText] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [setupError, setSetupError] = useState<string | null>(null);
  const [profile, setProfile] = useState<BusinessSummary | null>(null);
  const [sessionToken, setSessionToken] = useState<string | null>(null);
  const [remainingMessages, setRemainingMessages] = useState<number>(15);

  const [callError, setCallError] = useState<string | null>(null);
  const [endedReason, setEndedReason] = useState<string>('');
  const [warningMessage, setWarningMessage] = useState<string | null>(null);
  const [bookedSlot, setBookedSlot] = useState<string | null>(null);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [maxCallSeconds, setMaxCallSeconds] = useState<number>(180);
  const [isMuted, setIsMuted] = useState(false);
  const [isAiSpeaking, setIsAiSpeaking] = useState(false);
  const [liveCaption, setLiveCaption] = useState('');

  const wsRef = useRef<WebSocket | null>(null);
  const inputCtxRef = useRef<AudioContext | null>(null);
  const outputCtxRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const activeSourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const isMutedRef = useRef<boolean>(false);
  const phaseRef = useRef<CardPhase>('setup');
  const hasConnectedRef = useRef<boolean>(false);
  const timerRef = useRef<number | null>(null);
  const chatScrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  useEffect(() => {
    onAiActiveChange?.(isSending || isAiSpeaking || phase === 'connecting');
  }, [isSending, isAiSpeaking, phase, onAiActiveChange]);

  useEffect(() => {
    const active = phase === 'connecting' || phase === 'live';
    window.dispatchEvent(new CustomEvent('dynamic:live-call-active', { detail: active }));
    return () => {
      window.dispatchEvent(new CustomEvent('dynamic:live-call-active', { detail: false }));
    };
  }, [phase]);

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [messages, isSending]);

  // Fetch initial remaining counts without requesting mic
  useEffect(() => {
    let active = true;
    fetch('/api/receptionist/status')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        if (typeof data.setupMessagesRemaining === 'number') {
          setRemainingMessages(data.setupMessagesRemaining);
        }
        if (typeof data.maxCallSeconds === 'number') {
          setMaxCallSeconds(data.maxCallSeconds);
        }
      })
      .catch(() => {
        // Ignore silent status check failures
      });
    return () => {
      active = false;
    };
  }, []);

  const stopQueuedAudio = () => {
    for (const source of activeSourcesRef.current) {
      try {
        source.stop();
      } catch {
        // Already stopped
      }
    }
    activeSourcesRef.current.clear();
    if (outputCtxRef.current) {
      nextStartTimeRef.current = outputCtxRef.current.currentTime;
    } else {
      nextStartTimeRef.current = 0;
    }
    setIsAiSpeaking(false);
  };

  const teardownMedia = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    stopQueuedAudio();

    if (processorRef.current) {
      processorRef.current.disconnect();
      processorRef.current.onaudioprocess = null;
      processorRef.current = null;
    }

    if (gainRef.current) {
      gainRef.current.disconnect();
      gainRef.current = null;
    }

    if (streamRef.current) {
      for (const track of streamRef.current.getTracks()) {
        track.stop();
      }
      streamRef.current = null;
    }

    if (inputCtxRef.current) {
      inputCtxRef.current.close().catch(() => undefined);
      inputCtxRef.current = null;
    }

    if (outputCtxRef.current) {
      outputCtxRef.current.close().catch(() => undefined);
      outputCtxRef.current = null;
    }

    if (wsRef.current) {
      const ws = wsRef.current;
      wsRef.current = null;
      if (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING) {
        ws.close();
      }
    }
  };

  useEffect(() => {
    return () => {
      teardownMedia();
      onAiActiveChange?.(false);
    };
  }, [onAiActiveChange]);

  const scheduleAudioChunk = (base64: string) => {
    const ctx = outputCtxRef.current;
    if (!ctx) return;

    const floatData = base64PcmToFloat32(base64);
    const buffer = ctx.createBuffer(1, floatData.length, 24000);
    buffer.copyToChannel(floatData, 0);

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(ctx.destination);

    const startAt = Math.max(ctx.currentTime + 0.02, nextStartTimeRef.current);
    nextStartTimeRef.current = startAt + buffer.duration;

    activeSourcesRef.current.add(source);
    setIsAiSpeaking(true);

    source.onended = () => {
      activeSourcesRef.current.delete(source);
      if (activeSourcesRef.current.size === 0) {
        setIsAiSpeaking(false);
      }
    };

    source.start(startAt);
  };

  const submitSetupText = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || isSending) return;

    setSetupError(null);
    setIsSending(true);
    const priorHistory = messages;
    setMessages((prev) => [...prev, { role: 'user', text }]);
    setInputText('');

    try {
      const res = await fetch('/api/receptionist/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: priorHistory,
        }),
      });
      const data = await res.json().catch(() => ({}));

      if (typeof data.remainingMessages === 'number') {
        setRemainingMessages(data.remainingMessages);
      }

      if (!res.ok) {
        setSetupError(
          typeof data.error === 'string'
            ? data.error
            : 'Could not process your reply right now.'
        );
        return;
      }

      if (typeof data.reply === 'string' && data.reply.trim()) {
        setMessages((prev) => [...prev, { role: 'assistant', text: data.reply }]);
      }

      if (data.profile) {
        setProfile(data.profile);
      }

      setSessionToken(data.ready && typeof data.sessionToken === 'string' ? data.sessionToken : null);
    } catch {
      setSetupError('Connection failed. Please check your network and try again.');
    } finally {
      setIsSending(false);
    }
  };

  const handleSetupSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await submitSetupText(inputText);
  };

  const handleStartCall = async () => {
    if (!sessionToken) return;
    trackEvent('demo_start');

    setCallError(null);
    setWarningMessage(null);
    setBookedSlot(null);
    setEndedReason('');
    setLiveCaption('');
    setElapsedSeconds(0);
    setIsMuted(false);
    hasConnectedRef.current = false;
    setPhase('connecting');

    // Ask for microphone and sound ONLY after Start call is clicked
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('This browser does not support microphone access.');
      }

      // Create audio contexts synchronously on the click gesture so Safari/iOS unlock output
      let outputCtx: AudioContext;
      try {
        outputCtx = new AudioContext({ sampleRate: 24000 });
      } catch {
        outputCtx = new AudioContext();
      }
      const inputCtx = new AudioContext();
      outputCtxRef.current = outputCtx;
      inputCtxRef.current = inputCtx;

      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });
      streamRef.current = stream;

      await inputCtx.resume();
      await outputCtx.resume();

      const wsProtocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const ws = new WebSocket(
        `${wsProtocol}//${window.location.host}/live?token=${encodeURIComponent(sessionToken)}`
      );
      wsRef.current = ws;

      ws.onmessage = (event) => {
        try {
          const msg = JSON.parse(event.data as string) as {
            type?: string;
            audio?: string;
            text?: string;
            message?: string;
            reason?: string;
            slot?: string;
            maxCallSeconds?: number;
          };

          if (msg.type === 'ready') {
            hasConnectedRef.current = true;
            if (typeof msg.maxCallSeconds === 'number') {
              setMaxCallSeconds(msg.maxCallSeconds);
            }
            setPhase('live');
            timerRef.current = window.setInterval(() => {
              setElapsedSeconds((prev) => prev + 1);
            }, 1000);

            // Begin streaming downsampled 16kHz PCM mic frames through a zero-gain sink
            const source = inputCtx.createMediaStreamSource(stream);
            const processor = inputCtx.createScriptProcessor(4096, 1, 1);
            const zeroGain = inputCtx.createGain();
            zeroGain.gain.value = 0;
            processorRef.current = processor;
            gainRef.current = zeroGain;

            const nativeRate = inputCtx.sampleRate || 48000;
            processor.onaudioprocess = (audioEvent) => {
              if (isMutedRef.current) return;
              const currentWs = wsRef.current;
              if (!currentWs || currentWs.readyState !== WebSocket.OPEN) return;
              const base64 = floatTo16BitPcmBase64(
                audioEvent.inputBuffer.getChannelData(0),
                nativeRate
              );
              currentWs.send(JSON.stringify({ type: 'audio', audio: base64 }));
            };

            source.connect(processor);
            processor.connect(zeroGain);
            zeroGain.connect(inputCtx.destination);
            return;
          }

          if (msg.type === 'audio' && msg.audio) {
            scheduleAudioChunk(msg.audio);
            return;
          }

          if (msg.type === 'outputTranscript' && msg.text) {
            setLiveCaption((prev) => (prev + msg.text).slice(-320));
            return;
          }

          if (msg.type === 'turnComplete') {
            return;
          }

          if (msg.type === 'interrupted') {
            stopQueuedAudio();
            setLiveCaption('');
            return;
          }

          if (msg.type === 'warning' && msg.message) {
            setWarningMessage(msg.message);
            return;
          }

          if (msg.type === 'bookingConfirmed' && msg.slot) {
            setBookedSlot(msg.slot);
            return;
          }

          if (msg.type === 'ended') {
            trackEvent('demo_complete');
            setEndedReason(msg.reason || 'Call ended.');
            teardownMedia();
            setPhase('ended');
            return;
          }

          if (msg.type === 'error') {
            setCallError(msg.message || 'Live call could not continue.');
            teardownMedia();
            setPhase('error');
          }
        } catch {
          // Ignore malformed server frame
        }
      };

      ws.onerror = () => {
        setCallError('Could not connect to the live call server.');
        teardownMedia();
        setPhase('error');
      };

      ws.onclose = (closeEvent) => {
        if (phaseRef.current === 'connecting' && !hasConnectedRef.current) {
          setCallError(
            closeEvent.reason ||
              'Could not start the live call connection. Please try again.'
          );
          teardownMedia();
          setPhase('error');
          return;
        }
        if (phaseRef.current === 'live' || phaseRef.current === 'connecting') {
          teardownMedia();
          setPhase('ended');
        }
      };
    } catch (err) {
      let msg = 'Could not access your microphone.';
      if (err instanceof Error) {
        if (
          err.name === 'NotAllowedError' ||
          err.name === 'PermissionDeniedError' ||
          err.message.toLowerCase().includes('permission') ||
          err.message.toLowerCase().includes('denied')
        ) {
          msg =
            'Microphone permission was blocked or denied. Please click the camera/microphone icon in your browser address bar to allow microphone access, then try starting the call again.';
        } else {
          msg = err.message;
        }
      }
      setCallError(msg);
      teardownMedia();
      setPhase('error');
    }
  };

  const handleEndCall = () => {
    if (phaseRef.current === 'live') {
      trackEvent('demo_complete');
    }
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({ type: 'stop' }));
    }
    setEndedReason('Call ended.');
    teardownMedia();
    setPhase('ended');
  };

  const handleResetAll = () => {
    teardownMedia();
    setMessages([{ role: 'assistant', text: OPENING_MESSAGE }]);
    setInputText('');
    setSetupError(null);
    setCallError(null);
    setProfile(null);
    setSessionToken(null);
    setWarningMessage(null);
    setBookedSlot(null);
    setEndedReason('');
    setLiveCaption('');
    setElapsedSeconds(0);
    setIsMuted(false);
    setPhase('setup');
  };

  return (
    <div className="flex h-full flex-col rounded-[12px] border border-[#2A2E37] bg-[#111318]/95 p-5 text-[#FFFFFF] sm:p-6">
      <div className="flex items-center justify-between gap-3 border-b border-[#2A2E37] pb-4">
        <span className="font-[family-name:var(--font-display)] text-[20px] font-semibold leading-none text-[#FFFFFF]">
          Live receptionist demo
        </span>
        <span className="text-[13px] tabular-nums text-[#A9B0BD]">
          {phase === 'live'
            ? `${formatSeconds(elapsedSeconds)} / ${formatSeconds(maxCallSeconds)}`
            : `${remainingMessages} left today`}
        </span>
      </div>

      {/* SETUP BY CHAT (no form) */}
      {phase === 'setup' && (
        <div className="mt-4">
          <div
            ref={chatScrollRef}
            className="max-h-[210px] space-y-3 overflow-y-auto pr-1"
            aria-live="polite"
          >
            {messages.map((turn, index) => (
              <div
                key={`${turn.role}-${index}`}
                className={
                  turn.role === 'user'
                    ? 'ml-6 rounded-[8px] border border-[#365CFF] bg-[#161920] px-3.5 py-2.5 text-[14px] leading-[1.5] text-[#FFFFFF]'
                    : 'mr-4 text-[14px] leading-[1.55] text-[#E3E6EC]'
                }
              >
                {turn.text}
              </div>
            ))}
            {isSending && (
              <p className="text-[14px] text-[#A9B0BD]">Reviewing your reply...</p>
            )}
          </div>

          {/* Extracted Summary before Start call */}
          {profile && sessionToken && (
            <div className="mt-4 rounded-[8px] border border-[#2A2E37] bg-[#161920] p-4 text-[13px]">
              <p className="font-medium text-[#FFFFFF]">Summary (reply to correct anything)</p>
              <dl className="mt-2 space-y-1 text-[#A9B0BD]">
                <div className="flex justify-between gap-3">
                  <dt>Business</dt>
                  <dd className="text-right text-[#FFFFFF]">{profile.businessName}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt>Type</dt>
                  <dd className="text-right text-[#FFFFFF]">{profile.businessType}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt>Services</dt>
                  <dd className="text-right text-[#FFFFFF]">{profile.services.join(', ')}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt>Hours</dt>
                  <dd className="text-right text-[#FFFFFF]">{profile.openingHours}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt>Slots</dt>
                  <dd className="text-right text-[#FFFFFF]">{profile.slots.join(', ')}</dd>
                </div>
              </dl>
              {profile.isClinic && (
                <p className="mt-2 text-[12px] text-[#FFB547]">
                  Clinic mode: no medical advice; emergencies go to emergency services.
                </p>
              )}

              <button
                type="button"
                onClick={handleStartCall}
                className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#365CFF] px-5 text-[15px] font-medium text-[#FFFFFF] transition-colors duration-150 hover:bg-[#294CE0]"
              >
                <PhoneCall className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                Start call
              </button>
            </div>
          )}

          {setupError && (
            <p className="mt-3 flex items-start gap-2 text-[13px] text-[#FFFFFF]">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#C93B3B]" strokeWidth={1.5} aria-hidden="true" />
              <span>{setupError}</span>
            </p>
          )}

          <form onSubmit={handleSetupSubmit} className="mt-4 flex items-center gap-2">
            <label htmlFor="receptionist-chat-input" className="sr-only">
              Describe your business
            </label>
            <input
              id="receptionist-chat-input"
              type="text"
              value={inputText}
              onChange={(event) => setInputText(event.target.value)}
              placeholder="Write in your own words..."
              maxLength={500}
              disabled={isSending || remainingMessages <= 0}
              className="min-h-[44px] flex-1 rounded-[6px] border border-[#2A2E37] bg-[#161920] px-3.5 text-[14px] text-[#FFFFFF] placeholder:text-[#A9B0BD] focus:border-[#365CFF] disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={isSending || !inputText.trim() || remainingMessages <= 0}
              aria-label="Send reply"
              className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full bg-[#365CFF] text-[#FFFFFF] transition-colors duration-150 hover:bg-[#294CE0] disabled:opacity-50"
            >
              <Send className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </form>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#A9B0BD]">
            <span>
              No audio, transcripts or business details are stored. Mic turns on only after Start call.
            </span>
            {!sessionToken && !isSending && remainingMessages > 0 && (
              <button
                type="button"
                onClick={() => void submitSetupText(EXAMPLE_SETUP_PROMPT)}
                className="text-left font-medium text-[#FFFFFF] underline underline-offset-4 hover:text-[#A9B0BD]"
              >
                Use sample business
              </button>
            )}
          </div>
        </div>
      )}

      {/* CONNECTING */}
      {phase === 'connecting' && (
        <div className="py-8 text-center">
          <p className="text-[16px] font-medium text-[#FFFFFF]">Connecting live call...</p>
          <p className="mt-2 text-[14px] text-[#A9B0BD]">
            Allow microphone access if your browser asks.
          </p>
          <button
            type="button"
            onClick={handleEndCall}
            className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#2A2E37] px-5 text-[14px] font-medium text-[#FFFFFF] hover:border-[#A9B0BD]"
          >
            Cancel
          </button>
        </div>
      )}

      {/* LIVE CALL */}
      {phase === 'live' && (
        <div className="mt-5 space-y-5">
          <div className="rounded-[8px] border border-[#2A2E37] bg-[#161920] p-4">
            <p className="text-[15px] font-medium text-[#FFFFFF]">
              {isAiSpeaking ? 'AI receptionist is speaking' : 'Listening — speak anytime to interrupt'}
            </p>
            <p className="mt-1 text-[13px] text-[#A9B0BD]">
              {profile?.businessName} · 3-minute demo call
            </p>
            {liveCaption && (
              <p className="mt-3 border-t border-[#2A2E37] pt-3 text-[13px] leading-[1.5] text-[#E3E6EC]">
                “{liveCaption.trim()}”
              </p>
            )}
          </div>

          {warningMessage && (
            <p className="flex items-center gap-2 rounded-[8px] border border-[#FFB547] bg-[#161920] px-3.5 py-2.5 text-[13px] text-[#FFB547]">
              <AlertCircle className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <span>{warningMessage}</span>
            </p>
          )}

          {bookedSlot && (
            <p className="flex items-center gap-2 rounded-[8px] border border-[#1F8A5B] bg-[#161920] px-3.5 py-2.5 text-[13px] text-[#FFFFFF]">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1F8A5B]" strokeWidth={1.5} aria-hidden="true" />
              <span>Simulated booking verified: {bookedSlot}</span>
            </p>
          )}

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsMuted((prev) => !prev)}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full border border-[#2A2E37] bg-[#161920] px-4 text-[14px] font-medium text-[#FFFFFF] transition-colors duration-150 hover:border-[#A9B0BD]"
            >
              {isMuted ? (
                <>
                  <MicOff className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  Unmute
                </>
              ) : (
                <>
                  <Mic className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  Mute
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleEndCall}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-[#C93B3B] px-4 text-[14px] font-medium text-[#FFFFFF] transition-opacity duration-150 hover:opacity-90"
            >
              <PhoneOff className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              End call
            </button>
          </div>
        </div>
      )}

      {/* ENDED OR ERROR */}
      {(phase === 'ended' || phase === 'error') && (
        <div className="mt-5 space-y-4">
          <div className="rounded-[8px] border border-[#2A2E37] bg-[#161920] p-4">
            <p className="text-[15px] font-medium text-[#FFFFFF]">
              {phase === 'error' ? 'Call could not start' : endedReason || 'Demo call ended'}
            </p>
            {phase === 'error' && callError && (
              <p className="mt-2 text-[14px] leading-[1.5] text-[#A9B0BD]">{callError}</p>
            )}
            {bookedSlot && (
              <p className="mt-2 text-[13px] text-[#E3E6EC]">
                Simulated slot booked during call: {bookedSlot}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={handleResetAll}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#2A2E37] px-5 text-[14px] font-medium text-[#FFFFFF] transition-colors duration-150 hover:border-[#A9B0BD]"
          >
            <RotateCcw className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            Start over
          </button>
        </div>
      )}
    </div>
  );
}
