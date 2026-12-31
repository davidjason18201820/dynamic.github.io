export const SITE_LINKS = {
  booking: 'https://calendly.com/davidjason1820/free-quotes',
  whatsapp: 'https://wa.me/2349159441820',
  email: 'mailto:davidjason1820@gmail.com',
  x: 'https://x.com/davidjason1820',
  instagram: 'https://instagram.com/davidjason1820',
  substack: 'https://davidjason1820.substack.com',
  personalSite: 'https://davidjason.is-a.dev/',
  shopNeoLife: 'https://shopneolife.com/davidjason1820',
} as const;

export interface VerifiedCaseStudy {
  title: string;
  client: string;
  summary: string;
  result: string;
  href?: string;
}

export interface VerifiedTestimonial {
  quote: string;
  author: string;
  role: string;
  business: string;
}

/**
 * Single setting switch for case studies and testimonials.
 * Off by default until real, verified client evidence is added below.
 */
export const SITE_FEATURE_FLAGS = {
  showCaseStudies: false,
  showTestimonials: false,
} as const;

export const VERIFIED_CASE_STUDIES: VerifiedCaseStudy[] = [];
export const VERIFIED_TESTIMONIALS: VerifiedTestimonial[] = [];

export interface PricingTier {
  name: string;
  price: string;
  summary: string;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    name: 'Free audit',
    price: '$0',
    summary: '30-minute review of one workflow. Written plan within 24 hours of the call.',
  },
  {
    name: 'Sprint',
    price: 'from $1,500',
    summary: 'One focused build such as a call agent, follow-up flow or landing page.',
  },
  {
    name: 'Growth Build',
    price: 'from $4,000',
    summary: 'Connected workflows, AI agents and the website or online store behind them.',
  },
  {
    name: 'AI Partner',
    price: 'from $2,000 a month',
    summary: 'Ongoing fixes, updates and improvements as your team uses the system.',
  },
];

export const AUDIT_HREF = '/contact#calendar';

export interface NavItem {
  label: string;
  href: string;
}

export const HEADER_NAV: NavItem[] = [
  { label: 'Services', href: '/services' },
  { label: 'Work', href: '/work' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'About', href: '/about' },
  { label: 'Insights', href: '/insights' },
  { label: 'Contact', href: '/contact' },
];

export const FOOTER_PRIMARY_NAV: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Work', href: '/work' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'About', href: '/about' },
  { label: 'Insights', href: '/insights' },
  { label: 'Contact', href: '/contact' },
];

export const FOOTER_SECONDARY_NAV: NavItem[] = [
  { label: 'Website checker', href: '/website-checker' },
  { label: 'Platforms', href: '/platforms' },
  { label: 'Privacy', href: '/privacy' },
  { label: 'Terms', href: '/terms' },
];

export const FOOTER_EXTERNAL_LINKS: NavItem[] = [
  { label: 'X', href: SITE_LINKS.x },
  { label: 'Instagram', href: SITE_LINKS.instagram },
  { label: 'Substack', href: SITE_LINKS.substack },
  { label: 'Personal site', href: SITE_LINKS.personalSite },
  { label: 'Neolife Int', href: SITE_LINKS.shopNeoLife },
];

export interface ServiceDefinition {
  slug: string;
  path: string;
  title: string;
  shortTitle: string;
  summary: string;
  problem: string;
  whatWeBuild: string[];
  morningOutcome: string;
}

export const SERVICES: ServiceDefinition[] = [
  {
    slug: 'ai-receptionist',
    path: '/services/ai-receptionist',
    title: 'AI receptionist',
    shortTitle: 'AI receptionist',
    summary: 'Answers calls and messages after closing time, gathers details, and books slots.',
    problem:
      'Missed phone calls go straight to voicemail. Most callers move on to the next business instead of waiting until morning.',
    whatWeBuild: [
      'A calm voice and message receptionist trained on your hours, services and rules.',
      'Structured call capture covering name, contact details, urgency and preferred time.',
      'Direct calendar booking or clear morning handoff notes for your team.',
    ],
    morningOutcome: 'Your team opens the desk at 8 AM to booked calls and clean summaries.',
  },
  {
    slug: 'lead-follow-up',
    path: '/services/lead-follow-up',
    title: 'Lead follow-up',
    shortTitle: 'Lead follow-up',
    summary: 'Replies to new enquiries promptly and checks back before interested buyers go cold.',
    problem:
      'Web forms sit unread overnight or between client jobs. Slow replies quietly hand warm leads to competitors.',
    whatWeBuild: [
      'Instant acknowledgement messages via email, SMS or WhatsApp tailored to the enquiry.',
      'Timed follow-up reminders that stop the moment a person replies or books.',
      'Simple pipeline tracking so you can see who is waiting on a response.',
    ],
    morningOutcome: 'Every enquiry gets a polite, timely answer without manual chasing.',
  },
  {
    slug: 'chat-assistant',
    path: '/services/chat-assistant',
    title: 'Chat assistant',
    shortTitle: 'Chat assistant',
    summary: 'Answers common customer questions on your site and routes serious enquiries to you.',
    problem:
      'Visitors leave websites when they cannot find a straightforward answer about pricing, service areas or availability.',
    whatWeBuild: [
      'A website assistant grounded strictly in your approved services, policies and FAQs.',
      'Clear handover to email, WhatsApp or your audit calendar when a human is needed.',
      'Clean transcripts so you spot repeated questions worth adding to your site.',
    ],
    morningOutcome: 'Visitors get honest answers immediately and ready buyers reach your calendar.',
  },
  {
    slug: 'workflow-automation',
    path: '/services/workflow-automation',
    title: 'Workflow automation',
    shortTitle: 'Workflow automation',
    summary: 'Connects forms, spreadsheets, invoices and calendars so work stops stalling in inboxes.',
    problem:
      'Copying details between emails, quotes, CRMs and folders eats hours every week and introduces missed steps.',
    whatWeBuild: [
      'Automated handoffs between your web form, CRM, calendar and document tools.',
      'Error notifications so nothing fails silently behind the scenes.',
      'Plain documentation showing exactly how each automation works.',
    ],
    morningOutcome: 'Admin happens reliably in the background while your team focuses on delivery.',
  },
  {
    slug: 'websites-stores',
    path: '/services/websites-stores',
    title: 'Websites & stores',
    shortTitle: 'Websites & stores',
    summary: 'Clear, fast websites and online stores built around bookings, enquiries and checkout.',
    problem:
      'Slow or confusing sites make visitors hesitate before booking a call or completing an order.',
    whatWeBuild: [
      'Fast, mobile-ready pages structured around clear customer questions and one action.',
      'Straightforward booking forms, enquiry paths and online store checkouts.',
      'Clean setup that connects straight into your follow-up and automation tools.',
    ],
    morningOutcome: 'Your website works cleanly on phones and desktops from first click to booking.',
  },
];

