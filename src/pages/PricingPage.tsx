import { useMemo, useState } from 'react';
import { ArrowRight, ChevronDown, RotateCcw } from 'lucide-react';
import {
  COMPARISON_ROWS,
  PRICING_FAQS,
  PRICING_GUARANTEE,
  PRICING_PLANS,
  formatPlanPrice,
  getAvailableCurrencies,
  recommendPlan,
  type CurrencyCode,
  type NeedFirstAnswer,
  type SupportAnswer,
  type VolumeAnswer,
} from '../data/pricingConfig';
import { Link } from '../lib/router';
import { AUDIT_HREF } from '../lib/siteConfig';
import { trackEvent } from '../lib/analytics';

export function PricingPage() {
  const availableCurrencies = useMemo(() => getAvailableCurrencies(), []);
  const [currency, setCurrency] = useState<CurrencyCode>('USD');

  const [needFirst, setNeedFirst] = useState<NeedFirstAnswer | null>(null);
  const [volume, setVolume] = useState<VolumeAnswer | null>(null);
  const [continuingSupport, setContinuingSupport] = useState<SupportAnswer | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const activeCurrency: CurrencyCode = availableCurrencies.includes(currency) ? currency : 'USD';
  const showCurrencyToggle = availableCurrencies.length > 1;

  const recommendation = useMemo(
    () => recommendPlan(needFirst, volume, continuingSupport),
    [needFirst, volume, continuingSupport]
  );

  const recommendedPlan = recommendation
    ? PRICING_PLANS.find((plan) => plan.id === recommendation.planId) || null
    : null;

  const handleResetPicker = () => {
    setNeedFirst(null);
    setVolume(null);
    setContinuingSupport(null);
  };

  return (
    <>
      {/* Night hero */}
      <section className="bg-[#111318] pt-32 pb-[72px] text-[#FFFFFF] lg:pt-44 lg:pb-[96px]">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h1 className="max-w-[14ch] font-[family-name:var(--font-display)] text-[40px] font-bold leading-[1.0] tracking-[-0.03em] text-[#FFFFFF] lg:text-[60px] xl:text-[72px]">
                Start with one problem
              </h1>
              <p className="mt-6 max-w-[54ch] text-[16px] leading-[1.6] text-[#A9B0BD] lg:text-[17px]">
                Clear starting prices for the four ways most businesses begin. Every scope is agreed in writing before work starts.
              </p>

              {showCurrencyToggle && (
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <span className="text-[13px] text-[#A9B0BD]">Select currency:</span>
                  <div
                    className="inline-flex w-fit items-center rounded-full border border-[#2A2E37] bg-[#161920] p-1"
                    role="group"
                    aria-label="Choose currency"
                  >
                    {availableCurrencies.map((code) => {
                      const selected = activeCurrency === code;
                      return (
                        <button
                          key={code}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => setCurrency(code)}
                          className={`min-h-[38px] rounded-full px-4 text-[13px] font-medium transition-colors duration-150 ${
                            selected
                              ? 'bg-[#365CFF] text-[#FFFFFF]'
                              : 'text-[#A9B0BD] hover:text-[#FFFFFF]'
                          }`}
                        >
                          {code}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-[16px] border border-[#2A2E37] bg-[#161920] shadow-2xl">
                <img
                  src="/images/pricing-workspace-clarity.jpg"
                  alt="Executive studio workspace in soft morning light with an open planner and tablet."
                  className="aspect-[16/11] w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                  referrerPolicy="no-referrer"
                  loading="eager"
                />
                <div className="border-t border-[#2A2E37] bg-[#111318]/90 px-4 py-3 backdrop-blur-sm">
                  <p className="text-[13px] text-[#A9B0BD]">
                    Fixed scopes, zero surprises. Every tier includes dedicated engineering.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-8 border-t border-[#2A2E37] pt-5 text-[15px] text-[#E3E6EC]">
            {showCurrencyToggle && activeCurrency !== 'USD'
              ? 'Converted prices are approximate. Invoices can be issued in USD, GBP or EUR.'
              : 'Prices shown in USD. Invoices can be issued in USD, GBP or EUR.'}
          </p>
        </div>
      </section>

      {/* Four plans */}
      <section className="bg-[#F7F8FA] py-[72px] text-[#111318] lg:py-[104px]">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PRICING_PLANS.map((plan) => {
              const formatted = formatPlanPrice(plan, activeCurrency);
              const isHighlight = plan.id === 'free-audit';
              return (
                <article
                  key={plan.id}
                  className={`flex flex-col justify-between rounded-[12px] border p-6 ${
                    isHighlight
                      ? 'border-[#365CFF] bg-[#FFFFFF]'
                      : 'border-[#E3E6EC] bg-[#FFFFFF]'
                  }`}
                >
                  <div>
                    <h2 className="font-[family-name:var(--font-display)] text-[22px] font-semibold leading-[1.2] text-[#111318]">
                      {plan.name}
                    </h2>

                    <div className="mt-4">
                      <p className="font-[family-name:var(--font-display)] text-[32px] font-bold leading-[1.05] tabular-nums text-[#111318]">
                        {formatted.text}
                      </p>
                      {formatted.isApproximate && (
                        <p className="mt-1 text-[13px] text-[#687080]">approximate</p>
                      )}
                    </div>

                    <dl className="mt-6 space-y-4 border-t border-[#E3E6EC] pt-5 text-[15px] leading-[1.55]">
                      <div>
                        <dt className="font-semibold text-[#111318]">For</dt>
                        <dd className="mt-1 text-[#505866]">{plan.bestFor}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-[#111318]">Includes</dt>
                        <dd className="mt-1 text-[#505866]">{plan.includes}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-[#111318]">Excludes</dt>
                        <dd className="mt-1 text-[#687080]">{plan.excludes}</dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-6 pt-2">
                    <Link
                      to={AUDIT_HREF}
                      onClick={() => trackEvent('audit_click', { placement: 'pricing_card' })}
                      className={`inline-flex min-h-[44px] w-full items-center justify-center rounded-full px-5 text-[14px] font-medium whitespace-nowrap transition-colors duration-150 ${
                        isHighlight
                          ? 'bg-[#365CFF] text-[#FFFFFF] hover:bg-[#294CE0]'
                          : 'border border-[#E3E6EC] bg-[#F7F8FA] text-[#111318] hover:border-[#111318]'
                      }`}
                    >
                      {plan.ctaLabel}
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          {/* All other services + exact guarantee line */}
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-[12px] border border-[#E3E6EC] bg-[#FFFFFF] p-6">
              <h3 className="font-[family-name:var(--font-display)] text-[20px] font-semibold text-[#111318]">
                All other services
              </h3>
              <p className="mt-2 text-[16px] leading-[1.6] text-[#505866]">
                Quoted after audit. Browse every service across sales, support, operations, content, build and safety.
              </p>
              <Link
                to="/services"
                className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-medium text-[#365CFF] transition-colors duration-150 hover:text-[#111318]"
              >
                View all services
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>

            <div className="rounded-[12px] border border-[#2A2E37] bg-[#111318] p-6 text-[#FFFFFF]">
              <p className="text-[17px] font-medium leading-[1.55] text-[#FFFFFF]">
                {PRICING_GUARANTEE}
              </p>
              <Link
                to={AUDIT_HREF}
                onClick={() => trackEvent('audit_click', { placement: 'pricing_guarantee' })}
                className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-medium text-[#FFB547] transition-colors duration-150 hover:text-[#FFFFFF]"
              >
                Book your free 30-minute audit
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison table */}
      <section className="border-t border-[#E3E6EC] bg-[#FFFFFF] py-[72px] text-[#111318] lg:py-[104px]">
        <div className="mx-auto max-w-[1200px] px-6">
          <h2 className="font-[family-name:var(--font-display)] text-[30px] font-semibold leading-[1.08] tracking-[-0.02em] text-[#111318] lg:text-[44px]">
            Compare the four plans
          </h2>

          <div className="mt-8 overflow-x-auto rounded-[12px] border border-[#E3E6EC]">
            <table className="w-full min-w-[720px] border-collapse text-left text-[15px]">
              <thead className="bg-[#F7F8FA]">
                <tr className="border-b border-[#E3E6EC]">
                  <th className="px-5 py-4 font-semibold text-[#111318]">Detail</th>
                  {PRICING_PLANS.map((plan) => {
                    const formatted = formatPlanPrice(plan, activeCurrency);
                    return (
                      <th key={plan.id} className="px-5 py-4 font-semibold text-[#111318]">
                        <div>{plan.name}</div>
                        <div className="mt-0.5 text-[13px] font-normal tabular-nums text-[#687080]">
                          {formatted.text}
                          {formatted.isApproximate ? ' (approximate)' : ''}
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E3E6EC] bg-[#FFFFFF]">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.label}>
                    <th scope="row" className="px-5 py-4 font-medium text-[#111318]">
                      {row.label}
                    </th>
                    {PRICING_PLANS.map((plan) => (
                      <td key={plan.id} className="px-5 py-4 text-[#505866]">
                        {row.values[plan.id]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Three-question picker */}
      <section className="border-t border-[#E3E6EC] bg-[#F7F8FA] py-[72px] text-[#111318] lg:py-[104px]">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <h2 className="font-[family-name:var(--font-display)] text-[30px] font-semibold leading-[1.08] tracking-[-0.02em] text-[#111318] lg:text-[44px]">
                Which plan fits best?
              </h2>
              <p className="mt-3 max-w-[54ch] text-[16px] leading-[1.6] text-[#687080]">
                Answer three short questions to see a plain recommendation.
              </p>

              <div className="mt-8 space-y-6 rounded-[12px] border border-[#E3E6EC] bg-[#FFFFFF] p-6 sm:p-8">
                {/* Question 1 */}
                <fieldset>
                  <legend className="text-[16px] font-semibold text-[#111318]">
                    1. What do you need first?
                  </legend>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {[
                      { id: 'one-task' as const, label: 'One task automated' },
                      { id: 'website-store' as const, label: 'A website or store' },
                      { id: 'ongoing-help' as const, label: 'Ongoing help' },
                      { id: 'not-sure' as const, label: 'Not sure' },
                    ].map((option) => (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={needFirst === option.id}
                        onClick={() => setNeedFirst(option.id)}
                        className={`min-h-[44px] rounded-full border px-4 text-[14px] font-medium transition-colors duration-150 ${
                          needFirst === option.id
                            ? 'border-[#365CFF] bg-[#365CFF] text-[#FFFFFF]'
                            : 'border-[#E3E6EC] bg-[#F7F8FA] text-[#111318] hover:border-[#111318]'
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </fieldset>

                {/* Question 2 */}
                <fieldset className="border-t border-[#E3E6EC] pt-6">
                  <legend className="text-[16px] font-semibold text-[#111318]">
                    2. How many tasks or pages?
                  </legend>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {[
                      { id: 'one' as const, label: 'One' },
                      { id: 'a-few' as const, label: 'A few' },
                      { id: 'many' as const, label: 'Many' },
                    ].map((option) => (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={volume === option.id}
                        onClick={() => setVolume(option.id)}
                        className={`min-h-[44px] rounded-full border px-4 text-[14px] font-medium transition-colors duration-150 ${
                          volume === option.id
                            ? 'border-[#365CFF] bg-[#365CFF] text-[#FFFFFF]'
                            : 'border-[#E3E6EC] bg-[#F7F8FA] text-[#111318] hover:border-[#111318]'
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </fieldset>

                {/* Question 3 */}
                <fieldset className="border-t border-[#E3E6EC] pt-6">
                  <legend className="text-[16px] font-semibold text-[#111318]">
                    3. Do you want continuing support?
                  </legend>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {[
                      { id: 'yes' as const, label: 'Yes' },
                      { id: 'no' as const, label: 'No' },
                    ].map((option) => (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={continuingSupport === option.id}
                        onClick={() => setContinuingSupport(option.id)}
                        className={`min-h-[44px] rounded-full border px-4 text-[14px] font-medium transition-colors duration-150 ${
                          continuingSupport === option.id
                            ? 'border-[#365CFF] bg-[#365CFF] text-[#FFFFFF]'
                            : 'border-[#E3E6EC] bg-[#F7F8FA] text-[#111318] hover:border-[#111318]'
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </fieldset>

                {(needFirst || volume || continuingSupport) && (
                  <div className="border-t border-[#E3E6EC] pt-5">
                    <button
                      type="button"
                      onClick={handleResetPicker}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#E3E6EC] px-4 text-[14px] font-medium text-[#111318] transition-colors duration-150 hover:border-[#111318]"
                    >
                      <RotateCcw className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                      Reset answers
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Recommendation panel */}
            <div className="lg:col-span-5 lg:mt-24">
              <div
                className="rounded-[12px] border border-[#2A2E37] bg-[#111318] p-6 text-[#FFFFFF] sm:p-8"
                aria-live="polite"
              >
                {recommendedPlan && recommendation ? (
                  <>
                    <p className="text-[13px] font-medium text-[#FFB547]">Recommended starting point</p>
                    <h3 className="mt-2 font-[family-name:var(--font-display)] text-[28px] font-bold leading-[1.1] text-[#FFFFFF]">
                      {recommendedPlan.name}
                    </h3>
                    <p className="mt-2 text-[18px] font-semibold tabular-nums text-[#E3E6EC]">
                      {(() => {
                        const formatted = formatPlanPrice(recommendedPlan, activeCurrency);
                        return `${formatted.text}${formatted.isApproximate ? ' (approximate)' : ''}`;
                      })()}
                    </p>
                    <p className="mt-4 text-[16px] leading-[1.6] text-[#A9B0BD]">
                      {recommendation.reason}
                    </p>
                    <Link
                      to={AUDIT_HREF}
                      onClick={() => trackEvent('audit_click', { placement: 'pricing_picker' })}
                      className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#365CFF] px-6 text-[15px] font-medium text-[#FFFFFF] transition-colors duration-150 hover:bg-[#294CE0]"
                    >
                      Book a free AI audit
                      <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                    </Link>
                  </>
                ) : (
                  <>
                    <p className="text-[13px] font-medium text-[#A9B0BD]">Recommendation</p>
                    <h3 className="mt-2 font-[family-name:var(--font-display)] text-[24px] font-semibold leading-[1.2] text-[#FFFFFF]">
                      Answer all three questions
                    </h3>
                    <p className="mt-3 text-[16px] leading-[1.6] text-[#A9B0BD]">
                      Your recommendation and the reason for it will appear here immediately. If you are unsure, pick “Not sure” and start with the Free AI audit.
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing FAQs */}
      <section className="border-t border-[#E3E6EC] bg-[#FFFFFF] py-[72px] text-[#111318] lg:py-[104px]">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-[family-name:var(--font-display)] text-[30px] font-semibold leading-[1.08] tracking-[-0.02em] text-[#111318] lg:text-[44px]">
                Pricing questions
              </h2>
              <p className="mt-4 max-w-[42ch] text-[16px] leading-[1.6] text-[#687080]">
                {PRICING_GUARANTEE}
              </p>
            </div>

            <div className="divide-y divide-[#E3E6EC] rounded-[12px] border border-[#E3E6EC] bg-[#F7F8FA] lg:col-span-7">
              {PRICING_FAQS.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                      className="flex min-h-[56px] w-full items-center justify-between gap-4 px-6 py-4 text-left text-[17px] font-semibold text-[#111318] transition-colors duration-150 hover:bg-[#FFFFFF]"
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
