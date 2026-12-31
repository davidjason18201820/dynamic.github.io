import { PhoneMissed } from 'lucide-react';
import { Link } from '../lib/router';

export function NotFoundPage() {
  return (
    <section className="flex min-h-[70vh] items-center bg-[#111318] pt-32 pb-[72px] text-[#FFFFFF] lg:pt-40 lg:pb-[120px]">
      <div className="mx-auto w-full max-w-[1200px] px-6">
        <div className="max-w-[600px] rounded-[12px] border border-[#2A2E37] bg-[#161920] p-8 sm:p-10">
          <div className="flex items-center justify-between gap-4 border-b border-[#2A2E37] pb-5">
            <div className="flex items-center gap-3 text-[15px] text-[#A9B0BD]">
              <PhoneMissed className="h-5 w-5 text-[#FFB547]" strokeWidth={1.5} aria-hidden="true" />
              <span>Reception desk · 404</span>
            </div>
            <span className="h-2.5 w-2.5 rounded-full bg-[#FFB547]" aria-hidden="true" />
          </div>

          <h1 className="mt-6 font-[family-name:var(--font-display)] text-[30px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#FFFFFF] lg:text-[40px]">
            Sorry, this page isn’t here. Can I take you to Services?
          </h1>

          <p className="mt-4 max-w-[48ch] text-[16px] leading-[1.6] text-[#A9B0BD]">
            The address may have moved or been mistyped. Use either button below to get back on
            track.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/services"
              className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#365CFF] px-6 text-[15px] font-medium text-[#FFFFFF] whitespace-nowrap transition-colors duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#294CE0]"
            >
              View services
            </Link>

            <Link
              to="/"
              className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#2A2E37] px-6 text-[15px] font-medium text-[#FFFFFF] whitespace-nowrap transition-colors duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#A9B0BD]"
            >
              Go home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
