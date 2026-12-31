import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, MessageCircle, Send, X } from 'lucide-react';
import { trackEvent } from '../lib/analytics';
import { Link, useRouter } from '../lib/router';
import { AUDIT_HREF, SITE_LINKS } from '../lib/siteConfig';

interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
}

type ConsentState = 'closed' | 'asking' | 'granted' | 'declined' | 'saved';

function getStarterQuestion(pathname: string): string {
  if (pathname === '/') {
    return 'What can you automate?';
  }
  if (pathname === '/services' || pathname.startsWith('/services/')) {
    return 'Which service fits my business?';
  }
  if (pathname === '/pricing') {
    return 'Which plan fits a 3-person clinic?';
  }
  if (pathname === '/contact') {
    return 'What happens in the audit?';
  }
  return 'How does the free audit work?';
}

const OPENING_MESSAGE =
  'I’m DYNAMIC.’s AI assistant. I answer only from this site’s content and cannot give legal, medical or financial advice.';

export function FloatingSiteChat() {
  const { pathname } = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isCallActive, setIsCallActive] = useState(false);

  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'assistant', text: OPENING_MESSAGE },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [remainingMessages, setRemainingMessages] = useState<number>(20);
  const [maxMessages, setMaxMessages] = useState<number>(20);

  // Strict consent-before-collection state
  const [consentState, setConsentState] = useState<ConsentState>('closed');
  const [followUpName, setFollowUpName] = useState('');
  const [followUpEmail, setFollowUpEmail] = useState('');
  const [isSavingFollowUp, setIsSavingFollowUp] = useState(false);
  const [followUpError, setFollowUpError] = useState<string | null>(null);

  const launcherRef = useRef<HTMLButtonElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const starterQuestion = useMemo(() => getStarterQuestion(pathname), [pathname]);

  // Hide floating chat button whenever the live voice receptionist call is active
  useEffect(() => {
    const handleCallActive = (event: Event) => {
      const custom = event as CustomEvent<boolean>;
      const active = Boolean(custom.detail);
      setIsCallActive(active);
      if (active) {
        setIsOpen(false);
      }
    };
    window.addEventListener('dynamic:live-call-active', handleCallActive);
    return () => {
      window.removeEventListener('dynamic:live-call-active', handleCallActive);
    };
  }, []);

  // Broadcast open state so the slim mobile audit bar never overlaps the expanded chat
  useEffect(() => {
    window.dispatchEvent(new CustomEvent('dynamic:site-chat-open', { detail: isOpen }));
    return () => {
      window.dispatchEvent(new CustomEvent('dynamic:site-chat-open', { detail: false }));
    };
  }, [isOpen]);

  // Fetch remaining daily message count when opened
  useEffect(() => {
    if (!isOpen) return;
    let active = true;
    fetch('/api/chat/status')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        if (typeof data.remainingMessages === 'number') {
          setRemainingMessages(data.remainingMessages);
        }
        if (typeof data.maxMessages === 'number') {
          setMaxMessages(data.maxMessages);
        }
      })
      .catch(() => {
        // Silent status fallback
      });
    return () => {
      active = false;
    };
  }, [isOpen]);

  // Close on Escape and return focus cleanly to the launcher button
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setIsOpen(false);
        window.setTimeout(() => launcherRef.current?.focus(), 0);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 0);
    }
  }, [isOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isSending, consentState]);

  const sendMessage = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || isSending || remainingMessages <= 0) return;

    setErrorMessage(null);
    setIsSending(true);
    const priorHistory = messages;
    setMessages((prev) => [...prev, { role: 'user', text }]);
    setInputValue('');

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          pagePath: pathname,
          history: priorHistory,
        }),
      });
      const data = await res.json().catch(() => ({}));

      if (typeof data.remainingMessages === 'number') {
        setRemainingMessages(data.remainingMessages);
      }

      if (!res.ok) {
        setErrorMessage(
          typeof data.error === 'string'
            ? data.error
            : 'Could not send your message right now. Please try booking or WhatsApp.'
        );
        return;
      }

      if (typeof data.reply === 'string' && data.reply.trim()) {
        setMessages((prev) => [...prev, { role: 'assistant', text: data.reply }]);
      }
    } catch {
      setErrorMessage('Connection failed. Check your network and try again.');
    } finally {
      setIsSending(false);
    }
  };

  const handleChatSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessage(inputValue);
  };

  const handleDeclineConsent = () => {
    setFollowUpName('');
    setFollowUpEmail('');
    setFollowUpError(null);
    setConsentState('declined');
  };

  const handleFollowUpSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (consentState !== 'granted' || isSavingFollowUp) return;

    setFollowUpError(null);
    setIsSavingFollowUp(true);
    const userTopicsSummary = messages
      .filter((m) => m.role === 'user')
      .map((m) => m.text.trim())
      .filter(Boolean)
      .slice(-4)
      .join(' | ')
      .slice(0, 600);
    try {
      const res = await fetch('/api/chat/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          consent: true,
          name: followUpName.trim(),
          email: followUpEmail.trim(),
          pagePath: pathname,
          conversation_summary: userTopicsSummary,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.saved !== true) {
        setFollowUpError(
          typeof data.error === 'string'
            ? data.error
            : 'Could not save your details. Please book an audit or use WhatsApp.'
        );
        return;
      }
      trackEvent('chat_lead');
      setFollowUpName('');
      setFollowUpEmail('');
      setConsentState('saved');
    } catch {
      setFollowUpError('Connection failed. Nothing was saved.');
    } finally {
      setIsSavingFollowUp(false);
    }
  };

  if (isCallActive) {
    return null;
  }

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end sm:right-6 sm:bottom-6">
      {isOpen && (
        <section
          role="dialog"
          aria-modal="false"
          aria-label="DYNAMIC. AI chat assistant"
          className="mb-3 flex max-h-[min(560px,calc(100dvh-6.5rem))] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-[12px] border border-[#2A2E37] bg-[#FFFFFF] text-[#111318] sm:w-[376px]"
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-3 border-b border-[#2A2E37] bg-[#111318] px-4 py-3.5 text-[#FFFFFF]">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-[17px] font-semibold leading-tight text-[#FFFFFF]">
                AI assistant
              </h2>
              <p className="mt-0.5 text-[12px] text-[#A9B0BD]">
                I’m an AI. {remainingMessages} of {maxMessages} messages left today.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                window.setTimeout(() => launcherRef.current?.focus(), 0);
              }}
              aria-label="Close chat"
              className="inline-flex min-h-[44px] min-w-[44px] -mt-1.5 -mr-2 items-center justify-center rounded-full text-[#A9B0BD] transition-colors duration-150 hover:text-[#FFFFFF]"
            >
              <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="flex-1 space-y-3 overflow-y-auto bg-[#F7F8FA] p-4"
            aria-live="polite"
          >
            {messages.map((turn, idx) => (
              <div
                key={`${turn.role}-${idx}`}
                className={
                  turn.role === 'user'
                    ? 'ml-8 rounded-[10px] bg-[#365CFF] px-3.5 py-2.5 text-[14px] leading-[1.5] text-[#FFFFFF]'
                    : 'mr-4 rounded-[10px] border border-[#E3E6EC] bg-[#FFFFFF] px-3.5 py-2.5 text-[14px] leading-[1.55] text-[#111318]'
                }
              >
                {turn.text}
              </div>
            ))}

            {/* Starter question button tailored to current page */}
            {messages.length === 1 && !isSending && remainingMessages > 0 && (
              <button
                type="button"
                onClick={() => void sendMessage(starterQuestion)}
                className="inline-flex min-h-[44px] items-center rounded-full border border-[#365CFF] bg-[#FFFFFF] px-4 text-left text-[14px] font-medium text-[#365CFF] transition-colors duration-150 hover:bg-[#365CFF] hover:text-[#FFFFFF]"
              >
                {starterQuestion}
              </button>
            )}

            {isSending && (
              <p className="text-[13px] text-[#687080]">Thinking...</p>
            )}

            {errorMessage && (
              <div className="flex items-start gap-2 rounded-[8px] border border-[#C93B3B] bg-[#FFFFFF] p-3 text-[13px] text-[#111318]">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#C93B3B]" strokeWidth={1.75} aria-hidden="true" />
                <span>{errorMessage}</span>
              </div>
            )}

            {remainingMessages <= 0 && !errorMessage && (
              <p className="rounded-[8px] border border-[#E3E6EC] bg-[#FFFFFF] p-3 text-[13px] text-[#111318]">
                You have reached the daily limit of {maxMessages} chat messages. Book a free audit or message us on WhatsApp to continue.
              </p>
            )}

            {/* Consent-gated follow-up flow */}
            {consentState === 'asking' && (
              <div className="rounded-[10px] border border-[#E3E6EC] bg-[#FFFFFF] p-3.5 text-[13px]">
                <p className="font-medium text-[#111318]">
                  May we save your name and email to follow up?
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setFollowUpError(null);
                      setConsentState('granted');
                    }}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#365CFF] px-4 text-[13px] font-medium text-[#FFFFFF] hover:bg-[#294CE0]"
                  >
                    Yes, save my details
                  </button>
                  <button
                    type="button"
                    onClick={handleDeclineConsent}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#E3E6EC] px-4 text-[13px] font-medium text-[#111318] hover:border-[#111318]"
                  >
                    No, don’t save
                  </button>
                </div>
              </div>
            )}

            {consentState === 'declined' && (
              <p className="rounded-[8px] border border-[#E3E6EC] bg-[#FFFFFF] p-3 text-[13px] text-[#505866]">
                No problem. Neither your name nor email was saved.
              </p>
            )}

            {consentState === 'granted' && (
              <form
                onSubmit={handleFollowUpSubmit}
                className="space-y-2.5 rounded-[10px] border border-[#E3E6EC] bg-[#FFFFFF] p-3.5"
              >
                <p className="text-[13px] font-medium text-[#111318]">
                  Consent given. Leave your details below:
                </p>
                <div>
                  <label htmlFor="chat-followup-name" className="sr-only">
                    Your name
                  </label>
                  <input
                    id="chat-followup-name"
                    type="text"
                    required
                    value={followUpName}
                    onChange={(event) => setFollowUpName(event.target.value)}
                    placeholder="Your name"
                    maxLength={100}
                    className="min-h-[44px] w-full rounded-[6px] border border-[#E3E6EC] bg-[#F7F8FA] px-3 text-[14px] text-[#111318] focus:border-[#365CFF]"
                  />
                </div>
                <div>
                  <label htmlFor="chat-followup-email" className="sr-only">
                    Your email
                  </label>
                  <input
                    id="chat-followup-email"
                    type="email"
                    required
                    value={followUpEmail}
                    onChange={(event) => setFollowUpEmail(event.target.value)}
                    placeholder="Your email"
                    maxLength={160}
                    className="min-h-[44px] w-full rounded-[6px] border border-[#E3E6EC] bg-[#F7F8FA] px-3 text-[14px] text-[#111318] focus:border-[#365CFF]"
                  />
                </div>
                {followUpError && (
                  <p className="text-[12px] text-[#C93B3B]">{followUpError}</p>
                )}
                <div className="flex items-center gap-2">
                  <button
                    type="submit"
                    disabled={isSavingFollowUp}
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-full bg-[#365CFF] px-4 text-[13px] font-medium text-[#FFFFFF] hover:bg-[#294CE0] disabled:opacity-60"
                  >
                    {isSavingFollowUp ? 'Saving...' : 'Save for follow-up'}
                  </button>
                  <button
                    type="button"
                    onClick={handleDeclineConsent}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#E3E6EC] px-3 text-[13px] text-[#111318] hover:border-[#111318]"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {consentState === 'saved' && (
              <p className="flex items-center gap-2 rounded-[8px] border border-[#1F8A5B] bg-[#FFFFFF] p-3 text-[13px] text-[#111318]">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1F8A5B]" strokeWidth={1.75} aria-hidden="true" />
                <span>Thank you. Your details were received for follow-up.</span>
              </p>
            )}
          </div>

          {/* Quick links: booking, WhatsApp, consent-gated follow-up */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#E3E6EC] bg-[#FFFFFF] px-4 py-2 text-[12px]">
            <Link
              to={AUDIT_HREF}
              onClick={() => {
                trackEvent('audit_click', { placement: 'floating_chat' });
                setIsOpen(false);
              }}
              className="font-medium text-[#365CFF] hover:underline"
            >
              Book audit
            </Link>
            <a
              href={SITE_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#111318] hover:underline"
            >
              WhatsApp
            </a>
            {consentState === 'closed' || consentState === 'declined' ? (
              <button
                type="button"
                onClick={() => setConsentState('asking')}
                className="font-medium text-[#687080] hover:text-[#111318] hover:underline"
              >
                Leave details for follow-up
              </button>
            ) : null}
          </div>

          {/* Input */}
          <form
            onSubmit={handleChatSubmit}
            className="flex items-center gap-2 border-t border-[#E3E6EC] bg-[#FFFFFF] p-3"
          >
            <label htmlFor="floating-chat-input" className="sr-only">
              Ask a question
            </label>
            <input
              ref={inputRef}
              id="floating-chat-input"
              type="text"
              value={inputValue}
              onChange={(event) => setInputValue(event.target.value)}
              placeholder="Ask about services or pricing..."
              maxLength={600}
              disabled={isSending || remainingMessages <= 0}
              className="min-h-[44px] flex-1 rounded-[6px] border border-[#E3E6EC] bg-[#F7F8FA] px-3 text-[14px] text-[#111318] placeholder:text-[#687080] focus:border-[#365CFF] disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={isSending || !inputValue.trim() || remainingMessages <= 0}
              aria-label="Send message"
              className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full bg-[#365CFF] text-[#FFFFFF] transition-colors duration-150 hover:bg-[#294CE0] disabled:opacity-50"
            >
              <Send className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </form>
        </section>
      )}

      {/* Launcher button */}
      <button
        ref={launcherRef}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close AI chat assistant' : 'Open AI chat assistant'}
        className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#2A2E37] bg-[#111318] px-5 text-[14px] font-medium text-[#FFFFFF] transition-colors duration-150 hover:border-[#365CFF] hover:bg-[#161920]"
      >
        {isOpen ? (
          <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
        ) : (
          <MessageCircle className="h-4 w-4 text-[#365CFF]" strokeWidth={1.75} aria-hidden="true" />
        )}
        <span>{isOpen ? 'Close' : 'Chat'}</span>
      </button>
    </div>
  );
}
