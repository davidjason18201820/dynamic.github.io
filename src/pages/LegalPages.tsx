import { AlertCircle } from 'lucide-react';
import { openCookiePreferences } from '../lib/analytics';
import { SITE_LINKS } from '../lib/siteConfig';

function LegalDraftNotice() {
  return (
    <div className="mb-8 flex items-start gap-3 rounded-[10px] border border-[#FFB547] bg-[#111318] p-5 text-[#FFFFFF]">
      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#FFB547]" strokeWidth={1.75} aria-hidden="true" />
      <div className="text-[15px] leading-[1.55]">
        <p className="font-semibold text-[#FFB547]">Draft for review</p>
        <p className="mt-1 text-[#E3E6EC]">
          This document is a plain-English draft prepared as a starting point. Legal review by a
          qualified lawyer is required before relying on it in production.
        </p>
      </div>
    </div>
  );
}

export function PrivacyPolicyPage() {
  return (
    <>
      <section className="bg-[#111318] pt-32 pb-[72px] text-[#FFFFFF] lg:pt-44 lg:pb-[96px]">
        <div className="mx-auto max-w-[1200px] px-6">
          <p className="text-[14px] font-medium text-[#FFB547]">Draft for review</p>
          <h1 className="mt-3 max-w-[16ch] font-[family-name:var(--font-display)] text-[40px] font-bold leading-[1.0] tracking-[-0.03em] text-[#FFFFFF] lg:text-[72px]">
            Privacy notice
          </h1>
          <p className="mt-6 max-w-[60ch] text-[16px] leading-[1.6] text-[#A9B0BD] lg:text-[17px]">
            Controller: David Jason trading as DYNAMIC, Abuja, Nigeria ·{' '}
            <a href={SITE_LINKS.email} className="text-[#FFFFFF] underline underline-offset-4">
              davidjason1820@gmail.com
            </a>
          </p>
        </div>
      </section>

      <section className="bg-[#F7F8FA] py-[72px] text-[#111318] lg:py-[104px]">
        <article className="mx-auto max-w-[820px] space-y-10 px-6 text-[16px] leading-[1.65]">
          <LegalDraftNotice />

          <section className="space-y-3">
            <h2 className="font-[family-name:var(--font-display)] text-[26px] font-semibold leading-[1.15]">
              1. Who we are (Data controller)
            </h2>
            <p className="text-[#505866]">
              This website is operated by <strong className="text-[#111318]">David Jason trading as DYNAMIC</strong>, based in Abuja, Nigeria. We work remotely with businesses in the United Kingdom, European Union, United States and elsewhere. For any privacy question or request, email{' '}
              <a href={SITE_LINKS.email} className="text-[#365CFF] underline underline-offset-4">
                davidjason1820@gmail.com
              </a>
              .
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-[family-name:var(--font-display)] text-[26px] font-semibold leading-[1.15]">
              2. Data we collect
            </h2>
            <ul className="list-disc space-y-2 pl-5 text-[#505866]">
              <li>
                <strong className="text-[#111318]">Contact and enquiry forms:</strong> name, email address, business name, optional website address, selected services, budget range, start timing, message, and any estimate or workflow summary you choose to attach.
              </li>
              <li>
                <strong className="text-[#111318]">Website chat:</strong> questions you type to receive answers from site content. We only collect your name and email for follow-up if you give explicit consent first.
              </li>
              <li>
                <strong className="text-[#111318]">Voice receptionist demo:</strong> short audio and setup text processed live to run the demonstration. Demo audio, transcripts and business setup details are not stored after the call ends.
              </li>
              <li>
                <strong className="text-[#111318]">Audit booking:</strong> name, email, chosen slot and answers submitted directly through the embedded Calendly booking calendar.
              </li>
              <li>
                <strong className="text-[#111318]">Rate-limit protection:</strong> a hashed visitor identifier and date counter used solely to enforce daily chat and demo limits and block spam.
              </li>
              <li>
                <strong className="text-[#111318]">Cookies and local storage:</strong> we store your cookie preference (`accepted` or `rejected`) in your browser. We do not load third-party analytics scripts.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-[family-name:var(--font-display)] text-[26px] font-semibold leading-[1.15]">
              3. Purpose and lawful basis
            </h2>
            <p className="text-[#505866]">
              Under the UK GDPR, EU GDPR and Nigeria Data Protection Act (NDPA), we process personal data only where a lawful basis applies:
            </p>
            <ul className="list-disc space-y-2 pl-5 text-[#505866]">
              <li>
                <strong className="text-[#111318]">Replying to enquiries and preparing written plans:</strong> steps prior to entering a contract or legitimate interests.
              </li>
              <li>
                <strong className="text-[#111318]">Running the site chat and live voice demo:</strong> legitimate interests in demonstrating our services safely.
              </li>
              <li>
                <strong className="text-[#111318]">Saving chat follow-up details:</strong> your explicit consent.
              </li>
              <li>
                <strong className="text-[#111318]">Security, spam blocking and rate limits:</strong> legitimate interests in keeping the site available and protected.
              </li>
              <li>
                <strong className="text-[#111318]">Tax, accounting or legal records (if you become a client):</strong> legal obligation.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-[family-name:var(--font-display)] text-[26px] font-semibold leading-[1.15]">
              4. Storage and providers we actually use
            </h2>
            <p className="text-[#505866]">
              All form and chat submissions pass through server-side validation and rate limiting. Submissions are delivered directly to our team by email without requiring any user or visitor logins.
            </p>
            <ul className="list-disc space-y-2 pl-5 text-[#505866]">
              <li>
                <strong className="text-[#111318]">Google Gemini:</strong> AI models powering the live receptionist demo and site chat.
              </li>
              <li>
                <strong className="text-[#111318]">Calendly:</strong> scheduling free 30-minute audit calls.
              </li>
              <li>
                <strong className="text-[#111318]">WhatsApp:</strong> only if you click through to send us a direct message.
              </li>
              <li>
                <strong className="text-[#111318]">Resend:</strong> email delivery of enquiries and consented chat leads directly to davidjason1820@gmail.com.
              </li>
              <li>
                <strong className="text-[#111318]">Google Fonts:</strong> web typography loaded by your browser.
              </li>
            </ul>
            <p className="text-[14px] text-[#687080]">
              We do not sell personal data or share it with ad networks.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-[family-name:var(--font-display)] text-[26px] font-semibold leading-[1.15]">
              5. International transfers
            </h2>
            <p className="text-[#505866]">
              Because we are based in Abuja, Nigeria and use cloud providers with infrastructure in the United States, United Kingdom and European Union, your data may be transferred outside your home country. Where required under UK GDPR, EU GDPR or the NDPA, we rely on appropriate safeguards such as adequacy decisions or Standard Contractual Clauses provided by our service vendors.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-[family-name:var(--font-display)] text-[26px] font-semibold leading-[1.15]">
              6. How long we keep data
            </h2>
            <p className="text-[#505866]">
              Website enquiries and consented chat leads are kept for up to <strong className="text-[#111318]">24 months</strong> from our last interaction, unless you ask us to delete them sooner or we must keep records longer for legal or accounting reasons. Voice demo audio, transcripts and setup notes are not retained.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-[family-name:var(--font-display)] text-[26px] font-semibold leading-[1.15]">
              7. Your rights and deletion within 30 days
            </h2>
            <p className="text-[#505866]">
              Depending on where you live (UK GDPR, EU GDPR or Nigeria Data Protection Act), you have the right to ask for access to your personal data, correct inaccuracies, request deletion, restrict or object to certain processing, request a portable copy, or withdraw consent at any time.
            </p>
            <p className="text-[#505866]">
              To request access or deletion, email{' '}
              <a href={SITE_LINKS.email} className="text-[#365CFF] underline underline-offset-4">
                davidjason1820@gmail.com
              </a>
              . We will respond and complete verified deletion requests within <strong className="text-[#111318]">30 days</strong>. You can update your cookie preference anytime using the button below or in the site footer.
            </p>
            <button
              type="button"
              onClick={openCookiePreferences}
              className="mt-2 inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#E3E6EC] bg-[#FFFFFF] px-5 text-[14px] font-medium text-[#111318] transition-colors duration-150 hover:border-[#111318]"
            >
              Change cookie choice
            </button>
          </section>

          <section className="space-y-3">
            <h2 className="font-[family-name:var(--font-display)] text-[26px] font-semibold leading-[1.15]">
              8. How to complain
            </h2>
            <p className="text-[#505866]">
              Please contact us first at{' '}
              <a href={SITE_LINKS.email} className="text-[#365CFF] underline underline-offset-4">
                davidjason1820@gmail.com
              </a>{' '}
              so we can resolve your concern directly. You also have the right to complain to your data protection regulator:
            </p>
            <ul className="list-disc space-y-1.5 pl-5 text-[#505866]">
              <li>
                <strong className="text-[#111318]">United Kingdom (UK GDPR):</strong> Information Commissioner’s Office (ICO) — ico.org.uk
              </li>
              <li>
                <strong className="text-[#111318]">European Union (EU GDPR):</strong> your national or local Data Protection Authority in the EEA
              </li>
              <li>
                <strong className="text-[#111318]">Nigeria (NDPA):</strong> Nigeria Data Protection Commission (NDPC) — ndpc.gov.ng
              </li>
            </ul>
          </section>
        </article>
      </section>
    </>
  );
}

