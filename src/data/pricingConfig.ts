export type CurrencyCode = 'USD' | 'GBP' | 'EUR';

/**
 * Set numeric exchange rates relative to 1 USD when you want GBP or EUR displayed.
 * Example: GBP: 0.79, EUR: 0.92.
 * Leave as null to show USD only — no exchange rates are ever invented.
 */
export const CURRENCY_RATES: Record<CurrencyCode, number | null> = {
  USD: 1,
  GBP: null,
  EUR: null,
};

export const CURRENCY_SYMBOLS: Record<CurrencyCode, string> = {
  USD: '$',
  GBP: '£',
  EUR: '€',
};

export function getAvailableCurrencies(): CurrencyCode[] {
  const codes: CurrencyCode[] = ['USD'];
  if (typeof CURRENCY_RATES.GBP === 'number' && CURRENCY_RATES.GBP > 0) {
    codes.push('GBP');
  }
  if (typeof CURRENCY_RATES.EUR === 'number' && CURRENCY_RATES.EUR > 0) {
    codes.push('EUR');
  }
  return codes;
}

export interface PlanDefinition {
  id: 'free-audit' | 'sprint' | 'growth-build' | 'ai-partner';
  name: string;
  baseUsd: number;
  prefix: '' | 'from ';
  suffix: '' | '/month';
  bestFor: string;
  includes: string;
  excludes: string;
  ctaLabel: string;
}

export const PRICING_PLANS: PlanDefinition[] = [
  {
    id: 'free-audit',
    name: 'Free AI audit',
    baseUsd: 0,
    prefix: '',
    suffix: '',
    bestFor: 'Anyone unsure where to start.',
    includes: '30-minute call, one workflow reviewed, written plan within 24 hours.',
    excludes: 'Building.',
    ctaLabel: 'Book a free AI audit',
  },
  {
    id: 'sprint',
    name: 'AI Automation Sprint',
    baseUsd: 1500,
    prefix: 'from ',
    suffix: '',
    bestFor: 'One clear repeat task.',
    includes: 'One working automation, testing, handover.',
    excludes: 'Extra workflows, software fees.',
    ctaLabel: 'Book a free AI audit',
  },
  {
    id: 'growth-build',
    name: 'Growth Build',
    baseUsd: 4000,
    prefix: 'from ',
    suffix: '',
    bestFor: 'Businesses that need a website or store that follows up.',
    includes: 'Website or store, AI chat, email flows.',
    excludes: 'Ad spend, software and platform fees.',
    ctaLabel: 'Book a free AI audit',
  },
  {
    id: 'ai-partner',
    name: 'AI Partner',
    baseUsd: 2000,
    prefix: 'from ',
    suffix: '/month',
    bestFor: 'Ongoing work.',
    includes: 'Builds, fixes, monthly report, scope agreed each month.',
    excludes: 'Software fees, work outside scope.',
    ctaLabel: 'Book a free AI audit',
  },
];

export function formatPlanPrice(
  plan: PlanDefinition,
  currency: CurrencyCode
): { text: string; isApproximate: boolean } {
  const rate = CURRENCY_RATES[currency];
  const effectiveCurrency: CurrencyCode =
    typeof rate === 'number' && rate > 0 ? currency : 'USD';
  const effectiveRate = effectiveCurrency === 'USD' ? 1 : (rate as number);

  if (plan.baseUsd === 0) {
    return {
      text: `${CURRENCY_SYMBOLS[effectiveCurrency]}0`,
      isApproximate: false,
    };
  }

  const rawAmount = plan.baseUsd * effectiveRate;
  const rounded =
    effectiveCurrency === 'USD'
      ? Math.round(rawAmount)
      : Math.round(rawAmount / 10) * 10;
  const formattedNumber = rounded.toLocaleString('en-US');

  return {
    text: `${plan.prefix}${CURRENCY_SYMBOLS[effectiveCurrency]}${formattedNumber}${plan.suffix}`,
    isApproximate: effectiveCurrency !== 'USD',
  };
}

