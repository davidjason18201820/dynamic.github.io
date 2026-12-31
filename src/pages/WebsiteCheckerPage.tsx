import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import { trackEvent } from '../lib/analytics';
import { Link } from '../lib/router';
import { AUDIT_HREF } from '../lib/siteConfig';

interface CheckQuestion {
  id: string;
  question: string;
  fix: string;
}

const CHECK_QUESTIONS: CheckQuestion[] = [
  {
    id: 'clear-headline',
    question: 'Clear headline?',
    fix: 'Say what you do and for whom in one line.',
  },
  {
    id: 'visible-action',
    question: 'Visible action?',
    fix: 'Put one main button at the top.',
  },
  {
    id: 'fast-on-mobile',
    question: 'Fast on mobile?',
    fix: 'Compress images and remove unused scripts.',
  },
  {
    id: 'customer-proof',
    question: 'Customer proof?',
    fix: 'Add real reviews or examples, with permission.',
  },
  {
    id: 'visible-price',
    question: 'Visible price?',
    fix: 'Show a starting price or how pricing works.',
  },
  {
    id: 'short-form',
    question: 'Short form?',
    fix: 'Ask only for what you need to reply.',
  },
  {
    id: 'out-of-hours',
    question: 'Out-of-hours answers?',
    fix: 'Add FAQs, chat or a receptionist.',
  },
  {
    id: 'fast-replies',
    question: 'Fast replies?',
    fix: 'Send an instant acknowledgement and set a reply time.',
  },
];

type AnswerValue = 'yes' | 'no';

