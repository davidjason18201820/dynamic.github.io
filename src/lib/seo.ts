import { findConceptProject } from '../data/conceptProjects';
import { SERVICE_DETAILS } from '../data/serviceDetails';

export interface PageSeoMeta {
  title: string;
  description: string;
  robots?: string;
}

const DEFAULT_DESCRIPTION =
  'DYNAMIC builds AI agents, voice receptionists, automations, websites and stores for growing businesses in the US, UK and Europe.';

export function getPageSeo(pathname: string): PageSeoMeta {
  if (pathname === '/') {
    return {
      title: 'DYNAMIC. | AI agents and automation for growing businesses',
      description:
        'Never miss a lead. AI answers calls, follows up and books for you. Based in Abuja, serving growing businesses in the US, UK and Europe.',
    };
  }

  if (pathname === '/services') {
    return {
      title: 'Services | DYNAMIC.',
      description:
        'AI services that win customers and save time: voice receptionists, lead follow-up, chat assistants, workflow automation and websites.',
    };
  }

  if (pathname.startsWith('/services/')) {
    const slug = pathname.slice('/services/'.length);
    const detail = SERVICE_DETAILS[slug];
    if (detail) {
      return {
        title: `${detail.pageTitle.replace(/\s*—\s*DYNAMIC\.?$/i, '')} | DYNAMIC.`,
        description: detail.heroSummary || detail.problemBody || DEFAULT_DESCRIPTION,
      };
    }
  }

  if (pathname === '/work') {
    return {
      title: 'Work | DYNAMIC.',
      description:
        'See what we can build: Concept Projects showing AI call agents, lead follow-up, booking chat, invoice automation and morning reports.',
    };
  }

  if (pathname.startsWith('/work/')) {
    const slug = pathname.slice('/work/'.length);
    const project = findConceptProject(slug);
    if (project) {
      return {
        title: `${project.title} | DYNAMIC.`,
        description: `${project.title} (Concept Project): ${project.challenge}`,
      };
    }
  }

  if (pathname === '/pricing') {
    return {
      title: 'Pricing | DYNAMIC.',
      description:
        'Start with one problem. Free AI audit, AI Automation Sprint from $1,500, Growth Build from $4,000, and AI Partner from $2,000/month.',
    };
  }

  if (pathname === '/about') {
    return {
      title: 'About | DYNAMIC.',
      description:
        'Practical AI for real businesses. Founded by David Jason in Abuja, working remotely with founders across the US, UK and Europe.',
    };
  }

  if (pathname === '/insights') {
    return {
      title: 'Insights | DYNAMIC.',
      description:
        'Notes on AI, automation and growth from David Jason. Published directly on Substack.',
    };
  }

  if (pathname === '/website-checker') {
    return {
      title: 'Website checker | DYNAMIC.',
      description:
        'Check your website in one minute with eight practical yes/no questions and clear fixes for every gap.',
    };
  }

  if (pathname === '/platforms') {
    return {
      title: 'Platforms | DYNAMIC.',
      description:
        'Tools we work with across AI, automation, websites, stores, CRM, messaging, booking, design and payments.',
    };
  }

  if (pathname === '/contact') {
    return {
      title: 'Contact | DYNAMIC.',
      description:
        'Tell us what is slowing you down or book a free 30-minute AI audit on Calendly. Replies within 24 hours.',
    };
  }

  if (pathname === '/privacy') {
    return {
      title: 'Privacy | DYNAMIC.',
      description:
        'Draft privacy notice for DYNAMIC covering UK GDPR, EU GDPR and the Nigeria Data Protection Act.',
    };
  }

  if (pathname === '/terms') {
    return {
      title: 'Terms | DYNAMIC.',
      description:
        'Draft terms of use for the DYNAMIC website, interactive AI demos, quotes and written project scopes.',
    };
  }

  if (pathname === '/admin') {
    return {
      title: 'Admin | DYNAMIC.',
      description: 'Private admin dashboard for DYNAMIC.',
      robots: 'noindex, nofollow',
    };
  }

  return {
    title: 'Page not found | DYNAMIC.',
    description: DEFAULT_DESCRIPTION,
    robots: 'noindex, follow',
  };
}

function upsertMeta(selector: string, attrs: Record<string, string>, content: string): void {
  let el = document.head.querySelector(selector) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    for (const [key, value] of Object.entries(attrs)) {
      el.setAttribute(key, value);
    }
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string): void {
  let el = document.head.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function applyPageSeo(pathname: string): void {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;
  const meta = getPageSeo(pathname);
  const canonicalUrl = `${window.location.origin}${pathname}`;
  const ogImageUrl = `${window.location.origin}/og-image.png`;

  document.title = meta.title;
  upsertMeta('meta[name="description"]', { name: 'description' }, meta.description);
  upsertMeta('meta[property="og:title"]', { property: 'og:title' }, meta.title);
  upsertMeta('meta[property="og:description"]', { property: 'og:description' }, meta.description);
  upsertMeta('meta[property="og:url"]', { property: 'og:url' }, canonicalUrl);
  upsertMeta('meta[property="og:image"]', { property: 'og:image' }, ogImageUrl);
  upsertMeta('meta[property="og:site_name"]', { property: 'og:site_name' }, 'DYNAMIC.');
  upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title' }, meta.title);
  upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description' }, meta.description);
  upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image' }, ogImageUrl);
  upsertMeta('meta[name="robots"]', { name: 'robots' }, meta.robots || 'index, follow');
  upsertLink('canonical', canonicalUrl);
}
