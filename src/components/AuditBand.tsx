import { ArrowRight, MessageCircle } from 'lucide-react';
import { trackEvent } from '../lib/analytics';
import { Link } from '../lib/router';
import { AUDIT_HREF, SITE_LINKS } from '../lib/siteConfig';

export function AuditBand() {
  return (
    <section className="border-t border-[#2A2E37] bg-[#111318] py-[72px] text-[#FFFFFF] lg:py-[120px]">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-[62ch]">
            <h2 className="font-[family-name:var(--font-display)] text-[30px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#FFFFFF] lg:text-[44px]">
              Ready to find your first AI win?
            </h2>
            <p className="mt-4 max-w-[54ch] text-[16px] leading-[1.6] text-[#A9B0BD] lg:text-[17px]">
              Book a free 30-minute audit. You get a written plan within 24 hours of the call.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              to={AUDIT_HREF}
              onClick={() => trackEvent('audit_click', { placement: 'audit_band' })}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#365CFF] px-6 text-[15px] font-medium text-[#FFFFFF] whitespace-nowrap transition-colors duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#294CE0]"
            >
              Book a free AI audit
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>

            <a
              href={SITE_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#2A2E37] px-6 text-[15px] font-medium text-[#FFFFFF] whitespace-nowrap transition-colors duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#A9B0BD]"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              Message us on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
