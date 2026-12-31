export interface ServiceTimelineEvent {
  time: string;
  title: string;
  detail: string;
}

export interface ServiceWorkflowStep {
  name: string;
  description: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceDetailContent {
  slug: string;
  path: string;
  pageTitle: string;
  serviceLabel: string;
  outcomeHeadline: string;
  heroSummary: string;
  problemTitle: string;
  problemBody: string;
  timelineIntro: string;
  timeline: ServiceTimelineEvent[];
  workflow: ServiceWorkflowStep[];
  whatYouGet: string[];
  whatWeNeed: string[];
  typicalToolsNote: string;
  typicalTools: string[];
  faqs: [ServiceFaq, ServiceFaq, ServiceFaq];
  liveDemoHref?: string;
}

export const SERVICE_DETAILS: Record<string, ServiceDetailContent> = {
  'ai-receptionist': {
    slug: 'ai-receptionist',
    path: '/services/ai-receptionist',
    pageTitle: 'AI receptionist — DYNAMIC.',
    serviceLabel: 'AI receptionist',
    outcomeHeadline: 'Every call answered, even after hours.',
    heroSummary:
      'Answers incoming calls when your team is busy or closed, takes clear details, offers approved booking slots and sends a morning summary.',
    problemTitle: 'Missed calls become missed bookings.',
    problemBody:
      'Most callers do not leave voicemails. When a phone rings out during a busy job or after closing time, they simply call the next business on their list.',
    timelineIntro: 'Example of one evening call handled after closing time.',
    timeline: [
      {
        time: '7:42 PM',
        title: 'Call rings',
        detail: 'A customer phones after closing time when nobody is at the desk.',
      },
      {
        time: '7:42 PM',
        title: 'AI answers',
        detail: 'Greets in your business name and clearly states it is an AI receptionist.',
      },
      {
        time: '7:43 PM',
        title: 'Details taken',
        detail: 'Collects name, contact details and what the caller needs.',
      },
      {
        time: '7:44 PM',
        title: 'Slot offered',
        detail: 'Offers only approved times from your calendar rules or takes a message.',
      },
      {
        time: '7:00 AM',
        title: 'You get a summary',
        detail: 'Your team opens the morning inbox to a tidy note and booked slot.',
      },
    ],
    workflow: [
      { name: 'Answer', description: 'Picks up promptly in your business name and introduces itself as AI.' },
      { name: 'Understand', description: 'Takes the caller’s details and checks your approved services and FAQs.' },
      { name: 'Book', description: 'Offers only real available slots or logs a message if unsure.' },
      { name: 'Report', description: 'Sends a short written summary to your team or shared inbox.' },
    ],
    whatYouGet: [
      'Call script',
      'Booking rules',
      'Human handover',
      'Summaries',
    ],
    whatWeNeed: [
      'Services',
      'Hours',
      'Calendar',
      'FAQs',
    ],
    typicalToolsNote: 'Examples of tool types often used; final choices match your existing setup and budget.',
    typicalTools: [
      'Existing phone line with call forwarding',
      'Calendar such as Google Calendar, Outlook or Cal.com',
      'Shared email inbox or CRM for summaries',
      'Voice AI service configured on your rules',
    ],
    faqs: [
      {
        question: 'Will callers know it’s AI?',
        answer: 'Yes, it says so.',
      },
      {
        question: 'Can it pass to a person?',
        answer: 'Yes, on rules you set.',
      },
      {
        question: 'What if it doesn’t know?',
        answer: 'It takes a message.',
      },
    ],
    liveDemoHref: '/#live-demo',
  },
  'lead-follow-up': {
    slug: 'lead-follow-up',
    path: '/services/lead-follow-up',
    pageTitle: 'Lead follow-up — DYNAMIC.',
    serviceLabel: 'Lead follow-up',
    outcomeHeadline: 'Reply while the lead is still interested.',
    heroSummary:
      'Captures new enquiries from forms, ads and missed calls, sends polite follow-ups, asks simple qualifying questions and hands warm buyers to your team.',
    problemTitle: 'Slow replies quietly hand warm leads to someone else.',
    problemBody:
      'When enquiries wait overnight or sit in an inbox between jobs, interested buyers move on. Manual chasing slips when the week gets busy.',
    timelineIntro: 'Example of one evening enquiry followed up before morning.',
    timeline: [
      {
        time: '8:10 PM',
        title: 'Enquiry arrives',
        detail: 'A prospect submits your quote form after seeing your site.',
      },
      {
        time: '8:11 PM',
        title: 'Prompt reply sent',
        detail: 'Receives a clear message confirming receipt and next steps.',
      },
      {
        time: '8:14 PM',
        title: 'Basic questions answered',
        detail: 'The buyer shares timing, location or budget range.',
      },
      {
        time: '8:15 PM',
        title: 'CRM updated',
        detail: 'Lead status and reply are logged automatically in one place.',
      },
      {
        time: '7:30 AM',
        title: 'Handed to your team',
        detail: 'You see who is ready for a call and reminders stop once they reply.',
      },
    ],
    workflow: [
      { name: 'Capture', description: 'Brings form, email and missed-call enquiries into one queue.' },
      { name: 'Reply', description: 'Sends a timely first message on channels where you may contact them.' },
      { name: 'Qualify', description: 'Asks short agreed questions so your team sees useful context.' },
      { name: 'Hand over', description: 'Updates the CRM and pauses follow-ups when a person takes over.' },
    ],
    whatYouGet: [
      'Messages',
      'Rules',
      'CRM updates',
    ],
    whatWeNeed: [
      'Lead sources',
      'Offer',
      'Qualifying questions',
    ],
    typicalToolsNote: 'Examples of tool types often used; we connect to what you already pay for wherever practical.',
    typicalTools: [
      'Website forms or ad lead forms',
      'Email, SMS or WhatsApp Business messaging',
      'CRM or structured lead spreadsheet',
      'Automation tool with reply-stop rules',
    ],
    faqs: [
      {
        question: 'Which channels?',
        answer: 'Email, SMS or WhatsApp where permitted.',
      },
      {
        question: 'Can I approve messages?',
        answer: 'Yes.',
      },
      {
        question: 'Can people opt out?',
        answer: 'Always.',
      },
    ],
  },
  'chat-assistant': {
    slug: 'chat-assistant',
    path: '/services/chat-assistant',
    pageTitle: 'Chat assistant — DYNAMIC.',
    serviceLabel: 'Chat assistant',
    outcomeHeadline: 'Answers for customers, day and night.',
    heroSummary:
      'Adds a clear chat widget grounded strictly in your approved pages and policies, answering common questions immediately and passing edge cases to your team.',
    problemTitle: 'Visitors leave when they cannot find a simple answer.',
    problemBody:
      'Questions about hours, pricing rules, delivery times or booking steps stall buyers who are ready to act after your office closes.',
    timelineIntro: 'Example of an overnight visitor question answered on your site.',
    timeline: [
      {
        time: '10:18 PM',
        title: 'Visitor asks a question',
        detail: 'A customer checks delivery or service details from their phone.',
      },
      {
        time: '10:18 PM',
        title: 'Approved content checked',
        detail: 'The assistant searches only the pages and policies you approved.',
      },
      {
        time: '10:18 PM',
        title: 'Clear answer given',
        detail: 'Returns a plain, short reply with no guessing.',
      },
      {
        time: '10:20 PM',
        title: 'Handover offered',
        detail: 'For anything unusual, it collects contact details for your team.',
      },
      {
        time: '8:00 AM',
        title: 'Morning follow-up ready',
        detail: 'Staff review only the questions that actually need a human.',
      },
    ],
    workflow: [
      { name: 'Ask', description: 'Visitor types a question from desktop or phone.' },
      { name: 'Find', description: 'Looks up answers strictly from your approved pages and policies.' },
      { name: 'Answer', description: 'Replies plainly or says when it needs to check with a person.' },
      { name: 'Hand over', description: 'Passes contact details and question context straight to staff.' },
    ],
    whatYouGet: [
      'Chat on your site',
      'Answer rules',
      'Handover',
    ],
    whatWeNeed: [
      'Your pages',
      'Policies',
      'Contacts',
    ],
    typicalToolsNote: 'Examples of tool types often used; we keep setup light and easy for staff to oversee.',
    typicalTools: [
      'Website embed compatible with your current site',
      'Approved knowledge base from your pages and PDFs',
      'Shared team inbox, email or WhatsApp handover',
      'Test checklist for accuracy and refusal rules',
    ],
    faqs: [
      {
        question: 'Can it make things up?',
        answer: 'We limit it to your content and test it.',
      },
      {
        question: 'Which languages?',
        answer: 'Agreed in scope.',
      },
      {
        question: 'Can staff take over?',
        answer: 'Yes.',
      },
    ],
  },
  'workflow-automation': {
    slug: 'workflow-automation',
    path: '/services/workflow-automation',
    pageTitle: 'Workflow automation — DYNAMIC.',
    serviceLabel: 'Workflow automation',
    outcomeHeadline: 'Stop doing the same task twice.',
    heroSummary:
      'Connects the tools your business already uses so enquiries, invoices, forms and status updates move automatically with clear error alerts.',
    problemTitle: 'Retyping between tools wastes hours and introduces quiet mistakes.',
    problemBody:
      'Copying details from emails into spreadsheets, CRMs, invoices and calendars steals time from client work and leaves important steps forgotten.',
    timelineIntro: 'Example of routine admin finishing cleanly overnight.',
    timeline: [
      {
        time: '6:15 PM',
        title: 'New form or invoice arrives',
        detail: 'A document or booking triggers the workflow automatically.',
      },
      {
        time: '6:15 PM',
        title: 'Data checked and formatted',
        detail: 'Key fields are pulled, cleaned and checked against your rules.',
      },
      {
        time: '6:16 PM',
        title: 'Connected tools updated',
        detail: 'Records appear in your spreadsheet, CRM or folder without retyping.',
      },
      {
        time: '6:16 PM',
        title: 'Approval flagged if needed',
        detail: 'Anything unusual pauses for a person instead of guessing.',
      },
      {
        time: '7:00 AM',
        title: 'Clean log waiting',
        detail: 'You see what completed and receive an alert immediately if anything fails.',
      },
    ],
    workflow: [
      { name: 'Map', description: 'Document the real steps, exceptions and who approves what.' },
      { name: 'Connect', description: 'Wire up your existing tools with least-needed access.' },
      { name: 'Test', description: 'Run realistic and edge-case tests before turning anything live.' },
      { name: 'Monitor', description: 'Add error alerts and plain handover notes for your team.' },
    ],
    whatYouGet: [
      'Working automation',
      'Error alerts',
      'Handover notes',
    ],
    whatWeNeed: [
      'Current steps',
      'Tool access',
      'A person to approve',
    ],
    typicalToolsNote: 'Examples of tool types often used; we prioritise connecting tools you already use.',
    typicalTools: [
      'Your existing forms, inbox, spreadsheets and CRM',
      'Workflow connectors such as Make, Zapier or n8n',
      'Webhooks or custom Node scripts where needed',
      'Error notification channel (email or Slack)',
    ],
    faqs: [
      {
        question: 'Do I need new tools?',
        answer: 'Often not.',
      },
      {
        question: 'What if it fails?',
        answer: 'You are alerted.',
      },
      {
        question: 'Who owns it?',
        answer: 'Agreed in the written scope.',
      },
    ],
  },
  'websites-stores': {
    slug: 'websites-stores',
    path: '/services/websites-stores',
    pageTitle: 'Websites & stores — DYNAMIC.',
    serviceLabel: 'Websites & stores',
    outcomeHeadline: 'A site that takes enquiries while you’re away.',
    heroSummary:
      'Builds clear, fast websites and online stores structured for phones and desktops, wired straight to your enquiry forms, chat option and follow-up.',
    problemTitle: 'Slow or confusing sites lose buyers before they ever reach out.',
    problemBody:
      'When visitors cannot see what you do, what to click next or how to buy on a phone, they close the tab and keep looking.',
    timelineIntro: 'Example of how your site handles interest after hours.',
    timeline: [
      {
        time: '9:05 PM',
        title: 'Visitor lands on mobile',
        detail: 'The page loads quickly with a clear offer and simple layout.',
      },
      {
        time: '9:06 PM',
        title: 'Reads answers plainly',
        detail: 'Key details and optional chat answer questions without clutter.',
      },
      {
        time: '9:07 PM',
        title: 'Submits enquiry or order',
        detail: 'Clear forms or checkout complete cleanly with validation.',
      },
      {
        time: '9:07 PM',
        title: 'Confirmation sent',
        detail: 'The customer receives an immediate plain confirmation.',
      },
      {
        time: '8:00 AM',
        title: 'Ready for your team',
        detail: 'Enquiries and orders sit neatly organised for the workday.',
      },
    ],
    workflow: [
      { name: 'Plan', description: 'Agree the pages, main action, search basics and store structure.' },
      { name: 'Design', description: 'Lay out readable pages built around your brand and buyers.' },
      { name: 'Build', description: 'Develop responsive pages, forms, checkout and optional chat.' },
      { name: 'Launch', description: 'Test on phones and desktops, check forms and hand over editing notes.' },
    ],
    whatYouGet: [
      'Responsive site or store',
      'Forms',
      'Chat option',
      'Basic search setup',
    ],
    whatWeNeed: [
      'Brand',
      'Photos',
      'Copy',
      'Product list',
    ],
    typicalToolsNote: 'Examples of tool types often used; hosting and third-party platform fees are billed directly to you.',
    typicalTools: [
      'Modern web stack or editable site/store builder',
      'Checkout and payment provider suited to your region',
      'Enquiry form and email notification routing',
      'Basic search metadata and analytics setup',
    ],
    faqs: [
      {
        question: 'Can you redesign my site?',
        answer: 'Yes.',
      },
      {
        question: 'Can I edit it?',
        answer: 'Yes.',
      },
      {
        question: 'Are platform fees included?',
        answer: 'No.',
      },
    ],
  },
};
