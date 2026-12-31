import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  Calendar,
  Check,
  CheckCircle2,
  ExternalLink,
  Mail,
  MessageCircle,
  X,
} from 'lucide-react';
import {
  clearAttachedWorkflow,
  clearCalculatorEstimate,
  clearEnquiryDraft,
  formatEstimateLine,
  formatWorkflowLine,
  getEnquiryDraft,
  type AttachedWorkflowDraft,
  type CalculatorEstimateDraft,
} from '../lib/enquiryDraft';
import { trackEvent } from '../lib/analytics';
import { SITE_LINKS } from '../lib/siteConfig';

const SERVICE_CHIP_OPTIONS = [
  'Voice receptionist',
  'Lead follow-up',
  'Website chat',
  'Workflow automation',
  'Websites & stores',
  'AI agents',
  'AI search visibility',
  'Email & SMS flows',
  'Invoices & documents',
  'AI audit',
] as const;

const BUDGET_OPTIONS = [
  'under $1,500',
  '$1,500–4,000',
  '$4,000–10,000',
  'over $10,000',
  'not sure',
] as const;

const START_DATE_OPTIONS = [
  'now',
  'within a month',
  'within three months',
  'exploring',
] as const;

const NEXT_STEPS = [
  'We read it',
  'We reply within 24 hours',
  'We book your audit',
  'You get your plan',
] as const;

interface FieldErrors {
  name?: string;
  email?: string;
  business?: string;
  website?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [business, setBusiness] = useState('');
  const [website, setWebsite] = useState('');
  const [services, setServices] = useState<string[]>([]);
  const [budget, setBudget] = useState<string>('');
  const [startDate, setStartDate] = useState<string>('');
  const [message, setMessage] = useState('');
  // Hidden spam trap (honeypot)
  const [companyFax, setCompanyFax] = useState('');

  const [attachedEstimate, setAttachedEstimate] = useState<CalculatorEstimateDraft | null>(null);
  const [attachedWorkflow, setAttachedWorkflowState] = useState<AttachedWorkflowDraft | null>(null);

  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [tickedCount, setTickedCount] = useState(0);

  // Pull optional draft ONLY if the visitor explicitly clicked "Use this estimate"
  // or "Attach this workflow to an enquiry" on another page.
  useEffect(() => {
    const draft = getEnquiryDraft();
    if (draft.estimate) {
      setAttachedEstimate(draft.estimate);
    }
    if (draft.workflow) {
      setAttachedWorkflowState(draft.workflow);
      setServices((prev) =>
        prev.includes('Workflow automation') ? prev : [...prev, 'Workflow automation']
      );
    }
  }, []);

  // Listen for Calendly booking completion (sends no personal info)
  useEffect(() => {
    const handleCalendlyMessage = (event: MessageEvent) => {
      if (typeof event.origin !== 'string' || !event.origin.includes('calendly.com')) {
        return;
      }
      const data = event.data as { event?: string } | null;
      if (data && data.event === 'calendly.event_scheduled') {
        trackEvent('calendly_booking', { source: 'embed' });
      }
    };
    window.addEventListener('message', handleCalendlyMessage);
    return () => window.removeEventListener('message', handleCalendlyMessage);
  }, []);

  // Self-ticking "What happens next" list after success (honours reduced motion)
  useEffect(() => {
    if (!submitted) {
      setTickedCount(0);
      return;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setTickedCount(NEXT_STEPS.length);
      return;
    }

    setTickedCount(1);
    let step = 1;
    const timer = window.setInterval(() => {
      step += 1;
      setTickedCount(step);
      if (step >= NEXT_STEPS.length) {
        window.clearInterval(timer);
      }
    }, 450);

    return () => window.clearInterval(timer);
  }, [submitted]);

  const toggleService = (service: string) => {
    setServices((prev) =>
      prev.includes(service) ? prev.filter((item) => item !== service) : [...prev, service]
    );
  };

