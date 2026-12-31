export type CookieConsentValue = 'accepted' | 'rejected' | null;

const CONSENT_STORAGE_KEY = 'dynamic_cookie_consent';

type TrackedEventName =
  | 'audit_click'
  | 'calendly_booking'
  | 'contact_send'
  | 'demo_start'
  | 'demo_complete'
  | 'calculator_use'
  | 'checker_complete'
  | 'chat_lead';

type SafeEventParams = Record<string, string | number | boolean>;

export function getCookieConsent(): CookieConsentValue {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (raw === 'accepted' || raw === 'rejected') {
      return raw;
    }
    return null;
  } catch {
    return null;
  }
}

export function setCookieConsent(value: 'accepted' | 'rejected'): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, value);
  } catch {
    // Ignore storage quota errors
  }

  window.dispatchEvent(new CustomEvent('dynamic:cookie-consent-changed', { detail: value }));
}

export function openCookiePreferences(): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent('dynamic:open-cookie-banner'));
}

export function trackEvent(_eventName: TrackedEventName, _params?: SafeEventParams): void {
  // Third-party analytics ID removed; no external tracking scripts are loaded.
}
