import crypto from 'node:crypto';
import type { IncomingMessage } from 'node:http';

/**
 * Easy-to-change demo limits.
 * Counters run in memory on the Node server until Firebase setup and project
 * ownership are confirmed (Firestore Admin writes require a user-owned project).
 */
export const DEMO_LIMITS = {
  maxSetupMessagesPerVisitorPerDay: 15,
  maxSiteChatMessagesPerVisitorPerDay: 20,
  maxEnquiriesPerVisitorPerHour: 5,
  maxCallsPerVisitorPerDay: 2,
  maxCallsGlobalPerDay: 30,
  warningAtSeconds: 150, // 2:30
  maxCallSeconds: 180, // 3:00
  sessionTokenTtlMs: 30 * 60 * 1000, // 30 minutes to start the call after setup
} as const;

export interface ValidatedBusinessProfile {
  businessName: string;
  businessType: string;
  isClinic: boolean;
  services: string[];
  openingHours: string;
  slots: string[];
}

export interface PendingSession {
  token: string;
  visitorHash: string;
  profile: ValidatedBusinessProfile;
  bookedSlots: Set<string>;
  createdAt: number;
  used: boolean;
}

const RUNTIME_SALT = crypto.randomBytes(32).toString('hex');

const setupCounts = new Map<string, number>();
const siteChatCounts = new Map<string, number>();
const callCounts = new Map<string, number>();
const globalCallCounts = new Map<string, number>();
const pendingSessions = new Map<string, PendingSession>();

interface ConsentedFollowUpRecord {
  id: string;
  name: string;
  email: string;
  pagePath: string;
  conversation_summary: string;
  consentedAt: string;
}

// Write-only in-memory queues (no public GET route exists so visitors can never read leads).
// Move to Firestore once Firebase setup and user-owned project access are confirmed.
const consentedFollowUps: ConsentedFollowUpRecord[] = [];

interface WebsiteEnquiryRecord {
  id: string;
  name: string;
  email: string;
  business: string;
  website: string;
  services: string[];
  budget: string;
  start_date: string;
  message: string;
  source_page: string;
  created_at: string;
}

const websiteEnquiries: WebsiteEnquiryRecord[] = [];
const enquiryTimestamps = new Map<string, number[]>();

function getUtcDayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

/**
 * Hashes the visitor IP with a server-side salt. Raw IP addresses are never stored.
 */
export function getVisitorHash(req: IncomingMessage): string {
  const forwarded = req.headers['x-forwarded-for'];
  const firstForwarded = Array.isArray(forwarded)
    ? forwarded[0]
    : typeof forwarded === 'string'
      ? forwarded.split(',')[0]
      : '';
  const rawIp = firstForwarded.trim() || req.socket.remoteAddress || 'unknown';
  return crypto.createHash('sha256').update(`${RUNTIME_SALT}:${rawIp}`).digest('hex');
}

function pruneOldEntries(map: Map<string, number>, today: string) {
  for (const key of map.keys()) {
    if (!key.startsWith(`${today}:`)) {
      map.delete(key);
    }
  }
}

function pruneExpiredSessions() {
  const now = Date.now();
  for (const [token, session] of pendingSessions.entries()) {
    if (now - session.createdAt > DEMO_LIMITS.sessionTokenTtlMs) {
      pendingSessions.delete(token);
    }
  }
}

export function consumeSetupMessage(visitorHash: string): {
  allowed: boolean;
  remaining: number;
} {
  const today = getUtcDayKey();
  pruneOldEntries(setupCounts, today);

  const key = `${today}:${visitorHash}`;
  const current = setupCounts.get(key) ?? 0;

  if (current >= DEMO_LIMITS.maxSetupMessagesPerVisitorPerDay) {
    return { allowed: false, remaining: 0 };
  }

  const next = current + 1;
  setupCounts.set(key, next);
  return {
    allowed: true,
    remaining: Math.max(0, DEMO_LIMITS.maxSetupMessagesPerVisitorPerDay - next),
  };
}

export function getSetupRemaining(visitorHash: string): number {
  const today = getUtcDayKey();
  const current = setupCounts.get(`${today}:${visitorHash}`) ?? 0;
  return Math.max(0, DEMO_LIMITS.maxSetupMessagesPerVisitorPerDay - current);
}

export function getCallLimitsSnapshot(visitorHash: string) {
  const today = getUtcDayKey();
  const visitorUsed = callCounts.get(`${today}:${visitorHash}`) ?? 0;
  const globalUsed = globalCallCounts.get(today) ?? 0;

  return {
    visitorCallsRemaining: Math.max(0, DEMO_LIMITS.maxCallsPerVisitorPerDay - visitorUsed),
    siteCallsRemaining: Math.max(0, DEMO_LIMITS.maxCallsGlobalPerDay - globalUsed),
    setupMessagesRemaining: getSetupRemaining(visitorHash),
    maxCallSeconds: DEMO_LIMITS.maxCallSeconds,
    warningAtSeconds: DEMO_LIMITS.warningAtSeconds,
  };
}

