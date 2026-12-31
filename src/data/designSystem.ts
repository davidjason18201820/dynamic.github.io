export interface ColorToken {
  name: string;
  token: string;
  hex: string;
  surfacePreview: 'dark' | 'light';
  usage: string;
}

export interface ContrastCheck {
  pair: string;
  foreground: string;
  background: string;
  ratio: string;
  status: 'AAA' | 'AA' | 'Large / UI' | 'Avoid text';
  guidance: string;
}

export interface SceneSlot {
  id: string;
  timeOfDay: '6 PM' | '7 PM' | '8 PM' | '9 PM' | '10 PM' | '8 AM';
  tone: 'dark' | 'light';
  title: string;
  suggestedFile: string;
  imageSrc: string;
  sizeLabel: string;
  lightingBrief: string;
  altText: string;
  aspectClass: string;
}

export const COLOR_TOKENS: ColorToken[] = [
  {
    name: 'Night',
    token: '--color-night',
    hex: '#111318',
    surfacePreview: 'dark',
    usage: 'Evening sections (6 PM to midnight), favicon square and social card ground.',
  },
  {
    name: 'Day',
    token: '--color-day',
    hex: '#F7F8FA',
    surfacePreview: 'light',
    usage: 'Morning sections (8 AM) and calm reading canvas.',
  },
  {
    name: 'Surface',
    token: '--color-surface',
    hex: '#FFFFFF',
    surfacePreview: 'light',
    usage: 'Light cards, form fields and elevated panels with a 1px border.',
  },
  {
    name: 'Action',
    token: '--color-action',
    hex: '#365CFF',
    surfacePreview: 'dark',
    usage: 'Primary pill buttons, wordmark period, focus rings and workflow connector lines.',
  },
  {
    name: 'Text on light',
    token: '--color-ink',
    hex: '#111318',
    surfacePreview: 'light',
    usage: 'Headings, body copy and primary labels on day and surface backgrounds.',
  },
  {
    name: 'Secondary on light',
    token: '--color-secondary-light',
    hex: '#687080',
    surfacePreview: 'light',
    usage: 'Supporting copy, metadata and field hints on light surfaces.',
  },
  {
    name: 'Secondary on dark',
    token: '--color-secondary-dark',
    hex: '#A9B0BD',
    surfacePreview: 'dark',
    usage: 'Supporting copy, timestamps and captions on night surfaces.',
  },
  {
    name: 'Lamp accent',
    token: '--color-lamp',
    hex: '#FFB547',
    surfacePreview: 'dark',
    usage: 'Rare warm desk-lamp highlight on dark surfaces only. Never a large fill.',
  },
  {
    name: 'Success',
    token: '--color-success',
    hex: '#1F8A5B',
    surfacePreview: 'dark',
    usage: 'Saved confirmations and valid field states paired with plain-text labels.',
  },
  {
    name: 'Error',
    token: '--color-error',
    hex: '#C93B3B',
    surfacePreview: 'dark',
    usage: 'Validation messages and failed requests paired with clear recovery guidance.',
  },
  {
    name: 'Border on light',
    token: '--color-border-light',
    hex: '#E3E6EC',
    surfacePreview: 'light',
    usage: '1px dividers, card frames and input outlines on light surfaces.',
  },
  {
    name: 'Border on dark',
    token: '--color-border-dark',
    hex: '#2A2E37',
    surfacePreview: 'dark',
    usage: '1px dividers, card frames and input outlines on night surfaces.',
  },
];

