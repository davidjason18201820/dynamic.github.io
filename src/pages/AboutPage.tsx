import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { Link } from '../lib/router';
import { AUDIT_HREF, SITE_LINKS } from '../lib/siteConfig';
import { trackEvent } from '../lib/analytics';

const FOUNDER_PHOTO_SRC = '/assets/aistudio/David_Jason_6d311b3b.png';

const PRINCIPLES = [
  'Start small.',
  'Explain clearly.',
  'Keep people in control.',
  'Report honestly.',
];

const WORKING_WITH_US = [
  'Written scope before work starts',
  'Weekly updates on progress',
  'NDAs available on request',
  'Invoices in USD, GBP or EUR',
  'Replies within 24 hours',
];

interface CityZone {
  id: string;
  city: string;
  timeZone: string;
  isBase?: boolean;
}

const CITY_ZONES: CityZone[] = [
  { id: 'abuja', city: 'Abuja', timeZone: 'Africa/Lagos', isBase: true },
  { id: 'london', city: 'London', timeZone: 'Europe/London' },
  { id: 'berlin', city: 'Berlin', timeZone: 'Europe/Berlin' },
  { id: 'new-york', city: 'New York', timeZone: 'America/New_York' },
];

const WORK_START = 9;
const WORK_END = 17;

function getLocalHourFloat(date: Date, timeZone: string): number {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date);
  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '0');
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
  return hour + minute / 60;
}

function getAbujaDayParts(now: Date): { year: number; month: number; day: number } {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Lagos',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now);
  return {
    year: Number(parts.find((p) => p.type === 'year')?.value ?? now.getUTCFullYear()),
    month: Number(parts.find((p) => p.type === 'month')?.value ?? now.getUTCMonth() + 1),
    day: Number(parts.find((p) => p.type === 'day')?.value ?? now.getUTCDate()),
  };
}

function formatClock(date: Date, timeZone: string): string {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  }).format(date);
}

function formatZoneAbbr(date: Date, timeZone: string): string {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    timeZoneName: 'short',
  }).formatToParts(date);
  return parts.find((p) => p.type === 'timeZoneName')?.value ?? timeZone;
}

function formatHourRange(hours: number[]): string {
  if (hours.length === 0) return 'No overlap';
  const start = hours[0];
  const end = hours[hours.length - 1] + 1;
  const fmt = (h: number) => `${String(h % 24).padStart(2, '0')}:00`;
  return `${fmt(start)}–${fmt(end)} Abuja time`;
}

