import { Wordmark } from './Wordmark';
import { Link } from '../lib/router';
import {
  FOOTER_EXTERNAL_LINKS,
  FOOTER_PRIMARY_NAV,
  FOOTER_SECONDARY_NAV,
  SITE_LINKS,
  getCurrentYear,
} from '../lib/siteConfig';
import { openCookiePreferences } from '../lib/analytics';

export function SiteFooter() {
  const currentYear = getCurrentYear();

  return (
    <footer className="border-t border-[#2A2E37] bg-[#111318] pt-16 pb-24 text-[#FFFFFF] md:pb-16">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand column */}
          <div className="md:col-span-4">
            <Link to="/" className="inline-flex min-h-[44px] items-center" aria-label="DYNAMIC. home">
              <Wordmark tone="light" sizeClass="text-[22px]" />
            </Link>
            <p className="mt-2 text-[17px] font-medium text-[#FFFFFF]">Never miss a lead.</p>
            <p className="mt-3 max-w-[30ch] text-[15px] leading-[1.6] text-[#A9B0BD]">
              Based in Abuja, working remotely worldwide
            </p>
            <div className="mt-5 flex flex-col items-start gap-2 text-[14px]">
              <a
                href={SITE_LINKS.email}
                className="inline-flex min-h-[32px] items-center text-[#A9B0BD] transition-colors duration-150 hover:text-[#FFFFFF]"
              >
                davidjason1820@gmail.com
              </a>
              <a
                href={SITE_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[32px] items-center text-[#A9B0BD] transition-colors duration-150 hover:text-[#FFFFFF]"
              >
                WhatsApp
              </a>
              <a
                href={SITE_LINKS.booking}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[32px] items-center text-[#A9B0BD] transition-colors duration-150 hover:text-[#FFFFFF]"
              >
                Book directly on Calendly
              </a>
            </div>
          </div>

          {/* Primary pages */}
          <div className="md:col-span-2">
            <h3 className="text-[14px] font-semibold text-[#FFFFFF]">Pages</h3>
            <ul className="mt-4 space-y-2 text-[15px]">
              {FOOTER_PRIMARY_NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="inline-flex min-h-[32px] items-center text-[#A9B0BD] transition-colors duration-150 hover:text-[#FFFFFF]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Tools & legal */}
          <div className="md:col-span-3">
            <h3 className="text-[14px] font-semibold text-[#FFFFFF]">Tools &amp; policies</h3>
            <ul className="mt-4 space-y-2 text-[15px]">
              {FOOTER_SECONDARY_NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="inline-flex min-h-[32px] items-center text-[#A9B0BD] transition-colors duration-150 hover:text-[#FFFFFF]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={openCookiePreferences}
                  className="inline-flex min-h-[32px] items-center text-left text-[#A9B0BD] transition-colors duration-150 hover:text-[#FFFFFF]"
                >
                  Cookie choices
                </button>
              </li>
            </ul>
          </div>

          {/* External profiles */}
          <div className="md:col-span-3">
            <h3 className="text-[14px] font-semibold text-[#FFFFFF]">Elsewhere</h3>
            <ul className="mt-4 space-y-2 text-[15px]">
              {FOOTER_EXTERNAL_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[32px] items-center text-[#A9B0BD] transition-colors duration-150 hover:text-[#FFFFFF]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#2A2E37] pt-8 text-[14px] text-[#A9B0BD] sm:flex-row sm:items-center">
          <p className="tabular-nums">© {currentYear} DYNAMIC. All rights reserved.</p>
          <p>Based in Abuja, working remotely worldwide</p>
        </div>
      </div>
    </footer>
  );
}
