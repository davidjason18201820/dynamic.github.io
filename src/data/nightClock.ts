export type BusinessKey = 'clinic' | 'home-services' | 'online-store';

export interface NightClockEvent {
  /** Minutes after 6:00 PM (0 = 6:00 PM, 840 = 8:00 AM) */
  minuteOffset: number;
  timeLabel: string;
  channel: string;
  title: string;
  detail: string;
  isReport?: boolean;
}

export interface MorningReport {
  needsYou: string;
  whatHappened: string;
  opportunity: string;
}

export interface BusinessNightScenario {
  id: BusinessKey;
  label: string;
  photoNight: string;
  photoNightAlt: string;
  photoMorning: string;
  photoMorningAlt: string;
  events: NightClockEvent[];
  report: MorningReport;
}

export const NIGHT_CLOCK_CONFIG = {
  heading: 'Your business after closing time',
  label: 'Example night',
  startHour24: 18, // 6:00 PM
  totalMinutes: 840, // 6:00 PM -> 8:00 AM (14 hours)
  playbackDurationMs: 14000, // Full 14-hour example night in ~14s when Play is pressed
  defaultBusiness: 'clinic' as BusinessKey,
  emptyInboxText: 'Quiet so far. Move the clock forward or press Play to see evening enquiries arrive.',
  reducedMotionNote: 'Reduced motion is on, so the full example timeline is shown below.',
  reportHeadings: {
    needsYou: 'Needs you',
    whatHappened: 'What happened',
    opportunity: 'Opportunity',
  },
} as const;

export const NIGHT_SCENARIOS: BusinessNightScenario[] = [
  {
    id: 'clinic',
    label: 'Clinic',
    photoNight: '/images/clinic-reception-night.webp',
    photoNightAlt:
      'Closed clinic reception desk at dusk lit by one warm lamp beside an unanswered desk phone.',
    photoMorning: '/images/clinic-reception-morning.webp',
    photoMorningAlt:
      'The same clinic reception desk in bright 8 AM morning light, ready for the day.',
    events: [
      {
        minuteOffset: 102, // 7:42 PM
        timeLabel: '7:42 PM',
        channel: 'Phone call',
        title: 'Missed call answered, appointment booked',
        detail: 'Caller details taken and an available morning slot reserved.',
      },
      {
        minuteOffset: 195, // 9:15 PM
        timeLabel: '9:15 PM',
        channel: 'Web form',
        title: 'Web form, patient asks about opening hours',
        detail: 'Opening hours and clinic address sent straight back by email.',
      },
      {
        minuteOffset: 423, // 1:03 AM
        timeLabel: '1:03 AM',
        channel: 'Website chat',
        title: 'Chat question answered, no medical advice given',
        detail: 'Shared standard booking rules and advised speaking with a clinician in the morning.',
      },
      {
        minuteOffset: 780, // 7:00 AM
        timeLabel: '7:00 AM',
        channel: 'Morning report',
        title: '7:00 AM report ready',
        detail: 'Summary prepared before the front desk opens at 8:00 AM.',
        isReport: true,
      },
    ],
    report: {
      needsYou: 'Confirm the newly booked morning appointment and review the overnight chat note.',
      whatHappened: 'One missed call booked, one opening-hours form answered, and one chat question routed without giving medical advice.',
      opportunity: 'Add opening hours directly next to the contact form to save repeat questions.',
    },
  },
  {
    id: 'home-services',
    label: 'Home services',
    photoNight: '/images/trades-van-dusk.webp',
    photoNightAlt:
      'Parked tradesperson van at dusk with warm streetlight and soft dashboard glow.',
    photoMorning: '/images/clinic-reception-morning.webp',
    photoMorningAlt:
      'Bright 8 AM daylight office ready to start the morning schedule.',
    events: [
      {
        minuteOffset: 102, // 7:42 PM
        timeLabel: '7:42 PM',
        channel: 'Phone call',
        title: 'Leak call, details taken, visit slot offered',
        detail: 'Address, issue notes and next available morning callout slot captured.',
      },
      {
        minuteOffset: 195, // 9:15 PM
        timeLabel: '9:15 PM',
        channel: 'Web form',
        title: 'Quote request qualified',
        detail: 'Job type, postcode and rough timeframe collected before sending the reply.',
      },
      {
        minuteOffset: 423, // 1:03 AM
        timeLabel: '1:03 AM',
        channel: 'Message',
        title: 'Message saved for the owner',
        detail: 'Late-night follow-up logged cleanly for review before the first job.',
      },
      {
        minuteOffset: 780, // 7:00 AM
        timeLabel: '7:00 AM',
        channel: 'Morning report',
        title: '7:00 AM report ready',
        detail: 'Summary queued for the van schedule before 8:00 AM.',
        isReport: true,
      },
    ],
    report: {
      needsYou: 'Approve the offered leak visit slot and send the final quote for the qualified request.',
      whatHappened: 'One urgent leak call captured, one quote request qualified, and one overnight message saved.',
      opportunity: 'Ask for one photo inside the quote form so pricing takes less time.',
    },
  },
  {
    id: 'online-store',
    label: 'Online store',
    photoNight: '/images/packing-table-evening.webp',
    photoNightAlt:
      'Online shop packing table after hours with sealed parcels and a quiet workbench lamp.',
    photoMorning: '/images/clinic-reception-morning.webp',
    photoMorningAlt:
      'Bright 8 AM daylight workspace ready for morning dispatch.',
    events: [
      {
        minuteOffset: 102, // 7:42 PM
        timeLabel: '7:42 PM',
        channel: 'Email',
        title: 'Abandoned cart reminder sent to a subscribed customer',
        detail: 'Sent only to an opted-in shopper with a clear link back to their basket.',
      },
      {
        minuteOffset: 195, // 9:15 PM
        timeLabel: '9:15 PM',
        channel: 'Website chat',
        title: 'Order question answered',
        detail: 'Shared published dispatch window and parcel tracking steps.',
      },
      {
        minuteOffset: 423, // 1:03 AM
        timeLabel: '1:03 AM',
        channel: 'Support form',
        title: 'Return request logged',
        detail: 'Order reference and reason recorded cleanly for the packing desk.',
      },
      {
        minuteOffset: 780, // 7:00 AM
        timeLabel: '7:00 AM',
        channel: 'Morning report',
        title: '7:00 AM report ready',
        detail: 'Summary ready before morning packing starts at 8:00 AM.',
        isReport: true,
      },
    ],
    report: {
      needsYou: 'Check the logged return request and approve the return label before dispatch.',
      whatHappened: 'One opted-in cart reminder sent, one delivery question answered, and one return request logged.',
      opportunity: 'Put dispatch cut-off times on product pages so fewer shoppers need to ask.',
    },
  },
];

export function formatClockTime(minuteOffset: number): string {
  const clamped = Math.max(0, Math.min(NIGHT_CLOCK_CONFIG.totalMinutes, Math.round(minuteOffset)));
  const totalMinutesFromMidnight = (NIGHT_CLOCK_CONFIG.startHour24 * 60 + clamped) % (24 * 60);
  const hour24 = Math.floor(totalMinutesFromMidnight / 60);
  const minute = totalMinutesFromMidnight % 60;
  const period = hour24 >= 12 ? 'PM' : 'AM';
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return `${hour12}:${String(minute).padStart(2, '0')} ${period}`;
}
