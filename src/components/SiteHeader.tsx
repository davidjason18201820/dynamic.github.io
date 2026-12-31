import React, { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Wordmark } from './Wordmark';
import { Link, useRouter } from '../lib/router';
import { AUDIT_HREF, HEADER_NAV } from '../lib/siteConfig';
import { trackEvent } from '../lib/analytics';

interface SiteHeaderProps {
  /** When true, header starts transparent over the dark hero and turns solid after scrolling */
  hasDarkHero?: boolean;
  /** Pulses the cobalt period only while the AI is actively speaking or working */
  isAiWorking?: boolean;
}

function isNavActive(pathname: string, href: string): boolean {
  if (href === '/') {
    return pathname === '/';
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader({ hasDarkHero = true, isAiWorking = false }: SiteHeaderProps) {
  const { pathname } = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const menuPanelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const updateScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setIsMenuOpen(false);
        return;
      }

      if (event.key !== 'Tab' || !menuPanelRef.current) {
        return;
      }

      const focusable = Array.from(
        menuPanelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => el.offsetParent !== null);

      if (focusable.length === 0) {
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (event.shiftKey) {
        if (!active || active === first || !menuPanelRef.current.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (!active || active === last || !menuPanelRef.current.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      menuButtonRef.current?.focus();
    };
  }, [isMenuOpen]);

  const useSolidSurface = isScrolled || !hasDarkHero;

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-40 transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          useSolidSurface
            ? 'border-b border-[#2A2E37] bg-[#111318]'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-6 px-6 py-3 lg:py-4">
          {/* Brand wordmark (goes home) */}
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center whitespace-nowrap shrink-0"
            aria-label="DYNAMIC. home"
          >
            <Wordmark tone="light" isAiWorking={isAiWorking} sizeClass="text-[22px]" />
          </Link>

          {/* Desktop nav links */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
            {HEADER_NAV.map((item) => {
              const active = isNavActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`relative inline-flex min-h-[44px] items-center text-[15px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    active ? 'text-[#FFFFFF]' : 'text-[#A9B0BD] hover:text-[#FFFFFF]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      className="absolute right-0 bottom-2 left-0 h-[2px] bg-[#365CFF]"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop primary action + mobile menu button */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to={AUDIT_HREF}
              onClick={() => trackEvent('audit_click', { placement: 'header_desktop' })}
              className="hidden sm:inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#365CFF] px-5 text-[15px] font-medium text-[#FFFFFF] whitespace-nowrap shrink-0 transition-colors duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#294CE0]"
            >
              Book a free AI audit
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setIsMenuOpen(true)}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-nav-dialog"
              aria-label="Open menu"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#2A2E37] bg-[#111318] text-[#FFFFFF] lg:hidden transition-colors duration-150 hover:border-[#A9B0BD]"
            >
              <Menu className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen mobile menu with focus trap and Escape handling */}
      {isMenuOpen && (
        <div
          id="mobile-nav-dialog"
          ref={menuPanelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#111318] px-6 py-4 text-[#FFFFFF] lg:hidden"
        >
          <div className="flex items-center justify-between gap-4 border-b border-[#2A2E37] pb-3">
            <Link
              to="/"
              onNavigate={() => setIsMenuOpen(false)}
              className="inline-flex min-h-[44px] items-center whitespace-nowrap shrink-0"
              aria-label="DYNAMIC. home"
            >
              <Wordmark tone="light" isAiWorking={isAiWorking} sizeClass="text-[22px]" />
            </Link>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setIsMenuOpen(false)}
              aria-label="Close menu"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#2A2E37] bg-[#111318] text-[#FFFFFF] transition-colors duration-150 hover:border-[#A9B0BD]"
            >
              <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile" className="my-auto flex flex-col py-8">
            {HEADER_NAV.map((item) => {
              const active = isNavActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  onNavigate={() => setIsMenuOpen(false)}
                  aria-current={active ? 'page' : undefined}
                  className={`flex min-h-[56px] items-center justify-between border-b border-[#2A2E37] font-[family-name:var(--font-display)] text-[28px] font-semibold leading-[1.1] transition-colors duration-150 ${
                    active ? 'text-[#FFFFFF]' : 'text-[#A9B0BD] hover:text-[#FFFFFF]'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span className="h-2.5 w-2.5 rounded-full bg-[#365CFF]" aria-hidden="true" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="space-y-4 border-t border-[#2A2E37] pt-6 pb-4">
            <Link
              to={AUDIT_HREF}
              onClick={() => trackEvent('audit_click', { placement: 'header_mobile' })}
              onNavigate={() => setIsMenuOpen(false)}
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#365CFF] px-6 text-[16px] font-medium text-[#FFFFFF] transition-colors duration-150 hover:bg-[#294CE0]"
            >
              Book a free AI audit
            </Link>
            <p className="text-center text-[14px] text-[#A9B0BD]">
              Based in Abuja, working remotely worldwide
            </p>
          </div>
        </div>
      )}
    </>
  );
}
