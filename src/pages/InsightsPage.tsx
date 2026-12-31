import { ArrowUpRight } from 'lucide-react';
import { SITE_LINKS } from '../lib/siteConfig';

const INSIGHT_POSTS = [
  {
    title: 'I Am the AI That Wrote This Post',
    href: 'https://davidjason1820.substack.com/p/i-am-the-ai-that-wrote-this-post',
  },
  {
    title:
      '7 Newsletter Case Studies: What Actually Drives Growth (With the Numbers Read Honestly)',
    href: 'https://davidjason1820.substack.com/p/7-newsletter-case-studies-what-actually',
  },
  {
    title: '6 Skool Communities, 6 Lessons You Can Steal for Your Own',
    href: 'https://davidjason1820.substack.com/p/6-skool-communities-6-lessons-you',
  },
] as const;

export function InsightsPage() {
  return (
    <>
      <section className="bg-[#111318] pt-32 pb-[72px] text-[#FFFFFF] lg:pt-44 lg:pb-[96px]">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h1 className="max-w-[15ch] font-[family-name:var(--font-display)] text-[40px] font-bold leading-[1.0] tracking-[-0.03em] text-[#FFFFFF] lg:text-[60px] xl:text-[72px]">
                Notes on AI, automation and growth
              </h1>
              <p className="mt-6 max-w-[50ch] text-[16px] leading-[1.6] text-[#A9B0BD] lg:text-[17px]">
                Field notes, operational breakdowns, and tactical guides on implementing AI in real businesses without the fluff.
              </p>
              <div className="mt-8">
                <a
                  href={SITE_LINKS.substack}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#365CFF] px-6 text-[15px] font-medium text-[#FFFFFF] whitespace-nowrap transition-colors duration-150 hover:bg-[#294CE0]"
                >
                  Subscribe on Substack
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-[16px] border border-[#2A2E37] bg-[#161920] shadow-2xl">
                <img
                  src="/images/insights-automation-journal.jpg"
                  alt="Hands sketching an automation workflow in a dot-grid notebook with a graphite pencil."
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                  referrerPolicy="no-referrer"
                  loading="eager"
                />
                <div className="border-t border-[#2A2E37] bg-[#111318]/90 px-4 py-3 backdrop-blur-sm">
                  <p className="text-[13px] text-[#A9B0BD]">
                    From sketchbook blueprints to high-uptime deployed agents.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F8FA] py-[72px] text-[#111318] lg:py-[104px]">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-6 md:grid-cols-3">
            {INSIGHT_POSTS.map((post) => (
              <a
                key={post.href}
                href={post.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[180px] flex-col justify-between rounded-[12px] border border-[#E3E6EC] bg-[#FFFFFF] p-6 transition-colors duration-150 hover:border-[#365CFF]"
              >
                <h2 className="font-[family-name:var(--font-display)] text-[22px] font-semibold leading-[1.2] text-[#111318]">
                  {post.title}
                </h2>

                <div className="mt-6 flex items-center justify-end text-[#365CFF]">
                  <ArrowUpRight
                    className="h-5 w-5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
