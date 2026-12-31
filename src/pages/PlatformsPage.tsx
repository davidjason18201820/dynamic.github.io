import { useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import {
  siCalendly,
  siClaude,
  siFigma,
  siFirebase,
  siGithub,
  siGoogle,
  siHubspot,
  siMake,
  siN8n,
  siShopify,
  siStripe,
  siSupabase,
  siWhatsapp,
  siWordpress,
  siZapier,
  type SimpleIcon,
} from 'simple-icons';
import { Link } from '../lib/router';
import { AUDIT_HREF } from '../lib/siteConfig';
import { trackEvent } from '../lib/analytics';

type PlatformCategory =
  | 'All'
  | 'AI'
  | 'Automation'
  | 'Build and data'
  | 'Websites'
  | 'Stores'
  | 'Marketing and CRM'
  | 'Messaging and booking'
  | 'Design'
  | 'Payments';

interface PlatformItem {
  id: string;
  name: string;
  category: Exclude<PlatformCategory, 'All'>;
  brandHex: string;
  icon?: SimpleIcon;
  wordmarkLabel?: string;
}

const CATEGORIES: PlatformCategory[] = [
  'All',
  'AI',
  'Automation',
  'Build and data',
  'Websites',
  'Stores',
  'Marketing and CRM',
  'Messaging and booking',
  'Design',
  'Payments',
];

const PLATFORMS: PlatformItem[] = [
  // AI
  { id: 'claude', name: 'Claude', category: 'AI', brandHex: `#${siClaude.hex}`, icon: siClaude },
  { id: 'chatgpt', name: 'ChatGPT', category: 'AI', brandHex: '#10A37F', wordmarkLabel: 'ChatGPT' },
  { id: 'openai-api', name: 'OpenAI API', category: 'AI', brandHex: '#111318', wordmarkLabel: 'OpenAI' },
  // Automation
  { id: 'n8n', name: 'n8n', category: 'Automation', brandHex: `#${siN8n.hex}`, icon: siN8n },
  { id: 'make', name: 'Make', category: 'Automation', brandHex: `#${siMake.hex}`, icon: siMake },
  { id: 'zapier', name: 'Zapier', category: 'Automation', brandHex: `#${siZapier.hex}`, icon: siZapier },
  // Build and data
  {
    id: 'google-ai-studio',
    name: 'Google AI Studio',
    category: 'Build and data',
    brandHex: `#${siGoogle.hex}`,
    icon: siGoogle,
  },
  {
    id: 'firebase',
    name: 'Firebase',
    category: 'Build and data',
    brandHex: `#${siFirebase.hex}`,
    icon: siFirebase,
  },
  {
    id: 'supabase',
    name: 'Supabase',
    category: 'Build and data',
    brandHex: `#${siSupabase.hex}`,
    icon: siSupabase,
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'Build and data',
    brandHex: `#${siGithub.hex}`,
    icon: siGithub,
  },
  // Websites
  {
    id: 'wordpress',
    name: 'WordPress',
    category: 'Websites',
    brandHex: `#${siWordpress.hex}`,
    icon: siWordpress,
  },
  // Stores
  {
    id: 'shopify',
    name: 'Shopify',
    category: 'Stores',
    brandHex: `#${siShopify.hex}`,
    icon: siShopify,
  },
  // Marketing and CRM
  {
    id: 'klaviyo',
    name: 'Klaviyo',
    category: 'Marketing and CRM',
    brandHex: '#111318',
    wordmarkLabel: 'Klaviyo',
  },
  {
    id: 'hubspot',
    name: 'HubSpot',
    category: 'Marketing and CRM',
    brandHex: `#${siHubspot.hex}`,
    icon: siHubspot,
  },
  // Messaging and booking
  {
    id: 'whatsapp-business',
    name: 'WhatsApp Business',
    category: 'Messaging and booking',
    brandHex: `#${siWhatsapp.hex}`,
    icon: siWhatsapp,
  },
  {
    id: 'calendly',
    name: 'Calendly',
    category: 'Messaging and booking',
    brandHex: `#${siCalendly.hex}`,
    icon: siCalendly,
  },
  // Design
  { id: 'figma', name: 'Figma', category: 'Design', brandHex: `#${siFigma.hex}`, icon: siFigma },
  { id: 'canva', name: 'Canva', category: 'Design', brandHex: '#00C4CC', wordmarkLabel: 'Canva' },
  // Payments
  { id: 'stripe', name: 'Stripe', category: 'Payments', brandHex: `#${siStripe.hex}`, icon: siStripe },
  {
    id: 'paystack',
    name: 'Paystack',
    category: 'Payments',
    brandHex: '#0BA4DB',
    wordmarkLabel: 'Paystack',
  },
];

function PlatformLogo({ item, active }: { item: PlatformItem; active: boolean }) {
  const color = active ? item.brandHex : '#687080';

  if (item.icon) {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-8 w-8 shrink-0 transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{ fill: color }}
        aria-hidden="true"
      >
        <path d={item.icon.path} />
      </svg>
    );
  }

  return (
    <span
      className="font-[family-name:var(--font-display)] text-[19px] font-bold tracking-[-0.02em] transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
      style={{ color }}
      aria-hidden="true"
    >
      {item.wordmarkLabel || item.name}
    </span>
  );
}