  const validateFields = (): FieldErrors => {
    const next: FieldErrors = {};
    if (!name.trim()) {
      next.name = 'Enter your name.';
    }
    if (!email.trim()) {
      next.email = 'Enter your email address.';
    } else if (!EMAIL_PATTERN.test(email.trim())) {
      next.email = 'Enter a valid email address, like name@company.com.';
    }
    if (!business.trim()) {
      next.business = 'Enter your business name.';
    }
    if (website.trim() && website.trim().length > 250) {
      next.website = 'Keep the website address under 250 characters.';
    }
    if (!message.trim()) {
      next.message = 'Tell us briefly what is slowing you down.';
    } else if (message.trim().length > 2000) {
      next.message = 'Keep your message under 2,000 characters.';
    }
    return next;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    const validation = validateFields();
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      return;
    }

    const attachmentLines: string[] = [];
    if (attachedEstimate) {
      attachmentLines.push(formatEstimateLine(attachedEstimate));
    }
    if (attachedWorkflow) {
      attachmentLines.push(formatWorkflowLine(attachedWorkflow));
    }
    const baseMessage = message.trim();
    const combinedMessage =
      attachmentLines.length > 0
        ? `${baseMessage}\n\n---\n${attachmentLines.join('\n')}`.slice(0, 2000)
        : baseMessage;

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          business: business.trim(),
          website: website.trim(),
          services,
          budget,
          start_date: startDate,
          message: combinedMessage,
          source_page: '/contact',
          website_fax: companyFax, // Honeypot
        }),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        if (data.fieldErrors && typeof data.fieldErrors === 'object') {
          setErrors(data.fieldErrors as FieldErrors);
        }
        setFormError(
          'That didn’t send. Try again or email davidjason1820@gmail.com.'
        );
        return;
      }

      trackEvent('contact_send');
      clearEnquiryDraft();
      setSubmitted(true);
      setErrors({});
      setFormError(null);
    } catch {
      // Keep everything typed so nothing is lost on network failure
      setFormError(
        'That didn’t send. Try again or email davidjason1820@gmail.com.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSendAnother = () => {
    clearEnquiryDraft();
    setAttachedEstimate(null);
    setAttachedWorkflowState(null);
    setSubmitted(false);
    setName('');
    setEmail('');
    setBusiness('');
    setWebsite('');
    setServices([]);
    setBudget('');
    setStartDate('');
    setMessage('');
    setCompanyFax('');
    setErrors({});
    setFormError(null);
  };

  return (
    <>
      {/* Night hero */}
      <section className="bg-[#111318] pt-32 pb-[72px] text-[#FFFFFF] lg:pt-44 lg:pb-[96px]">
        <div className="mx-auto max-w-[1200px] px-6">
          <h1 className="max-w-[15ch] font-[family-name:var(--font-display)] text-[40px] font-bold leading-[1.0] tracking-[-0.03em] text-[#FFFFFF] lg:text-[72px]">
            Tell us what is slowing you down
          </h1>
          <p className="mt-6 max-w-[58ch] text-[16px] leading-[1.6] text-[#A9B0BD] lg:text-[17px]">
            Send a short note below or pick a time on the calendar. Replies within 24 hours.
          </p>
        </div>
      </section>

      {/* Main form & direct links */}
      <section className="bg-[#F7F8FA] py-[72px] text-[#111318] lg:py-[104px]">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Enquiry form / Success view */}
            <div
              id="enquiry-form"
              className="scroll-mt-24 rounded-[12px] border border-[#E3E6EC] bg-[#FFFFFF] p-6 sm:p-8 lg:col-span-7"
            >
              {submitted ? (
                <div className="space-y-6" aria-live="polite">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-1 h-6 w-6 shrink-0 text-[#1F8A5B]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <div>
                      <h2 className="font-[family-name:var(--font-display)] text-[30px] font-semibold leading-[1.1] text-[#111318]">
                        Message sent
                      </h2>
                      <p className="mt-2 text-[16px] text-[#505866]">
                        Replies within 24 hours.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-[12px] border border-[#E3E6EC] bg-[#F7F8FA] p-6">
                    <h3 className="font-[family-name:var(--font-display)] text-[20px] font-semibold text-[#111318]">
                      What happens next
                    </h3>
                    <ol className="mt-4 space-y-3.5">
                      {NEXT_STEPS.map((step, index) => {
                        const isTicked = index < tickedCount;
                        return (
                          <li key={step} className="flex items-center gap-3 text-[16px]">
                            <span
                              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                                isTicked
                                  ? 'border-[#1F8A5B] bg-[#1F8A5B] text-[#FFFFFF]'
                                  : 'border-[#E3E6EC] bg-[#FFFFFF] text-transparent'
                              }`}
                              aria-hidden="true"
                            >
                              <Check className="h-3.5 w-3.5" strokeWidth={2} />
                            </span>
                            <span
                              className={
                                isTicked ? 'font-medium text-[#111318]' : 'text-[#687080]'
                              }
                            >
                              {step}
                            </span>
                          </li>
                        );
                      })}
                    </ol>
                  </div>

                  <button
                    type="button"
                    onClick={handleSendAnother}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#E3E6EC] px-6 text-[15px] font-medium text-[#111318] transition-colors duration-150 hover:border-[#111318]"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {/* Hidden spam trap */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="contact-company-fax">Leave this field empty</label>
                    <input
                      id="contact-company-fax"
                      type="text"
                      name="website_fax"
                      tabIndex={-1}
                      autoComplete="off"
                      value={companyFax}
                      onChange={(event) => setCompanyFax(event.target.value)}
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <div className="flex items-baseline justify-between gap-2">
                        <label
                          htmlFor="contact-name"
                          className="text-[14px] font-medium text-[#111318]"
                        >
                          Name *
                        </label>
                        {errors.name && (
                          <span id="contact-name-error" className="text-[13px] text-[#C93B3B]">
                            {errors.name}
                          </span>
                        )}
                      </div>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(event) => {
                          setName(event.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        className={`mt-2 min-h-[44px] w-full rounded-[6px] border bg-[#F7F8FA] px-3.5 text-[15px] text-[#111318] ${
                          errors.name ? 'border-[#C93B3B]' : 'border-[#E3E6EC] focus:border-[#365CFF]'
                        }`}
                      />
                    </div>

                    <div>
                      <div className="flex items-baseline justify-between gap-2">
                        <label
                          htmlFor="contact-email"
                          className="text-[14px] font-medium text-[#111318]"
                        >
                          Email *
                        </label>
                        {errors.email && (
                          <span id="contact-email-error" className="text-[13px] text-[#C93B3B]">
                            {errors.email}
                          </span>
                        )}
                      </div>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(event) => {
                          setEmail(event.target.value);
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        className={`mt-2 min-h-[44px] w-full rounded-[6px] border bg-[#F7F8FA] px-3.5 text-[15px] text-[#111318] ${
                          errors.email ? 'border-[#C93B3B]' : 'border-[#E3E6EC] focus:border-[#365CFF]'
                        }`}
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <div className="flex items-baseline justify-between gap-2">
                        <label
                          htmlFor="contact-business"
                          className="text-[14px] font-medium text-[#111318]"
                        >
                          Business *
                        </label>
                        {errors.business && (
                          <span id="contact-business-error" className="text-[13px] text-[#C93B3B]">
                            {errors.business}
                          </span>
                        )}
                      </div>
                      <input
                        id="contact-business"
                        type="text"
                        required
                        value={business}
                        onChange={(event) => {
                          setBusiness(event.target.value);
                          if (errors.business) {
                            setErrors((prev) => ({ ...prev, business: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.business)}
                        aria-describedby={errors.business ? 'contact-business-error' : undefined}
                        className={`mt-2 min-h-[44px] w-full rounded-[6px] border bg-[#F7F8FA] px-3.5 text-[15px] text-[#111318] ${
                          errors.business
                            ? 'border-[#C93B3B]'
                            : 'border-[#E3E6EC] focus:border-[#365CFF]'
                        }`}
                      />
                    </div>

                    <div>
                      <div className="flex items-baseline justify-between gap-2">
                        <label
                          htmlFor="contact-website"
                          className="text-[14px] font-medium text-[#111318]"
                        >
                          Website (optional)
                        </label>
                        {errors.website && (
                          <span id="contact-website-error" className="text-[13px] text-[#C93B3B]">
                            {errors.website}
                          </span>
                        )}
                      </div>
                      <input
                        id="contact-website"
                        type="url"
                        value={website}
                        onChange={(event) => {
                          setWebsite(event.target.value);
                          if (errors.website) {
                            setErrors((prev) => ({ ...prev, website: undefined }));
                          }
                        }}
                        placeholder="https://"
                        aria-invalid={Boolean(errors.website)}
                        aria-describedby={errors.website ? 'contact-website-error' : undefined}
                        className={`mt-2 min-h-[44px] w-full rounded-[6px] border bg-[#F7F8FA] px-3.5 text-[15px] text-[#111318] placeholder:text-[#687080] ${
                          errors.website
                            ? 'border-[#C93B3B]'
                            : 'border-[#E3E6EC] focus:border-[#365CFF]'
                        }`}
                      />
                    </div>
                  </div>

                  {/* Service chips */}
                  <fieldset>
                    <legend className="text-[14px] font-medium text-[#111318]">
                      What do you need help with?
                    </legend>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {SERVICE_CHIP_OPTIONS.map((service) => {
                        const selected = services.includes(service);
                        return (
                          <button
                            key={service}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => toggleService(service)}
                            className={`min-h-[44px] rounded-full border px-4 text-[14px] font-medium transition-colors duration-150 ${
                              selected
                                ? 'border-[#365CFF] bg-[#365CFF] text-[#FFFFFF]'
                                : 'border-[#E3E6EC] bg-[#F7F8FA] text-[#111318] hover:border-[#111318]'
                            }`}
                          >
                            {service}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-budget"
                        className="block text-[14px] font-medium text-[#111318]"
                      >
                        Budget range
                      </label>
                      <select
                        id="contact-budget"
                        value={budget}
                        onChange={(event) => setBudget(event.target.value)}
                        className="mt-2 min-h-[44px] w-full rounded-[6px] border border-[#E3E6EC] bg-[#F7F8FA] px-3.5 text-[15px] text-[#111318] focus:border-[#365CFF]"
                      >
                        <option value="">Choose a range</option>
                        {BUDGET_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-start-date"
                        className="block text-[14px] font-medium text-[#111318]"
                      >
                        Start date
                      </label>
                      <select
                        id="contact-start-date"
                        value={startDate}
                        onChange={(event) => setStartDate(event.target.value)}
                        className="mt-2 min-h-[44px] w-full rounded-[6px] border border-[#E3E6EC] bg-[#F7F8FA] px-3.5 text-[15px] text-[#111318] focus:border-[#365CFF]"
                      >
                        <option value="">Choose timing</option>
                        {START_DATE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Attached calculator estimate (only if clicked) */}
                  {attachedEstimate && (
                    <div className="flex items-start justify-between gap-3 rounded-[10px] border border-[#365CFF]/40 bg-[#F7F8FA] p-4">
                      <div>
                        <p className="text-[13px] font-semibold text-[#365CFF]">
                          Attached missed-call estimate
                        </p>
                        <p className="mt-1 text-[14px] leading-[1.5] text-[#111318]">
                          {formatEstimateLine(attachedEstimate)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          clearCalculatorEstimate();
                          setAttachedEstimate(null);
                        }}
                        aria-label="Remove attached estimate"
                        className="inline-flex min-h-[36px] min-w-[36px] shrink-0 items-center justify-center rounded-full border border-[#E3E6EC] bg-[#FFFFFF] text-[#687080] hover:border-[#111318] hover:text-[#111318]"
                      >
                        <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                      </button>
                    </div>
                  )}

                  {/* Attached workflow diagram (only if clicked) */}
                  {attachedWorkflow && (
                    <div className="rounded-[10px] border border-[#2A2E37] bg-[#111318] p-4 text-[#FFFFFF]">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-[13px] font-semibold text-[#FFB547]">
                            Attached workflow diagram
                          </p>
                          <p className="mt-0.5 text-[13px] text-[#A9B0BD]">
                            {attachedWorkflow.summary}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            clearAttachedWorkflow();
                            setAttachedWorkflowState(null);
                          }}
                          aria-label="Remove attached workflow"
                          className="inline-flex min-h-[36px] min-w-[36px] shrink-0 items-center justify-center rounded-full border border-[#2A2E37] text-[#A9B0BD] hover:border-[#FFFFFF] hover:text-[#FFFFFF]"
                        >
                          <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                        </button>
                      </div>

                      <svg
                        viewBox="0 0 540 62"
                        role="img"
                        aria-label={`Attached workflow: ${attachedWorkflow.trigger} to ${attachedWorkflow.actions[0]} to ${attachedWorkflow.actions[1]}`}
                        className="mt-3 h-auto w-full"
                      >
                        <line x1="156" y1="31" x2="188" y2="31" stroke="#365CFF" strokeWidth="1.5" />
                        <polygon points="188,27 194,31 188,35" fill="#365CFF" />
                        <line x1="346" y1="31" x2="378" y2="31" stroke="#365CFF" strokeWidth="1.5" />
                        <polygon points="378,27 384,31 378,35" fill="#365CFF" />

                        <rect x="4" y="9" width="152" height="44" rx="8" fill="#161920" stroke="#FFB547" strokeWidth="1.25" />
                        <text x="80" y="36" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="600">
                          {attachedWorkflow.trigger}
                        </text>

                        <rect x="194" y="9" width="152" height="44" rx="8" fill="#161920" stroke="#365CFF" strokeWidth="1.25" />
                        <text x="270" y="36" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="600">
                          {attachedWorkflow.actions[0]}
                        </text>

                        <rect x="384" y="9" width="152" height="44" rx="8" fill="#161920" stroke="#365CFF" strokeWidth="1.25" />
                        <text x="460" y="36" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="600">
                          {attachedWorkflow.actions[1]}
                        </text>
                      </svg>
                    </div>
                  )}

                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <label
                        htmlFor="contact-message"
                        className="text-[14px] font-medium text-[#111318]"
                      >
                        Message *
                      </label>
                      <span className="text-[13px] tabular-nums text-[#687080]">
                        {message.length} / 2,000
                      </span>
                    </div>
                    {errors.message && (
                      <p id="contact-message-error" className="mt-1 text-[13px] text-[#C93B3B]">
                        {errors.message}
                      </p>
                    )}
                    <textarea
                      id="contact-message"
                      required
                      rows={5}
                      maxLength={2000}
                      value={message}
                      onChange={(event) => {
                        setMessage(event.target.value);
                        if (errors.message) {
                          setErrors((prev) => ({ ...prev, message: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className={`mt-2 w-full rounded-[6px] border bg-[#F7F8FA] px-3.5 py-3 text-[15px] leading-[1.55] text-[#111318] ${
                        errors.message
                          ? 'border-[#C93B3B]'
                          : 'border-[#E3E6EC] focus:border-[#365CFF]'
                      }`}
                    />
                  </div>

                  {formError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-[8px] border border-[#C93B3B] bg-[#FFFFFF] p-4 text-[14px] text-[#111318]"
                    >
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#C93B3B]"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span>{formError}</span>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#365CFF] px-7 text-[15px] font-medium text-[#FFFFFF] whitespace-nowrap transition-colors duration-150 hover:bg-[#294CE0] disabled:opacity-60"
                    >
                      {isSubmitting ? 'Sending...' : 'Send message'}
                    </button>
                    <p className="text-[14px] text-[#687080]">Replies within 24 hours</p>
                  </div>
                </form>
              )}
            </div>

            {/* Direct channels & visual anchor */}
            <aside className="space-y-6 lg:col-span-5">
              <div className="overflow-hidden rounded-[12px] border border-[#E3E6EC] bg-[#FFFFFF] shadow-sm">
                <img
                  src="/images/contact-consultation-table.jpg"
                  alt="Warm consultation meeting table overlooking city dusk with coffee cups and a notepad."
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                  referrerPolicy="no-referrer"
                  loading="eager"
                />
                <div className="border-t border-[#E3E6EC] bg-[#F7F8FA] px-4 py-3">
                  <p className="text-[13px] text-[#687080]">
                    Direct 1-on-1 strategy and architecture sessions with David Jason.
                  </p>
                </div>
              </div>

              <div className="rounded-[12px] border border-[#E3E6EC] bg-[#FFFFFF] p-6 sm:p-8">
                <h2 className="font-[family-name:var(--font-display)] text-[24px] font-semibold text-[#111318]">
                  Direct contact
                </h2>
                <p className="mt-2 text-[15px] leading-[1.6] text-[#687080]">
                  Prefer a quick message instead of a form? Reach David Jason directly.
                </p>

                <ul className="mt-6 space-y-3">
                  <li>
                    <a
                      href={SITE_LINKS.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[48px] items-center justify-between rounded-[8px] border border-[#E3E6EC] bg-[#F7F8FA] px-4 text-[15px] font-medium text-[#111318] transition-colors duration-150 hover:border-[#365CFF]"
                    >
                      <span className="inline-flex items-center gap-3">
                        <MessageCircle className="h-4 w-4 text-[#365CFF]" strokeWidth={1.5} aria-hidden="true" />
                        WhatsApp
                      </span>
                      <ExternalLink className="h-4 w-4 text-[#687080]" strokeWidth={1.5} aria-hidden="true" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={SITE_LINKS.email}
                      className="flex min-h-[48px] items-center justify-between rounded-[8px] border border-[#E3E6EC] bg-[#F7F8FA] px-4 text-[15px] font-medium text-[#111318] transition-colors duration-150 hover:border-[#365CFF]"
                    >
                      <span className="inline-flex items-center gap-3">
                        <Mail className="h-4 w-4 text-[#365CFF]" strokeWidth={1.5} aria-hidden="true" />
                        davidjason1820@gmail.com
                      </span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={SITE_LINKS.x}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[48px] items-center justify-between rounded-[8px] border border-[#E3E6EC] bg-[#F7F8FA] px-4 text-[15px] font-medium text-[#111318] transition-colors duration-150 hover:border-[#365CFF]"
                    >
                      <span>X</span>
                      <ExternalLink className="h-4 w-4 text-[#687080]" strokeWidth={1.5} aria-hidden="true" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={SITE_LINKS.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[48px] items-center justify-between rounded-[8px] border border-[#E3E6EC] bg-[#F7F8FA] px-4 text-[15px] font-medium text-[#111318] transition-colors duration-150 hover:border-[#365CFF]"
                    >
                      <span>Instagram</span>
                      <ExternalLink className="h-4 w-4 text-[#687080]" strokeWidth={1.5} aria-hidden="true" />
                    </a>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Calendly booking embed (#calendar anchor for all audit buttons) */}
      <section
        id="calendar"
        className="scroll-mt-20 border-t border-[#E3E6EC] bg-[#FFFFFF] py-[72px] text-[#111318] lg:py-[104px]"
      >
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-[30px] font-semibold leading-[1.08] tracking-[-0.02em] text-[#111318] lg:text-[44px]">
                Book a free 30-minute audit
              </h2>
              <p className="mt-3 max-w-[56ch] text-[16px] leading-[1.6] text-[#687080]">
                Pick a time below. You get a written plan within 24 hours of the call.
              </p>
            </div>
            <a
              href={SITE_LINKS.booking}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('calendly_booking', { source: 'external_link' })}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#E3E6EC] px-5 text-[14px] font-medium text-[#111318] whitespace-nowrap transition-colors duration-150 hover:border-[#111318]"
            >
              <Calendar className="h-4 w-4 text-[#365CFF]" strokeWidth={1.5} aria-hidden="true" />
              Open Calendly in new tab
            </a>
          </div>

          <div className="mt-8 overflow-hidden rounded-[12px] border border-[#E3E6EC] bg-[#F7F8FA]">
            <iframe
              title="Calendly booking for DYNAMIC. free AI audit"
              src={`${SITE_LINKS.booking}?hide_gdpr_banner=1`}
              className="h-[680px] w-full border-0 bg-[#FFFFFF]"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </>
  );
}
