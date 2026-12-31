import React, { useId, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  ChevronDown,
  PhoneCall,
  PhoneMissed,
  Sun,
} from 'lucide-react';
import { LiveReceptionistCard } from '../components/LiveReceptionistCard';
import { MorningReportPhonePreview } from '../components/MorningReportPhonePreview';
import { NightClockSection } from '../components/NightClockSection';
import { trackEvent } from '../lib/analytics';
import { setCalculatorEstimate } from '../lib/enquiryDraft';
import { Link, useRouter } from '../lib/router';
import {
  AUDIT_HREF,
  PRICING_TIERS,
  SITE_FEATURE_FLAGS,
  VERIFIED_CASE_STUDIES,
  VERIFIED_TESTIMONIALS,
} from '../lib/siteConfig';

const SERVICE_GROUPS = [
  {
    title: 'Get customers',
    description: 'Catch every call, reply faster to new enquiries and stop warm leads cooling off.',
    href: '/services',
  },
  {
    title: 'Serve customers',
    description: 'Answer common questions accurately and book slots without keeping people waiting.',
    href: '/services',
  },
  {
    title: 'Save time',
    description: 'Connect forms, calendars, spreadsheets and invoices so admin stops piling up.',
    href: '/services',
  },
  {
    title: 'Build and advise',
    description: 'Fast websites, online stores and plain written plans grounded in real bottlenecks.',
    href: '/services',
  },
];

const CONCEPT_PROJECTS = [
  {
    title: 'Clinic call agent',
    label: 'Concept Project',
    summary: 'Answers after-hours patient calls, captures visit details and prepares the 8 AM list.',
    imageSrc: '/images/clinic-reception-night.webp',
    alt: 'Closed clinic reception desk at dusk lit by one warm lamp beside an unanswered desk phone.',
    href: '/work/clinic-call-agent',
  },
  {
    title: 'Home services follow-up',
    label: 'Concept Project',
    summary: 'Confirms quote requests from web forms and checks back cleanly before leads go cold.',
    imageSrc: '/images/trades-van-dusk.webp',
    alt: 'Parked tradesperson van at dusk with warm streetlight and soft dashboard glow.',
    href: '/work/home-services-lead-follow-up',
  },
  {
    title: 'Online store emails',
    label: 'Concept Project',
    summary: 'Handles common delivery and return replies overnight so staff focus on edge cases.',
    imageSrc: '/images/packing-table-evening.webp',
    alt: 'Online shop packing table after hours with sealed parcels and a quiet workbench lamp.',
    href: '/work/online-store-email-flows',
  },
];

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Free audit',
    detail: 'We review one workflow.',
  },
  {
    step: '02',
    title: 'Plan',
    detail: 'Written, within 24 hours of the call.',
  },
  {
    step: '03',
    title: 'Build',
    detail: 'We make it.',
  },
  {
    step: '04',
    title: 'Test',
    detail: 'You try it before launch.',
  },
  {
    step: '05',
    title: 'Support',
    detail: 'We fix and improve.',
  },
];

const FAQS = [
  {
    question: 'What does it cost?',
    answer: 'Projects start from $1,500. The audit is free.',
  },
  {
    question: 'How long does it take?',
    answer: 'It depends on scope. Your written plan gives a timeline.',
  },
  {
    question: 'Do I need technical skills?',
    answer: 'No. We set it up and show your team how to use it.',
  },
];

function parseStrictNumber(
  raw: string,
  label: string,
  min: number,
  max: number,
  allowDecimal: boolean
): { value: number | null; error: string | null } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { value: null, error: `Enter ${label.toLowerCase()}.` };
  }
  const num = Number(trimmed);
  if (!Number.isFinite(num)) {
    return { value: null, error: `Enter a valid number for ${label.toLowerCase()}.` };
  }
  if (!allowDecimal && !Number.isInteger(num)) {
    return { value: null, error: `${label} must be a whole number.` };
  }
  if (num < min || num > max) {
    return {
      value: null,
      error: `${label} must be between ${min.toLocaleString('en-US')} and ${max.toLocaleString('en-US')}.`,
    };
  }
  return { value: num, error: null };
}