export const CONTRAST_CHECKS: ContrastCheck[] = [
  {
    pair: 'Text on day',
    foreground: '#111318',
    background: '#F7F8FA',
    ratio: '17.49:1',
    status: 'AAA',
    guidance: 'Primary reading copy.',
  },
  {
    pair: 'Text on surface',
    foreground: '#111318',
    background: '#FFFFFF',
    ratio: '18.58:1',
    status: 'AAA',
    guidance: 'Cards, tables and form values.',
  },
  {
    pair: 'White on night',
    foreground: '#FFFFFF',
    background: '#111318',
    ratio: '18.58:1',
    status: 'AAA',
    guidance: 'Evening headings and wordmark.',
  },
  {
    pair: 'Secondary on night',
    foreground: '#A9B0BD',
    background: '#111318',
    ratio: '8.52:1',
    status: 'AAA',
    guidance: 'Captions and supporting lines on dark.',
  },
  {
    pair: 'Secondary on surface',
    foreground: '#687080',
    background: '#FFFFFF',
    ratio: '4.98:1',
    status: 'AA',
    guidance: 'Safe for body and helper text.',
  },
  {
    pair: 'Secondary on day',
    foreground: '#687080',
    background: '#F7F8FA',
    ratio: '4.69:1',
    status: 'AA',
    guidance: 'Safe for body and helper text.',
  },
  {
    pair: 'White on action',
    foreground: '#FFFFFF',
    background: '#365CFF',
    ratio: '5.08:1',
    status: 'AA',
    guidance: 'Primary cobalt pill button label.',
  },
  {
    pair: 'Action on surface',
    foreground: '#365CFF',
    background: '#FFFFFF',
    ratio: '5.08:1',
    status: 'AA',
    guidance: 'Links and active text on white.',
  },
  {
    pair: 'Action on day',
    foreground: '#365CFF',
    background: '#F7F8FA',
    ratio: '4.78:1',
    status: 'AA',
    guidance: 'Links and active text on day.',
  },
  {
    pair: 'Action on night',
    foreground: '#365CFF',
    background: '#111318',
    ratio: '3.66:1',
    status: 'Large / UI',
    guidance: 'Use for lines, dots and focus rings; put white text inside cobalt buttons.',
  },
  {
    pair: 'Lamp on night',
    foreground: '#FFB547',
    background: '#111318',
    ratio: '10.58:1',
    status: 'AAA',
    guidance: 'Rare warm marker on dark scenes.',
  },
  {
    pair: 'Lamp on surface',
    foreground: '#FFB547',
    background: '#FFFFFF',
    ratio: '1.76:1',
    status: 'Avoid text',
    guidance: 'Never use lamp colour for text on light backgrounds.',
  },
  {
    pair: 'Success on surface',
    foreground: '#1F8A5B',
    background: '#FFFFFF',
    ratio: '4.33:1',
    status: 'Large / UI',
    guidance: 'Passes icons, borders and bold 19px+ text; pair with #111318 body text.',
  },
  {
    pair: 'Success on day',
    foreground: '#1F8A5B',
    background: '#F7F8FA',
    ratio: '4.08:1',
    status: 'Large / UI',
    guidance: 'Passes icons and borders; keep small confirmation prose in #111318.',
  },
  {
    pair: 'Success on night',
    foreground: '#1F8A5B',
    background: '#111318',
    ratio: '4.29:1',
    status: 'Large / UI',
    guidance: 'Passes icons and borders; keep body prose white.',
  },
  {
    pair: 'Error on surface',
    foreground: '#C93B3B',
    background: '#FFFFFF',
    ratio: '5.03:1',
    status: 'AA',
    guidance: 'Safe for inline validation text on white.',
  },
  {
    pair: 'Error on day',
    foreground: '#C93B3B',
    background: '#F7F8FA',
    ratio: '4.74:1',
    status: 'AA',
    guidance: 'Safe for inline validation text on day.',
  },
  {
    pair: 'Error on night',
    foreground: '#C93B3B',
    background: '#111318',
    ratio: '3.69:1',
    status: 'Large / UI',
    guidance: 'Use border/icon in #C93B3B and message text in white on dark.',
  },
];

