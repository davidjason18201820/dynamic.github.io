export type BuyerType =
  | 'all'
  | 'clinics'
  | 'home-services'
  | 'online-stores'
  | 'estate-agents'
  | 'consultancies'
  | 'law-firms'
  | 'founders';

export interface BuyerFilterOption {
  id: BuyerType;
  label: string;
}

export const BUYER_FILTERS: BuyerFilterOption[] = [
  { id: 'all', label: 'All businesses' },
  { id: 'clinics', label: 'Clinics' },
  { id: 'home-services', label: 'Home services' },
  { id: 'online-stores', label: 'Online stores' },
  { id: 'estate-agents', label: 'Estate agents' },
  { id: 'consultancies', label: 'Consultancies' },
  { id: 'law-firms', label: 'Law firms' },
  { id: 'founders', label: 'Founders & teams' },
];

export type ServiceGroupId =
  | 'get-found'
  | 'answer-sell'
  | 'take-work-off'
  | 'create-content'
  | 'build'
  | 'understand-numbers'
  | 'stay-safe'
  | 'learn-run';

export type WorkflowIconName =
  | 'search'
  | 'target'
  | 'mail'
  | 'trending'
  | 'phone'
  | 'message'
  | 'calendar'
  | 'user-check'
  | 'workflow'
  | 'file-text'
  | 'plug'
  | 'check-square'
  | 'video'
  | 'image'
  | 'send'
  | 'layers'
  | 'globe'
  | 'shopping-bag'
  | 'database'
  | 'code'
  | 'bar-chart'
  | 'bell'
  | 'sparkles'
  | 'filter'
  | 'shield'
  | 'eye'
  | 'lock'
  | 'compass'
  | 'book-open'
  | 'wrench'
  | 'life-buoy';

export interface WorkflowStep {
  label: string;
  icon: WorkflowIconName;
}

export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  price: 'Quoted after audit';
  groupId: ServiceGroupId;
  buyers: Exclude<BuyerType, 'all'>[];
  detailPath?: string;
}

export interface ServiceGroup {
  id: ServiceGroupId;
  title: string;
  summary: string;
  workflowLabel: string;
  workflow: WorkflowStep[];
  services: ServiceItem[];
}

export interface Popular2027Item {
  id: string;
  name: string;
  description: string;
  price: 'Quoted after audit';
  groupId: ServiceGroupId;
  detailPath?: string;
}

const ALL_BUYERS: Exclude<BuyerType, 'all'>[] = [
  'clinics',
  'home-services',
  'online-stores',
  'estate-agents',
  'consultancies',
  'law-firms',
  'founders',
];

export const POPULAR_FOR_2027: Popular2027Item[] = [
  {
    id: 'popular-voice-receptionist',
    name: 'Voice receptionist',
    description: 'Answers calls, takes details, books.',
    price: 'Quoted after audit',
    groupId: 'answer-sell',
    detailPath: '/services/ai-receptionist',
  },
  {
    id: 'popular-ai-agents',
    name: 'AI agents',
    description: 'Carry out multi-step tasks with approval points.',
    price: 'Quoted after audit',
    groupId: 'take-work-off',
    detailPath: '/services/workflow-automation',
  },
  {
    id: 'popular-ai-search-visibility',
    name: 'AI search visibility',
    description: 'Help AI assistants and answer engines understand and cite your business.',
    price: 'Quoted after audit',
    groupId: 'get-found',
  },
  {
    id: 'popular-ai-ready-product-data',
    name: 'AI-ready product data',
    description: 'Clear details AI shopping tools can read.',
    price: 'Quoted after audit',
    groupId: 'build',
    detailPath: '/services/websites-stores',
  },
  {
    id: 'popular-video-ads',
    name: 'Video ads',
    description: 'Short ads in several versions to test.',
    price: 'Quoted after audit',
    groupId: 'create-content',
  },
  {
    id: 'popular-audit-rescue',
    name: 'AI audit and project rescue',
    description: 'Find useful and risky uses of AI, or repair and stop projects that aren’t paying off.',
    price: 'Quoted after audit',
    groupId: 'stay-safe',
  },
];

