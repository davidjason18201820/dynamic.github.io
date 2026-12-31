import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { SampleScreenFrame } from '../components/SampleScreenFrame';
import {
  getNextConceptProject,
  type ConceptProject,
} from '../data/conceptProjects';
import { Link } from '../lib/router';
import { AUDIT_HREF } from '../lib/siteConfig';
import { trackEvent } from '../lib/analytics';

export function WorkDetailPage({ project }: { project: ConceptProject }) {
  const nextProject = getNextConceptProject(project.slug);

  return (
    <>
      {/* Night hero */}
      <section className="bg-[#111318] pt-32 pb-[72px] text-[#FFFFFF] lg:pt-44 lg:pb-[96px]">
        <div className="mx-auto max-w-[1200px] px-6">
          <Link
            to="/work"
            className="inline-flex min-h-[44px] items-center gap-2 text-[14px] font-medium text-[#A9B0BD] transition-colors duration-150 hover:text-[#FFFFFF]"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            All concept projects
          </Link>

          <p className="mt-4 text-[14px] font-medium text-[#FFB547]">
            {project.label} · {project.number} · {project.sector}
          </p>

          <h1 className="mt-3 max-w-[16ch] font-[family-name:var(--font-display)] text-[40px] font-bold leading-[1.0] tracking-[-0.03em] text-[#FFFFFF] lg:text-[72px]">
            {project.title}
          </h1>

          <p className="mt-6 max-w-[60ch] text-[16px] leading-[1.6] text-[#A9B0BD] lg:text-[17px]">
            {project.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to={AUDIT_HREF}
              onClick={() => trackEvent('audit_click', { placement: 'work_detail_hero' })}
              className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#365CFF] px-6 text-[15px] font-medium text-[#FFFFFF] whitespace-nowrap transition-colors duration-150 hover:bg-[#294CE0]"
            >
              Book a free AI audit
            </Link>
            <Link
              to={project.relatedServicePath}
              className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#2A2E37] px-6 text-[15px] font-medium text-[#FFFFFF] whitespace-nowrap transition-colors duration-150 hover:border-[#A9B0BD]"
            >
              Related: {project.relatedServiceLabel}
            </Link>
          </div>
        </div>
      </section>

      {/* Scene photo + Challenge & Solution */}
      <section className="border-b border-[#E3E6EC] bg-[#F7F8FA] py-[72px] text-[#111318] lg:py-[104px]">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="overflow-hidden rounded-[12px] border border-[#E3E6EC] bg-[#161920]">
            <img
              src={project.imageSrc}
              alt={project.imageAlt}
              className="aspect-[16/7] w-full object-cover"
            />
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-[12px] border border-[#E3E6EC] bg-[#FFFFFF] p-6 sm:p-8">
              <h2 className="font-[family-name:var(--font-display)] text-[24px] font-semibold leading-[1.2] text-[#111318]">
                Challenge
              </h2>
              <p className="mt-3 text-[17px] leading-[1.6] text-[#111318]">
                {project.challenge}
              </p>
            </div>

            <div className="rounded-[12px] border border-[#E3E6EC] bg-[#FFFFFF] p-6 sm:p-8">
              <h2 className="font-[family-name:var(--font-display)] text-[24px] font-semibold leading-[1.2] text-[#111318]">
                Solution
              </h2>
              <p className="mt-3 text-[17px] leading-[1.6] text-[#111318]">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Workflow diagram */}
          <div className="mt-14">
            <h2 className="font-[family-name:var(--font-display)] text-[30px] font-semibold leading-[1.08] tracking-[-0.02em] text-[#111318] lg:text-[44px]">
              Workflow diagram
            </h2>
            <p className="mt-3 max-w-[58ch] text-[16px] leading-[1.6] text-[#687080]">
              How this {project.label.toLowerCase()} runs from trigger to clean handoff.
            </p>

            <div className="mt-8 flex flex-col gap-3 lg:flex-row lg:items-stretch lg:gap-0">
              {project.workflow.map((step, index) => (
                <div key={step.name} className="flex flex-col lg:flex-1 lg:flex-row lg:items-center">
                  <div className="flex h-full flex-col rounded-[12px] border border-[#E3E6EC] bg-[#FFFFFF] p-6 lg:w-full">
                    <span className="text-[13px] font-medium tabular-nums text-[#365CFF]">
                      {index + 1}
                    </span>
                    <h3 className="mt-2 font-[family-name:var(--font-display)] text-[20px] font-semibold leading-[1.2] text-[#111318]">
                      {step.name}
                    </h3>
                    <p className="mt-2 text-[15px] leading-[1.6] text-[#505866]">
                      {step.detail}
                    </p>
                  </div>
                  {index < project.workflow.length - 1 && (
                    <div
                      className="ml-7 h-4 w-[1px] bg-[#365CFF] lg:ml-0 lg:h-[1px] lg:w-8 lg:shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Device-framed sample screens */}
      <section className="bg-[#FFFFFF] py-[72px] text-[#111318] lg:py-[104px]">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="font-[family-name:var(--font-display)] text-[30px] font-semibold leading-[1.08] tracking-[-0.02em] text-[#111318] lg:text-[44px]">
              Sample screens
            </h2>
            <p className="text-[14px] text-[#687080]">
              Invented sample data shown for demonstration only.
            </p>
          </div>

          <div className="mt-8">
            <SampleScreenFrame slug={project.slug} />
          </div>
        </div>
      </section>

      {/* Typical tools & What would be measured */}
      <section className="border-t border-[#E3E6EC] bg-[#F7F8FA] py-[72px] text-[#111318] lg:py-[104px]">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-[12px] border border-[#E3E6EC] bg-[#FFFFFF] p-6 sm:p-8">
              <h2 className="font-[family-name:var(--font-display)] text-[24px] font-semibold leading-[1.2] text-[#111318]">
                Typical tools
              </h2>
              <ul className="mt-5 space-y-3">
                {project.typicalTools.map((tool) => (
                  <li
                    key={tool}
                    className="rounded-[6px] border border-[#E3E6EC] bg-[#F7F8FA] px-4 py-3 text-[15px] leading-[1.45] text-[#111318]"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[12px] border border-[#E3E6EC] bg-[#FFFFFF] p-6 sm:p-8">
              <h2 className="font-[family-name:var(--font-display)] text-[24px] font-semibold leading-[1.2] text-[#111318]">
                What would be measured
              </h2>
              <p className="mt-2 text-[15px] leading-[1.6] text-[#687080]">
                Outcomes tracked after launch — no targets or client results are invented here.
              </p>
              <ul className="mt-5 space-y-3.5">
                {project.whatWouldBeMeasured.map((metric) => (
                  <li key={metric} className="flex items-start gap-3 text-[16px] leading-[1.5] text-[#111318]">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[#1F8A5B]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span>{metric}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Next project */}
          <div className="mt-12 rounded-[12px] border border-[#E3E6EC] bg-[#FFFFFF] p-6 sm:p-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-[14px] text-[#687080]">
                  Next {nextProject.label} · {nextProject.number}
                </p>
                <h2 className="mt-1 font-[family-name:var(--font-display)] text-[24px] font-semibold leading-[1.2] text-[#111318] lg:text-[28px]">
                  {nextProject.title}
                </h2>
                <p className="mt-1.5 text-[15px] text-[#505866]">
                  {nextProject.challenge} {nextProject.solution}
                </p>
              </div>
              <Link
                to={`/work/${nextProject.slug}`}
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#365CFF] px-6 text-[15px] font-medium text-[#FFFFFF] whitespace-nowrap transition-colors duration-150 hover:bg-[#294CE0]"
              >
                Next project
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