export interface ComparisonRow {
  label: string;
  values: Record<PlanDefinition['id'], string>;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    label: 'For',
    values: {
      'free-audit': 'Anyone unsure where to start',
      sprint: 'One clear repeat task',
      'growth-build': 'Website or store with follow-up',
      'ai-partner': 'Ongoing work',
    },
  },
  {
    label: '30-minute call & written plan',
    values: {
      'free-audit': 'Included',
      sprint: 'Included first',
      'growth-build': 'Included first',
      'ai-partner': 'Included first',
    },
  },
  {
    label: 'One working automation',
    values: {
      'free-audit': 'Not included',
      sprint: 'Included',
      'growth-build': 'Not included',
      'ai-partner': 'Within monthly scope',
    },
  },
  {
    label: 'Website or online store',
    values: {
      'free-audit': 'Not included',
      sprint: 'Not included',
      'growth-build': 'Included',
      'ai-partner': 'Within monthly scope',
    },
  },
  {
    label: 'AI chat & email flows',
    values: {
      'free-audit': 'Not included',
      sprint: 'Not included',
      'growth-build': 'Included',
      'ai-partner': 'Within monthly scope',
    },
  },
  {
    label: 'Builds, fixes & monthly report',
    values: {
      'free-audit': 'Not included',
      sprint: 'Handover only',
      'growth-build': 'Launch handover',
      'ai-partner': 'Included each month',
    },
  },
  {
    label: 'Third-party software & ad fees',
    values: {
      'free-audit': 'Not applicable',
      sprint: 'Separate',
      'growth-build': 'Separate',
      'ai-partner': 'Separate',
    },
  },
];

export type NeedFirstAnswer = 'one-task' | 'website-store' | 'ongoing-help' | 'not-sure';
export type VolumeAnswer = 'one' | 'a-few' | 'many';
export type SupportAnswer = 'yes' | 'no';

export interface PickerRecommendation {
  planId: PlanDefinition['id'];
  reason: string;
}

export function recommendPlan(
  needFirst: NeedFirstAnswer | null,
  volume: VolumeAnswer | null,
  continuingSupport: SupportAnswer | null
): PickerRecommendation | null {
  if (!needFirst || !volume || !continuingSupport) {
    return null;
  }

  if (needFirst === 'not-sure') {
    return {
      planId: 'free-audit',
      reason:
        'Start with the Free AI audit. In 30 minutes we review one workflow and send a written plan within 24 hours so you know what is worth doing first.',
    };
  }

  if (needFirst === 'ongoing-help' || continuingSupport === 'yes' || volume === 'many') {
    return {
      planId: 'ai-partner',
      reason:
        'You want continuing work or several connected builds. AI Partner covers builds, fixes and a monthly report with scope agreed each month.',
    };
  }

  if (needFirst === 'website-store') {
    return {
      planId: 'growth-build',
      reason:
        'You need a website or online store that also follows up. Growth Build combines the site or store, AI chat and email flows.',
    };
  }

  if (volume === 'a-few') {
    return {
      planId: 'growth-build',
      reason:
        'You picked a few tasks or pages without ongoing monthly support. Growth Build fits a wider connected build better than a single-task sprint.',
    };
  }

  return {
    planId: 'sprint',
    reason:
      'You have one clear repeat task and do not need ongoing monthly support. AI Automation Sprint delivers one working automation, testing and handover.',
  };
}

export const PRICING_FAQS = [
  {
    question: 'Are software fees included?',
    answer: 'No, third-party fees are separate.',
  },
  {
    question: 'Can the price change?',
    answer: 'Scope affects price, and it is agreed in writing before work starts.',
  },
  {
    question: 'What currency are invoices?',
    answer: 'USD, GBP or EUR.',
  },
] as const;

export const PRICING_GUARANTEE =
  'If the audit doesn’t find a useful first step, you’ve lost nothing but 30 minutes.';