function ScoreRing({ score, total }: { score: number; total: number }) {
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const ratio = total > 0 ? score / total : 0;
  const dashOffset = circumference * (1 - ratio);
  const strokeColor = score === total ? '#1F8A5B' : '#365CFF';

  return (
    <div className="relative inline-flex h-[144px] w-[144px] items-center justify-center">
      <svg
        className="h-[144px] w-[144px] -rotate-90"
        viewBox="0 0 144 144"
        role="img"
        aria-label={`Score ${score} out of ${total}`}
      >
        <circle
          cx="72"
          cy="72"
          r={radius}
          fill="none"
          stroke="#E3E6EC"
          strokeWidth="10"
        />
        <circle
          cx="72"
          cy="72"
          r={radius}
          fill="none"
          stroke={strokeColor}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          style={{ transition: 'stroke-dashoffset 450ms cubic-bezier(0.16, 1, 0.3, 1)' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="font-[family-name:var(--font-display)] text-[32px] font-bold leading-none tabular-nums text-[#111318]">
          {score}/{total}
        </span>
        <span className="mt-1 text-[13px] text-[#687080]">yes answers</span>
      </div>
    </div>
  );
}

export function WebsiteCheckerPage() {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, AnswerValue>>({});
  const [finished, setFinished] = useState(false);

  const total = CHECK_QUESTIONS.length;
  const currentQuestion = CHECK_QUESTIONS[stepIndex];
  const progressPercent = finished ? 100 : Math.round(((stepIndex + 1) / total) * 100);

  const handleAnswer = (value: AnswerValue) => {
    const nextAnswers = { ...answers, [currentQuestion.id]: value };
    setAnswers(nextAnswers);
    if (stepIndex < total - 1) {
      setStepIndex(stepIndex + 1);
    } else {
      const score = CHECK_QUESTIONS.filter((q) => nextAnswers[q.id] === 'yes').length;
      trackEvent('checker_complete', { score, total });
      setFinished(true);
    }
  };

  const handleBack = () => {
    if (finished) {
      setFinished(false);
      setStepIndex(total - 1);
      return;
    }
    if (stepIndex > 0) {
      setStepIndex(stepIndex - 1);
    }
  };

  const handleReset = () => {
    setAnswers({});
    setStepIndex(0);
    setFinished(false);
  };

  const yesCount = CHECK_QUESTIONS.filter((q) => answers[q.id] === 'yes').length;
  const fixesNeeded = CHECK_QUESTIONS.filter((q) => answers[q.id] === 'no');

  return (
    <>
      <section className="bg-[#111318] pt-32 pb-[72px] text-[#FFFFFF] lg:pt-44 lg:pb-[96px]">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h1 className="max-w-[15ch] font-[family-name:var(--font-display)] text-[40px] font-bold leading-[1.0] tracking-[-0.03em] text-[#FFFFFF] lg:text-[60px] xl:text-[72px]">
                Check your website in one minute
              </h1>
              <p className="mt-6 max-w-[54ch] text-[16px] leading-[1.6] text-[#A9B0BD] lg:text-[17px]">
                Eight quick yes/no questions to spot where enquiries might be slipping away.
              </p>
              <p className="mt-3 text-[14px] text-[#FFB547]">
                A self-check, not a technical audit.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-[16px] border border-[#2A2E37] bg-[#161920] shadow-2xl">
                <img
                  src="/images/checker-digital-audit.jpg"
                  alt="Modern tablet displaying a digital website performance and responsive audit."
                  className="aspect-[16/11] w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                  referrerPolicy="no-referrer"
                  loading="eager"
                />
                <div className="border-t border-[#2A2E37] bg-[#111318]/90 px-4 py-3 backdrop-blur-sm">
                  <p className="text-[13px] text-[#A9B0BD]">
                    Identify friction points before they cost you qualified conversions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F8FA] py-[72px] text-[#111318] lg:py-[104px]">
        <div className="mx-auto max-w-[780px] px-6">
          {/* Progress header */}
          <div className="mb-6">
            <div className="flex items-center justify-between gap-3 text-[14px] text-[#687080]">
              <span className="tabular-nums">
                {finished ? `Complete · ${total} of ${total}` : `Question ${stepIndex + 1} of ${total}`}
              </span>
              <span className="tabular-nums">{progressPercent}%</span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#E3E6EC]">
              <div
                className="h-full bg-[#365CFF] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {!finished ? (
            <div className="rounded-[12px] border border-[#E3E6EC] bg-[#FFFFFF] p-6 sm:p-10">
              <h2 className="font-[family-name:var(--font-display)] text-[30px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#111318] lg:text-[40px]">
                {currentQuestion.question}
              </h2>

              <p className="mt-3 text-[15px] text-[#687080]">
                Pick the answer that matches your website today.
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => handleAnswer('yes')}
                  className={`inline-flex min-h-[52px] items-center justify-center rounded-full border px-6 text-[16px] font-medium transition-colors duration-150 ${
                    answers[currentQuestion.id] === 'yes'
                      ? 'border-[#365CFF] bg-[#365CFF] text-[#FFFFFF]'
                      : 'border-[#E3E6EC] bg-[#F7F8FA] text-[#111318] hover:border-[#365CFF]'
                  }`}
                >
                  Yes
                </button>

                <button
                  type="button"
                  onClick={() => handleAnswer('no')}
                  className={`inline-flex min-h-[52px] items-center justify-center rounded-full border px-6 text-[16px] font-medium transition-colors duration-150 ${
                    answers[currentQuestion.id] === 'no'
                      ? 'border-[#111318] bg-[#111318] text-[#FFFFFF]'
                      : 'border-[#E3E6EC] bg-[#F7F8FA] text-[#111318] hover:border-[#111318]'
                  }`}
                >
                  No
                </button>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-[#E3E6EC] pt-5">
                <button
                  type="button"
                  onClick={handleBack}
                  disabled={stepIndex === 0}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#E3E6EC] px-5 text-[14px] font-medium text-[#111318] transition-colors duration-150 hover:border-[#111318] disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  Back
                </button>

                <span className="text-[13px] text-[#687080]">A self-check, not a technical audit.</span>
              </div>
            </div>
          ) : (
            <div className="rounded-[12px] border border-[#E3E6EC] bg-[#FFFFFF] p-6 sm:p-10">
              <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
                <ScoreRing score={yesCount} total={total} />
                <div>
                  <h2 className="font-[family-name:var(--font-display)] text-[28px] font-semibold leading-[1.15] text-[#111318] lg:text-[34px]">
                    {fixesNeeded.length === 0
                      ? 'You ticked every check'
                      : `${fixesNeeded.length} ${fixesNeeded.length === 1 ? 'fix' : 'fixes'} to consider`}
                  </h2>
                  <p className="mt-2 text-[16px] leading-[1.6] text-[#505866]">
                    {fixesNeeded.length === 0
                      ? 'Your basics are covered. An audit can still help spot follow-up or automation wins behind the scenes.'
                      : 'Start with the highest-impact gaps below. A self-check, not a technical audit.'}
                  </p>
                </div>
              </div>

              {fixesNeeded.length > 0 ? (
                <ul className="mt-8 divide-y divide-[#E3E6EC] rounded-[12px] border border-[#E3E6EC] bg-[#F7F8FA]">
                  {fixesNeeded.map((item) => (
                    <li key={item.id} className="px-5 py-4">
                      <p className="text-[16px] font-semibold text-[#111318]">{item.question}</p>
                      <p className="mt-1 text-[15px] leading-[1.55] text-[#505866]">{item.fix}</p>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="mt-8 flex items-start gap-3 rounded-[12px] border border-[#1F8A5B] bg-[#F7F8FA] p-5 text-[15px] text-[#111318]">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1F8A5B]" strokeWidth={1.75} aria-hidden="true" />
                  <span>All eight self-check items answered yes.</span>
                </div>
              )}

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#E3E6EC] pt-6">
                <Link
                  to={AUDIT_HREF}
                  onClick={() => trackEvent('audit_click', { placement: 'website_checker' })}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#365CFF] px-6 text-[15px] font-medium text-[#FFFFFF] whitespace-nowrap transition-colors duration-150 hover:bg-[#294CE0]"
                >
                  Book an audit to fix these
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </Link>

                <button
                  type="button"
                  onClick={handleBack}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#E3E6EC] px-5 text-[14px] font-medium text-[#111318] transition-colors duration-150 hover:border-[#111318]"
                >
                  <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  Back
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#E3E6EC] px-5 text-[14px] font-medium text-[#111318] transition-colors duration-150 hover:border-[#111318]"
                >
                  <RotateCcw className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  Start again
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