function PlatformCard({ item }: { item: PlatformItem }) {
  const [hovered, setHovered] = useState(false);

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      tabIndex={0}
      className="flex min-h-[136px] flex-col justify-between rounded-[12px] border border-[#E3E6EC] bg-[#FFFFFF] p-6 transition-colors duration-150 hover:border-[#111318]"
    >
      <div className="flex h-10 items-center">
        <PlatformLogo item={item} active={hovered} />
      </div>

      <div className="mt-5">
        <h2 className="font-[family-name:var(--font-display)] text-[18px] font-semibold leading-[1.2] text-[#111318]">
          {item.name}
        </h2>
        <p className="mt-1 text-[13px] text-[#687080]">{item.category}</p>
      </div>
    </article>
  );
}

export function PlatformsPage() {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<PlatformCategory>('All');

  const normalizedQuery = query.trim().toLowerCase();

  const filteredPlatforms = useMemo(() => {
    return PLATFORMS.filter((item) => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;
      return `${item.name} ${item.category}`.toLowerCase().includes(normalizedQuery);
    });
  }, [activeCategory, normalizedQuery]);

  return (
    <>
      <section className="bg-[#111318] pt-32 pb-[72px] text-[#FFFFFF] lg:pt-44 lg:pb-[96px]">
        <div className="mx-auto max-w-[1200px] px-6">
          <h1 className="max-w-[15ch] font-[family-name:var(--font-display)] text-[40px] font-bold leading-[1.0] tracking-[-0.03em] text-[#FFFFFF] lg:text-[72px]">
            Tools we work with
          </h1>
          <p className="mt-6 max-w-[58ch] text-[16px] leading-[1.6] text-[#A9B0BD] lg:text-[17px]">
            We build with dependable software you can keep using and hand over cleanly.
          </p>
          <p className="mt-3 text-[14px] text-[#FFB547]">
            Listing a tool does not mean a partnership.
          </p>
        </div>
      </section>

      <section className="bg-[#F7F8FA] py-[72px] text-[#111318] lg:py-[104px]">
        <div className="mx-auto max-w-[1200px] px-6">
          {/* Search + filters */}
          <div className="rounded-[12px] border border-[#E3E6EC] bg-[#FFFFFF] p-5 sm:p-6">
            <div className="max-w-[400px]">
              <label htmlFor="platforms-search" className="block text-[14px] font-medium text-[#111318]">
                Search tools
              </label>
              <div className="relative mt-2">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#687080]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <input
                  id="platforms-search"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Try Shopify, n8n, Stripe..."
                  className="min-h-[44px] w-full rounded-[6px] border border-[#E3E6EC] bg-[#F7F8FA] pl-10 pr-10 text-[15px] text-[#111318] placeholder:text-[#687080] focus:border-[#365CFF]"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="absolute right-1 top-1/2 inline-flex h-[40px] w-[40px] -translate-y-1/2 items-center justify-center rounded-full text-[#687080] hover:text-[#111318]"
                  >
                    <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            <div
              className="mt-5 flex flex-wrap gap-2 border-t border-[#E3E6EC] pt-5"
              role="group"
              aria-label="Filter tools by category"
            >
              {CATEGORIES.map((category) => {
                const selected = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActiveCategory(category)}
                    className={`min-h-[44px] rounded-full border px-4 text-[14px] font-medium whitespace-nowrap transition-colors duration-150 ${
                      selected
                        ? 'border-[#365CFF] bg-[#365CFF] text-[#FFFFFF]'
                        : 'border-[#E3E6EC] bg-[#F7F8FA] text-[#111318] hover:border-[#111318]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <p className="mt-4 text-[14px] text-[#687080]" aria-live="polite">
              Showing {filteredPlatforms.length} of {PLATFORMS.length} tools. Hover or focus a card to preview brand colour.
            </p>
          </div>

          {/* Results or empty search message */}
          {filteredPlatforms.length === 0 ? (
            <div className="mt-10 rounded-[12px] border border-[#E3E6EC] bg-[#FFFFFF] px-6 py-14 text-center">
              <p className="font-[family-name:var(--font-display)] text-[24px] font-semibold text-[#111318]">
                No tool matches. Ask us about it.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <Link
                  to={AUDIT_HREF}
                  onClick={() => trackEvent('audit_click', { placement: 'platforms_empty_search' })}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#365CFF] px-6 text-[15px] font-medium text-[#FFFFFF] transition-colors duration-150 hover:bg-[#294CE0]"
                >
                  Ask us about it
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setActiveCategory('All');
                  }}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#E3E6EC] px-5 text-[14px] font-medium text-[#111318] hover:border-[#111318]"
                >
                  Show all tools
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-8 grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {filteredPlatforms.map((item) => (
                <PlatformCard key={item.id} item={item} />
              ))}
            </div>
          )}

          <p className="mt-8 text-[14px] text-[#687080]">
            Listing a tool does not mean a partnership. All product names and trademarks belong to their respective owners.
          </p>
        </div>
      </section>
    </>
  );
}