export const SCENE_SLOTS: SceneSlot[] = [
  {
    id: 'clinic-night',
    timeOfDay: '6 PM',
    tone: 'dark',
    title: 'Closed clinic reception with a desk phone',
    suggestedFile: 'clinic-reception-night.webp',
    imageSrc: '/images/clinic-reception-night.webp',
    sizeLabel: 'WebP · 40 KB',
    lightingBrief: 'Evening documentary photo. Warm desk lamp, faint cobalt monitor glow, empty chair.',
    altText: 'Closed clinic reception desk at dusk lit by one warm lamp beside an unanswered desk phone.',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'trades-van',
    timeOfDay: '7 PM',
    tone: 'dark',
    title: 'Tradesperson’s van at dusk',
    suggestedFile: 'trades-van-dusk.webp',
    imageSrc: '/images/trades-van-dusk.webp',
    sizeLabel: 'WebP · 87 KB',
    lightingBrief: 'Parked work van after sunset. Dashboard screen in cool cobalt, street lamp overhead.',
    altText: 'Parked tradesperson van at dusk with warm streetlight and soft dashboard glow.',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'packing-table',
    timeOfDay: '8 PM',
    tone: 'dark',
    title: 'Shop packing table with parcels',
    suggestedFile: 'packing-table-evening.webp',
    imageSrc: '/images/packing-table-evening.webp',
    sizeLabel: 'WebP · 57 KB',
    lightingBrief: 'Sealed kraft boxes under one overhead lamp, laptop screen casting cobalt light.',
    altText: 'Online shop packing table after hours with sealed parcels and a quiet workbench lamp.',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'salon-chair',
    timeOfDay: '9 PM',
    tone: 'dark',
    title: 'Salon chair under one lamp',
    suggestedFile: 'salon-chair-lamp.webp',
    imageSrc: '/images/salon-chair-lamp.webp',
    sizeLabel: 'WebP · 31 KB',
    lightingBrief: 'Quiet styling floor after closing. Single warm pool of light, mirror edge in shadow.',
    altText: 'Empty salon chair after closing illuminated by a single warm overhead lamp.',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'invoice-desk',
    timeOfDay: '10 PM',
    tone: 'dark',
    title: 'Desk with invoices',
    suggestedFile: 'desk-invoices-night.webp',
    imageSrc: '/images/desk-invoices-night.webp',
    sizeLabel: 'WebP · 35 KB',
    lightingBrief: 'Neatly stacked paper invoices, closed pen, warm lamp beside a faint cobalt laptop edge.',
    altText: 'Quiet office desk at night with stacked invoices under a warm reading lamp.',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'clinic-morning',
    timeOfDay: '8 AM',
    tone: 'light',
    title: 'The reception in morning light',
    suggestedFile: 'clinic-reception-morning.webp',
    imageSrc: '/images/clinic-reception-morning.webp',
    sizeLabel: 'WebP · 52 KB',
    lightingBrief: 'Same reception desk filled with crisp daylight. Ready for booked appointments.',
    altText: 'The same clinic reception desk in bright 8 AM morning light, ready for the day.',
    aspectClass: 'aspect-[16/9]',
  },
];

export const SPACING_STEPS = [
  { px: 8, token: 'space-2', usage: 'Tight inline gap' },
  { px: 16, token: 'space-4', usage: 'Input padding, compact gaps' },
  { px: 24, token: 'space-6', usage: 'Mobile side padding, card padding' },
  { px: 32, token: 'space-8', usage: 'Column gap, card group spacing' },
  { px: 48, token: 'space-12', usage: 'Subsection separation' },
  { px: 72, token: 'space-18', usage: 'Mobile section padding' },
  { px: 120, token: 'space-30', usage: 'Desktop section padding' },
];

export const MISSING_REFERENCES = [
  'linear.app screenshot (type scale and product screens)',
  'elevenlabs.io screenshot (trying voice early)',
  'vapi.ai screenshot (explaining a voice agent)',
  'stripe.com screenshot (process diagrams)',
  'cal.com screenshot (simple booking)',
];
