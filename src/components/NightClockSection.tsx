import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Moon, Pause, Play, RotateCcw, Sun } from 'lucide-react';
import {
  NIGHT_CLOCK_CONFIG,
  NIGHT_SCENARIOS,
  formatClockTime,
  type BusinessKey,
} from '../data/nightClock';

type Rgb = [number, number, number];

function hexToRgb(hex: string): Rgb {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function mixColor(a: Rgb, b: Rgb, t: number): string {
  const clamped = Math.max(0, Math.min(1, t));
  const r = Math.round(a[0] + (b[0] - a[0]) * clamped);
  const g = Math.round(a[1] + (b[1] - a[1]) * clamped);
  const bl = Math.round(a[2] + (b[2] - a[2]) * clamped);
  return `rgb(${r}, ${g}, ${bl})`;
}

const NIGHT_RGB = hexToRgb('#111318');
const DUSK_END_RGB = hexToRgb('#20242E');
const DAWN_START_RGB = hexToRgb('#ECF0F5');
const DAY_RGB = hexToRgb('#F7F8FA');

/**
 * Computes section background and high-contrast foreground colors for every stop
 * from 6:00 PM (#111318) to 8:00 AM (#F7F8FA). Verified >= 4.5:1 across all stops.
 */
function getAtmosphere(minuteOffset: number) {
  const p = Math.max(0, Math.min(1, minuteOffset / NIGHT_CLOCK_CONFIG.totalMinutes));

  if (p < 0.72) {
    const t = Math.max(0, Math.min(1, (p - 0.35) / 0.37));
    return {
      isLight: false,
      bg: mixColor(NIGHT_RGB, DUSK_END_RGB, t),
      cardBg: '#161920',
      border: '#2A2E37',
      text: '#FFFFFF',
      secondary: '#B8BFCC',
      track: '#2A2E37',
      accentMarker: '#FFB547',
    };
  }

  const t = Math.max(0, Math.min(1, (p - 0.72) / 0.22));
  return {
    isLight: true,
    bg: mixColor(DAWN_START_RGB, DAY_RGB, t),
    cardBg: '#FFFFFF',
    border: '#E3E6EC',
    text: '#111318',
    secondary: '#505866',
    track: '#CBD2DF',
    accentMarker: '#365CFF',
  };
}

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) {
      return false;
    }
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) {
      return;
    }
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event: MediaQueryListEvent) => setReduced(event.matches);
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  return reduced;
}

