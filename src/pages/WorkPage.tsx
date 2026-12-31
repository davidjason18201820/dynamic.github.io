import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { CONCEPT_PROJECTS } from '../data/conceptProjects';
import { Link } from '../lib/router';
import { AUDIT_HREF } from '../lib/siteConfig';
import { trackEvent } from '../lib/analytics';

export function WorkPage() {
  const sectors = useMemo(
    () => ['All', ...Array.from(new Set(CONCEPT_PROJECTS.map((item) => item.sector)))],
    []
  );
  const [selectedSector, setSelectedSector] = useState('All');

  const visibleProjects =
    selectedSector === 'All'
      ? CONCEPT_PROJECTS
      : CONCEPT_PROJECTS.filter((item) => item.sector === selectedSector);

  return (
    <>
      <section className="bg-[#111318] pt-32 pb-[72px] text-[#FFFFFF] lg:pt-44 lg:pb-[96px]">
        <div className="mx-auto max-w-[1200px] px-6">
          <h1 className="max-w-[16ch] font-[family-name:var(--font-display)] text-[40px] font-bold leading-[1.0] tracking-[-0.03em] text-[#FFFFFF] lg:text-[72px]">
            See what we can build
          </h1>
          <p className="mt-6 max-w-[60ch] text-[16px] leading-[1.6] text-[#A9B0BD] lg:text-[17px]">
            Eight practical blueprints showing how AI agents, automations, websites and brand systems fit together. Every walkthrough is labeled Concept Project — no invented client names, logos or metrics.
          </p>
          <div className="mt-8">
            <Link
              to={AUDIT_HREF}
              onClick={() => trackEvent('audit_click', { placement: 'work_hero' })}
              className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#365CFF] px-6 text-[15px] font-medium text-[#FFFFFF] whitespace-nowrap transition-colors duration-150 hover:bg-[#294CE0]"
            >
              Book a free AI audit
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F8FA] py-[72px] text-[#111318] lg:py-[104px]">
        <div className="mx-auto max-w-[1200px] px-6">
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter concept projects by sector"
          >
            {sectors.map((sector) => {
              const selected = selectedSector === sector;
              return (
                <button
                  key={sector}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setSelectedSector(sector)}
                  className={`min-h-[44px] rounded-full border px-4 text-[14px] font-medium whitespace-nowrap transition-colors duration-150 ${
                    selected
                      ? 'border-[#111318] bg-[#111318] text-[#FFFFFF]'
                      : 'border-[#E3E6EC] bg-[#FFFFFF] text-[#111318] hover:border-[#111318]'
                  }`}
                >
                  {sector}
                </button>
              );
            })}
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {visibleProjects.map((project) => (
              <article
                key={project.slug}
                className="flex flex-col overflow-hidden rounded-[12px] border border-[#E3E6EC] bg-[#FFFFFF]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#E3E6EC] bg-[#161920]">
                  <img
                    src={project.imageSrc}
                    alt={project.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] text-[#687080]">
                      <span className="font-medium text-[#111318]">{project.label}</span>
                      <span>
                        {project.number} · {project.sector}
                      </span>
                    </div>

                    <h2 className="mt-3 font-[family-name:var(--font-display)] text-[24px] font-semibold leading-[1.15] text-[#111318]">
                      {project.title}
                    </h2>
                    <p className="mt-2.5 text-[16px] leading-[1.6] text-[#505866]">
                      {project.summary}
                    </p>

                    <dl className="mt-5 space-y-2 border-t border-[#E3E6EC] pt-4 text-[14px]">
                      <div className="flex gap-2">
                        <dt className="shrink-0 font-medium text-[#111318]">Challenge:</dt>
                        <dd className="text-[#505866]">{project.challenge}</dd>
                      </div>
                      <div className="flex gap-2">
                        <dt className="shrink-0 font-medium text-[#111318]">Solution:</dt>
                        <dd className="text-[#505866]">{project.solution}</dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                    <Link
                      to={`/work/${project.slug}`}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#E3E6EC] bg-[#F7F8FA] px-5 text-[14px] font-medium text-[#111318] whitespace-nowrap transition-colors duration-150 hover:border-[#111318]"
                    >
                      View concept project
                      <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                    </Link>
                    <Link
                      to={AUDIT_HREF}
                      onClick={() => trackEvent('audit_click', { placement: 'work_card' })}
                      className="inline-flex min-h-[44px] items-center px-2 text-[14px] font-medium text-[#365CFF] transition-colors duration-150 hover:text-[#111318]"
                    >
                      Book a free AI audit
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