export function AboutPage() {
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const abujaDayKey = useMemo(() => {
    const { year, month, day } = getAbujaDayParts(now);
    return `${year}-${month}-${day}`;
  }, [now]);

  // Compute DST-accurate 24-hour overlap bars for today's date in each city
  const overlapRows = useMemo(() => {
    const [year, month, day] = abujaDayKey.split('-').map(Number);
    // Abuja (Africa/Lagos) is UTC+1 year-round, so Abuja 00:00 = UTC (hour - 1)
    const abujaUtcHours = Array.from({ length: 24 }, (_, h) =>
      new Date(Date.UTC(year, month - 1, day, h - 1, 0, 0))
    );

    return CITY_ZONES.map((zone) => {
      const slotStates = abujaUtcHours.map((utcDate, abujaHour) => {
        const localHour = getLocalHourFloat(utcDate, zone.timeZone);
        const cityWorking = localHour >= WORK_START && localHour < WORK_END;
        const abujaWorking = abujaHour >= WORK_START && abujaHour < WORK_END;
        return {
          abujaHour,
          cityWorking,
          overlapsAbuja: cityWorking && abujaWorking,
        };
      });

      const overlapHours = slotStates
        .filter((s) => s.overlapsAbuja)
        .map((s) => s.abujaHour);

      return {
        ...zone,
        slotStates,
        overlapCount: overlapHours.length,
        overlapRange: formatHourRange(overlapHours),
      };
    });
  }, [abujaDayKey]);

  const abujaNowFloat = getLocalHourFloat(now, 'Africa/Lagos');
  const abujaClockText = formatClock(now, 'Africa/Lagos');
  const abujaAbbr = formatZoneAbbr(now, 'Africa/Lagos');

  return (
    <>
      {/* Night hero */}
      <section className="bg-[#111318] pt-32 pb-[72px] text-[#FFFFFF] lg:pt-44 lg:pb-[104px]">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h1 className="max-w-[15ch] font-[family-name:var(--font-display)] text-[40px] font-bold leading-[1.0] tracking-[-0.03em] text-[#FFFFFF] lg:text-[72px]">
                Practical AI for real businesses
              </h1>
              <p className="mt-6 max-w-[60ch] text-[16px] leading-[1.6] text-[#E3E6EC] lg:text-[17px]">
                I’m David Jason. I help founders and small teams put AI and automation to work, especially for lead follow-up, customer support and repetitive tasks. Since 2022 I have worked across digital skills, marketing and business. I also lead a team at Faith Heroic Generation, helping young people build skills.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={SITE_LINKS.personalSite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#2A2E37] bg-[#161920] px-5 text-[14px] font-medium text-[#FFFFFF] whitespace-nowrap transition-colors duration-150 hover:border-[#A9B0BD]"
                >
                  davidjason.is-a.dev
                  <ExternalLink className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </a>
                <a
                  href={SITE_LINKS.shopNeoLife}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#2A2E37] bg-[#161920] px-5 text-[14px] font-medium text-[#FFFFFF] whitespace-nowrap transition-colors duration-150 hover:border-[#A9B0BD]"
                >
                  Neolife Int
                  <ExternalLink className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Founder photo card on #111318 with slowly drawn cobalt lines */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[12px] border border-[#2A2E37] bg-[#111318]">
                <svg
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  viewBox="0 0 400 500"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M20 90 H140 L185 135 H380"
                    stroke="#365CFF"
                    strokeWidth="1"
                    className="cobalt-draw-line"
                  />
                  <path
                    d="M380 390 H240 L195 345 H20"
                    stroke="#365CFF"
                    strokeWidth="1"
                    className="cobalt-draw-line"
                    style={{ animationDelay: '-4s' }}
                  />
                  <path
                    d="M95 20 V200 L145 250 V480"
                    stroke="#365CFF"
                    strokeWidth="1"
                    className="cobalt-draw-line"
                    style={{ animationDelay: '-8s' }}
                  />
                  <rect
                    x="28"
                    y="28"
                    width="344"
                    height="444"
                    rx="8"
                    stroke="#2A2E37"
                    strokeWidth="1"
                  />
                </svg>

                <div className="relative z-10 h-full w-full p-7">
                  <img
                    src={FOUNDER_PHOTO_SRC}
                    alt="David Jason, founder of DYNAMIC."
                    className="h-full w-full rounded-[8px] object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Principles & Working with us */}
      <section className="border-b border-[#E3E6EC] bg-[#F7F8FA] py-[72px] text-[#111318] lg:py-[104px]">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-[12px] border border-[#E3E6EC] bg-[#FFFFFF] p-6 sm:p-8">
              <h2 className="font-[family-name:var(--font-display)] text-[28px] font-semibold leading-[1.15] text-[#111318]">
                Principles
              </h2>
              <ol className="mt-6 space-y-4">
                {PRINCIPLES.map((item, idx) => (
                  <li key={item} className="flex items-center gap-4 border-b border-[#E3E6EC] pb-4 last:border-b-0 last:pb-0">
                    <span className="text-[13px] font-medium tabular-nums text-[#365CFF]">
                      0{idx + 1}
                    </span>
                    <span className="text-[17px] font-medium text-[#111318]">{item}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-[12px] border border-[#E3E6EC] bg-[#FFFFFF] p-6 sm:p-8">
              <h2 className="font-[family-name:var(--font-display)] text-[28px] font-semibold leading-[1.15] text-[#111318]">
                Working with us
              </h2>
              <ul className="mt-6 space-y-4">
                {WORKING_WITH_US.map((item) => (
                  <li key={item} className="flex items-start gap-3 border-b border-[#E3E6EC] pb-4 last:border-b-0 last:pb-0">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#365CFF]" aria-hidden="true" />
                    <span className="text-[17px] text-[#111318]">{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                to={AUDIT_HREF}
                onClick={() => trackEvent('audit_click', { placement: 'about_working_with_us' })}
                className="mt-6 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#365CFF] px-6 text-[15px] font-medium text-[#FFFFFF] whitespace-nowrap transition-colors duration-150 hover:bg-[#294CE0]"
              >
                Book a free AI audit
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Live Abuja clock & DST-accurate working-hours overlap bar */}
      <section className="bg-[#FFFFFF] py-[72px] text-[#111318] lg:py-[104px]">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-[30px] font-semibold leading-[1.08] tracking-[-0.02em] text-[#111318] lg:text-[44px]">
                Based in Abuja, working remotely worldwide
              </h2>
              <p className="mt-3 max-w-[58ch] text-[16px] leading-[1.6] text-[#687080]">
                Standard working-hours overlap (9:00 AM–5:00 PM local time), updated automatically for daylight saving in London, Berlin and New York.
              </p>
            </div>

            <div className="rounded-[12px] border border-[#2A2E37] bg-[#111318] px-5 py-4 text-[#FFFFFF]">
              <p className="text-[13px] text-[#A9B0BD]">Live Abuja time ({abujaAbbr})</p>
              <p className="mt-1 font-[family-name:var(--font-display)] text-[28px] font-bold leading-none tabular-nums text-[#FFFFFF]">
                {abujaClockText}
              </p>
            </div>
          </div>

          <div className="mt-10 rounded-[12px] border border-[#E3E6EC] bg-[#F7F8FA] p-5 sm:p-6">
            {/* Legend */}
            <div className="flex flex-wrap items-center gap-5 text-[13px] text-[#505866]">
              <span className="inline-flex items-center gap-2">
                <span className="h-3 w-3 rounded-[3px] bg-[#365CFF]" aria-hidden="true" />
                Shared overlap with Abuja
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-3 w-3 rounded-[3px] bg-[#111318]/20" aria-hidden="true" />
                City working hours (9–17 local)
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-3 w-[2px] bg-[#FFB547]" aria-hidden="true" />
                Current Abuja time
              </span>
            </div>

            {/* 24-hour axis */}
            <div className="mt-6 overflow-x-auto">
              <div className="min-w-[640px] space-y-5">
                {overlapRows.map((row) => (
                  <div key={row.id} className="grid grid-cols-[150px_1fr_140px] items-center gap-4">
                    <div>
                      <p className="text-[15px] font-semibold text-[#111318]">
                        {row.city}
                        {row.isBase ? ' (base)' : ''}
                      </p>
                      <p className="text-[13px] tabular-nums text-[#687080]">
                        {formatClock(now, row.timeZone).slice(0, 5)} · {formatZoneAbbr(now, row.timeZone)}
                      </p>
                    </div>

                    <div className="relative grid grid-cols-24 gap-[2px] rounded-[6px] border border-[#E3E6EC] bg-[#FFFFFF] p-1">
                      {row.slotStates.map((slot) => (
                        <div
                          key={slot.abujaHour}
                          title={`${String(slot.abujaHour).padStart(2, '0')}:00 Abuja`}
                          className={`h-7 rounded-[2px] ${
                            row.isBase && slot.cityWorking
                              ? 'bg-[#111318]'
                              : slot.overlapsAbuja
                                ? 'bg-[#365CFF]'
                                : slot.cityWorking
                                  ? 'bg-[#111318]/20'
                                  : 'bg-[#F7F8FA]'
                          }`}
                        />
                      ))}
                      {/* Live Abuja time needle */}
                      <div
                        className="pointer-events-none absolute top-0 bottom-0 w-[2px] bg-[#FFB547]"
                        style={{ left: `calc(${(abujaNowFloat / 24) * 100}% - 1px)` }}
                        aria-hidden="true"
                      />
                    </div>

                    <div className="text-right text-[13px]">
                      <p className="font-medium text-[#111318]">
                        {row.isBase ? '9:00–17:00' : `${row.overlapCount} hrs overlap`}
                      </p>
                      <p className="text-[#687080]">
                        {row.isBase ? 'Abuja time' : row.overlapRange.replace(' Abuja time', '')}
                      </p>
                    </div>
                  </div>
                ))}

                {/* Hour labels along bottom */}
                <div className="grid grid-cols-[150px_1fr_140px] items-center gap-4 text-[12px] tabular-nums text-[#687080]">
                  <span>Abuja axis</span>
                  <div className="flex justify-between px-1">
                    <span>00:00</span>
                    <span>06:00</span>
                    <span>12:00</span>
                    <span>18:00</span>
                    <span>24:00</span>
                  </div>
                  <span className="text-right">Today (DST live)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