export function NightClockSection() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [businessId, setBusinessId] = useState<BusinessKey>(NIGHT_CLOCK_CONFIG.defaultBusiness);
  const [minuteOffset, setMinuteOffset] = useState<number>(102); // Starts at 7:42 PM so the visitor sees immediate clarity
  const [isPlaying, setIsPlaying] = useState(false);

  const rafRef = useRef<number | null>(null);
  const lastFrameRef = useRef<number | null>(null);

  const scenario = useMemo(
    () => NIGHT_SCENARIOS.find((item) => item.id === businessId) ?? NIGHT_SCENARIOS[0],
    [businessId]
  );

  // Stop playback when reduced motion is active
  useEffect(() => {
    if (prefersReducedMotion && isPlaying) {
      setIsPlaying(false);
    }
  }, [prefersReducedMotion, isPlaying]);

  // Smooth playback loop moving from current minute to 8:00 AM
  useEffect(() => {
    if (!isPlaying || prefersReducedMotion) {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      lastFrameRef.current = null;
      return;
    }

    const minutesPerMs = NIGHT_CLOCK_CONFIG.totalMinutes / NIGHT_CLOCK_CONFIG.playbackDurationMs;

    const tick = (now: number) => {
      if (lastFrameRef.current === null) {
        lastFrameRef.current = now;
      }
      const deltaMs = now - lastFrameRef.current;
      lastFrameRef.current = now;

      setMinuteOffset((prev) => {
        const next = prev + deltaMs * minutesPerMs;
        if (next >= NIGHT_CLOCK_CONFIG.totalMinutes) {
          setIsPlaying(false);
          return NIGHT_CLOCK_CONFIG.totalMinutes;
        }
        return next;
      });

      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      lastFrameRef.current = null;
    };
  }, [isPlaying, prefersReducedMotion]);

  const effectiveMinute = prefersReducedMotion ? NIGHT_CLOCK_CONFIG.totalMinutes : minuteOffset;
  const atmosphere = getAtmosphere(effectiveMinute);
  const visibleEvents = scenario.events.filter((ev) => ev.minuteOffset <= effectiveMinute);
  const showMorningPhoto = effectiveMinute >= 780;
  const hasReport = effectiveMinute >= 780;
  const currentTimeLabel = formatClockTime(effectiveMinute);

  const handleTogglePlay = () => {
    if (prefersReducedMotion) {
      return;
    }
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    if (minuteOffset >= NIGHT_CLOCK_CONFIG.totalMinutes) {
      setMinuteOffset(0);
    }
    setIsPlaying(true);
  };

  const handleSliderChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setIsPlaying(false);
    setMinuteOffset(Number(event.target.value));
  };

  const handleReset = () => {
    setIsPlaying(false);
    setMinuteOffset(0);
  };

  const activePhoto = showMorningPhoto ? scenario.photoMorning : scenario.photoNight;
  const activePhotoAlt = showMorningPhoto ? scenario.photoMorningAlt : scenario.photoNightAlt;

  return (
    <section
      id="night-clock-demo"
      className="scroll-mt-24 border-t py-[72px] transition-colors duration-200 lg:py-[120px]"
      style={{
        backgroundColor: atmosphere.bg,
        borderColor: atmosphere.border,
        color: atmosphere.text,
      }}
    >
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Heading + Business Switch */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div
              className="flex items-center gap-2 text-[14px]"
              style={{ color: atmosphere.secondary }}
            >
              {atmosphere.isLight ? (
                <Sun className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Moon
                  className="h-4 w-4"
                  style={{ color: atmosphere.accentMarker }}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              )}
              <span>{NIGHT_CLOCK_CONFIG.label}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{currentTimeLabel}</span>
            </div>

            <h2
              className="mt-3 max-w-[20ch] font-[family-name:var(--font-display)] text-[30px] font-semibold leading-[1.1] tracking-[-0.02em] lg:text-[44px]"
              style={{ color: atmosphere.text }}
            >
              {NIGHT_CLOCK_CONFIG.heading}
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Example business type"
          >
            {NIGHT_SCENARIOS.map((item) => {
              const active = item.id === businessId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setBusinessId(item.id)}
                  className="min-h-[44px] rounded-full border px-5 text-[15px] font-medium whitespace-nowrap transition-colors duration-150"
                  style={
                    active
                      ? {
                          backgroundColor: '#365CFF',
                          borderColor: '#365CFF',
                          color: '#FFFFFF',
                        }
                      : {
                          backgroundColor: atmosphere.cardBg,
                          borderColor: atmosphere.border,
                          color: atmosphere.text,
                        }
                  }
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clock Controls (hidden play animation when reduced motion is active) */}
        {prefersReducedMotion ? (
          <p
            className="mt-6 max-w-[60ch] text-[15px]"
            style={{ color: atmosphere.secondary }}
          >
            {NIGHT_CLOCK_CONFIG.reducedMotionNote}
          </p>
        ) : (
          <div
            className="mt-8 rounded-[12px] border p-5 sm:p-6"
            style={{
              backgroundColor: atmosphere.cardBg,
              borderColor: atmosphere.border,
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  aria-label={isPlaying ? 'Pause night clock' : 'Play night clock'}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#365CFF] px-5 text-[15px] font-medium text-[#FFFFFF] whitespace-nowrap transition-colors duration-150 hover:bg-[#294CE0]"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                      Pause
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                      Play
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border px-4 text-[14px] font-medium whitespace-nowrap transition-colors duration-150"
                  style={{
                    borderColor: atmosphere.border,
                    color: atmosphere.text,
                    backgroundColor: 'transparent',
                  }}
                >
                  <RotateCcw className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  6 PM
                </button>
              </div>

              <div className="text-right">
                <p
                  className="font-[family-name:var(--font-display)] text-[24px] font-semibold leading-none tabular-nums"
                  style={{ color: atmosphere.text }}
                >
                  {currentTimeLabel}
                </p>
                <p className="mt-1 text-[13px]" style={{ color: atmosphere.secondary }}>
                  Drag, tap or use arrow keys
                </p>
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="night-clock-range" className="sr-only">
                Time between 6:00 PM and 8:00 AM
              </label>
              <input
                id="night-clock-range"
                type="range"
                min={0}
                max={NIGHT_CLOCK_CONFIG.totalMinutes}
                step={1}
                value={Math.round(effectiveMinute)}
                onChange={handleSliderChange}
                aria-valuetext={currentTimeLabel}
                className="night-clock-slider"
                style={{ '--slider-track-color': atmosphere.track } as React.CSSProperties}
              />

              <div
                className="flex items-center justify-between text-[13px] tabular-nums"
                style={{ color: atmosphere.secondary }}
              >
                <span>6 PM</span>
                <span>10 PM</span>
                <span>2 AM</span>
                <span>8 AM</span>
              </div>
            </div>
          </div>
        )}

        {/* Scene Photo + Live Inbox List */}
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div
              className="aspect-[16/10] w-full overflow-hidden rounded-[12px] border"
              style={{ borderColor: atmosphere.border, backgroundColor: atmosphere.cardBg }}
            >
              <img
                src={activePhoto}
                alt={activePhotoAlt}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>

            <div
              className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[14px]"
              style={{ color: atmosphere.secondary }}
            >
              <span>
                {scenario.label} · {showMorningPhoto ? 'Morning view' : 'After closing time'}
              </span>
              <span className="tabular-nums">{currentTimeLabel}</span>
            </div>
          </div>

          <div
            className="rounded-[12px] border p-6 lg:col-span-6"
            style={{
              backgroundColor: atmosphere.cardBg,
              borderColor: atmosphere.border,
            }}
          >
            <div
              className="flex items-center justify-between gap-4 border-b pb-4"
              style={{ borderColor: atmosphere.border }}
            >
              <h3
                className="font-[family-name:var(--font-display)] text-[20px] font-semibold lg:text-[24px]"
                style={{ color: atmosphere.text }}
              >
                Overnight inbox
              </h3>
              <span className="text-[14px] tabular-nums" style={{ color: atmosphere.secondary }}>
                {visibleEvents.length} of {scenario.events.length}
              </span>
            </div>

            {visibleEvents.length === 0 ? (
              <p
                className="py-8 text-[15px] leading-[1.6]"
                style={{ color: atmosphere.secondary }}
              >
                {NIGHT_CLOCK_CONFIG.emptyInboxText}
              </p>
            ) : (
              <ol className="divide-y" style={{ borderColor: atmosphere.border }}>
                {visibleEvents.map((ev) => (
                  <li
                    key={`${scenario.id}-${ev.timeLabel}`}
                    className="py-4 first:pt-5 last:pb-1"
                    style={{ borderColor: atmosphere.border }}
                  >
                    <div
                      className="flex flex-wrap items-center gap-2 text-[13px]"
                      style={{ color: atmosphere.secondary }}
                    >
                      <span
                        className="font-medium tabular-nums"
                        style={{
                          color: ev.isReport
                            ? atmosphere.isLight
                              ? '#365CFF'
                              : '#8EA4FF'
                            : atmosphere.accentMarker,
                        }}
                      >
                        {ev.timeLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{ev.channel}</span>
                    </div>
                    <p
                      className="mt-1 text-[16px] font-semibold leading-[1.35]"
                      style={{ color: atmosphere.text }}
                    >
                      {ev.title}
                    </p>
                    <p
                      className="mt-1 text-[14px] leading-[1.55]"
                      style={{ color: atmosphere.secondary }}
                    >
                      {ev.detail}
                    </p>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </div>

        {/* 7:00 AM Report Card (exact headings: Needs you, What happened, Opportunity) */}
        {hasReport && (
          <div
            className="mt-8 rounded-[12px] border p-6 sm:p-8"
            style={{
              backgroundColor: atmosphere.cardBg,
              borderColor: '#365CFF',
            }}
          >
            <div
              className="flex flex-wrap items-baseline justify-between gap-2 border-b pb-4"
              style={{ borderColor: atmosphere.border }}
            >
              <h3
                className="font-[family-name:var(--font-display)] text-[22px] font-semibold lg:text-[24px]"
                style={{ color: atmosphere.text }}
              >
                7:00 AM report · {scenario.label}
              </h3>
              <span className="text-[14px]" style={{ color: atmosphere.secondary }}>
                {NIGHT_CLOCK_CONFIG.label}
              </span>
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-3">
              <div>
                <h4
                  className="font-[family-name:var(--font-display)] text-[18px] font-semibold"
                  style={{ color: atmosphere.text }}
                >
                  {NIGHT_CLOCK_CONFIG.reportHeadings.needsYou}
                </h4>
                <p
                  className="mt-2 text-[15px] leading-[1.6]"
                  style={{ color: atmosphere.secondary }}
                >
                  {scenario.report.needsYou}
                </p>
              </div>

              <div>
                <h4
                  className="font-[family-name:var(--font-display)] text-[18px] font-semibold"
                  style={{ color: atmosphere.text }}
                >
                  {NIGHT_CLOCK_CONFIG.reportHeadings.whatHappened}
                </h4>
                <p
                  className="mt-2 text-[15px] leading-[1.6]"
                  style={{ color: atmosphere.secondary }}
                >
                  {scenario.report.whatHappened}
                </p>
              </div>

              <div>
                <h4
                  className="font-[family-name:var(--font-display)] text-[18px] font-semibold"
                  style={{ color: atmosphere.text }}
                >
                  {NIGHT_CLOCK_CONFIG.reportHeadings.opportunity}
                </h4>
                <p
                  className="mt-2 text-[15px] leading-[1.6]"
                  style={{ color: atmosphere.secondary }}
                >
                  {scenario.report.opportunity}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
