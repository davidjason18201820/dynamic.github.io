import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { trackEvent } from '../lib/analytics';
import { Link, useRouter } from '../lib/router';
import { AUDIT_HREF } from '../lib/siteConfig';

/**
 * Slim mobile-only audit button shown ONLY after scrolling past the hero.
 * Stays hidden whenever live call controls, the site chat panel, or a cookie
 * banner are open/visible, and leaves clear bottom-right room for the Chat button.
 */
export function MobileAuditBar() {
  const { pathname } = useRouter();
  const [pastHero, setPastHero] = useState(false);
  const [isCallActive, setIsCallActive] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isCookieBannerVisible, setIsCookieBannerVisible] = useState(false);

  const isExcludedRoute = pathname === '/contact' || pathname === '/admin';

  useEffect(() => {
    const handleCallActive = (event: Event) => {
      setIsCallActive(Boolean((event as CustomEvent<boolean>).detail));
    };
    const handleChatOpen = (event: Event) => {
      setIsChatOpen(Boolean((event as CustomEvent<boolean>).detail));
    };
    const handleCookieBanner = (event: Event) => {
      setIsCookieBannerVisible(Boolean((event as CustomEvent<boolean>).detail));
    };

    window.addEventListener('dynamic:live-call-active', handleCallActive);
    window.addEventListener('dynamic:site-chat-open', handleChatOpen);
    window.addEventListener('dynamic:cookie-banner-visible', handleCookieBanner);
    return () => {
      window.removeEventListener('dynamic:live-call-active', handleCallActive);
      window.removeEventListener('dynamic:site-chat-open', handleChatOpen);
      window.removeEventListener('dynamic:cookie-banner-visible', handleCookieBanner);
    };
  }, []);

  useEffect(() => {
    if (isExcludedRoute) {
      setPastHero(false);
      return;
    }

    const checkScroll = () => {
      const hero = document.querySelector('main section');
      const threshold = hero ? hero.getBoundingClientRect().height * 0.85 : 520;
      const cookieNode = document.querySelector('[data-cookie-banner="true"]');
      if (cookieNode) {
        setIsCookieBannerVisible(true);
      }
      setPastHero(window.scrollY > Math.max(360, threshold));
    };

    checkScroll();
    window.addEventListener('scroll', checkScroll, { passive: true });
    window.addEventListener('resize', checkScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, [pathname, isExcludedRoute]);

  if (isExcludedRoute || !pastHero || isCallActive || isChatOpen || isCookieBannerVisible) {
    return null;
  }

  return (
    <div className="fixed bottom-4 left-4 right-[122px] z-30 md:hidden">
      <Link
        to={AUDIT_HREF}
        onClick={() => trackEvent('audit_click', { placement: 'mobile_bar' })}
        className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#365CFF] px-4 text-[14px] font-medium text-[#FFFFFF] whitespace-nowrap transition-colors duration-150 hover:bg-[#294CE0]"
      >
        <span className="truncate">Book free audit</span>
        <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
      </Link>
    </div>
  );
}
