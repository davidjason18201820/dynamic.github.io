import React, { useEffect } from 'react';
import { SiteHeader } from './SiteHeader';
import { AuditBand } from './AuditBand';
import { SiteFooter } from './SiteFooter';
import { FloatingSiteChat } from './FloatingSiteChat';
import { MobileAuditBar } from './MobileAuditBar';
import { CookieBanner } from './CookieBanner';
import { applyPageSeo } from '../lib/seo';
import { useRouter } from '../lib/router';

interface LayoutProps {
  title?: string;
  isAiWorking?: boolean;
  children: React.ReactNode;
}

export function Layout({ isAiWorking = false, children }: LayoutProps) {
  const { pathname } = useRouter();

  useEffect(() => {
    applyPageSeo(pathname);
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-[#111318] text-[#111318]">
      <SiteHeader hasDarkHero isAiWorking={isAiWorking} />
      <main className="flex-1">{children}</main>
      <AuditBand />
      <SiteFooter />
      <MobileAuditBar />
      <FloatingSiteChat />
      <CookieBanner />
    </div>
  );
}
