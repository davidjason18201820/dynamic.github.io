import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  FileText,
  MessageSquare,
  PhoneIncoming,
  RotateCcw,
  Sun,
  Moon,
  Upload,
} from 'lucide-react';
import { Wordmark } from './Wordmark';
import {
  COLOR_TOKENS,
  CONTRAST_CHECKS,
  MISSING_REFERENCES,
  SCENE_SLOTS,
  SPACING_STEPS,
} from '../data/designSystem';

type DemoFormState = 'idle' | 'loading' | 'success' | 'error';

export function StylePreview() {
  const [isAiWorking, setIsAiWorking] = useState(false);
  const [copiedToken, setCopiedToken] = useState<string | null>(null);
  const [demoEmail, setDemoEmail] = useState('');
  const [demoMessage, setDemoMessage] = useState('');
  const [demoFormState, setDemoFormState] = useState<DemoFormState>('idle');
  const [demoError, setDemoError] = useState<string | null>(null);
  const [activeContrastFilter, setActiveContrastFilter] = useState<'all' | 'review'>('all');

  const handleCopyHex = async (hex: string, name: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedToken(name);
      window.setTimeout(() => setCopiedToken((current) => (current === name ? null : current)), 1800);
    } catch {
      setCopiedToken(name);
      window.setTimeout(() => setCopiedToken((current) => (current === name ? null : current)), 1800);
    }
  };

  const handleDemoSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedEmail = demoEmail.trim();

    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setDemoFormState('error');
      setDemoError('Enter a valid work email address.');
      return;
    }

    setDemoError(null);
    setDemoFormState('loading');

    window.setTimeout(() => {
      setDemoFormState('success');
    }, 450);
  };

  const handleResetDemoForm = () => {
    setDemoEmail('');
    setDemoMessage('');
    setDemoError(null);
    setDemoFormState('idle');
  };

  const eveningScenes = SCENE_SLOTS.filter((scene) => scene.tone === 'dark');
  const morningScene = SCENE_SLOTS.find((scene) => scene.tone === 'light');
  const filteredContrast =
    activeContrastFilter === 'all'
      ? CONTRAST_CHECKS
      : CONTRAST_CHECKS.filter((item) => item.status === 'Large / UI' || item.status === 'Avoid text');

  return (
    <div className="min-h-screen bg-[#111318] text-[#FFFFFF]">
      {/* =================================================================
          Top bar (3-zone contract: wordmark — 4 links — 1 primary pill)
          ================================================================= */}
      <header className="sticky top-0 z-30 border-b border-[#2A2E37] bg-[#111318]">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-3 md:py-4">
          <a href="#evening-hero" className="shrink-0 whitespace-nowrap" aria-label="DYNAMIC. home">
            <Wordmark tone="light" isAiWorking={isAiWorking} sizeClass="text-[22px]" />
          </a>

          <nav className="hidden md:flex items-center gap-7 text-[15px] font-medium text-[#A9B0BD]">
            <a
              href="#colours"
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#FFFFFF]"
            >
              Colours
            </a>
            <a
              href="#type"
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#FFFFFF]"
            >
              Type
            </a>
            <a
              href="#components"
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#FFFFFF]"
            >
              Components
            </a>
            <a
              href="#assets"
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#FFFFFF]"
            >
              Assets
            </a>
          </nav>

          <a
            href="#attachments"
            className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#365CFF] px-5 text-[15px] font-medium text-[#FFFFFF] whitespace-nowrap shrink-0 transition-colors duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#294CE0]"
          >
            Missing files
          </a>
        </div>
      </header>

      {/* =================================================================
          6 PM — Night Canvas (#111318)
          ================================================================= */}
      <main>
        <section id="evening-hero" className="bg-[#111318] py-[72px] lg:py-[120px]">
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-7">
                <div className="mb-6 flex items-center gap-3 text-[14px] text-[#A9B0BD]">
                  <Moon className="h-4 w-4 text-[#FFB547]" strokeWidth={1.5} aria-hidden="true" />
                  <span className="tabular-nums">6 PM</span>
                  <span aria-hidden="true">·</span>
                  <span>Design system preview</span>
                </div>

                <h1 className="max-w-[15ch] font-[family-name:var(--font-display)] text-[40px] font-bold leading-[1.0] tracking-[-0.03em] text-[#FFFFFF] lg:text-[72px]">
                  Never miss a lead.
                </h1>

                <p className="mt-6 max-w-[54ch] text-[16px] leading-[1.6] text-[#A9B0BD] lg:text-[17px]">
                  The site moves from 6 PM closing time to 8 AM opening light. Evening sections stay
                  quiet and focused. Morning sections open cleanly for planning and booking.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setIsAiWorking((current) => !current)}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#365CFF] px-6 text-[15px] font-medium text-[#FFFFFF] whitespace-nowrap transition-colors duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#294CE0]"
                  >
                    {isAiWorking ? 'Stop period pulse' : 'Test AI speaking pulse'}
                  </button>

                  <a
                    href="#colours"
                    className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#2A2E37] px-6 text-[15px] font-medium text-[#FFFFFF] whitespace-nowrap transition-colors duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#A9B0BD]"
                  >
                    Inspect colours
                  </a>
                </div>

                <p className="mt-4 max-w-[56ch] text-[14px] text-[#A9B0BD]">
                  Wordmark period state: {isAiWorking ? 'pulsing (AI speaking or working).' : 'still (idle).'}
                </p>
              </div>

              {/* Example dark card & input showing evening UI tokens */}
              <div className="lg:col-span-5">
                <div className="rounded-[12px] border border-[#2A2E37] bg-[#161920] p-6">
                  <div className="flex items-center justify-between gap-4 border-b border-[#2A2E37] pb-4">
                    <h3 className="font-[family-name:var(--font-display)] text-[20px] font-semibold leading-[1.2] text-[#FFFFFF] lg:text-[24px]">
                      Example: after-hours call
                    </h3>
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#FFB547]" aria-hidden="true" />
                  </div>

                  <p className="mt-4 text-[15px] leading-[1.6] text-[#A9B0BD]">
                    A visitor calls after 6 PM. This dark card shows how border, secondary text and
                    the rare lamp highlight sit on Night.
                  </p>

                  <div className="mt-5 space-y-3">
                    <label
                      htmlFor="evening-sample-input"
                      className="block text-[14px] font-medium text-[#FFFFFF]"
                    >
                      Callback number
                    </label>
                    <input
                      id="evening-sample-input"
                      type="tel"
                      placeholder="+44 20 7946 0000"
                      className="min-h-[44px] w-full rounded-[6px] border border-[#2A2E37] bg-[#111318] px-3.5 text-[15px] text-[#FFFFFF] placeholder:text-[#A9B0BD] transition-colors duration-150 focus:border-[#365CFF]"
                    />
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#2A2E37] pt-4 text-[14px]">
                    <span className="text-[#A9B0BD]">Example preview only</span>
                    <span className="tabular-nums text-[#FFB547]">18:14</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Evening documentary scene photos */}
            <div className="mt-16 border-t border-[#2A2E37] pt-12">
              <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h2 className="font-[family-name:var(--font-display)] text-[30px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#FFFFFF] lg:text-[44px]">
                    Evening scene photos
                  </h2>
                  <p className="mt-3 max-w-[60ch] text-[16px] leading-[1.6] text-[#A9B0BD]">
                    Generated in evening documentary style with warm lamp and soft cobalt glow, no
                    people, compressed to WebP under 200 KB and lazy-loaded below the fold.
                  </p>
                </div>
                <span className="text-[14px] text-[#A9B0BD] tabular-nums">5 evening scenes · WebP</span>
              </div>

              <div className="grid gap-6 md:grid-cols-12">
                {eveningScenes.map((scene, index) => {
                  const colSpan =
                    index === 0
                      ? 'md:col-span-7'
                      : index === 1
                        ? 'md:col-span-5'
                        : 'md:col-span-4';

                  return (
                    <figure
                      key={scene.id}
                      className={`${colSpan} flex flex-col rounded-[12px] border border-[#2A2E37] bg-[#161920] p-4`}
                    >
                      <div
                        className={`${scene.aspectClass} w-full overflow-hidden rounded-[8px] border border-[#2A2E37] bg-[#111318]`}
                      >
                        <img
                          src={scene.imageSrc}
                          alt={scene.altText}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                      </div>

                      <figcaption className="mt-4 flex flex-1 flex-col justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2 text-[13px] text-[#A9B0BD]">
                            <span className="tabular-nums text-[#FFB547]">{scene.timeOfDay}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{scene.sizeLabel}</span>
                          </div>
                          <p className="mt-1 text-[16px] font-medium text-[#FFFFFF]">{scene.title}</p>
                          <p className="mt-1 text-[14px] leading-[1.5] text-[#A9B0BD]">
                            {scene.lightingBrief}
                          </p>
                        </div>
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Architectural dark-to-light seam: 6 PM -> 8 AM */}
        <div className="dusk-to-dawn-seam h-28 w-full md:h-40" aria-hidden="true" />

        {/* =================================================================
            8 AM — Day Canvas (#F7F8FA)
            ================================================================= */}
        <section id="colours" className="bg-[#F7F8FA] py-[72px] text-[#111318] lg:py-[120px]">
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <div>
                <div className="mb-4 flex items-center gap-2 text-[14px] text-[#687080]">
                  <Sun className="h-4 w-4 text-[#111318]" strokeWidth={1.5} aria-hidden="true" />
                  <span className="tabular-nums">8 AM</span>
                  <span aria-hidden="true">·</span>
                  <span>Morning canvas</span>
                </div>
                <h2 className="font-[family-name:var(--font-display)] text-[30px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#111318] lg:text-[44px]">
                  Colours and contrast
                </h2>
                <p className="mt-4 max-w-[62ch] text-[16px] leading-[1.6] text-[#687080] lg:text-[17px]">
                  Click any swatch to copy its hex value. Every foreground and background pair is
                  checked below against WCAG AA (4.5:1 body text, 3:1 large text and UI lines).
                </p>
              </div>
            </div>

            {/* Named color token swatches */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {COLOR_TOKENS.map((item) => {
                const isCopied = copiedToken === item.name;
                return (
                  <button
                    key={item.token}
                    type="button"
                    onClick={() => handleCopyHex(item.hex, item.name)}
                    className="group flex flex-col rounded-[12px] border border-[#E3E6EC] bg-[#FFFFFF] p-4 text-left transition-colors duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#365CFF]"
                  >
                    <div
                      className="h-16 w-full rounded-[6px] border border-[#E3E6EC]"
                      style={{ backgroundColor: item.hex }}
                    />
                    <div className="mt-4 flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[16px] font-semibold text-[#111318]">{item.name}</p>
                        <p className="text-[13px] text-[#687080] tabular-nums">{item.hex}</p>
                      </div>
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#687080] transition-colors duration-150 group-hover:text-[#365CFF]">
                        {isCopied ? (
                          <Check className="h-4 w-4 text-[#1F8A5B]" strokeWidth={1.5} aria-hidden="true" />
                        ) : (
                          <Copy className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                        )}
                      </span>
                    </div>
                    <p className="mt-2 text-[13px] leading-[1.5] text-[#687080]">{item.usage}</p>
                    <p className="mt-2 text-[12px] text-[#687080]">
                      {isCopied ? 'Copied to clipboard' : item.token}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Verified contrast matrix */}
            <div className="mt-14 rounded-[12px] border border-[#E3E6EC] bg-[#FFFFFF] p-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E3E6EC] pb-5">
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-[20px] font-semibold leading-[1.2] text-[#111318] lg:text-[24px]">
                    Contrast audit
                  </h3>
                  <p className="mt-1 text-[15px] text-[#687080]">
                    Four pairs need careful placement: lamp on white, action on night, error on night,
                    and success for small body copy.
                  </p>
                </div>

                <div className="inline-flex items-center gap-2 rounded-full border border-[#E3E6EC] bg-[#F7F8FA] p-1">
                  <button
                    type="button"
                    onClick={() => setActiveContrastFilter('all')}
                    className={`min-h-[36px] rounded-full px-4 text-[14px] font-medium whitespace-nowrap transition-colors duration-150 ${
                      activeContrastFilter === 'all'
                        ? 'bg-[#111318] text-[#FFFFFF]'
                        : 'text-[#687080] hover:text-[#111318]'
                    }`}
                  >
                    All pairs ({CONTRAST_CHECKS.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveContrastFilter('review')}
                    className={`min-h-[36px] rounded-full px-4 text-[14px] font-medium whitespace-nowrap transition-colors duration-150 ${
                      activeContrastFilter === 'review'
                        ? 'bg-[#111318] text-[#FFFFFF]'
                        : 'text-[#687080] hover:text-[#111318]'
                    }`}
                  >
                    Needs care (6)
                  </button>
                </div>
              </div>

              <div className="mt-2 overflow-x-auto">
                <table className="w-full min-w-[680px] border-collapse text-left text-[15px]">
                  <thead>
                    <tr className="border-b border-[#E3E6EC] text-[13px] font-medium text-[#687080]">
                      <th className="py-3 pr-4">Pair</th>
                      <th className="py-3 pr-4">Sample</th>
                      <th className="py-3 pr-4">Ratio</th>
                      <th className="py-3 pr-4">Level</th>
                      <th className="py-3">Rule</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredContrast.map((row) => (
                      <tr key={row.pair} className="border-b border-[#E3E6EC] last:border-b-0">
                        <td className="py-3 pr-4 font-medium text-[#111318]">{row.pair}</td>
                        <td className="py-3 pr-4">
                          <span
                            className="inline-flex items-center rounded-[6px] border border-[#E3E6EC] px-2.5 py-1 text-[13px] font-medium tabular-nums"
                            style={{ color: row.foreground, backgroundColor: row.background }}
                          >
                            Aa
                          </span>
                        </td>
                        <td className="py-3 pr-4 tabular-nums text-[#111318]">{row.ratio}</td>
                        <td className="py-3 pr-4 text-[14px]">
                          <span
                            className={
                              row.status === 'Avoid text'
                                ? 'font-medium text-[#C93B3B]'
                                : row.status === 'Large / UI'
                                  ? 'font-medium text-[#687080]'
                                  : 'font-medium text-[#111318]'
                            }
                          >
                            {row.status}
                          </span>
                        </td>
                        <td className="py-3 text-[14px] text-[#687080]">{row.guidance}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* Typography and spacing scale */}
        <section id="type" className="border-t border-[#E3E6EC] bg-[#FFFFFF] py-[72px] text-[#111318] lg:py-[120px]">
          <div className="mx-auto max-w-[1200px] px-6">
            <h2 className="font-[family-name:var(--font-display)] text-[30px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#111318] lg:text-[44px]">
              Typography and rhythm
            </h2>
            <p className="mt-4 max-w-[62ch] text-[16px] leading-[1.6] text-[#687080] lg:text-[17px]">
              Bricolage Grotesque handles headings (600 and 700). Instrument Sans handles body text
              (400, 500 and 600). Space Grotesk Bold is reserved for the wordmark only.
            </p>

            <div className="mt-12 divide-y divide-[#E3E6EC] rounded-[12px] border border-[#E3E6EC] bg-[#F7F8FA]">
              <div className="grid gap-4 p-6 lg:grid-cols-12 lg:items-baseline">
                <div className="text-[14px] text-[#687080] lg:col-span-3">
                  <p className="font-medium text-[#111318]">Wordmark only</p>
                  <p className="mt-1 tabular-nums">Space Grotesk · 700</p>
                </div>
                <div className="lg:col-span-9">
                  <Wordmark tone="dark" sizeClass="text-[40px]" />
                </div>
              </div>

              <div className="grid gap-4 p-6 lg:grid-cols-12 lg:items-baseline">
                <div className="text-[14px] text-[#687080] lg:col-span-3">
                  <p className="font-medium text-[#111318]">Hero headline</p>
                  <p className="mt-1 tabular-nums">72px / 40px · line 1.0</p>
                </div>
                <div className="lg:col-span-9">
                  <p className="font-[family-name:var(--font-display)] text-[40px] font-bold leading-[1.0] tracking-[-0.03em] text-[#111318] lg:text-[72px]">
                    Never miss a lead.
                  </p>
                </div>
              </div>

              <div className="grid gap-4 p-6 lg:grid-cols-12 lg:items-baseline">
                <div className="text-[14px] text-[#687080] lg:col-span-3">
                  <p className="font-medium text-[#111318]">Section heading (H2)</p>
                  <p className="mt-1 tabular-nums">44px / 30px · weight 600</p>
                </div>
                <div className="lg:col-span-9">
                  <h2 className="font-[family-name:var(--font-display)] text-[30px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#111318] lg:text-[44px]">
                    A written plan within 24 hours.
                  </h2>
                </div>
              </div>

              <div className="grid gap-4 p-6 lg:grid-cols-12 lg:items-baseline">
                <div className="text-[14px] text-[#687080] lg:col-span-3">
                  <p className="font-medium text-[#111318]">Card heading (H3)</p>
                  <p className="mt-1 tabular-nums">24px / 20px · weight 600</p>
                </div>
                <div className="lg:col-span-9">
                  <h3 className="font-[family-name:var(--font-display)] text-[20px] font-semibold leading-[1.2] text-[#111318] lg:text-[24px]">
                    Book your free AI audit
                  </h3>
                </div>
              </div>

              <div className="grid gap-4 p-6 lg:grid-cols-12 lg:items-baseline">
                <div className="text-[14px] text-[#687080] lg:col-span-3">
                  <p className="font-medium text-[#111318]">Body copy</p>
                  <p className="mt-1 tabular-nums">17px / 16px · line 1.6 · &lt;75ch</p>
                </div>
                <div className="lg:col-span-9">
                  <p className="max-w-[68ch] text-[16px] leading-[1.6] text-[#111318] lg:text-[17px]">
                    When a prospect calls, fills a form, or messages after closing time, they should
                    get a clear answer straight away. We build AI agents, automations, websites and
                    online stores so your team wakes up to sorted enquiries instead of missed ones.
                  </p>
                </div>
              </div>
            </div>

            {/* 8px spacing scale */}
            <div className="mt-14">
              <h3 className="font-[family-name:var(--font-display)] text-[20px] font-semibold leading-[1.2] text-[#111318] lg:text-[24px]">
                Spacing scale (8px base)
              </h3>
              <p className="mt-2 max-w-[60ch] text-[15px] text-[#687080]">
                Sections sit 120px apart on desktop and 72px apart on mobile inside a 1200px container
                with 24px side padding on mobile.
              </p>

              <div className="mt-6 space-y-3 rounded-[12px] border border-[#E3E6EC] bg-[#FFFFFF] p-6">
                {SPACING_STEPS.map((step) => (
                  <div key={step.px} className="grid items-center gap-4 sm:grid-cols-12">
                    <span className="text-[14px] font-medium tabular-nums text-[#111318] sm:col-span-2">
                      {step.px}px
                    </span>
                    <div className="sm:col-span-5">
                      <div
                        className="h-3 rounded-[2px] bg-[#365CFF]"
                        style={{ width: `${Math.min(step.px * 2.4, 288)}px`, maxWidth: '100%' }}
                      />
                    </div>
                    <span className="text-[14px] text-[#687080] sm:col-span-5">{step.usage}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Buttons, inputs, cards & cobalt workflow line */}
        <section id="components" className="border-t border-[#E3E6EC] bg-[#F7F8FA] py-[72px] text-[#111318] lg:py-[120px]">
          <div className="mx-auto max-w-[1200px] px-6">
            <h2 className="font-[family-name:var(--font-display)] text-[30px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#111318] lg:text-[44px]">
              Buttons, inputs and cards
            </h2>
            <p className="mt-4 max-w-[62ch] text-[16px] leading-[1.6] text-[#687080] lg:text-[17px]">
              Buttons are pills with a 44px minimum height. Inputs use a 6px radius. Cards use a
              12px radius with a single 1px border and no shadow. Press Tab to see the 2px cobalt
              focus ring.
            </p>

            {/* Buttons */}
            <div className="mt-12 rounded-[12px] border border-[#E3E6EC] bg-[#FFFFFF] p-6">
              <h3 className="font-[family-name:var(--font-display)] text-[20px] font-semibold text-[#111318] lg:text-[24px]">
                Buttons
              </h3>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => handleCopyHex('#365CFF', 'Primary button')}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#365CFF] px-6 text-[15px] font-medium text-[#FFFFFF] whitespace-nowrap transition-colors duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#294CE0]"
                >
                  Book free AI audit
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => handleCopyHex('#E3E6EC', 'Secondary button')}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#E3E6EC] bg-[#FFFFFF] px-6 text-[15px] font-medium text-[#111318] whitespace-nowrap transition-colors duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#111318]"
                >
                  View example workflow
                </button>

                <button
                  type="button"
                  disabled
                  className="inline-flex min-h-[44px] cursor-not-allowed items-center justify-center rounded-full border border-[#E3E6EC] bg-[#F7F8FA] px-6 text-[15px] font-medium text-[#687080] whitespace-nowrap opacity-70"
                >
                  Disabled button
                </button>
              </div>
              <p className="mt-4 text-[14px] text-[#687080]">
                Hover transitions settle in 180ms with cubic-bezier(0.16, 1, 0.3, 1).
              </p>
            </div>

            {/* Interactive Inputs & States */}
            <div className="mt-8 grid gap-8 lg:grid-cols-12">
              <form
                onSubmit={handleDemoSubmit}
                noValidate
                className="rounded-[12px] border border-[#E3E6EC] bg-[#FFFFFF] p-6 lg:col-span-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-[family-name:var(--font-display)] text-[20px] font-semibold text-[#111318] lg:text-[24px]">
                      Form inputs and states
                    </h3>
                    <p className="mt-1 text-[15px] text-[#687080]">
                      Try submitting empty to test the error state, or enter an email to test loading
                      and success.
                    </p>
                  </div>
                  <span className="text-[13px] text-[#687080] whitespace-nowrap">Example</span>
                </div>

                <div className="mt-6 space-y-5">
                  <div>
                    <label
                      htmlFor="demo-email"
                      className="block text-[14px] font-medium text-[#111318]"
                    >
                      Work email
                    </label>
                    <input
                      id="demo-email"
                      type="email"
                      value={demoEmail}
                      onChange={(event) => {
                        setDemoEmail(event.target.value);
                        if (demoFormState === 'error') {
                          setDemoFormState('idle');
                          setDemoError(null);
                        }
                      }}
                      placeholder="owner@business.com"
                      aria-invalid={demoFormState === 'error'}
                      className={`mt-2 min-h-[44px] w-full rounded-[6px] border bg-[#FFFFFF] px-3.5 text-[15px] text-[#111318] placeholder:text-[#687080] transition-colors duration-150 ${
                        demoFormState === 'error'
                          ? 'border-[#C93B3B]'
                          : demoFormState === 'success'
                            ? 'border-[#1F8A5B]'
                            : 'border-[#E3E6EC] focus:border-[#365CFF]'
                      }`}
                    />
                    {demoFormState === 'error' && demoError && (
                      <p className="mt-2 flex items-center gap-2 text-[14px] text-[#C93B3B]">
                        <AlertCircle className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                        <span>{demoError}</span>
                      </p>
                    )}
                    {demoFormState === 'success' && (
                      <p className="mt-2 flex items-center gap-2 text-[14px] text-[#111318]">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1F8A5B]" strokeWidth={1.5} aria-hidden="true" />
                        <span>Preview saved. In the live site this writes to Firestore.</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="demo-message"
                      className="block text-[14px] font-medium text-[#111318]"
                    >
                      Where enquiries slip through
                    </label>
                    <textarea
                      id="demo-message"
                      rows={3}
                      value={demoMessage}
                      onChange={(event) => setDemoMessage(event.target.value)}
                      placeholder="Example: calls go to voicemail after 6 PM and we call back the next afternoon."
                      className="mt-2 w-full rounded-[6px] border border-[#E3E6EC] bg-[#FFFFFF] p-3.5 text-[15px] text-[#111318] placeholder:text-[#687080] transition-colors duration-150 focus:border-[#365CFF]"
                    />
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    disabled={demoFormState === 'loading'}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#365CFF] px-6 text-[15px] font-medium text-[#FFFFFF] whitespace-nowrap transition-colors duration-150 hover:bg-[#294CE0] disabled:opacity-60"
                  >
                    {demoFormState === 'loading' ? 'Checking input...' : 'Test submit state'}
                  </button>
                  <button
                    type="button"
                    onClick={handleResetDemoForm}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#E3E6EC] bg-[#FFFFFF] px-5 text-[15px] font-medium text-[#111318] whitespace-nowrap transition-colors duration-150 hover:border-[#111318]"
                  >
                    <RotateCcw className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                    Reset
                  </button>
                </div>
              </form>

              {/* Static state reference card */}
              <div className="rounded-[12px] border border-[#E3E6EC] bg-[#FFFFFF] p-6 lg:col-span-5">
                <h3 className="font-[family-name:var(--font-display)] text-[20px] font-semibold text-[#111318] lg:text-[24px]">
                  Quiet card anatomy
                </h3>
                <p className="mt-2 text-[15px] leading-[1.6] text-[#687080]">
                  Single 1px border, 12px corner radius, generous padding, and no stacked cards
                  inside cards.
                </p>

                <div className="mt-6 divide-y divide-[#E3E6EC] border-t border-b border-[#E3E6EC]">
                  <div className="flex items-center justify-between py-3.5 text-[15px]">
                    <span className="text-[#687080]">Border radius</span>
                    <span className="font-medium tabular-nums text-[#111318]">12px card / 6px input</span>
                  </div>
                  <div className="flex items-center justify-between py-3.5 text-[15px]">
                    <span className="text-[#687080]">Border weight</span>
                    <span className="font-medium tabular-nums text-[#111318]">1px solid #E3E6EC</span>
                  </div>
                  <div className="flex items-center justify-between py-3.5 text-[15px]">
                    <span className="text-[#687080]">Icon weight</span>
                    <span className="font-medium tabular-nums text-[#111318]">Lucide 1.5px stroke</span>
                  </div>
                  <div className="flex items-center justify-between py-3.5 text-[15px]">
                    <span className="text-[#687080]">Touch target</span>
                    <span className="font-medium tabular-nums text-[#111318]">44px minimum</span>
                  </div>
                </div>

                <p className="mt-5 text-[14px] text-[#687080]">
                  Semantic states always include plain text alongside colour so meaning stays clear
                  for every reader.
                </p>
              </div>
            </div>

            {/* Workflow connector lines (Stripe principle: fine cobalt lines joining steps) */}
            <div className="mt-10 rounded-[12px] border border-[#E3E6EC] bg-[#FFFFFF] p-6 lg:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-[family-name:var(--font-display)] text-[20px] font-semibold text-[#111318] lg:text-[24px]">
                  Example workflow connector
                </h3>
                <span className="text-[14px] text-[#687080]">Example · fine cobalt 1px lines</span>
              </div>

              <ol className="mt-8 grid gap-6 md:grid-cols-4 md:gap-0">
                {[
                  {
                    step: '01',
                    title: 'Call arrives',
                    desc: 'Enquiry comes in after closing time.',
                    Icon: PhoneIncoming,
                  },
                  {
                    step: '02',
                    title: 'Answered clearly',
                    desc: 'Agent collects name, need and preferred time.',
                    Icon: MessageSquare,
                  },
                  {
                    step: '03',
                    title: 'Booked in',
                    desc: 'Slot confirmed without double-booking.',
                    Icon: Calendar,
                  },
                  {
                    step: '04',
                    title: 'Morning summary',
                    desc: 'Team reads clean notes at 8 AM.',
                    Icon: FileText,
                  },
                ].map(({ step, title, desc, Icon }, index, array) => (
                  <li key={step} className="relative flex flex-col md:pr-6">
                    <div className="flex items-center">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#365CFF] bg-[#FFFFFF] text-[#365CFF]">
                        <Icon className="h-[18px] w-[18px]" strokeWidth={1.5} aria-hidden="true" />
                      </span>
                      {index < array.length - 1 && (
                        <span
                          className="ml-3 hidden h-px flex-1 bg-[#365CFF] md:block"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <p className="mt-4 text-[13px] tabular-nums text-[#687080]">{step}</p>
                    <p className="mt-1 text-[17px] font-semibold text-[#111318]">{title}</p>
                    <p className="mt-1 max-w-[26ch] text-[14px] leading-[1.55] text-[#687080]">
                      {desc}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Brand assets, OG card, favicon & 8 AM reception slot */}
        <section id="assets" className="border-t border-[#E3E6EC] bg-[#FFFFFF] py-[72px] text-[#111318] lg:py-[120px]">
          <div className="mx-auto max-w-[1200px] px-6">
            <h2 className="font-[family-name:var(--font-display)] text-[30px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#111318] lg:text-[44px]">
              Wordmark, icons and social card
            </h2>
            <p className="mt-4 max-w-[62ch] text-[16px] leading-[1.6] text-[#687080] lg:text-[17px]">
              Generated as crisp vector and PNG files ready for browsers, mobile home screens and
              social sharing previews.
            </p>

            <div className="mt-12 grid gap-6 lg:grid-cols-12">
              {/* Wordmark light & dark */}
              <div className="flex flex-col justify-between gap-4 rounded-[12px] border border-[#E3E6EC] bg-[#F7F8FA] p-6 lg:col-span-5">
                <div className="flex h-28 items-center justify-center rounded-[8px] border border-[#E3E6EC] bg-[#FFFFFF]">
                  <Wordmark tone="dark" sizeClass="text-[32px]" />
                </div>
                <div className="flex h-28 items-center justify-center rounded-[8px] border border-[#2A2E37] bg-[#111318]">
                  <Wordmark tone="light" isAiWorking={isAiWorking} sizeClass="text-[32px]" />
                </div>
                <p className="text-[14px] text-[#687080]">
                  Dark on light, white on dark. Cobalt period always stays #365CFF.
                </p>
              </div>

              {/* Favicon + Apple touch icon */}
              <div className="flex flex-col justify-between rounded-[12px] border border-[#E3E6EC] bg-[#F7F8FA] p-6 lg:col-span-7">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="flex flex-col items-start gap-4">
                    <div className="flex h-20 w-20 items-center justify-center rounded-[12px] border border-[#E3E6EC] bg-[#FFFFFF] p-2">
                      <img
                        src="/favicon.svg"
                        alt="DYNAMIC. favicon: white D with cobalt dot on a dark rounded square"
                        className="h-12 w-12"
                        width={48}
                        height={48}
                      />
                    </div>
                    <div>
                      <p className="text-[16px] font-semibold text-[#111318]">Favicon</p>
                      <p className="mt-1 text-[14px] text-[#687080]">
                        SVG vector at /favicon.svg. Dark rounded square with white D and cobalt dot.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col items-start gap-4">
                    <div className="flex h-20 w-20 items-center justify-center rounded-[12px] border border-[#E3E6EC] bg-[#FFFFFF] p-2">
                      <img
                        src="/apple-touch-icon.png"
                        alt="DYNAMIC. Apple touch icon at 180 by 180 pixels"
                        className="h-14 w-14 rounded-[12px]"
                        width={56}
                        height={56}
                      />
                    </div>
                    <div>
                      <p className="text-[16px] font-semibold text-[#111318]">Apple touch icon</p>
                      <p className="mt-1 text-[14px] text-[#687080]">
                        180×180 PNG at /apple-touch-icon.png for iOS and Android bookmarks.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Social image 1200x630 live preview */}
            <div className="mt-8 rounded-[12px] border border-[#E3E6EC] bg-[#F7F8FA] p-6">
              <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-[family-name:var(--font-display)] text-[20px] font-semibold text-[#111318] lg:text-[24px]">
                  Social image preview
                </h3>
                <span className="text-[14px] text-[#687080] tabular-nums">1200 × 630 · /og-image.png</span>
              </div>

              <div className="cobalt-line-grid relative flex aspect-[1200/630] w-full flex-col justify-between overflow-hidden rounded-[12px] border border-[#2A2E37] bg-[#111318] p-6 sm:p-10 lg:p-14">
                <div>
                  <Wordmark tone="light" sizeClass="text-[20px] sm:text-[26px] lg:text-[32px]" />
                  <div className="mt-3 h-[2px] w-16 bg-[#365CFF] sm:w-24" aria-hidden="true" />
                </div>

                <div>
                  <p className="font-[family-name:var(--font-display)] text-[28px] font-bold leading-[1.0] tracking-[-0.03em] text-[#FFFFFF] sm:text-[48px] lg:text-[68px]">
                    Never miss a lead.
                  </p>
                  <p className="mt-3 text-[14px] text-[#A9B0BD] sm:text-[20px] lg:text-[24px]">
                    AI agents, automations, websites &amp; stores.
                  </p>
                </div>

                <div className="hidden items-center gap-3 border-t border-[#2A2E37] pt-4 text-[14px] text-[#A9B0BD] sm:flex">
                  <span className="h-2 w-2 rounded-full bg-[#FFB547]" aria-hidden="true" />
                  <span>After closing time, every enquiry still gets answered.</span>
                </div>
              </div>
            </div>

            {/* Morning reception photo */}
            {morningScene && (
              <figure className="mt-10 rounded-[12px] border border-[#E3E6EC] bg-[#F7F8FA] p-4 sm:p-6">
                <div
                  className={`${morningScene.aspectClass} w-full overflow-hidden rounded-[8px] border border-[#E3E6EC] bg-[#FFFFFF]`}
                >
                  <img
                    src={morningScene.imageSrc}
                    alt={morningScene.altText}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[14px] text-[#687080]">
                  <span>
                    <strong className="font-medium text-[#111318]">{morningScene.title}</strong> ·{' '}
                    {morningScene.lightingBrief}
                  </span>
                  <span className="tabular-nums">8 AM · {morningScene.sizeLabel}</span>
                </figcaption>
              </figure>
            )}
          </div>
        </section>

        {/* Assets status & reference screenshots guide */}
        <section id="attachments" className="border-t border-[#E3E6EC] bg-[#F7F8FA] py-[72px] text-[#111318] lg:py-[120px]">
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="mb-4 flex items-center gap-2 text-[14px] text-[#687080]">
                  <Upload className="h-4 w-4 text-[#111318]" strokeWidth={1.5} aria-hidden="true" />
                  <span>Media status</span>
                </div>
                <h2 className="font-[family-name:var(--font-display)] text-[30px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#111318] lg:text-[44px]">
                  Photos ready, screenshots optional
                </h2>
                <p className="mt-4 max-w-[46ch] text-[16px] leading-[1.6] text-[#687080]">
                  All six documentary scene photos are generated, compressed to WebP under 200 KB,
                  and wired in. External third-party sites cannot be screenshotted from here, so
                  upload captures only if you want specific layouts matched closely.
                </p>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
                <div className="rounded-[12px] border border-[#E3E6EC] bg-[#FFFFFF] p-6">
                  <h3 className="font-[family-name:var(--font-display)] text-[20px] font-semibold text-[#111318]">
                    6 scene photos (ready)
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-[15px] text-[#687080]">
                    {SCENE_SLOTS.map((scene) => (
                      <li key={scene.id} className="flex items-start justify-between gap-3">
                        <span className="flex items-start gap-2.5">
                          <span className="mt-0.5 text-[13px] tabular-nums text-[#111318]">
                            {scene.timeOfDay}
                          </span>
                          <span>{scene.title}</span>
                        </span>
                        <span className="shrink-0 text-[13px] tabular-nums text-[#687080]">
                          {scene.sizeLabel.replace('WebP · ', '')}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-[12px] border border-[#E3E6EC] bg-[#FFFFFF] p-6">
                  <h3 className="font-[family-name:var(--font-display)] text-[20px] font-semibold text-[#111318]">
                    5 reference screenshots
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-[15px] text-[#687080]">
                    {MISSING_REFERENCES.map((item) => (
                      <li key={item} className="leading-[1.5]">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet footer */}
      <footer className="border-t border-[#E3E6EC] bg-[#FFFFFF] py-10 text-[#111318]">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-6 sm:flex-row sm:items-center">
          <Wordmark tone="dark" sizeClass="text-[18px]" />
          <p className="text-[14px] text-[#687080]">
            Design system preview · Based in Abuja, working remotely worldwide.
          </p>
        </div>
      </footer>
    </div>
  );
}
