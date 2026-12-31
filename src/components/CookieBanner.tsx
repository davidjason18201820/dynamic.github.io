import { useEffect, useState } from 'react';
import {
  getCookieConsent,
  setCookieConsent,
} from '../lib/analytics';
import { Link } from '../lib/router';

export function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const existing = getCookieConsent();
    if (existing === 'accepted' || existing === 'rejected') {
      setIsVisible(false);
    } else {
      setIsVisible(true);
    }

    const handleOpen = () => setIsVisible(true);
    window.addEventListener('dynamic:open-cookie-banner', handleOpen);
    return () => {
      window.removeEventListener('dynamic:open-cookie-banner', handleOpen);
    };
  }, []);

  // Broadcast visibility so the slim mobile audit bar never overlaps this banner
  useEffect(() => {
    window.dispatchEvent(new CustomEvent('dynamic:cookie-banner-visible', { detail: isVisible }));
    return () => {
      window.dispatchEvent(new CustomEvent('dynamic:cookie-banner-visible', { detail: false }));
    };
  }, [isVisible]);

  const handleChoice = (choice: 'accepted' | 'rejected') => {
    setCookieConsent(choice);
    setIsVisible(false);
  };

  if (!isVisible) {
    return null;
  }

  return (
    <aside
      data-cookie-banner="true"
      role="region"
      aria-label="Cookie choices"
      className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-[760px] rounded-[12px] border border-[#2A2E37] bg-[#111318] p-5 text-[#FFFFFF] shadow-lg sm:inset-x-6 sm:bottom-6 sm:p-6"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-[46ch]">
          <h2 className="font-[family-name:var(--font-display)] text-[17px] font-semibold text-[#FFFFFF]">
            Cookie choices
          </h2>
          <p className="mt-1.5 text-[14px] leading-[1.55] text-[#A9B0BD]">
            We use essential browser storage only to save your preference. No third-party tracking
            or analytics scripts are loaded.{' '}
            <Link to="/privacy" className="text-[#FFFFFF] underline underline-offset-4 hover:text-[#FFB547]">
              Read Privacy
            </Link>
            .
          </p>
        </div>

        {/* Equal-weight Accept and Reject buttons */}
        <div className="grid shrink-0 grid-cols-2 gap-3 sm:flex">
          <button
            type="button"
            onClick={() => handleChoice('rejected')}
            className="inline-flex min-h-[44px] min-w-[116px] items-center justify-center rounded-full border border-[#A9B0BD] bg-[#161920] px-5 text-[14px] font-medium text-[#FFFFFF] whitespace-nowrap transition-colors duration-150 hover:border-[#FFFFFF]"
          >
            Reject
          </button>
          <button
            type="button"
            onClick={() => handleChoice('accepted')}
            className="inline-flex min-h-[44px] min-w-[116px] items-center justify-center rounded-full border border-[#A9B0BD] bg-[#161920] px-5 text-[14px] font-medium text-[#FFFFFF] whitespace-nowrap transition-colors duration-150 hover:border-[#FFFFFF]"
          >
            Accept
          </button>
        </div>
      </div>
    </aside>
  );
}
