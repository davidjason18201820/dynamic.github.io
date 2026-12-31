export type ConceptProjectSlug =
  | 'clinic-call-agent'
  | 'home-services-lead-follow-up'
  | 'salon-spa-booking-chat'
  | 'invoice-receipt-processing'
  | 'weekly-ai-report'
  | 'online-store-email-flows'
  | 'law-firm-guided-intake'
  | 'fintech-brand-identity';

export interface ProjectWorkflowStep {
  name: string;
  detail: string;
}

export interface ConceptProject {
  slug: ConceptProjectSlug;
  number: string;
  label: 'Concept Project';
  title: string;
  sector: string;
  imageSrc: string;
  imageAlt: string;
  summary: string;
  challenge: string;
  solution: string;
  workflow: ProjectWorkflowStep[];
  typicalTools: string[];
  whatWouldBeMeasured: string[];
  relatedServicePath: string;
  relatedServiceLabel: string;
}

export const CONCEPT_PROJECTS: ConceptProject[] = [
  {
    slug: 'clinic-call-agent',
    number: '01',
    label: 'Concept Project',
    title: 'Clinic call agent',
    sector: 'Clinics',
    imageSrc: '/images/clinic-reception-night.webp',
    imageAlt: 'Closed clinic reception desk at dusk lit by one warm lamp beside an unanswered desk phone.',
    summary: 'Turns missed evening phone calls into structured morning bookings and clean summaries.',
    challenge: 'Calls missed at the desk.',
    solution: 'Transcript to booking calendar.',
    workflow: [
      { name: 'Answer call', detail: 'Greets in the clinic name and clearly states it is an AI receptionist.' },
      { name: 'Take transcript', detail: 'Records patient name, phone number and reason for visit without medical advice.' },
      { name: 'Check calendar', detail: 'Matches requested times against approved appointment slots only.' },
      { name: 'Book and summarise', detail: 'Adds the slot to the calendar and leaves a morning note for reception.' },
    ],
    typicalTools: [
      'Phone number with after-hours forwarding',
      'Voice AI service configured with clinic refusal rules',
      'Clinic calendar (Google Calendar, Outlook or booking system)',
      'Shared reception inbox for morning summaries',
    ],
    whatWouldBeMeasured: ['Calls answered', 'Bookings', 'Handovers'],
    relatedServicePath: '/services/ai-receptionist',
    relatedServiceLabel: 'AI receptionist',
  },
  {
    slug: 'home-services-lead-follow-up',
    number: '02',
    label: 'Concept Project',
    title: 'Home services lead follow-up',
    sector: 'Home services',
    imageSrc: '/images/trades-van-dusk.webp',
    imageAlt: 'Parked tradesperson van at dusk with warm streetlight and soft dashboard glow.',
    summary: 'Replies immediately to quote requests, checks job details and hands ready callers to the owner.',
    challenge: 'Slow replies.',
    solution: 'Instant reply and qualification.',
    workflow: [
      { name: 'Lead captured', detail: 'Collects web form, ad enquiry or missed-call alert.' },
      { name: 'Instant reply', detail: 'Sends a polite confirmation within a minute on permitted channels.' },
      { name: 'Qualify job', detail: 'Asks postcode, job type and preferred day to filter urgent work.' },
      { name: 'Notify owner', detail: 'Logs the qualified lead in the CRM and stops chasing once answered.' },
    ],
    typicalTools: [
      'Website quote form or call-tracking alert',
      'SMS, email or WhatsApp Business messaging',
      'Simple CRM or structured job board',
      'Workflow automation with opt-out and reply-stop rules',
    ],
    whatWouldBeMeasured: ['Reply time', 'Qualified leads'],
    relatedServicePath: '/services/lead-follow-up',
    relatedServiceLabel: 'Lead follow-up',
  },
  {
    slug: 'salon-spa-booking-chat',
    number: '03',
    label: 'Concept Project',
    title: 'Salon and spa booking chat',
    sector: 'Salons & spas',
    imageSrc: '/images/salon-chair-lamp.webp',
    imageAlt: 'Quiet salon chair under a single warm lamp after closing time.',
    summary: 'Lets clients pick a treatment and confirm an open slot right inside a calm website chat.',
    challenge: 'Booking by message takes time.',
    solution: 'Chat with “Book Slot”.',
    workflow: [
      { name: 'Client opens chat', detail: 'Picks a service or asks about opening hours and prep notes.' },
      { name: 'Check open times', detail: 'Reads real availability from the salon calendar.' },
      { name: 'Click Book Slot', detail: 'Client selects a time card and confirms contact details.' },
      { name: 'Send reminder', detail: 'Issues booking confirmation and a gentle appointment reminder.' },
    ],
    typicalTools: [
      'Website chat widget matched to the salon design',
      'Salon booking calendar with real-time slot lookup',
      'SMS or email appointment reminders',
      'Staff handover inbox for custom colour or group requests',
    ],
    whatWouldBeMeasured: ['Bookings', 'No-shows'],
    relatedServicePath: '/services/chat-assistant',
    relatedServiceLabel: 'Chat assistant',
  },
  {
    slug: 'invoice-receipt-processing',
    number: '04',
    label: 'Concept Project',
    title: 'Invoice and receipt processing',
    sector: 'Operations',
    imageSrc: '/images/desk-invoices-night.webp',
    imageAlt: 'Quiet office desk at night with stacked invoices under a warm reading lamp.',
    summary: 'Pulls supplier fields out of PDFs and photos, flags mismatches for review and sends clean records to accounting.',
    challenge: 'Manual typing.',
    solution: 'Capture, extract, verify, send to accounting.',
    workflow: [
      { name: 'Capture', detail: 'Watches a shared accounts inbox or upload folder for PDFs and photos.' },
      { name: 'Extract', detail: 'Reads supplier name, invoice number, date, tax and total amount.' },
      { name: 'Verify', detail: 'Flags duplicates, missing fields or unusual totals for a human check.' },
      { name: 'Send to accounting', detail: 'Pushes approved rows into your accounting tool and archives the file.' },
    ],
    typicalTools: [
      'Shared email inbox or cloud drive watch folder',
      'Document extraction service with validation rules',
      'Human approval queue before posting entries',
      'Accounting software integration (e.g. Xero or QuickBooks)',
    ],
    whatWouldBeMeasured: ['Time per document', 'Corrections'],
    relatedServicePath: '/services/workflow-automation',
    relatedServiceLabel: 'Workflow automation',
  },
  {
    slug: 'weekly-ai-report',
    number: '05',
    label: 'Concept Project',
    title: 'Weekly AI report at 7:00 AM',
    sector: 'Operations',
    imageSrc: '/images/clinic-reception-morning.webp',
    imageAlt: 'Bright clinic reception desk in clean morning daylight.',
    summary: 'Brings enquiries, bookings, response times and open tasks into one crisp Monday briefing.',
    challenge: 'Numbers spread across tools.',
    solution: '“Needs you / What happened / Opportunity”.',
    workflow: [
      { name: 'Pull figures', detail: 'Gathers weekly totals from calendar, inbox, CRM and store tools.' },
      { name: 'Clean duplicates', detail: 'Normalises dates, statuses and repeat test enquiries.' },
      { name: 'Draft summary', detail: 'Writes three short sections: Needs you, What happened, Opportunity.' },
      { name: 'Deliver at 7:00 AM', detail: 'Emails a concise one-screen report ready before the week starts.' },
    ],
    typicalTools: [
      'Read-only connectors to CRM, calendar, forms and store',
      'Scheduled weekly workflow (7:00 AM local time)',
      'Plain summary template with limits noted clearly',
      'Email or Slack delivery channel for founders',
    ],
    whatWouldBeMeasured: ['Reports opened', 'Actions taken'],
    relatedServicePath: '/services/workflow-automation',
    relatedServiceLabel: 'Workflow automation',
  },
  {
    slug: 'online-store-email-flows',
    number: '06',
    label: 'Concept Project',
    title: 'Online store email flows',
    sector: 'Online stores',
    imageSrc: '/images/packing-table-evening.webp',
    imageAlt: 'Online shop packing table after hours with sealed parcels and a quiet workbench lamp.',
    summary: 'Keeps subscribed shoppers informed from left cart to delivery follow-up and quiet-customer check-ins.',
    challenge: 'Carts and repeat sales lost.',
    solution: 'Abandoned cart, post-purchase, win-back.',
    workflow: [
      { name: 'Abandoned cart', detail: 'Reminds subscribed shoppers once or twice with plain return links.' },
      { name: 'Post-purchase', detail: 'Confirms order timing, care tips and clear support options.' },
      { name: 'Win-back', detail: 'Re-engages past buyers gently after an agreed quiet period.' },
      { name: 'Respect opt-out', detail: 'Stops automatically on purchase, reply or unsubscribe.' },
    ],
    typicalTools: [
      'Online store platform (e.g. Shopify or WooCommerce)',
      'Email marketing platform with consent tracking',
      'Order and cart event triggers',
      'Simple unsubscribe and suppression rules',
    ],
    whatWouldBeMeasured: ['Recovered orders', 'Unsubscribes'],
    relatedServicePath: '/services/websites-stores',
    relatedServiceLabel: 'Websites & stores',
  },
  {
    slug: 'law-firm-guided-intake',
    number: '07',
    label: 'Concept Project',
    title: 'Law firm website with guided intake',
    sector: 'Law firms',
    imageSrc: '/images/desk-invoices-night.webp',
    imageAlt: 'Quiet office desk at night with stacked documents under a warm reading lamp.',
    summary: 'Guides prospective clients through short practice-area questions before routing clean notes to a partner.',
    challenge: 'Incomplete enquiries.',
    solution: 'Step-by-step intake, no legal advice.',
    workflow: [
      { name: 'Choose matter type', detail: 'Clear cards guide visitors without legal jargon or advice.' },
      { name: 'Collect facts', detail: 'Asks concise questions tailored to the selected practice area.' },
      { name: 'Check completeness', detail: 'Ensures key dates, names and contact details are present.' },
      { name: 'Route to partner', detail: 'Delivers a structured summary with a plain response-time notice.' },
    ],
    typicalTools: [
      'Responsive law firm website with accessible forms',
      'Conditional multi-step intake logic',
      'Secure email or practice-management handoff',
      'Explicit non-legal-advice notice on every step',
    ],
    whatWouldBeMeasured: ['Completed enquiries'],
    relatedServicePath: '/services/websites-stores',
    relatedServiceLabel: 'Websites & stores',
  },
  {
    slug: 'fintech-brand-identity',
    number: '08',
    label: 'Concept Project',
    title: 'Fintech brand identity',
    sector: 'Brand & design',
    imageSrc: '/images/clinic-reception-morning.webp',
    imageAlt: 'Clean minimalist space in calm morning light representing clear visual hierarchy.',
    summary: 'A calm, high-trust visual system built on dark-slate tokens, crisp typography and reusable UI components.',
    challenge: 'Unclear look.',
    solution: 'Dark-slate colour tokens, type, components.',
    workflow: [
      { name: 'Audit screens', detail: 'Lists inconsistent colours, font sizes and spacing across product views.' },
      { name: 'Define tokens', detail: 'Sets contrast-checked dark-slate surfaces, text, borders and accents.' },
      { name: 'Set type scale', detail: 'Pairs clear heading and body fonts with tabular numerals for figures.' },
      { name: 'Document components', detail: 'Delivers buttons, inputs, tables and alert states ready for engineering.' },
    ],
    typicalTools: [
      'Design token specification (CSS / JSON variables)',
      'Typography and WCAG contrast matrix',
      'Reusable component reference library',
      'Plain brand usage guidelines for product and marketing',
    ],
    whatWouldBeMeasured: ['Consistency across screens'],
    relatedServicePath: '/services/websites-stores',
    relatedServiceLabel: 'Websites & stores',
  },
];

const PROJECT_ALIASES: Record<string, ConceptProjectSlug> = {
  'clinic-after-hours-desk': 'clinic-call-agent',
  'home-services-quote-follow-up': 'home-services-lead-follow-up',
  'online-store-order-desk': 'online-store-email-flows',
  'law-firm-intake-triage': 'law-firm-guided-intake',
};

export function findConceptProject(slug: string): ConceptProject | null {
  const canonical = PROJECT_ALIASES[slug] || slug;
  return CONCEPT_PROJECTS.find((project) => project.slug === canonical) || null;
}

export function getNextConceptProject(currentSlug: ConceptProjectSlug): ConceptProject {
  const idx = CONCEPT_PROJECTS.findIndex((project) => project.slug === currentSlug);
  return CONCEPT_PROJECTS[(idx + 1) % CONCEPT_PROJECTS.length];
}
