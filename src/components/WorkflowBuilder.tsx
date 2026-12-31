import { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Database,
  FileText,
  Mail,
  MessageSquare,
  PhoneMissed,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react';
import { setAttachedWorkflow } from '../lib/enquiryDraft';
import { useRouter } from '../lib/router';

interface BuilderOption {
  id: string;
  label: string;
  detail: string;
}

const TRIGGERS: BuilderOption[] = [
  { id: 'missed-call', label: 'Missed call', detail: 'A caller hangs up or calls after hours' },
  { id: 'web-enquiry', label: 'Web enquiry', detail: 'A visitor submits your contact form' },
  { id: 'new-order', label: 'New order', detail: 'A customer finishes checkout online' },
  { id: 'new-invoice', label: 'New invoice', detail: 'A bill or receipt lands in your inbox' },
];

const ACTIONS: BuilderOption[] = [
  { id: 'reply', label: 'Reply', detail: 'Send a clear acknowledgement message' },
  { id: 'book', label: 'Book', detail: 'Offer a calendar slot and confirm' },
  { id: 'update-crm', label: 'Update CRM', detail: 'Log details and next step in one place' },
  { id: 'send-summary', label: 'Send summary', detail: 'Deliver a tidy note to your team' },
  { id: 'request-approval', label: 'Request approval', detail: 'Ask a person before final send' },
];

function OptionIcon({ id }: { id: string }) {
  const props = { className: 'h-4 w-4 shrink-0', strokeWidth: 1.5, 'aria-hidden': true as const };
  switch (id) {
    case 'missed-call':
      return <PhoneMissed {...props} />;
    case 'web-enquiry':
      return <Mail {...props} />;
    case 'new-order':
      return <ShoppingBag {...props} />;
    case 'new-invoice':
      return <FileText {...props} />;
    case 'reply':
      return <MessageSquare {...props} />;
    case 'book':
      return <Calendar {...props} />;
    case 'update-crm':
      return <Database {...props} />;
    case 'send-summary':
      return <CheckCircle2 {...props} />;
    case 'request-approval':
      return <ShieldCheck {...props} />;
    default:
      return <CheckCircle2 {...props} />;
  }
}

export function WorkflowBuilder() {
  const { navigate } = useRouter();
  const [selectedTriggerId, setSelectedTriggerId] = useState<string>('missed-call');
  const [selectedActionIds, setSelectedActionIds] = useState<string[]>(['reply', 'send-summary']);

  const trigger = TRIGGERS.find((item) => item.id === selectedTriggerId) ?? TRIGGERS[0];
  const chosenActions = selectedActionIds
    .map((id) => ACTIONS.find((item) => item.id === id))
    .filter((item): item is BuilderOption => Boolean(item));

  const handleActionClick = (id: string) => {
    setSelectedActionIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length < 2) {
        return [...prev, id];
      }
      // Keep interaction smooth: replace the oldest pick with the new one
      return [prev[1], id];
    });
  };

  const canAttach = Boolean(trigger && chosenActions.length === 2);

  const handleAttach = () => {
    if (!canAttach) return;
    setAttachedWorkflow({
      trigger: trigger.label,
      actions: [chosenActions[0].label, chosenActions[1].label],
      summary: `When "${trigger.label}" happens: 1) ${chosenActions[0].label}, 2) ${chosenActions[1].label}.`,
    });
    navigate('/contact#enquiry-form');
  };

  return (
    <section
      id="build-your-workflow"
      className="scroll-mt-20 border-b border-[#E3E6EC] bg-[#FFFFFF] py-[72px] text-[#111318] lg:py-[96px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-[30px] font-semibold leading-[1.08] tracking-[-0.02em] text-[#111318] lg:text-[44px]">
              Build your workflow
            </h2>
            <p className="mt-3 max-w-[58ch] text-[16px] leading-[1.6] text-[#687080] lg:text-[17px]">
              Pick one trigger and two actions to draw your flow, then attach it to your enquiry.
            </p>
          </div>
          <p className="text-[14px] tabular-nums text-[#687080]">
            1 trigger · {chosenActions.length} of 2 actions selected
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Controls */}
          <div className="space-y-8 lg:col-span-6">
            <fieldset>
              <legend className="text-[15px] font-semibold text-[#111318]">
                1. Pick one trigger
              </legend>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {TRIGGERS.map((item) => {
                  const selected = selectedTriggerId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setSelectedTriggerId(item.id)}
                      className={`flex min-h-[48px] items-start gap-3 rounded-[10px] border p-3.5 text-left transition-colors duration-150 ${
                        selected
                          ? 'border-[#365CFF] bg-[#111318] text-[#FFFFFF]'
                          : 'border-[#E3E6EC] bg-[#F7F8FA] text-[#111318] hover:border-[#111318]'
                      }`}
                    >
                      <span
                        className={`mt-0.5 ${selected ? 'text-[#FFB547]' : 'text-[#365CFF]'}`}
                      >
                        <OptionIcon id={item.id} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[15px] font-medium leading-tight">
                          {item.label}
                        </span>
                        <span
                          className={`mt-1 block text-[13px] leading-[1.4] ${
                            selected ? 'text-[#A9B0BD]' : 'text-[#687080]'
                          }`}
                        >
                          {item.detail}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset>
              <legend className="text-[15px] font-semibold text-[#111318]">
                2. Pick two actions
              </legend>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {ACTIONS.map((item) => {
                  const orderIndex = selectedActionIds.indexOf(item.id);
                  const selected = orderIndex !== -1;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => handleActionClick(item.id)}
                      className={`flex min-h-[48px] items-start justify-between gap-2 rounded-[10px] border p-3.5 text-left transition-colors duration-150 ${
                        selected
                          ? 'border-[#365CFF] bg-[#365CFF] text-[#FFFFFF]'
                          : 'border-[#E3E6EC] bg-[#F7F8FA] text-[#111318] hover:border-[#365CFF]'
                      }`}
                    >
                      <span className="flex items-start gap-2.5">
                        <span className={`mt-0.5 ${selected ? 'text-[#FFFFFF]' : 'text-[#365CFF]'}`}>
                          <OptionIcon id={item.id} />
                        </span>
                        <span>
                          <span className="block text-[15px] font-medium leading-tight">
                            {item.label}
                          </span>
                          <span
                            className={`mt-1 block text-[13px] leading-[1.4] ${
                              selected ? 'text-[#E3E6EC]' : 'text-[#687080]'
                            }`}
                          >
                            {item.detail}
                          </span>
                        </span>
                      </span>
                      {selected && (
                        <span className="shrink-0 rounded-full bg-[#111318]/25 px-2 py-0.5 text-[11px] font-medium tabular-nums text-[#FFFFFF]">
                          #{orderIndex + 2}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          </div>

          {/* Live Diagram Preview & Attach CTA */}
          <div className="flex flex-col justify-between rounded-[12px] border border-[#2A2E37] bg-[#111318] p-6 text-[#FFFFFF] lg:col-span-6 sm:p-8">
            <div>
              <div className="flex items-center justify-between gap-3 border-b border-[#2A2E37] pb-4">
                <h3 className="font-[family-name:var(--font-display)] text-[20px] font-semibold text-[#FFFFFF]">
                  Your workflow diagram
                </h3>
                <span className="text-[12px] text-[#A9B0BD]">Live preview</span>
              </div>

              {/* Drawn SVG flow diagram */}
              <div className="mt-6 rounded-[10px] border border-[#2A2E37] bg-[#161920] p-5">
                <svg
                  viewBox="0 0 600 120"
                  role="img"
                  aria-label={`Workflow diagram: ${trigger.label} leads to ${chosenActions[0]?.label ?? 'first action'}, then ${chosenActions[1]?.label ?? 'second action'}.`}
                  className="hidden h-auto w-full sm:block"
                >
                  {/* Cobalt connectors */}
                  <line x1="172" y1="60" x2="210" y2="60" stroke="#365CFF" strokeWidth="1.5" />
                  <polygon points="210,55 218,60 210,65" fill="#365CFF" />
                  <line x1="382" y1="60" x2="420" y2="60" stroke="#365CFF" strokeWidth="1.5" />
                  <polygon points="420,55 428,60 420,65" fill="#365CFF" />

                  {/* Node 1: Trigger */}
                  <rect x="8" y="20" width="164" height="80" rx="10" fill="#111318" stroke="#FFB547" strokeWidth="1.25" />
                  <text x="90" y="47" textAnchor="middle" fill="#FFB547" fontSize="11" fontWeight="500">
                    TRIGGER
                  </text>
                  <text x="90" y="72" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="600">
                    {trigger.label}
                  </text>

                  {/* Node 2: Action 1 */}
                  <rect
                    x="218"
                    y="20"
                    width="164"
                    height="80"
                    rx="10"
                    fill="#111318"
                    stroke={chosenActions[0] ? '#365CFF' : '#2A2E37'}
                    strokeWidth="1.25"
                    strokeDasharray={chosenActions[0] ? undefined : '4 4'}
                  />
                  <text x="300" y="47" textAnchor="middle" fill="#A9B0BD" fontSize="11" fontWeight="500">
                    ACTION 1
                  </text>
                  <text x="300" y="72" textAnchor="middle" fill={chosenActions[0] ? '#FFFFFF' : '#687080'} fontSize="15" fontWeight="600">
                    {chosenActions[0]?.label ?? 'Pick action'}
                  </text>

                  {/* Node 3: Action 2 */}
                  <rect
                    x="428"
                    y="20"
                    width="164"
                    height="80"
                    rx="10"
                    fill="#111318"
                    stroke={chosenActions[1] ? '#365CFF' : '#2A2E37'}
                    strokeWidth="1.25"
                    strokeDasharray={chosenActions[1] ? undefined : '4 4'}
                  />
                  <text x="510" y="47" textAnchor="middle" fill="#A9B0BD" fontSize="11" fontWeight="500">
                    ACTION 2
                  </text>
                  <text x="510" y="72" textAnchor="middle" fill={chosenActions[1] ? '#FFFFFF' : '#687080'} fontSize="15" fontWeight="600">
                    {chosenActions[1]?.label ?? 'Pick action'}
                  </text>
                </svg>

                {/* Mobile vertical diagram */}
                <ol className="flex flex-col items-stretch sm:hidden">
                  <li className="rounded-[8px] border border-[#FFB547] bg-[#111318] px-4 py-3">
                    <span className="text-[11px] font-medium uppercase tracking-wide text-[#FFB547]">
                      Trigger
                    </span>
                    <p className="mt-0.5 text-[15px] font-semibold text-[#FFFFFF]">{trigger.label}</p>
                  </li>
                  <li className="ml-6 h-5 w-[1.5px] bg-[#365CFF]" aria-hidden="true" />
                  <li
                    className={`rounded-[8px] border px-4 py-3 bg-[#111318] ${
                      chosenActions[0] ? 'border-[#365CFF]' : 'border-dashed border-[#2A2E37]'
                    }`}
                  >
                    <span className="text-[11px] font-medium uppercase tracking-wide text-[#A9B0BD]">
                      Action 1
                    </span>
                    <p className="mt-0.5 text-[15px] font-semibold text-[#FFFFFF]">
                      {chosenActions[0]?.label ?? 'Pick action'}
                    </p>
                  </li>
                  <li className="ml-6 h-5 w-[1.5px] bg-[#365CFF]" aria-hidden="true" />
                  <li
                    className={`rounded-[8px] border px-4 py-3 bg-[#111318] ${
                      chosenActions[1] ? 'border-[#365CFF]' : 'border-dashed border-[#2A2E37]'
                    }`}
                  >
                    <span className="text-[11px] font-medium uppercase tracking-wide text-[#A9B0BD]">
                      Action 2
                    </span>
                    <p className="mt-0.5 text-[15px] font-semibold text-[#FFFFFF]">
                      {chosenActions[1]?.label ?? 'Pick action'}
                    </p>
                  </li>
                </ol>
              </div>

              <p className="mt-5 text-[15px] leading-[1.6] text-[#E3E6EC]">
                {canAttach
                  ? `When ${trigger.label.toLowerCase()} happens, the workflow will ${chosenActions[0].label.toLowerCase()}, then ${chosenActions[1].label.toLowerCase()}.`
                  : 'Select one more action so all three steps are filled in.'}
              </p>
            </div>

            <div className="mt-6 border-t border-[#2A2E37] pt-5">
              <button
                type="button"
                disabled={!canAttach}
                onClick={handleAttach}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#365CFF] px-6 text-[15px] font-medium text-[#FFFFFF] transition-colors duration-150 hover:bg-[#294CE0] disabled:cursor-not-allowed disabled:opacity-50"
              >
                Attach this workflow to an enquiry
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
              <p className="mt-2.5 text-center text-[13px] text-[#A9B0BD]">
                Opens the contact form with this diagram attached.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
