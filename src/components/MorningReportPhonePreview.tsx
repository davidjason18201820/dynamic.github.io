import { AlertCircle, ArrowRight, CheckCircle2, Sparkles, Sun } from 'lucide-react';
import { Link } from '../lib/router';

export function MorningReportPhonePreview() {
  return (
    <section className="border-t border-[#E3E6EC] bg-[#FFFFFF] py-[72px] text-[#111318] lg:py-[120px]">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial intro */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2 text-[14px] text-[#687080]">
              <Sun className="h-4 w-4 text-[#111318]" strokeWidth={1.5} aria-hidden="true" />
              <span className="tabular-nums">7:00 AM briefing</span>
              <span aria-hidden="true">·</span>
              <span>Sample preview</span>
            </div>

            <h2 className="mt-3 max-w-[18ch] font-[family-name:var(--font-display)] text-[30px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#111318] lg:text-[44px]">
              One calm morning report on your phone
            </h2>

            <p className="mt-4 max-w-[50ch] text-[16px] leading-[1.6] text-[#687080] lg:text-[17px]">
              Instead of checking voicemail, email, chat and spreadsheets before coffee, you open one short summary every morning showing what needs your decision.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                to="/work/weekly-ai-report"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#E3E6EC] bg-[#F7F8FA] px-6 text-[15px] font-medium text-[#111318] whitespace-nowrap transition-colors duration-150 hover:border-[#111318]"
              >
                See the concept project
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Phone frame preview (marked Sample) */}
          <div className="lg:col-span-6">
            <div
              className="mx-auto w-full max-w-[340px] rounded-[34px] border border-[#2A2E37] bg-[#111318] p-3 text-[#FFFFFF]"
              aria-label="Sample 7:00 AM morning report preview on a phone"
            >
              {/* Notch & status bar */}
              <div className="flex items-center justify-between px-4 pt-1 pb-3 text-[11px] text-[#A9B0BD]">
                <span className="tabular-nums font-medium text-[#FFFFFF]">7:00</span>
                <span className="h-4 w-20 rounded-full bg-[#090B0E]" aria-hidden="true" />
                <span className="font-medium text-[#FFB547]">Sample</span>
              </div>

              {/* Screen */}
              <div className="space-y-3 rounded-[24px] border border-[#2A2E37] bg-[#161920] p-4">
                <div className="border-b border-[#2A2E37] pb-3">
                  <p className="font-[family-name:var(--font-display)] text-[17px] font-semibold text-[#FFFFFF]">
                    Morning report
                  </p>
                  <p className="mt-0.5 text-[12px] text-[#A9B0BD]">
                    Overnight summary · Sample data
                  </p>
                </div>

                {/* Needs you */}
                <div className="rounded-[10px] border border-[#FFB547]/40 bg-[#111318] p-3">
                  <div className="flex items-center gap-2 text-[12px] font-semibold text-[#FFB547]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span>Needs you</span>
                  </div>
                  <p className="mt-1.5 text-[13px] leading-[1.45] text-[#E3E6EC]">
                    1 urgent callback flagged for 8:30 AM and 1 quote awaiting your approval.
                  </p>
                </div>

                {/* What happened */}
                <div className="rounded-[10px] border border-[#2A2E37] bg-[#111318] p-3">
                  <div className="flex items-center gap-2 text-[12px] font-semibold text-[#FFFFFF]">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#1F8A5B]" strokeWidth={1.75} aria-hidden="true" />
                    <span>What happened</span>
                  </div>
                  <ul className="mt-1.5 space-y-1 text-[13px] leading-[1.45] text-[#A9B0BD]">
                    <li className="tabular-nums">4 calls answered · 2 bookings saved</li>
                    <li className="tabular-nums">3 web enquiries replied overnight</li>
                  </ul>
                </div>

                {/* Opportunity */}
                <div className="rounded-[10px] border border-[#365CFF]/40 bg-[#111318] p-3">
                  <div className="flex items-center gap-2 text-[12px] font-semibold text-[#8EA4FF]">
                    <Sparkles className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span>Opportunity</span>
                  </div>
                  <p className="mt-1.5 text-[13px] leading-[1.45] text-[#E3E6EC]">
                    Parking details were asked 5 times. Adding one line to your FAQ should save repeat chats.
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-4 text-center text-[13px] text-[#687080]">
              Sample report · Invented figures to show layout only.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