function formatUsd(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

interface HomePageProps {
  onAiActiveChange?: (active: boolean) => void;
}

export function HomePage({ onAiActiveChange }: HomePageProps = {}) {
  const { navigate } = useRouter();
  // Missed-call cost calculator state (defaults: 5 calls, 20%, $300 => $1,300/month)
  const [missedCallsRaw, setMissedCallsRaw] = useState('5');
  const [closeRateRaw, setCloseRateRaw] = useState('20');
  const [avgSaleRaw, setAvgSaleRaw] = useState('300');
  const [hasTrackedCalcAdjust, setHasTrackedCalcAdjust] = useState(false);

  // FAQ accordion state
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const faqIdPrefix = useId();

  const noteCalculatorAdjust = () => {
    if (!hasTrackedCalcAdjust) {
      setHasTrackedCalcAdjust(true);
      trackEvent('calculator_use', { action: 'adjust_inputs' });
    }
  };

  const callsParsed = parseStrictNumber(missedCallsRaw, 'Missed calls per week', 0, 500, false);
  const rateParsed = parseStrictNumber(closeRateRaw, 'Close rate', 1, 100, true);
  const saleParsed = parseStrictNumber(avgSaleRaw, 'Average sale', 1, 1_000_000, true);

  const hasCalcError = Boolean(callsParsed.error || rateParsed.error || saleParsed.error);
  const monthlyEstimate =
    !hasCalcError && callsParsed.value !== null && rateParsed.value !== null && saleParsed.value !== null
      ? (callsParsed.value * 52) / 12 * (rateParsed.value / 100) * saleParsed.value
      : null;

  const handleScrollToDemo = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    const target = document.getElementById('live-demo');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleUseEstimate = () => {
    if (
      hasCalcError ||
      monthlyEstimate === null ||
      callsParsed.value === null ||
      rateParsed.value === null ||
      saleParsed.value === null
    ) {
      return;
    }
    trackEvent('calculator_use', { action: 'use_estimate' });
    setCalculatorEstimate({
      monthlyRevenue: monthlyEstimate,
      missedCallsPerWeek: callsParsed.value,
      closeRate: rateParsed.value,
      averageSale: saleParsed.value,
    });
    navigate('/contact#enquiry-form');
  };

  return (
    <>
      {/* =================================================================
          1. Hero over night reception photo with dark overlay
          (Never mention Abuja in the hero.)
          ================================================================= */}
      <section className="relative overflow-hidden bg-[#111318] pt-32 pb-[72px] text-[#FFFFFF] lg:pt-40 lg:pb-[120px]">
        <img
          src="/images/clinic-reception-night.webp"
          alt="Closed clinic reception desk at dusk lit by one warm lamp beside an unanswered desk phone."
          fetchPriority="high"
          decoding="async"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#111318]/92 via-[#111318]/82 to-[#111318]/68"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-[1200px] px-6">
          <div className="max-w-[780px]">
            <h1 className="max-w-[15ch] font-[family-name:var(--font-display)] text-[40px] font-bold leading-[1.0] tracking-[-0.03em] text-[#FFFFFF] lg:text-[72px]">
              Never miss a lead: AI answers, follows up and books for you.
            </h1>

            <p className="mt-6 max-w-[56ch] text-[16px] leading-[1.6] text-[#E3E6EC] lg:text-[17px]">
              DYNAMIC builds AI agents and automations for growing businesses, plus the websites
              and stores they run on.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to={AUDIT_HREF}
                onClick={() => trackEvent('audit_click', { placement: 'hero' })}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#365CFF] px-6 text-[15px] font-medium text-[#FFFFFF] whitespace-nowrap transition-colors duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#294CE0]"
              >
                Book a free AI audit
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>

              <button
                type="button"
                onClick={handleScrollToDemo}
                className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#A9B0BD]/60 bg-[#111318]/70 px-6 text-[15px] font-medium text-[#FFFFFF] whitespace-nowrap transition-colors duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#FFFFFF]"
              >
                Try the demo
              </button>
            </div>

            <p className="mt-4 text-[14px] text-[#A9B0BD]">Your written plan within 24 hours</p>
          </div>

          {/* Interactive live AI receptionist demo */}
          <div id="live-demo" className="mt-10 scroll-mt-24 max-w-[780px] lg:mt-12">
            <LiveReceptionistCard onAiActiveChange={onAiActiveChange} />
          </div>
        </div>
      </section>

      {/* =================================================================
          2. Your business after closing time (Example night clock)
          ================================================================= */}
      <NightClockSection />

      {/* =================================================================
          3. Leads slip away after hours.
          ================================================================= */}
      <section className="border-t border-[#2A2E37] bg-[#111318] py-[72px] text-[#FFFFFF] lg:py-[120px]">
        <div className="mx-auto max-w-[1200px] px-6">
          <h2 className="max-w-[18ch] font-[family-name:var(--font-display)] text-[30px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#FFFFFF] lg:text-[44px]">
            Leads slip away after hours.
          </h2>

          <div className="mt-10 grid gap-8 border-t border-[#2A2E37] pt-8 md:grid-cols-3">
            <p className="text-[20px] font-medium leading-[1.35] text-[#FFFFFF]">
              Calls ring out while you’re busy.
            </p>
            <p className="text-[20px] font-medium leading-[1.35] text-[#FFFFFF]">
              Enquiries wait until morning.
            </p>
            <p className="text-[20px] font-medium leading-[1.35] text-[#FFFFFF]">
              Your team repeats the same work.
            </p>
          </div>
        </div>
      </section>

      {/* =================================================================
          4. Before and after, labelled Example
          ================================================================= */}
      <section className="border-t border-[#2A2E37] bg-[#111318] pb-[72px] pt-8 text-[#FFFFFF] lg:pb-[120px]">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-[family-name:var(--font-display)] text-[30px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#FFFFFF] lg:text-[44px]">
              Before and after
            </h2>
            <span className="text-[14px] text-[#A9B0BD]">Example</span>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-[12px] border border-[#2A2E37] bg-[#161920] p-6 sm:p-8">
              <div className="flex items-center gap-2.5 text-[15px] font-medium text-[#A9B0BD]">
                <PhoneMissed className="h-4 w-4 text-[#C93B3B]" strokeWidth={1.5} aria-hidden="true" />
                <span>Before · Example</span>
              </div>
              <ol className="mt-6 space-y-4">
                {['Missed call', 'No reply', 'Customer tries someone else'].map((step, index) => (
                  <li
                    key={step}
                    className="flex items-center gap-4 border-b border-[#2A2E37] pb-4 last:border-b-0 last:pb-0"
                  >
                    <span className="text-[13px] tabular-nums text-[#A9B0BD]">0{index + 1}</span>
                    <span className="text-[17px] text-[#E3E6EC]">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-[12px] border border-[#365CFF] bg-[#161920] p-6 sm:p-8">
              <div className="flex items-center gap-2.5 text-[15px] font-medium text-[#FFFFFF]">
                <PhoneCall className="h-4 w-4 text-[#FFB547]" strokeWidth={1.5} aria-hidden="true" />
                <span>After · Example</span>
              </div>
              <ol className="mt-6 space-y-4">
                {[
                  'Call answered',
                  'Details taken',
                  'Booking made',
                  'You get a summary',
                ].map((step, index) => (
                  <li
                    key={step}
                    className="flex items-center gap-4 border-b border-[#2A2E37] pb-4 last:border-b-0 last:pb-0"
                  >
                    <span className="text-[13px] tabular-nums text-[#FFB547]">0{index + 1}</span>
                    <span className="text-[17px] text-[#FFFFFF]">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural transition from 6 PM night (#111318) to 8 AM day (#F7F8FA) */}
      <div className="dusk-to-dawn-seam h-24 w-full md:h-36" aria-hidden="true" />

      {/* Morning report preview on a phone frame, marked sample */}
      <MorningReportPhonePreview />

      {/* =================================================================
          5. What we do (four groups linking to /services)
          ================================================================= */}
      <section className="bg-[#F7F8FA] py-[72px] text-[#111318] lg:py-[120px]">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-[14px] text-[#687080]">
                <Sun className="h-4 w-4 text-[#111318]" strokeWidth={1.5} aria-hidden="true" />
                <span className="tabular-nums">8 AM</span>
              </div>
              <h2 className="mt-3 font-[family-name:var(--font-display)] text-[30px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#111318] lg:text-[44px]">
                What we do
              </h2>
            </div>

            <Link
              to="/services"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#E3E6EC] bg-[#FFFFFF] px-5 text-[15px] font-medium text-[#111318] whitespace-nowrap transition-colors duration-150 hover:border-[#111318]"
            >
              View all services
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 divide-y divide-[#E3E6EC] rounded-[12px] border border-[#E3E6EC] bg-[#FFFFFF]">
            {SERVICE_GROUPS.map((group, index) => (
              <Link
                key={group.title}
                to={group.href}
                className="group grid gap-3 p-6 transition-colors duration-150 hover:bg-[#F7F8FA] md:grid-cols-12 md:items-center"
              >
                <span className="text-[14px] tabular-nums text-[#687080] md:col-span-1">
                  0{index + 1}
                </span>
                <span className="font-[family-name:var(--font-display)] text-[20px] font-semibold text-[#111318] md:col-span-4 lg:text-[24px]">
                  {group.title}
                </span>
                <span className="text-[15px] leading-[1.6] text-[#687080] md:col-span-6">
                  {group.description}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[15px] font-medium text-[#365CFF] md:col-span-1 md:justify-end">
                  Open
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          6. What could missed calls cost you?
          ================================================================= */}
      <section className="border-t border-[#E3E6EC] bg-[#FFFFFF] py-[72px] text-[#111318] lg:py-[120px]">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <h2 className="font-[family-name:var(--font-display)] text-[30px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#111318] lg:text-[44px]">
                What could missed calls cost you?
              </h2>
              <p className="mt-4 max-w-[46ch] text-[16px] leading-[1.6] text-[#687080] lg:text-[17px]">
                Adjust the numbers to match a normal week.
              </p>
              <p className="mt-4 text-[14px] text-[#687080]">
                Formula: missed calls per week × 52 ÷ 12 × close rate × average sale.
              </p>
            </div>

            <div className="rounded-[12px] border border-[#E3E6EC] bg-[#F7F8FA] p-6 sm:p-8 lg:col-span-7">
              <div className="grid gap-5 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="calc-calls"
                    className="block text-[14px] font-medium text-[#111318]"
                  >
                    Missed calls per week
                  </label>
                  <input
                    id="calc-calls"
                    type="number"
                    inputMode="numeric"
                    min={0}
                    max={500}
                    step={1}
                    value={missedCallsRaw}
                    onChange={(event) => {
                      setMissedCallsRaw(event.target.value);
                      noteCalculatorAdjust();
                    }}
                    aria-invalid={Boolean(callsParsed.error)}
                    className={`mt-2 min-h-[44px] w-full rounded-[6px] border bg-[#FFFFFF] px-3.5 text-[16px] tabular-nums text-[#111318] ${
                      callsParsed.error ? 'border-[#C93B3B]' : 'border-[#E3E6EC] focus:border-[#365CFF]'
                    }`}
                  />
                  <p className="mt-1.5 text-[12px] text-[#687080]">0 to 500</p>
                </div>

                <div>
                  <label
                    htmlFor="calc-rate"
                    className="block text-[14px] font-medium text-[#111318]"
                  >
                    Close rate (%)
                  </label>
                  <input
                    id="calc-rate"
                    type="number"
                    inputMode="decimal"
                    min={1}
                    max={100}
                    step={1}
                    value={closeRateRaw}
                    onChange={(event) => {
                      setCloseRateRaw(event.target.value);
                      noteCalculatorAdjust();
                    }}
                    aria-invalid={Boolean(rateParsed.error)}
                    className={`mt-2 min-h-[44px] w-full rounded-[6px] border bg-[#FFFFFF] px-3.5 text-[16px] tabular-nums text-[#111318] ${
                      rateParsed.error ? 'border-[#C93B3B]' : 'border-[#E3E6EC] focus:border-[#365CFF]'
                    }`}
                  />
                  <p className="mt-1.5 text-[12px] text-[#687080]">1 to 100</p>
                </div>

                <div>
                  <label
                    htmlFor="calc-sale"
                    className="block text-[14px] font-medium text-[#111318]"
                  >
                    Average sale ($)
                  </label>
                  <input
                    id="calc-sale"
                    type="number"
                    inputMode="decimal"
                    min={1}
                    max={1000000}
                    step={1}
                    value={avgSaleRaw}
                    onChange={(event) => {
                      setAvgSaleRaw(event.target.value);
                      noteCalculatorAdjust();
                    }}
                    aria-invalid={Boolean(saleParsed.error)}
                    className={`mt-2 min-h-[44px] w-full rounded-[6px] border bg-[#FFFFFF] px-3.5 text-[16px] tabular-nums text-[#111318] ${
                      saleParsed.error ? 'border-[#C93B3B]' : 'border-[#E3E6EC] focus:border-[#365CFF]'
                    }`}
                  />
                  <p className="mt-1.5 text-[12px] text-[#687080]">1 to 1,000,000</p>
                </div>
              </div>

              {hasCalcError ? (
                <div className="mt-6 rounded-[8px] border border-[#C93B3B] bg-[#FFFFFF] p-4">
                  <div className="flex items-start gap-2.5 text-[14px] text-[#C93B3B]">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    <div className="space-y-1">
                      {callsParsed.error && <p>{callsParsed.error}</p>}
                      {rateParsed.error && <p>{rateParsed.error}</p>}
                      {saleParsed.error && <p>{saleParsed.error}</p>}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="mt-6 border-t border-[#E3E6EC] pt-6">
                  <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <p className="text-[14px] text-[#687080]">Estimated missed revenue per month</p>
                      <p className="mt-1 font-[family-name:var(--font-display)] text-[36px] font-bold leading-[1.05] tracking-[-0.02em] tabular-nums text-[#111318] lg:text-[48px]">
                        {monthlyEstimate !== null ? formatUsd(Math.round(monthlyEstimate)) : '$0'} a month
                      </p>
                      <p className="mt-2 text-[14px] text-[#687080]">
                        An estimate that treats each missed call as a lead.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleUseEstimate}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#365CFF] px-5 text-[14px] font-medium text-[#FFFFFF] whitespace-nowrap transition-colors duration-150 hover:bg-[#294CE0]"
                    >
                      Use this estimate
                      <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          7. See what we can build (Concept Projects)
          ================================================================= */}
      <section className="border-t border-[#E3E6EC] bg-[#F7F8FA] py-[72px] text-[#111318] lg:py-[120px]">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-[family-name:var(--font-display)] text-[30px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#111318] lg:text-[44px]">
              See what we can build
            </h2>
            <Link
              to="/work"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#E3E6EC] bg-[#FFFFFF] px-5 text-[15px] font-medium text-[#111318] whitespace-nowrap transition-colors duration-150 hover:border-[#111318]"
            >
              See all work
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {CONCEPT_PROJECTS.map((project) => (
              <Link
                key={project.title}
                to={project.href}
                className="group flex flex-col overflow-hidden rounded-[12px] border border-[#E3E6EC] bg-[#FFFFFF] transition-colors duration-150 hover:border-[#365CFF]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#E3E6EC] bg-[#111318]">
                  <img
                    src={project.imageSrc}
                    alt={project.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-[13px] font-medium text-[#687080]">{project.label}</span>
                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-[22px] font-semibold leading-[1.2] text-[#111318]">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.6] text-[#687080]">{project.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          Gated Case Studies & Testimonials (OFF by default until real evidence is added)
          ================================================================= */}
      {SITE_FEATURE_FLAGS.showCaseStudies && VERIFIED_CASE_STUDIES.length > 0 && (
        <section className="border-t border-[#E3E6EC] bg-[#FFFFFF] py-[72px] text-[#111318] lg:py-[120px]">
          <div className="mx-auto max-w-[1200px] px-6">
            <h2 className="font-[family-name:var(--font-display)] text-[30px] font-semibold text-[#111318] lg:text-[44px]">
              Case studies
            </h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {VERIFIED_CASE_STUDIES.map((study) => (
                <article
                  key={`${study.client}-${study.title}`}
                  className="rounded-[12px] border border-[#E3E6EC] bg-[#F7F8FA] p-6"
                >
                  <p className="text-[13px] font-medium text-[#687080]">{study.client}</p>
                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-[22px] font-semibold text-[#111318]">
                    {study.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.6] text-[#505866]">{study.summary}</p>
                  <p className="mt-4 text-[14px] font-medium text-[#365CFF]">{study.result}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {SITE_FEATURE_FLAGS.showTestimonials && VERIFIED_TESTIMONIALS.length > 0 && (
        <section className="border-t border-[#E3E6EC] bg-[#F7F8FA] py-[72px] text-[#111318] lg:py-[120px]">
          <div className="mx-auto max-w-[1200px] px-6">
            <h2 className="font-[family-name:var(--font-display)] text-[30px] font-semibold text-[#111318] lg:text-[44px]">
              Client notes
            </h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {VERIFIED_TESTIMONIALS.map((note) => (
                <blockquote
                  key={`${note.author}-${note.business}`}
                  className="rounded-[12px] border border-[#E3E6EC] bg-[#FFFFFF] p-6"
                >
                  <p className="text-[16px] leading-[1.6] text-[#111318]">“{note.quote}”</p>
                  <footer className="mt-4 text-[14px] text-[#687080]">
                    {note.author} · {note.role}, {note.business}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* =================================================================
          8. How it works (fine cobalt 1px lines joining workflow steps)
          ================================================================= */}
      <section className="border-t border-[#E3E6EC] bg-[#FFFFFF] py-[72px] text-[#111318] lg:py-[120px]">
        <div className="mx-auto max-w-[1200px] px-6">
          <h2 className="font-[family-name:var(--font-display)] text-[30px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#111318] lg:text-[44px]">
            How it works
          </h2>

          <ol className="mt-10 grid gap-8 md:grid-cols-5 md:gap-0">
            {HOW_IT_WORKS.map((item, index) => (
              <li key={item.step} className="relative flex flex-col md:pr-6">
                <div className="flex items-center">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#365CFF] bg-[#FFFFFF] text-[14px] font-medium tabular-nums text-[#365CFF]">
                    {item.step}
                  </span>
                  {index < HOW_IT_WORKS.length - 1 && (
                    <span
                      className="ml-3 hidden h-px flex-1 bg-[#365CFF] md:block"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <h3 className="mt-4 font-[family-name:var(--font-display)] text-[20px] font-semibold text-[#111318]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[15px] leading-[1.55] text-[#687080]">{item.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* =================================================================
          9. Founder
          ================================================================= */}
      <section className="border-t border-[#E3E6EC] bg-[#F7F8FA] py-[72px] text-[#111318] lg:py-[120px]">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-[12px] border border-[#2A2E37] bg-[#111318] p-4">
                <img
                  src="/assets/aistudio/David_Jason_6d311b3b.png"
                  alt="David Jason, founder of DYNAMIC."
                  loading="lazy"
                  className="aspect-[4/3] w-full rounded-[8px] object-cover object-top"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <h2 className="font-[family-name:var(--font-display)] text-[30px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#111318] lg:text-[44px]">
                David Jason, founder
              </h2>
              <p className="mt-4 max-w-[54ch] text-[16px] leading-[1.6] text-[#111318] lg:text-[17px]">
                I help founders and small teams put AI and automation to work.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px] text-[#687080]">
                <span>Based in Abuja, working remotely worldwide</span>
                <span aria-hidden="true">·</span>
                <span>Replies within 24 hours</span>
              </div>
              <div className="mt-7">
                <Link
                  to="/about"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#E3E6EC] bg-[#FFFFFF] px-6 text-[15px] font-medium text-[#111318] whitespace-nowrap transition-colors duration-150 hover:border-[#111318]"
                >
                  About David
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          10. Pricing summary
          ================================================================= */}
      <section className="border-t border-[#E3E6EC] bg-[#FFFFFF] py-[72px] text-[#111318] lg:py-[120px]">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-[family-name:var(--font-display)] text-[30px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#111318] lg:text-[44px]">
              Pricing summary
            </h2>
            <Link
              to="/pricing"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#E3E6EC] bg-[#FFFFFF] px-5 text-[15px] font-medium text-[#111318] whitespace-nowrap transition-colors duration-150 hover:border-[#111318]"
            >
              See pricing details
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PRICING_TIERS.map((tier) => (
              <div
                key={tier.name}
                className="flex flex-col rounded-[12px] border border-[#E3E6EC] bg-[#F7F8FA] p-6"
              >
                <h3 className="font-[family-name:var(--font-display)] text-[20px] font-semibold text-[#111318]">
                  {tier.name}
                </h3>
                <p className="mt-2 text-[22px] font-semibold tabular-nums text-[#111318]">
                  {tier.price}
                </p>
                <p className="mt-3 text-[14px] leading-[1.55] text-[#687080]">{tier.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          11. FAQs
          ================================================================= */}
      <section className="border-t border-[#E3E6EC] bg-[#F7F8FA] py-[72px] text-[#111318] lg:py-[120px]">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-[family-name:var(--font-display)] text-[30px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#111318] lg:text-[44px]">
                FAQs
              </h2>
            </div>

            <div className="divide-y divide-[#E3E6EC] rounded-[12px] border border-[#E3E6EC] bg-[#FFFFFF] lg:col-span-8">
              {FAQS.map((item, index) => {
                const isOpen = openFaqIndex === index;
                const panelId = `${faqIdPrefix}-faq-${index}`;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenFaqIndex((current) => (current === index ? null : index))}
                      className="flex min-h-[60px] w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors duration-150 hover:bg-[#F7F8FA]"
                    >
                      <span className="font-[family-name:var(--font-display)] text-[18px] font-semibold text-[#111318] lg:text-[20px]">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#687080] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div id={panelId} className="px-6 pb-6 text-[16px] leading-[1.6] text-[#687080]">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
