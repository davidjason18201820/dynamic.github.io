import { Check, CheckCircle2, FileText, Mail, MessageSquare, PhoneCall } from 'lucide-react';
import type { ConceptProjectSlug } from '../data/conceptProjects';

function BrowserFrame({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-[12px] border border-[#2A2E37] bg-[#111318] text-[#FFFFFF]">
      <div className="flex items-center justify-between gap-3 border-b border-[#2A2E37] bg-[#161920] px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#2A2E37]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#2A2E37]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#2A2E37]" />
        </div>
        <span className="truncate text-[12px] text-[#A9B0BD]">{title}</span>
        <span className="shrink-0 text-[11px] font-medium text-[#FFB547]">Sample data</span>
      </div>
      <div className="p-5 sm:p-6">{children}</div>
    </div>
  );
}

function PhoneFrame({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[320px] overflow-hidden rounded-[24px] border border-[#2A2E37] bg-[#111318] text-[#FFFFFF]">
      <div className="flex items-center justify-between border-b border-[#2A2E37] bg-[#161920] px-4 py-3">
        <span className="truncate text-[12px] font-medium text-[#FFFFFF]">{title}</span>
        <span className="shrink-0 text-[11px] font-medium text-[#FFB547]">Sample</span>
      </div>
      <div className="p-4">{children}</div>
    </div>
  );
}

export function SampleScreenFrame({ slug }: { slug: ConceptProjectSlug }) {
  switch (slug) {
    case 'clinic-call-agent':
      return (
        <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <PhoneFrame title="Call transcript">
              <div className="space-y-3 text-[13px] leading-[1.5]">
                <div className="flex items-center gap-2 text-[#A9B0BD]">
                  <PhoneCall className="h-4 w-4 text-[#FFB547]" strokeWidth={1.5} aria-hidden="true" />
                  <span>7:42 PM · Sample call</span>
                </div>
                <div className="rounded-[8px] border border-[#2A2E37] bg-[#161920] p-3 text-[#E3E6EC]">
                  “Hello, this is the AI receptionist for Harbour Clinic (sample). How can I help?”
                </div>
                <div className="ml-4 rounded-[8px] border border-[#365CFF] bg-[#161920] p-3 text-[#FFFFFF]">
                  “Hi, I’d like a routine check-up tomorrow morning.”
                </div>
                <div className="rounded-[8px] border border-[#2A2E37] bg-[#161920] p-3 text-[#E3E6EC]">
                  “I have 10:00 AM open tomorrow. Shall I reserve that and leave a note for reception?”
                </div>
              </div>
            </PhoneFrame>
          </div>
          <div className="lg:col-span-7">
            <BrowserFrame title="booking-calendar.example">
              <p className="text-[14px] font-medium text-[#FFFFFF]">Morning desk calendar (sample entries)</p>
              <div className="mt-4 divide-y divide-[#2A2E37] rounded-[8px] border border-[#2A2E37] bg-[#161920] text-[14px]">
                <div className="flex items-center justify-between gap-4 px-4 py-3">
                  <div>
                    <p className="font-medium text-[#FFFFFF]">09:30 AM · Routine check-up</p>
                    <p className="text-[13px] text-[#A9B0BD]">Booked earlier · Sample Patient A</p>
                  </div>
                  <span className="text-[12px] text-[#A9B0BD]">Confirmed</span>
                </div>
                <div className="flex items-center justify-between gap-4 bg-[#111318] px-4 py-3">
                  <div>
                    <p className="font-medium text-[#FFFFFF]">10:00 AM · Routine check-up</p>
                    <p className="text-[13px] text-[#A9B0BD]">Added from 7:42 PM call · Sample Patient B</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[12px] text-[#3ECF8E]">
                    <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                    New booking
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4 px-4 py-3">
                  <div>
                    <p className="font-medium text-[#FFFFFF]">Callback note · Urgent enquiry</p>
                    <p className="text-[13px] text-[#A9B0BD]">Flagged for reception · No medical advice given</p>
                  </div>
                  <span className="text-[12px] text-[#FFB547]">Needs you</span>
                </div>
              </div>
            </BrowserFrame>
          </div>
        </div>
      );

    case 'home-services-lead-follow-up':
      return (
        <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <PhoneFrame title="Instant reply">
              <div className="space-y-3 text-[13px] leading-[1.5]">
                <div className="flex items-center gap-2 text-[#A9B0BD]">
                  <MessageSquare className="h-4 w-4 text-[#365CFF]" strokeWidth={1.5} aria-hidden="true" />
                  <span>SMS · Sent 1 min after form</span>
                </div>
                <div className="rounded-[8px] border border-[#2A2E37] bg-[#161920] p-3 text-[#E3E6EC]">
                  “Thanks for messaging Northside Plumbing (sample). Is this an active leak or a planned quote, and what is your postcode?”
                </div>
                <div className="ml-4 rounded-[8px] border border-[#365CFF] bg-[#161920] p-3 text-[#FFFFFF]">
                  “Small leak under kitchen sink. Postcode SW12. Free tomorrow afternoon.”
                </div>
                <div className="rounded-[8px] border border-[#2A2E37] bg-[#161920] p-3 text-[#E3E6EC]">
                  “Got it. I’ve passed this to the team to confirm a visit window.”
                </div>
              </div>
            </PhoneFrame>
          </div>
          <div className="lg:col-span-7">
            <BrowserFrame title="crm-pipeline.example">
              <p className="text-[14px] font-medium text-[#FFFFFF]">Qualified enquiry record (sample)</p>
              <dl className="mt-4 grid gap-3 rounded-[8px] border border-[#2A2E37] bg-[#161920] p-4 text-[14px] sm:grid-cols-2">
                <div>
                  <dt className="text-[#A9B0BD]">Job type</dt>
                  <dd className="mt-0.5 font-medium text-[#FFFFFF]">Kitchen sink leak</dd>
                </div>
                <div>
                  <dt className="text-[#A9B0BD]">Area</dt>
                  <dd className="mt-0.5 font-medium text-[#FFFFFF]">SW12 (in service zone)</dd>
                </div>
                <div>
                  <dt className="text-[#A9B0BD]">Preferred window</dt>
                  <dd className="mt-0.5 font-medium text-[#FFFFFF]">Tomorrow afternoon</dd>
                </div>
                <div>
                  <dt className="text-[#A9B0BD]">Follow-up reminders</dt>
                  <dd className="mt-0.5 font-medium text-[#3ECF8E]">Paused (customer replied)</dd>
                </div>
              </dl>
            </BrowserFrame>
          </div>
        </div>
      );

    case 'salon-spa-booking-chat':
      return (
        <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <PhoneFrame title="Booking chat">
              <div className="space-y-3 text-[13px] leading-[1.5]">
                <div className="ml-4 rounded-[8px] border border-[#365CFF] bg-[#161920] p-3 text-[#FFFFFF]">
                  “Do you have a trim and blow-dry open Thursday?”
                </div>
                <div className="rounded-[8px] border border-[#2A2E37] bg-[#161920] p-3 text-[#E3E6EC]">
                  “Yes — two open times with Maya (sample):”
                  <div className="mt-3 space-y-2">
                    <div className="flex items-center justify-between rounded-[6px] border border-[#2A2E37] bg-[#111318] px-3 py-2">
                      <span className="tabular-nums text-[#FFFFFF]">Thu 11:30 AM</span>
                      <span className="rounded-full bg-[#365CFF] px-3 py-1 text-[12px] font-medium text-[#FFFFFF]">
                        Book Slot
                      </span>
                    </div>
                    <div className="flex items-center justify-between rounded-[6px] border border-[#2A2E37] bg-[#111318] px-3 py-2">
                      <span className="tabular-nums text-[#FFFFFF]">Thu 3:00 PM</span>
                      <span className="rounded-full border border-[#2A2E37] px-3 py-1 text-[12px] font-medium text-[#FFFFFF]">
                        Book Slot
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </PhoneFrame>
          </div>
          <div className="lg:col-span-7">
            <BrowserFrame title="salon-schedule.example">
              <p className="text-[14px] font-medium text-[#FFFFFF]">Confirmation & reminder rules (sample)</p>
              <div className="mt-4 space-y-3 text-[14px]">
                <div className="flex items-center justify-between rounded-[8px] border border-[#2A2E37] bg-[#161920] px-4 py-3">
                  <span className="text-[#E3E6EC]">Instant booking confirmation</span>
                  <span className="text-[#3ECF8E]">Sent on confirm</span>
                </div>
                <div className="flex items-center justify-between rounded-[8px] border border-[#2A2E37] bg-[#161920] px-4 py-3">
                  <span className="text-[#E3E6EC]">24-hour reminder message</span>
                  <span className="text-[#A9B0BD]">Scheduled</span>
                </div>
                <div className="flex items-center justify-between rounded-[8px] border border-[#2A2E37] bg-[#161920] px-4 py-3">
                  <span className="text-[#E3E6EC]">Custom colour or bridal enquiry</span>
                  <span className="text-[#FFB547]">Passed to stylist</span>
                </div>
              </div>
            </BrowserFrame>
          </div>
        </div>
      );

    case 'invoice-receipt-processing':
      return (
        <BrowserFrame title="accounts-review.example">
          <div className="grid gap-5 lg:grid-cols-12">
            <div className="rounded-[8px] border border-[#2A2E37] bg-[#161920] p-4 lg:col-span-5">
              <div className="flex items-center gap-2 text-[13px] text-[#A9B0BD]">
                <FileText className="h-4 w-4 text-[#FFB547]" strokeWidth={1.5} aria-hidden="true" />
                <span>INV-2041.pdf (sample document)</span>
              </div>
              <div className="mt-4 space-y-2 text-[13px] text-[#E3E6EC]">
                <p className="font-medium text-[#FFFFFF]">Sample Paper Co.</p>
                <p>Date: 14 Jan 2027</p>
                <p>Subtotal: $420.00</p>
                <p>Tax: $84.00</p>
                <p className="border-t border-[#2A2E37] pt-2 font-semibold text-[#FFFFFF]">
                  Total: $504.00
                </p>
              </div>
            </div>
            <div className="lg:col-span-7">
              <p className="text-[14px] font-medium text-[#FFFFFF]">Extracted fields & verification queue</p>
              <div className="mt-3 overflow-x-auto rounded-[8px] border border-[#2A2E37]">
                <table className="w-full text-left text-[13px]">
                  <thead className="bg-[#161920] text-[#A9B0BD]">
                    <tr>
                      <th className="px-4 py-2.5 font-medium">Document</th>
                      <th className="px-4 py-2.5 font-medium">Total</th>
                      <th className="px-4 py-2.5 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#2A2E37]">
                    <tr>
                      <td className="px-4 py-3 text-[#FFFFFF]">Sample Paper Co. · #2041</td>
                      <td className="px-4 py-3 tabular-nums text-[#E3E6EC]">$504.00</td>
                      <td className="px-4 py-3 text-[#3ECF8E]">Ready to send</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 text-[#FFFFFF]">Sample Courier Ltd · #882</td>
                      <td className="px-4 py-3 tabular-nums text-[#E3E6EC]">$118.50</td>
                      <td className="px-4 py-3 text-[#FFB547]">Check duplicate</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 text-[#FFFFFF]">Sample Software Inc · #319</td>
                      <td className="px-4 py-3 tabular-nums text-[#E3E6EC]">$89.00</td>
                      <td className="px-4 py-3 text-[#A9B0BD]">Sent to accounting</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </BrowserFrame>
      );

    case 'weekly-ai-report':
      return (
        <BrowserFrame title="weekly-report-7am.example">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#2A2E37] pb-4">
            <div>
              <p className="font-[family-name:var(--font-display)] text-[20px] font-semibold text-[#FFFFFF]">
                Monday 7:00 AM briefing
              </p>
              <p className="text-[13px] text-[#A9B0BD]">Sample figures for layout demonstration only</p>
            </div>
            <span className="text-[13px] text-[#FFB547]">07:00 AM</span>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            <div className="rounded-[8px] border border-[#2A2E37] bg-[#161920] p-4">
              <h4 className="text-[14px] font-semibold text-[#FFB547]">Needs you</h4>
              <ul className="mt-2.5 space-y-2 text-[13px] leading-[1.5] text-[#E3E6EC]">
                <li>• 2 callback requests marked urgent</li>
                <li>• 1 invoice awaiting duplicate check</li>
              </ul>
            </div>
            <div className="rounded-[8px] border border-[#2A2E37] bg-[#161920] p-4">
              <h4 className="text-[14px] font-semibold text-[#FFFFFF]">What happened</h4>
              <ul className="mt-2.5 space-y-2 text-[13px] leading-[1.5] text-[#E3E6EC]">
                <li>• 14 sample enquiries answered</li>
                <li>• 6 bookings added to calendar</li>
              </ul>
            </div>
            <div className="rounded-[8px] border border-[#2A2E37] bg-[#161920] p-4">
              <h4 className="text-[14px] font-semibold text-[#3ECF8E]">Opportunity</h4>
              <ul className="mt-2.5 space-y-2 text-[13px] leading-[1.5] text-[#E3E6EC]">
                <li>• Parking question asked 5 times — add to site FAQ</li>
              </ul>
            </div>
          </div>
        </BrowserFrame>
      );

    case 'online-store-email-flows':
      return (
        <BrowserFrame title="email-flows.example">
          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                name: 'Abandoned cart',
                timing: 'Sent 2 hours after exit',
                copy: '“Still deciding? Your sample bag is saved if you want to finish checkout.”',
                rule: 'Stops on purchase or unsubscribe',
              },
              {
                name: 'Post-purchase',
                timing: 'Sent after delivery',
                copy: '“Here is how to care for your order and reach support if anything is off.”',
                rule: 'Subscribed customers only',
              },
              {
                name: 'Win-back',
                timing: 'Sent after 60 quiet days',
                copy: '“A quick check-in on restocks you may find useful. Opt out anytime.”',
                rule: 'One plain email, no hype',
              },
            ].map((flow) => (
              <div key={flow.name} className="flex flex-col rounded-[8px] border border-[#2A2E37] bg-[#161920] p-4">
                <div className="flex items-center gap-2 text-[14px] font-semibold text-[#FFFFFF]">
                  <Mail className="h-4 w-4 text-[#365CFF]" strokeWidth={1.5} aria-hidden="true" />
                  {flow.name}
                </div>
                <p className="mt-1 text-[12px] text-[#FFB547]">{flow.timing}</p>
                <p className="mt-3 flex-1 text-[13px] leading-[1.55] text-[#E3E6EC]">{flow.copy}</p>
                <p className="mt-4 border-t border-[#2A2E37] pt-2.5 text-[12px] text-[#A9B0BD]">
                  {flow.rule}
                </p>
              </div>
            ))}
          </div>
        </BrowserFrame>
      );

    case 'law-firm-guided-intake':
      return (
        <BrowserFrame title="guided-intake.example">
          <div className="flex items-center gap-2 border-b border-[#2A2E37] pb-4 text-[13px]">
            <span className="rounded-full bg-[#365CFF] px-3 py-1 font-medium text-[#FFFFFF]">1. Matter type</span>
            <span className="h-[1px] w-4 bg-[#2A2E37]" aria-hidden="true" />
            <span className="rounded-full border border-[#2A2E37] px-3 py-1 text-[#A9B0BD]">2. Key dates</span>
            <span className="h-[1px] w-4 bg-[#2A2E37]" aria-hidden="true" />
            <span className="rounded-full border border-[#2A2E37] px-3 py-1 text-[#A9B0BD]">3. Contact</span>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="rounded-[8px] border border-[#365CFF] bg-[#161920] p-4">
              <p className="text-[14px] font-medium text-[#FFFFFF]">Employment agreement review</p>
              <p className="mt-1 text-[13px] text-[#A9B0BD]">Sample intake category</p>
            </div>
            <div className="rounded-[8px] border border-[#2A2E37] bg-[#161920] p-4">
              <p className="text-[14px] font-medium text-[#FFFFFF]">Commercial lease enquiry</p>
              <p className="mt-1 text-[13px] text-[#A9B0BD]">Sample intake category</p>
            </div>
          </div>
          <p className="mt-4 text-[12px] text-[#FFB547]">
            Notice shown on every step: submitting this form does not give legal advice or create a lawyer-client relationship.
          </p>
        </BrowserFrame>
      );

    case 'fintech-brand-identity':
      return (
        <BrowserFrame title="design-tokens.example">
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <p className="text-[14px] font-medium text-[#FFFFFF]">Dark-slate colour tokens (sample)</p>
              <div className="mt-3 grid grid-cols-2 gap-3 text-[12px]">
                {[
                  { name: 'Slate Base', hex: '#0F1217', bg: 'bg-[#0F1217]' },
                  { name: 'Slate Surface', hex: '#171C24', bg: 'bg-[#171C24]' },
                  { name: 'Primary Blue', hex: '#365CFF', bg: 'bg-[#365CFF]' },
                  { name: 'Amber Signal', hex: '#FFB547', bg: 'bg-[#FFB547]' },
                ].map((token) => (
                  <div key={token.name} className="rounded-[8px] border border-[#2A2E37] bg-[#161920] p-2.5">
                    <div className={`h-9 rounded-[4px] border border-[#2A2E37] ${token.bg}`} />
                    <p className="mt-2 font-medium text-[#FFFFFF]">{token.name}</p>
                    <p className="tabular-nums text-[#A9B0BD]">{token.hex}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-col justify-between rounded-[8px] border border-[#2A2E37] bg-[#161920] p-4">
              <div>
                <p className="text-[14px] font-medium text-[#FFFFFF]">Typography & components (sample)</p>
                <p className="mt-3 font-[family-name:var(--font-display)] text-[28px] font-bold leading-none text-[#FFFFFF]">
                  $14,280.00
                </p>
                <p className="mt-1 text-[13px] text-[#A9B0BD]">Tabular figures for calm balance scanning</p>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <span className="inline-flex min-h-[40px] items-center rounded-full bg-[#365CFF] px-4 text-[13px] font-medium text-[#FFFFFF]">
                  Primary action
                </span>
                <span className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[6px] border border-[#2A2E37] px-3 text-[13px] text-[#3ECF8E]">
                  <Check className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  Verified
                </span>
              </div>
            </div>
          </div>
        </BrowserFrame>
      );
  }
}