export interface ExampleProject {
  slug: string;
  label: 'Example';
  title: string;
  sector: string;
  timeStamp: string;
  imageSrc: string;
  imageAlt: string;
  summary: string;
  situation: string;
  approach: string[];
  handoff: string;
  relatedService: string;
}

export const EXAMPLE_PROJECTS: ExampleProject[] = [
  {
    slug: 'clinic-after-hours-desk',
    label: 'Example',
    title: 'Clinic after-hours desk',
    sector: 'Clinics',
    timeStamp: '6 PM',
    imageSrc: '/images/clinic-reception-night.webp',
    imageAlt: 'Closed clinic reception desk at dusk lit by one warm lamp beside an unanswered desk phone.',
    summary: 'Example workflow showing how a dental or medical clinic handles evening booking calls.',
    situation:
      'Patients often look for appointments after work when reception is closed. Calls drop to voicemail and front-desk staff spend the first hour of the morning returning missed calls.',
    approach: [
      'AI receptionist answers with the clinic name, opening hours and simple triage rules.',
      'Captures patient name, callback number, visit type and preferred morning slot.',
      'Flags urgent requests for immediate human review and drafts a tidy 8 AM desk list.',
    ],
    handoff: 'Front-desk staff start the morning calling back confirmed requests with full context.',
    relatedService: '/services/ai-receptionist',
  },
  {
    slug: 'home-services-quote-follow-up',
    label: 'Example',
    title: 'Trades quote follow-up',
    sector: 'Home services',
    timeStamp: '7 PM',
    imageSrc: '/images/trades-van-dusk.webp',
    imageAlt: 'Parked tradesperson van at dusk with warm streetlight and soft dashboard glow.',
    summary: 'Example workflow showing how a home-services business stops web quotes from going cold.',
    situation:
      'Technicians are on tools during the day. Quote requests arrive by phone and form, and follow-up slips until the homeowner hires another firm.',
    approach: [
      'Sends a prompt reply confirming the job address, issue photo and expected quote timing.',
      'Checks back politely if a written quote has not been opened or answered.',
      'Stops all automated reminders as soon as the customer replies or books a visit.',
    ],
    handoff: 'Owners return to their laptop seeing only quotes that still need attention.',
    relatedService: '/services/lead-follow-up',
  },
  {
    slug: 'online-store-order-desk',
    label: 'Example',
    title: 'Online store support assistant',
    sector: 'Online stores',
    timeStamp: '8 PM',
    imageSrc: '/images/packing-table-evening.webp',
    imageAlt: 'Online shop packing table after hours with sealed parcels and a quiet workbench lamp.',
    summary: 'Example workflow showing how a store answers delivery and return questions overnight.',
    situation:
      'Shoppers hesitate at checkout over delivery timelines, sizing and return rules. Small unanswered questions turn into abandoned baskets.',
    approach: [
      'Answers common pre-purchase questions using the store’s published policy pages.',
      'Collects order numbers for complex issues and forwards them to the morning inbox.',
      'Logs frequent objections so product pages can be made clearer.',
    ],
    handoff: 'Support staff review only genuine edge cases instead of repeating shipping policy.',
    relatedService: '/services/chat-assistant',
  },
  {
    slug: 'law-firm-intake-triage',
    label: 'Example',
    title: 'Law firm intake routing',
    sector: 'Law firms',
    timeStamp: '10 PM',
    imageSrc: '/images/desk-invoices-night.webp',
    imageAlt: 'Quiet office desk at night with stacked invoices under a warm reading lamp.',
    summary: 'Example workflow showing how an enquiry form sorts matters before the first call.',
    situation:
      'Enquiries arrive by email with inconsistent details. Fee earners spend time chasing basic facts before deciding whether a matter is a fit.',
    approach: [
      'Guides prospective clients through a short intake form tailored to practice area.',
      'Routes complete summaries straight to the right partner without giving legal advice.',
      'Sends a plain confirmation explaining when the firm will respond.',
    ],
    handoff: 'Partners start consultation calls with structured background notes already in place.',
    relatedService: '/services/workflow-automation',
  },
];

export function isExternalHref(href: string): boolean {
  return href.startsWith('http://') || href.startsWith('https://');
}

export function getCurrentYear(): number {
  return new Date().getFullYear();
}