export function TermsOfUsePage() {
  return (
    <>
      <section className="bg-[#111318] pt-32 pb-[72px] text-[#FFFFFF] lg:pt-44 lg:pb-[96px]">
        <div className="mx-auto max-w-[1200px] px-6">
          <p className="text-[14px] font-medium text-[#FFB547]">Draft for review</p>
          <h1 className="mt-3 max-w-[16ch] font-[family-name:var(--font-display)] text-[40px] font-bold leading-[1.0] tracking-[-0.03em] text-[#FFFFFF] lg:text-[72px]">
            Terms of use
          </h1>
          <p className="mt-6 max-w-[60ch] text-[16px] leading-[1.6] text-[#A9B0BD] lg:text-[17px]">
            Controller: David Jason trading as DYNAMIC, Abuja, Nigeria ·{' '}
            <a href={SITE_LINKS.email} className="text-[#FFFFFF] underline underline-offset-4">
              davidjason1820@gmail.com
            </a>
          </p>
        </div>
      </section>

      <section className="bg-[#F7F8FA] py-[72px] text-[#111318] lg:py-[104px]">
        <article className="mx-auto max-w-[820px] space-y-10 px-6 text-[16px] leading-[1.65]">
          <LegalDraftNotice />

          <section className="space-y-3">
            <h2 className="font-[family-name:var(--font-display)] text-[26px] font-semibold leading-[1.15]">
              1. What this site and demo are
            </h2>
            <p className="text-[#505866]">
              This website provides information about AI automation, voice receptionists, chat assistants, websites and related services offered by David Jason trading as DYNAMIC. It also includes interactive demonstrations so visitors can test how an AI receptionist or site assistant works.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-[family-name:var(--font-display)] text-[26px] font-semibold leading-[1.15]">
              2. No real bookings in the demo
            </h2>
            <p className="text-[#505866]">
              Any slot offered or confirmed inside the live voice receptionist demo is purely simulated. The demo does not book real appointments, reserve resources, notify external businesses or send calendar invitations.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-[family-name:var(--font-display)] text-[26px] font-semibold leading-[1.15]">
              3. AI answers may be wrong
            </h2>
            <p className="text-[#505866]">
              Responses from the site chat and live voice demo are generated by AI models and may occasionally be inaccurate, incomplete or outdated. Do not treat AI answers as a binding quote or professional advice. Neither the site nor its demos give medical, legal or financial advice.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-[family-name:var(--font-display)] text-[26px] font-semibold leading-[1.15]">
              4. Acceptable use
            </h2>
            <p className="text-[#505866]">
              You agree to use this website and its demos lawfully and respectfully. You must not submit spam, unlawful or harmful content, attempt to bypass daily usage limits or security rules, scrape content automatically, or enter sensitive medical, payment or confidential information into public demos.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-[family-name:var(--font-display)] text-[26px] font-semibold leading-[1.15]">
              5. Quotes and written scope
            </h2>
            <p className="text-[#505866]">
              A free 30-minute audit call carries no obligation to buy. Pricing shown on the site represents starting guides in USD unless otherwise stated. Paid work begins only once a written scope, fixed price, timeline and payment terms are agreed by both parties.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-[family-name:var(--font-display)] text-[26px] font-semibold leading-[1.15]">
              6. Third-party services
            </h2>
            <p className="text-[#505866]">
              This site links to or embeds third-party services such as Calendly, WhatsApp, X, Instagram and Substack. Client projects may also use separate software tools (such as automation, messaging or AI providers). Third-party services operate under their own terms, pricing and availability.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-[family-name:var(--font-display)] text-[26px] font-semibold leading-[1.15]">
              7. Liability
            </h2>
            <p className="text-[#505866]">
              Concept Projects, sample reports and calculator estimates shown on this website are illustrative examples only and do not guarantee revenue, bookings or savings. To the fullest extent permitted by applicable law, this website and its free demos are provided on an “as is” basis without warranties, and DYNAMIC is not liable for indirect or consequential losses arising from use of the site or reliance on demo outputs. Nothing in these terms excludes liability that cannot legally be excluded.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-[family-name:var(--font-display)] text-[26px] font-semibold leading-[1.15]">
              8. Contact
            </h2>
            <p className="text-[#505866]">
              Questions about these terms can be sent to David Jason trading as DYNAMIC, Abuja, Nigeria at{' '}
              <a href={SITE_LINKS.email} className="text-[#365CFF] underline underline-offset-4">
                davidjason1820@gmail.com
              </a>
              .
            </p>
          </section>
        </article>
      </section>
    </>
  );
}
