import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  PhoneCall,
} from 'lucide-react';
import type { ServiceDetailContent } from '../data/serviceDetails';
import { Link } from '../lib/router';
import { AUDIT_HREF } from '../lib/siteConfig';
import { trackEvent } from '../lib/analytics';

export function ServiceDetailPage({ detail }: { detail: ServiceDetailContent }) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <>
      {/* Night hero: outcome headline + audit CTA (+ live demo link on AI receptionist) */}
      <section className="bg-[#111318] pt-32 pb-[72px] text-[#FFFFFF] lg:pt-44 lg:pb-[104px]">
        <div className="mx-auto max-w-[1200px] px-6">
          <Link
            to="/services"
            className="inline-flex min-h-[44px] items-center gap-2 text-[14px] font-medium text-[#A9B0BD] transition-colors duration-150 hover:text-[#FFFFFF]"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            All services
          </Link>

          <h1 className="mt-4 max-w-[16ch] font-[family-name:var(--font-display)] text-[40px] font-bold leading-[1.0] tracking-[-0.03em] text-[#FFFFFF] lg:text-[72px]">
            {detail.outcomeHeadline}
          </h1>

          <p className="mt-6 max-w-[60ch] text-[16px] leading-[1.6] text-[#A9B0BD] lg:text-[17px]">
            {detail.heroSummary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to={AUDIT_HREF}
              onClick={() => trackEvent('audit_click', { placement: 'service_detail_hero' })}
              className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#365CFF] px-6 text-[15px] font-medium text-[#FFFFFF] whitespace-nowrap transition-colors duration-150 hover:bg-[#294CE0]"
            >
              Book a free AI audit
            </Link>

            {detail.liveDemoHref && (
              <Link
                to={detail.liveDemoHref}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#2A2E37] px-6 text-[15px] font-medium text-[#FFFFFF] whitespace-nowrap transition-colors duration-150 hover:border-[#A9B0BD]"
              >
                <PhoneCall className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                Try the live demo
              </Link>
            )}
          </div>

          <p className="mt-4 text-[14px] text-[#A9B0BD]">
            {detail.serviceLabel} · Quoted after audit · Written plan within 24 hours
          </p>
        </div>
      </section>

      {/* Problem & "A night without you" timeline (labeled Example) */}
      <section className="bg-[#161920] py-[72px] text-[#FFFFFF] lg:py-[104px]">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <h2 className="font-[family-name:var(--font-display)] text-[30px] font-semibold leading-[1.08] tracking-[-0.02em] text-[#FFFFFF] lg:text-[44px]">
                {detail.problemTitle}
              </h2>
              <p className="mt-4 max-w-[46ch] text-[16px] leading-[1.6] text-[#A9B0BD] lg:text-[17px]">
                {detail.problemBody}
              </p>
            </div>

            <div className="rounded-[12px] border border-[#2A2E37] bg-[#111318] p-6 sm:p-8 lg:col-span-7">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#2A2E37] pb-4">
                <h3 className="font-[family-name:var(--font-display)] text-[20px] font-semibold leading-[1.2] text-[#FFFFFF] lg:text-[24px]">
                  A night without you
                </h3>
                <span className="text-[13px] font-medium text-[#FFB547]">Example</span>
              </div>
              <p className="mt-3 text-[15px] leading-[1.5] text-[#A9B0BD]">
                {detail.timelineIntro}
              </p>

              <ol className="mt-6 space-y-0">
                {detail.timeline.map((event, index) => (
                  <li key={`${event.time}-${event.title}`} className="relative flex gap-4 pb-6 last:pb-0">
                    {index < detail.timeline.length - 1 && (
                      <span
                        className="absolute left-[5px] top-4 h-full w-[1px] bg-[#365CFF]"
                        aria-hidden="true"
                      />
                    )}
                    <span
                      className="relative mt-2 h-[11px] w-[11px] shrink-0 rounded-full border border-[#365CFF] bg-[#111318]"
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <span className="text-[13px] font-medium tabular-nums text-[#FFB547]">
                          {event.time}
                        </span>
                        <span className="text-[16px] font-semibold text-[#FFFFFF]">
                          {event.title}
                        </span>
                      </div>
                      <p className="mt-1 text-[15px] leading-[1.55] text-[#A9B0BD]">
                        {event.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Workflow steps (fine cobalt lines) */}
      <section className="border-b border-[#E3E6EC] bg-[#F7F8FA] py-[72px] text-[#111318] lg:py-[104px]">
        <div className="mx-auto max-w-[1200px] px-6">
          <h2 className="font-[family-name:var(--font-display)] text-[30px] font-semibold leading-[1.08] tracking-[-0.02em] text-[#111318] lg:text-[44px]">
            Workflow
          </h2>
          <p className="mt-3 max-w-[58ch] text-[16px] leading-[1.6] text-[#687080] lg:text-[17px]">
            Four plain steps from first setup to day-to-day running.
          </p>

          <div className="mt-10 flex flex-col gap-3 lg:flex-row lg:items-stretch lg:gap-0">
            {detail.workflow.map((step, index) => (
              <div key={step.name} className="flex flex-col lg:flex-1 lg:flex-row lg:items-center">
                <div className="flex h-full flex-col rounded-[12px] border border-[#E3E6EC] bg-[#FFFFFF] p-6 lg:w-full">
                  <span className="text-[13px] font-medium tabular-nums text-[#365CFF]">
                    {index + 1}
                  </span>
                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-[20px] font-semibold leading-[1.2] text-[#111318]">
                    {step.name}
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.6] text-[#505866]">
                    {step.description}
                  </p>
                </div>
                {index < detail.workflow.length - 1 && (
                  <div
                    className="ml-7 h-4 w-[1px] bg-[#365CFF] lg:ml-0 lg:h-[1px] lg:w-8 lg:shrink-0"
                    aria-hidden="true"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What you get / What we need from you / Typical tools */}
      <section className="bg-[#FFFFFF] py-[72px] text-[#111318] lg:py-[104px]">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-[12px] border border-[#E3E6EC] bg-[#F7F8FA] p-6 sm:p-8">
              <h2 className="font-[family-name:var(--font-display)] text-[24px] font-semibold leading-[1.2] text-[#111318]">
                What you get
              </h2>
              <ul className="mt-5 space-y-3.5">
                {detail.whatYouGet.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[16px] leading-[1.5] text-[#111318]">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[#1F8A5B]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[12px] border border-[#E3E6EC] bg-[#F7F8FA] p-6 sm:p-8">
              <h2 className="font-[family-name:var(--font-display)] text-[24px] font-semibold leading-[1.2] text-[#111318]">
                What we need from you
              </h2>
              <ul className="mt-5 space-y-3.5">
                {detail.whatWeNeed.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[16px] leading-[1.5] text-[#111318]">
                    <span
                      className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#365CFF]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 rounded-[12px] border border-[#E3E6EC] bg-[#FFFFFF] p-6 sm:p-8">
            <h2 className="font-[family-name:var(--font-display)] text-[24px] font-semibold leading-[1.2] text-[#111318]">
              Typical tools
            </h2>
            <p className="mt-2 max-w-[66ch] text-[15px] leading-[1.6] text-[#687080]">
              {detail.typicalToolsNote}
            </p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {detail.typicalTools.map((tool) => (
                <li
                  key={tool}
                  className="rounded-[6px] border border-[#E3E6EC] bg-[#F7F8FA] px-4 py-3 text-[15px] leading-[1.45] text-[#111318]"
                >
                  {tool}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Three FAQs + booking button */}
      <section className="border-t border-[#E3E6EC] bg-[#F7F8FA] py-[72px] text-[#111318] lg:py-[104px]">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-[family-name:var(--font-display)] text-[30px] font-semibold leading-[1.08] tracking-[-0.02em] text-[#111318] lg:text-[44px]">
                Common questions
              </h2>
              <p className="mt-4 max-w-[42ch] text-[16px] leading-[1.6] text-[#687080]">
                Clear answers before we talk. Pricing is confirmed after your free 30-minute audit.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  to={AUDIT_HREF}
                  onClick={() => trackEvent('audit_click', { placement: 'service_detail_bottom' })}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#365CFF] px-6 text-[15px] font-medium text-[#FFFFFF] whitespace-nowrap transition-colors duration-150 hover:bg-[#294CE0]"
                >
                  Book a free AI audit
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </Link>
                {detail.liveDemoHref && (
                  <Link
                    to={detail.liveDemoHref}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#E3E6EC] bg-[#FFFFFF] px-5 text-[15px] font-medium text-[#111318] whitespace-nowrap transition-colors duration-150 hover:border-[#111318]"
                  >
                    Try the live demo
                  </Link>
                )}
              </div>
            </div>

            <div className="divide-y divide-[#E3E6EC] rounded-[12px] border border-[#E3E6EC] bg-[#FFFFFF] lg:col-span-7">
              {detail.faqs.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                      className="flex min-h-[56px] w-full items-center justify-between gap-4 px-6 py-4 text-left text-[17px] font-semibold text-[#111318] transition-colors duration-150 hover:bg-[#F7F8FA]"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#687080] transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-[16px] leading-[1.6] text-[#505866]">
                        {faq.answer}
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