export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    id: 'get-found',
    title: 'Get found and get customers',
    summary: 'Bring ready buyers to your site, inbox and calendar.',
    workflowLabel: 'Example flow: find → reach → land → track',
    workflow: [
      { label: 'Buyer searches', icon: 'search' },
      { label: 'Right page or ad', icon: 'target' },
      { label: 'Lawful outreach', icon: 'mail' },
      { label: 'Logged in CRM', icon: 'user-check' },
    ],
    services: [
      {
        id: 'ai-search-visibility',
        name: 'AI search visibility',
        description: 'Help AI assistants and answer engines understand and cite your business.',
        price: 'Quoted after audit',
        groupId: 'get-found',
        buyers: ['clinics', 'home-services', 'online-stores', 'estate-agents', 'consultancies', 'law-firms', 'founders'],
      },
      {
        id: 'seo',
        name: 'SEO',
        description: 'Fix pages so the right people can find them.',
        price: 'Quoted after audit',
        groupId: 'get-found',
        buyers: ['clinics', 'home-services', 'online-stores', 'estate-agents', 'consultancies', 'law-firms', 'founders'],
      },
      {
        id: 'lead-research',
        name: 'Lead research',
        description: 'Build a list of likely buyers.',
        price: 'Quoted after audit',
        groupId: 'get-found',
        buyers: ['consultancies', 'law-firms', 'estate-agents', 'founders'],
      },
      {
        id: 'outreach',
        name: 'Outreach',
        description: 'Write and send messages to people you may lawfully contact.',
        price: 'Quoted after audit',
        groupId: 'get-found',
        buyers: ['consultancies', 'estate-agents', 'founders'],
        detailPath: '/services/lead-follow-up',
      },
      {
        id: 'ads-management',
        name: 'Ads management',
        description: 'Plan, test and improve paid ads.',
        price: 'Quoted after audit',
        groupId: 'get-found',
        buyers: ['clinics', 'home-services', 'online-stores', 'estate-agents', 'founders'],
      },
      {
        id: 'landing-pages',
        name: 'Landing pages',
        description: 'One clear page for one offer.',
        price: 'Quoted after audit',
        groupId: 'get-found',
        buyers: ALL_BUYERS,
        detailPath: '/services/websites-stores',
      },
      {
        id: 'crm-setup',
        name: 'CRM setup',
        description: 'Keep every lead and next step in one place.',
        price: 'Quoted after audit',
        groupId: 'get-found',
        buyers: ['clinics', 'home-services', 'estate-agents', 'consultancies', 'law-firms', 'founders'],
        detailPath: '/services/lead-follow-up',
      },
    ],
  },
  {
    id: 'answer-sell',
    title: 'Answer and sell',
    summary: 'Respond promptly on calls, chat, WhatsApp and email so enquiries turn into bookings.',
    workflowLabel: 'Example flow: enquiry → answer → book → hand over',
    workflow: [
      { label: 'Call or message', icon: 'phone' },
      { label: 'Clear answer', icon: 'message' },
      { label: 'Slot booked', icon: 'calendar' },
      { label: 'Team summary', icon: 'user-check' },
    ],
    services: [
      {
        id: 'voice-receptionist',
        name: 'Voice receptionist',
        description: 'Answers calls, takes details, books.',
        price: 'Quoted after audit',
        groupId: 'answer-sell',
        buyers: ['clinics', 'home-services', 'estate-agents', 'law-firms', 'consultancies'],
        detailPath: '/services/ai-receptionist',
      },
      {
        id: 'website-chat',
        name: 'Website chat',
        description: 'Answers questions from your own content.',
        price: 'Quoted after audit',
        groupId: 'answer-sell',
        buyers: ALL_BUYERS,
        detailPath: '/services/chat-assistant',
      },
      {
        id: 'whatsapp-social-agents',
        name: 'WhatsApp and social agents',
        description: 'Replies to messages and hands over to a person.',
        price: 'Quoted after audit',
        groupId: 'answer-sell',
        buyers: ['clinics', 'home-services', 'online-stores', 'estate-agents', 'founders'],
        detailPath: '/services/chat-assistant',
      },
      {
        id: 'email-support',
        name: 'Email support',
        description: 'Sorts and drafts replies for approval.',
        price: 'Quoted after audit',
        groupId: 'answer-sell',
        buyers: ALL_BUYERS,
        detailPath: '/services/lead-follow-up',
      },
      {
        id: 'booking-reminders',
        name: 'Booking and reminders',
        description: 'Fills the calendar and reminds customers.',
        price: 'Quoted after audit',
        groupId: 'answer-sell',
        buyers: ['clinics', 'home-services', 'estate-agents', 'consultancies', 'law-firms'],
        detailPath: '/services/ai-receptionist',
      },
      {
        id: 'ai-sales-assistant',
        name: 'AI sales assistant',
        description: 'Qualifies enquiries and suggests next steps.',
        price: 'Quoted after audit',
        groupId: 'answer-sell',
        buyers: ['home-services', 'estate-agents', 'consultancies', 'online-stores', 'founders'],
        detailPath: '/services/lead-follow-up',
      },
      {
        id: 'multilingual-support',
        name: 'Multilingual support',
        description: 'Helps customers in their language.',
        price: 'Quoted after audit',
        groupId: 'answer-sell',
        buyers: ['clinics', 'online-stores', 'estate-agents', 'consultancies', 'law-firms', 'founders'],
      },
    ],
  },
  {
    id: 'take-work-off',
    title: 'Take work off the team',
    summary: 'Automate repeated steps between your tools with human approval where it matters.',
    workflowLabel: 'Example flow: trigger → prepare → approve → file',
    workflow: [
      { label: 'New work arrives', icon: 'file-text' },
      { label: 'Tools connected', icon: 'plug' },
      { label: 'Approval point', icon: 'check-square' },
      { label: 'Task completed', icon: 'workflow' },
    ],
    services: [
      {
        id: 'ai-agents',
        name: 'AI agents',
        description: 'Carry out multi-step tasks with approval points.',
        price: 'Quoted after audit',
        groupId: 'take-work-off',
        buyers: ['consultancies', 'law-firms', 'online-stores', 'estate-agents', 'founders'],
        detailPath: '/services/workflow-automation',
      },
      {
        id: 'workflow-automation',
        name: 'Workflow automation',
        description: 'Moves work between your tools.',
        price: 'Quoted after audit',
        groupId: 'take-work-off',
        buyers: ALL_BUYERS,
        detailPath: '/services/workflow-automation',
      },
      {
        id: 'integrations',
        name: 'Integrations',
        description: 'Connects systems that don’t talk.',
        price: 'Quoted after audit',
        groupId: 'take-work-off',
        buyers: ALL_BUYERS,
        detailPath: '/services/workflow-automation',
      },
      {
        id: 'invoices-documents',
        name: 'Invoices and documents',
        description: 'Captures, checks and files data.',
        price: 'Quoted after audit',
        groupId: 'take-work-off',
        buyers: ['home-services', 'consultancies', 'law-firms', 'clinics', 'online-stores', 'founders'],
      },
      {
        id: 'data-entry',
        name: 'Data entry',
        description: 'Cuts retyping.',
        price: 'Quoted after audit',
        groupId: 'take-work-off',
        buyers: ALL_BUYERS,
      },
      {
        id: 'meeting-notes',
        name: 'Meeting notes',
        description: 'Summaries and action lists.',
        price: 'Quoted after audit',
        groupId: 'take-work-off',
        buyers: ['consultancies', 'law-firms', 'estate-agents', 'founders'],
      },
      {
        id: 'scheduling',
        name: 'Scheduling',
        description: 'Arranges times without back and forth.',
        price: 'Quoted after audit',
        groupId: 'take-work-off',
        buyers: ['clinics', 'home-services', 'estate-agents', 'consultancies', 'law-firms', 'founders'],
      },
      {
        id: 'hiring-admin',
        name: 'Hiring admin',
        description: 'Organises applications and interview times; people make every decision.',
        price: 'Quoted after audit',
        groupId: 'take-work-off',
        buyers: ['clinics', 'home-services', 'consultancies', 'law-firms', 'founders'],
      },
    ],
  },
  {
    id: 'create-content',
    title: 'Create content',
    summary: 'Produce clear ads, product visuals, emails and posts in your own voice.',
    workflowLabel: 'Example flow: brief → draft → review → publish',
    workflow: [
      { label: 'Offer or photo', icon: 'image' },
      { label: 'Versions created', icon: 'video' },
      { label: 'Human check', icon: 'check-square' },
      { label: 'Sent or posted', icon: 'send' },
    ],
    services: [
      {
        id: 'video-ads',
        name: 'Video ads',
        description: 'Short ads in several versions to test.',
        price: 'Quoted after audit',
        groupId: 'create-content',
        buyers: ['online-stores', 'clinics', 'home-services', 'estate-agents', 'founders'],
      },
      {
        id: 'product-images',
        name: 'Product images',
        description: 'Clean images from your product photos.',
        price: 'Quoted after audit',
        groupId: 'create-content',
        buyers: ['online-stores', 'founders'],
      },
      {
        id: 'social-content',
        name: 'Social content',
        description: 'Planned posts in your voice.',
        price: 'Quoted after audit',
        groupId: 'create-content',
        buyers: ['clinics', 'home-services', 'online-stores', 'estate-agents', 'consultancies', 'founders'],
      },
      {
        id: 'newsletters',
        name: 'Newsletters',
        description: 'Regular emails worth opening.',
        price: 'Quoted after audit',
        groupId: 'create-content',
        buyers: ['consultancies', 'online-stores', 'estate-agents', 'law-firms', 'founders'],
      },
      {
        id: 'email-sms-flows',
        name: 'Email and SMS flows',
        description: 'Welcome, cart, follow-up and win-back.',
        price: 'Quoted after audit',
        groupId: 'create-content',
        buyers: ['online-stores', 'clinics', 'home-services', 'founders'],
        detailPath: '/services/lead-follow-up',
      },
      {
        id: 'voiceovers',
        name: 'Voiceovers',
        description: 'Narration, with permission for any real voice.',
        price: 'Quoted after audit',
        groupId: 'create-content',
        buyers: ['online-stores', 'consultancies', 'founders'],
      },
      {
        id: 'translation',
        name: 'Translation',
        description: 'Content in more languages, checked by a person where it matters.',
        price: 'Quoted after audit',
        groupId: 'create-content',
        buyers: ['online-stores', 'clinics', 'law-firms', 'consultancies', 'founders'],
      },
      {
        id: 'branding',
        name: 'Branding',
        description: 'Logo, colours, type and guidelines.',
        price: 'Quoted after audit',
        groupId: 'create-content',
        buyers: ALL_BUYERS,
      },
    ],
  },
  {
    id: 'build',
    title: 'Build',
    summary: 'Websites, online stores, portals and internal tools built around real work.',
    workflowLabel: 'Example flow: structure → build → connect → launch',
    workflow: [
      { label: 'Site or store', icon: 'globe' },
      { label: 'Clean data', icon: 'database' },
      { label: 'Safe connections', icon: 'code' },
      { label: 'Live for buyers', icon: 'shopping-bag' },
    ],
    services: [
      {
        id: 'websites',
        name: 'Websites',
        description: 'Fast, clear and ready to take enquiries.',
        price: 'Quoted after audit',
        groupId: 'build',
        buyers: ALL_BUYERS,
        detailPath: '/services/websites-stores',
      },
      {
        id: 'online-stores',
        name: 'Online stores',
        description: 'Set up to sell and follow up.',
        price: 'Quoted after audit',
        groupId: 'build',
        buyers: ['online-stores', 'founders'],
        detailPath: '/services/websites-stores',
      },
      {
        id: 'ai-ready-product-data',
        name: 'AI-ready product data',
        description: 'Clear details AI shopping tools can read.',
        price: 'Quoted after audit',
        groupId: 'build',
        buyers: ['online-stores', 'founders'],
      },
      {
        id: 'web-mobile-apps',
        name: 'Web and mobile apps',
        description: 'Your idea made usable.',
        price: 'Quoted after audit',
        groupId: 'build',
        buyers: ['founders', 'consultancies', 'online-stores'],
      },
      {
        id: 'client-portals',
        name: 'Client portals',
        description: 'One place for customers to see progress.',
        price: 'Quoted after audit',
        groupId: 'build',
        buyers: ['law-firms', 'consultancies', 'estate-agents', 'home-services', 'founders'],
      },
      {
        id: 'internal-knowledge-assistant',
        name: 'Internal knowledge assistant',
        description: 'Staff ask questions of your own documents.',
        price: 'Quoted after audit',
        groupId: 'build',
        buyers: ['clinics', 'law-firms', 'consultancies', 'estate-agents', 'founders'],
        detailPath: '/services/chat-assistant',
      },
      {
        id: 'mcp-connections',
        name: 'MCP connections',
        description: 'Let AI assistants use your tools safely.',
        price: 'Quoted after audit',
        groupId: 'build',
        buyers: ['founders', 'consultancies', 'online-stores', 'law-firms'],
      },
    ],
  },
  {
    id: 'understand-numbers',
    title: 'Understand the numbers',
    summary: 'Clean up your data so morning reports show what actually needs attention.',
    workflowLabel: 'Example flow: clean → measure → flag → report',
    workflow: [
      { label: 'Messy sources', icon: 'filter' },
      { label: 'Clean figures', icon: 'database' },
      { label: 'Key dashboard', icon: 'bar-chart' },
      { label: 'Scheduled brief', icon: 'bell' },
    ],
    services: [
      {
        id: 'dashboards',
        name: 'Dashboards',
        description: 'Key figures on one screen.',
        price: 'Quoted after audit',
        groupId: 'understand-numbers',
        buyers: ALL_BUYERS,
      },
      {
        id: 'automated-reports',
        name: 'Automated reports',
        description: 'What needs you, delivered on schedule.',
        price: 'Quoted after audit',
        groupId: 'understand-numbers',
        buyers: ALL_BUYERS,
      },
      {
        id: 'forecasting',
        name: 'Forecasting',
        description: 'Estimates with their limits shown.',
        price: 'Quoted after audit',
        groupId: 'understand-numbers',
        buyers: ['online-stores', 'consultancies', 'estate-agents', 'founders'],
      },
      {
        id: 'data-cleanup',
        name: 'Data cleanup',
        description: 'Remove duplicates and fix formats.',
        price: 'Quoted after audit',
        groupId: 'understand-numbers',
        buyers: ALL_BUYERS,
      },
      {
        id: 'feedback-analysis',
        name: 'Feedback analysis',
        description: 'Themes from reviews and messages.',
        price: 'Quoted after audit',
        groupId: 'understand-numbers',
        buyers: ['clinics', 'home-services', 'online-stores', 'estate-agents', 'consultancies', 'founders'],
      },
    ],
  },
  {
    id: 'stay-safe',
    title: 'Stay safe',
    summary: 'Test agents, set plain team rules and fix stalled AI projects before money is wasted.',
    workflowLabel: 'Example flow: audit → limit → monitor → protect',
    workflow: [
      { label: 'Audit uses', icon: 'eye' },
      { label: 'Set access limits', icon: 'lock' },
      { label: 'Test actions', icon: 'shield' },
      { label: 'Ongoing checks', icon: 'check-square' },
    ],
    services: [
      {
        id: 'ai-audit',
        name: 'AI audit',
        description: 'Find useful and risky uses of AI.',
        price: 'Quoted after audit',
        groupId: 'stay-safe',
        buyers: ALL_BUYERS,
      },
      {
        id: 'agent-testing-monitoring',
        name: 'Agent testing and monitoring',
        description: 'Check answers and actions.',
        price: 'Quoted after audit',
        groupId: 'stay-safe',
        buyers: ['clinics', 'law-firms', 'consultancies', 'online-stores', 'founders'],
      },
      {
        id: 'project-rescue',
        name: 'Project rescue',
        description: 'Repair or stop AI projects that aren’t paying off.',
        price: 'Quoted after audit',
        groupId: 'stay-safe',
        buyers: ['founders', 'consultancies', 'online-stores', 'law-firms'],
      },
      {
        id: 'ai-use-policy',
        name: 'AI use policy',
        description: 'Plain rules for your team.',
        price: 'Quoted after audit',
        groupId: 'stay-safe',
        buyers: ['clinics', 'law-firms', 'consultancies', 'estate-agents', 'founders'],
      },
      {
        id: 'access-controls',
        name: 'Access controls',
        description: 'Limit what tools and agents can reach.',
        price: 'Quoted after audit',
        groupId: 'stay-safe',
        buyers: ['clinics', 'law-firms', 'consultancies', 'online-stores', 'founders'],
      },
      {
        id: 'privacy-checks',
        name: 'Privacy checks',
        description: 'Review what data goes where.',
        price: 'Quoted after audit',
        groupId: 'stay-safe',
        buyers: ALL_BUYERS,
      },
    ],
  },
  {
    id: 'learn-run',
    title: 'Learn and keep running',
    summary: 'Practical guidance, training and monthly care so your systems keep paying off.',
    workflowLabel: 'Example flow: decide → train → equip → maintain',
    workflow: [
      { label: 'Pick priorities', icon: 'compass' },
      { label: 'Train the team', icon: 'book-open' },
      { label: 'Shared prompts', icon: 'wrench' },
      { label: 'Monthly support', icon: 'life-buoy' },
    ],
    services: [
      {
        id: 'strategy',
        name: 'Strategy',
        description: 'What to do first and why.',
        price: 'Quoted after audit',
        groupId: 'learn-run',
        buyers: ALL_BUYERS,
      },
      {
        id: 'team-training',
        name: 'Team training',
        description: 'Practical sessions on your own work.',
        price: 'Quoted after audit',
        groupId: 'learn-run',
        buyers: ['clinics', 'law-firms', 'consultancies', 'estate-agents', 'home-services', 'founders'],
      },
      {
        id: 'prompt-libraries',
        name: 'Prompt libraries',
        description: 'Reusable instructions for common tasks.',
        price: 'Quoted after audit',
        groupId: 'learn-run',
        buyers: ['consultancies', 'law-firms', 'online-stores', 'estate-agents', 'founders'],
      },
      {
        id: 'tool-selection',
        name: 'Tool selection',
        description: 'Pick tools that fit your budget.',
        price: 'Quoted after audit',
        groupId: 'learn-run',
        buyers: ALL_BUYERS,
      },
      {
        id: 'monthly-support',
        name: 'Monthly support',
        description: 'Fixes, improvements and reporting.',
        price: 'Quoted after audit',
        groupId: 'learn-run',
        buyers: ALL_BUYERS,
      },
    ],
  },
];

export const TOTAL_SERVICE_COUNT = SERVICE_GROUPS.reduce(
  (sum, group) => sum + group.services.length,
  0
);