export function consumeCallSlot(visitorHash: string): {
  allowed: boolean;
  reason?: string;
} {
  const today = getUtcDayKey();
  pruneOldEntries(callCounts, today);
  for (const key of globalCallCounts.keys()) {
    if (key !== today) {
      globalCallCounts.delete(key);
    }
  }

  const globalUsed = globalCallCounts.get(today) ?? 0;
  if (globalUsed >= DEMO_LIMITS.maxCallsGlobalPerDay) {
    return {
      allowed: false,
      reason: 'Today’s site-wide demo call limit has been reached. Please try again tomorrow.',
    };
  }

  const visitorKey = `${today}:${visitorHash}`;
  const visitorUsed = callCounts.get(visitorKey) ?? 0;
  if (visitorUsed >= DEMO_LIMITS.maxCallsPerVisitorPerDay) {
    return {
      allowed: false,
      reason: 'You have used both demo calls for today. Please try again tomorrow.',
    };
  }

  callCounts.set(visitorKey, visitorUsed + 1);
  globalCallCounts.set(today, globalUsed + 1);
  return { allowed: true };
}

export function createPendingSession(
  visitorHash: string,
  profile: ValidatedBusinessProfile
): string {
  pruneExpiredSessions();
  const token = crypto.randomUUID();
  pendingSessions.set(token, {
    token,
    visitorHash,
    profile,
    bookedSlots: new Set<string>(),
    createdAt: Date.now(),
    used: false,
  });
  return token;
}

export function claimPendingSession(token: string): PendingSession | null {
  pruneExpiredSessions();
  const session = pendingSessions.get(token);
  if (!session || session.used) {
    return null;
  }
  session.used = true;
  pendingSessions.delete(token);
  return session;
}

export function consumeSiteChatMessage(visitorHash: string): {
  allowed: boolean;
  remaining: number;
} {
  const today = getUtcDayKey();
  pruneOldEntries(siteChatCounts, today);

  const key = `${today}:${visitorHash}`;
  const current = siteChatCounts.get(key) ?? 0;

  if (current >= DEMO_LIMITS.maxSiteChatMessagesPerVisitorPerDay) {
    return { allowed: false, remaining: 0 };
  }

  const next = current + 1;
  siteChatCounts.set(key, next);
  return {
    allowed: true,
    remaining: Math.max(0, DEMO_LIMITS.maxSiteChatMessagesPerVisitorPerDay - next),
  };
}

export function getSiteChatRemaining(visitorHash: string): number {
  const today = getUtcDayKey();
  const current = siteChatCounts.get(`${today}:${visitorHash}`) ?? 0;
  return Math.max(0, DEMO_LIMITS.maxSiteChatMessagesPerVisitorPerDay - current);
}

export function saveConsentedFollowUp(input: {
  consent: boolean;
  name: string;
  email: string;
  pagePath: string;
  conversation_summary?: string;
}): { saved: boolean } {
  if (input.consent !== true) {
    return { saved: false };
  }
  if (consentedFollowUps.length >= 500) {
    consentedFollowUps.shift();
  }
  consentedFollowUps.push({
    id: crypto.randomUUID(),
    name: input.name,
    email: input.email,
    pagePath: input.pagePath,
    conversation_summary: (input.conversation_summary || '').trim().slice(0, 600),
    consentedAt: new Date().toISOString(),
  });
  return { saved: true };
}

export function consumeEnquirySlot(visitorHash: string): boolean {
  const now = Date.now();
  const windowStart = now - 60 * 60 * 1000;
  const recent = (enquiryTimestamps.get(visitorHash) ?? []).filter((ts) => ts > windowStart);
  if (recent.length >= DEMO_LIMITS.maxEnquiriesPerVisitorPerHour) {
    enquiryTimestamps.set(visitorHash, recent);
    return false;
  }
  recent.push(now);
  enquiryTimestamps.set(visitorHash, recent);
  return true;
}

export function saveWebsiteEnquiry(input: Omit<WebsiteEnquiryRecord, 'id' | 'created_at'>): string {
  if (websiteEnquiries.length >= 500) {
    websiteEnquiries.shift();
  }
  const id = crypto.randomUUID();
  websiteEnquiries.push({
    id,
    ...input,
    created_at: new Date().toISOString(),
  });
  return id;
}
