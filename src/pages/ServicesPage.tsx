import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  Bell,
  BookOpen,
  Calendar,
  CheckSquare,
  Code2,
  Compass,
  Database,
  Eye,
  FileText,
  Filter,
  Globe,
  Image as ImageIcon,
  Layers,
  LifeBuoy,
  Lock,
  Mail,
  MessageSquare,
  PhoneCall,
  Plug,
  Search,
  Send,
  Shield,
  ShoppingBag,
  Sparkles,
  Target,
  TrendingUp,
  UserCheck,
  Video,
  Workflow,
  Wrench,
  X,
} from 'lucide-react';
import {
  BUYER_FILTERS,
  POPULAR_FOR_2027,
  SERVICE_GROUPS,
  TOTAL_SERVICE_COUNT,
  type BuyerType,
  type ServiceGroupId,
  type WorkflowIconName,
  type WorkflowStep,
} from '../data/servicesCatalog';
import { WorkflowBuilder } from '../components/WorkflowBuilder';
import { Link } from '../lib/router';
import { AUDIT_HREF } from '../lib/siteConfig';
import { trackEvent } from '../lib/analytics';

function WorkflowIcon({ name }: { name: WorkflowIconName }) {
  const props = { className: 'h-4 w-4 shrink-0 text-[#365CFF]', strokeWidth: 1.5, 'aria-hidden': true as const };
  switch (name) {
    case 'search':
      return <Search {...props} />;
    case 'target':
      return <Target {...props} />;
    case 'mail':
      return <Mail {...props} />;
    case 'trending':
      return <TrendingUp {...props} />;
    case 'phone':
      return <PhoneCall {...props} />;
    case 'message':
      return <MessageSquare {...props} />;
    case 'calendar':
      return <Calendar {...props} />;
    case 'user-check':
      return <UserCheck {...props} />;
    case 'workflow':
      return <Workflow {...props} />;
    case 'file-text':
      return <FileText {...props} />;
    case 'plug':
      return <Plug {...props} />;
    case 'check-square':
      return <CheckSquare {...props} />;
    case 'video':
      return <Video {...props} />;
    case 'image':
      return <ImageIcon {...props} />;
    case 'send':
      return <Send {...props} />;
    case 'layers':
      return <Layers {...props} />;
    case 'globe':
      return <Globe {...props} />;
    case 'shopping-bag':
      return <ShoppingBag {...props} />;
    case 'database':
      return <Database {...props} />;
    case 'code':
      return <Code2 {...props} />;
    case 'bar-chart':
      return <BarChart3 {...props} />;
    case 'bell':
      return <Bell {...props} />;
    case 'sparkles':
      return <Sparkles {...props} />;
    case 'filter':
      return <Filter {...props} />;
    case 'shield':
      return <Shield {...props} />;
    case 'eye':
      return <Eye {...props} />;
    case 'lock':
      return <Lock {...props} />;
    case 'compass':
      return <Compass {...props} />;
    case 'book-open':
      return <BookOpen {...props} />;
    case 'wrench':
      return <Wrench {...props} />;
    case 'life-buoy':
      return <LifeBuoy {...props} />;
  }
}

function GroupWorkflowDrawing({
  steps,
  label,
}: {
  steps: WorkflowStep[];
  label: string;
}) {
  return (
    <div
      className="mt-6 rounded-[12px] border border-[#E3E6EC] bg-[#FFFFFF] px-4 py-4 sm:px-5"
      aria-label={label}
    >
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:gap-0">
        {steps.map((step, index) => (
          <div key={step.label} className="flex flex-col md:flex-1 md:flex-row md:items-center">
            <div className="flex items-center gap-2.5 rounded-[6px] border border-[#E3E6EC] bg-[#F7F8FA] px-3 py-2.5 md:w-full">
              <WorkflowIcon name={step.icon} />
              <span className="text-[14px] font-medium leading-[1.2] text-[#111318]">
                {step.label}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div
                className="ml-5 h-3 w-[1px] bg-[#365CFF] md:ml-0 md:h-[1px] md:w-6 md:shrink-0"
                aria-hidden="true"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function ServicesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeGroup, setActiveGroup] = useState<'all' | ServiceGroupId>('all');
  const [activeBuyer, setActiveBuyer] = useState<BuyerType>('all');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredGroups = useMemo(() => {
    return SERVICE_GROUPS.filter((group) => activeGroup === 'all' || group.id === activeGroup)
      .map((group) => {
        const services = group.services.filter((service) => {
          const matchesBuyer = activeBuyer === 'all' || service.buyers.includes(activeBuyer);
          if (!matchesBuyer) {
            return false;
          }
          if (!normalizedQuery) {
            return true;
          }
          const haystack = `${service.name} ${service.description} ${group.title} ${service.buyers.join(' ')}`.toLowerCase();
          return haystack.includes(normalizedQuery);
        });
        return { ...group, services };
      })
      .filter((group) => group.services.length > 0);
  }, [activeGroup, activeBuyer, normalizedQuery]);

  const matchingCount = useMemo(
    () => filteredGroups.reduce((sum, group) => sum + group.services.length, 0),
    [filteredGroups]
  );

  const hasFilters = Boolean(normalizedQuery || activeGroup !== 'all' || activeBuyer !== 'all');

  const handleResetFilters = () => {
    setSearchQuery('');
    setActiveGroup('all');
    setActiveBuyer('all');
  };

  return (
    <>
      {/* Night hero */}
      <section className="bg-[#111318] pt-32 pb-[72px] text-[#FFFFFF] lg:pt-44 lg:pb-[96px]">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h1 className="max-w-[18ch] font-[family-name:var(--font-display)] text-[40px] font-bold leading-[1.0] tracking-[-0.03em] text-[#FFFFFF] lg:text-[60px] xl:text-[72px]">
                AI services that win customers and save time
              </h1>
              <p className="mt-6 max-w-[54ch] text-[16px] leading-[1.6] text-[#A9B0BD] lg:text-[17px]">
                Browse practical builds across sales, support, admin, content, websites and safety. Every service starts with a free 30-minute audit and is quoted after the call.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  to={AUDIT_HREF}
                  onClick={() => trackEvent('audit_click', { placement: 'services_hero' })}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#365CFF] px-6 text-[15px] font-medium text-[#FFFFFF] whitespace-nowrap transition-colors duration-150 hover:bg-[#294CE0]"
                >
                  Book a free AI audit
                </Link>
                <a
                  href="#build-your-workflow"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#2A2E37] px-6 text-[15px] font-medium text-[#FFFFFF] whitespace-nowrap transition-colors duration-150 hover:border-[#365CFF]"
                >
                  Build your workflow
                </a>
                <a
                  href="#service-catalog"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#2A2E37] px-6 text-[15px] font-medium text-[#FFFFFF] whitespace-nowrap transition-colors duration-150 hover:border-[#A9B0BD]"
                >
                  Browse all {TOTAL_SERVICE_COUNT} services
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-[16px] border border-[#2A2E37] bg-[#161920] shadow-2xl">
                <img
                  src="/images/services-workflow-desk.jpg"
                  alt="Modern minimalist workspace at dusk with a laptop displaying an automated workflow diagram."
                  className="aspect-[16/11] w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                  referrerPolicy="no-referrer"
                  loading="eager"
                />
                <div className="border-t border-[#2A2E37] bg-[#111318]/90 px-4 py-3 backdrop-blur-sm">
                  <p className="text-[13px] text-[#A9B0BD]">
                    Production-ready workflows deployed directly into your operations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular for 2027 row */}
      <section className="border-b border-[#E3E6EC] bg-[#FFFFFF] py-[72px] text-[#111318] lg:py-[96px]">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-[30px] font-semibold leading-[1.08] tracking-[-0.02em] text-[#111318] lg:text-[44px]">
                Popular for 2027
              </h2>
              <p className="mt-3 max-w-[58ch] text-[16px] leading-[1.6] text-[#687080] lg:text-[17px]">
                The six areas founders ask about most when getting ready for the next year.
              </p>
            </div>
            <p className="text-[15px] text-[#687080]">Price: Quoted after audit</p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {POPULAR_FOR_2027.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-[12px] border border-[#E3E6EC] bg-[#F7F8FA] p-6"
              >
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-[20px] font-semibold leading-[1.2] text-[#111318] lg:text-[24px]">
                    {item.name}
                  </h3>
                  <p className="mt-3 text-[16px] leading-[1.6] text-[#505866]">{item.description}</p>
                </div>

                <div className="mt-6 border-t border-[#E3E6EC] pt-4">
                  <p className="text-[14px] text-[#687080]">{item.price}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <Link
                      to={AUDIT_HREF}
                      onClick={() => trackEvent('audit_click', { placement: 'services_popular' })}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#365CFF] px-5 text-[14px] font-medium text-[#FFFFFF] whitespace-nowrap transition-colors duration-150 hover:bg-[#294CE0]"
                    >
                      Book a free AI audit
                    </Link>
                    {item.detailPath && (
                      <Link
                        to={item.detailPath}
                        className="inline-flex min-h-[44px] items-center gap-1.5 px-2 text-[14px] font-medium text-[#111318] transition-colors duration-150 hover:text-[#365CFF]"
                      >
                        How it works
                        <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Build your workflow interactive diagram builder */}
      <WorkflowBuilder />

      {/* Search, buyer filter, group tabs & catalog */}
      <section
        id="service-catalog"
        className="scroll-mt-20 bg-[#F7F8FA] py-[72px] text-[#111318] lg:py-[104px]"
      >
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="rounded-[12px] border border-[#E3E6EC] bg-[#FFFFFF] p-5 sm:p-6">
            <div className="grid gap-5 lg:grid-cols-[minmax(0,360px)_1fr] lg:items-end">
              {/* Search box */}
              <div>
                <label
                  htmlFor="services-search"
                  className="block text-[14px] font-medium text-[#111318]"
                >
                  Search services
                </label>
                <div className="relative mt-2">
                  <Search
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#687080]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <input
                    id="services-search"
                    type="search"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Try voice, SEO, invoices, MCP..."
                    className="min-h-[44px] w-full rounded-[6px] border border-[#E3E6EC] bg-[#F7F8FA] pl-10 pr-10 text-[15px] text-[#111318] placeholder:text-[#687080] focus:border-[#365CFF]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="absolute right-1 top-1/2 inline-flex h-[40px] w-[40px] -translate-y-1/2 items-center justify-center rounded-full text-[#687080] transition-colors duration-150 hover:text-[#111318]"
                    >
                      <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>

              {/* Filter by buyer type */}
              <div>
                <p className="text-[14px] font-medium text-[#111318]">Filter by business type</p>
                <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Filter by business type">
                  {BUYER_FILTERS.map((buyer) => {
                    const selected = activeBuyer === buyer.id;
                    return (
                      <button
                        key={buyer.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setActiveBuyer(buyer.id)}
                        className={`min-h-[44px] rounded-full border px-4 text-[14px] font-medium whitespace-nowrap transition-colors duration-150 ${
                          selected
                            ? 'border-[#111318] bg-[#111318] text-[#FFFFFF]'
                            : 'border-[#E3E6EC] bg-[#F7F8FA] text-[#111318] hover:border-[#111318]'
                        }`}
                      >
                        {buyer.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Group tabs */}
            <div className="mt-6 border-t border-[#E3E6EC] pt-5">
              <p className="sr-only">Filter by service group</p>
              <div
                className="flex flex-wrap gap-2"
                role="tablist"
                aria-label="Service groups"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeGroup === 'all'}
                  onClick={() => setActiveGroup('all')}
                  className={`min-h-[44px] rounded-full border px-4 text-[14px] font-medium whitespace-nowrap transition-colors duration-150 ${
                    activeGroup === 'all'
                      ? 'border-[#365CFF] bg-[#365CFF] text-[#FFFFFF]'
                      : 'border-[#E3E6EC] bg-[#FFFFFF] text-[#111318] hover:border-[#365CFF]'
                  }`}
                >
                  All groups ({TOTAL_SERVICE_COUNT})
                </button>
                {SERVICE_GROUPS.map((group) => {
                  const selected = activeGroup === group.id;
                  return (
                    <button
                      key={group.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveGroup(group.id)}
                      className={`min-h-[44px] rounded-full border px-4 text-[14px] font-medium whitespace-nowrap transition-colors duration-150 ${
                        selected
                          ? 'border-[#365CFF] bg-[#365CFF] text-[#FFFFFF]'
                          : 'border-[#E3E6EC] bg-[#FFFFFF] text-[#111318] hover:border-[#365CFF]'
                      }`}
                    >
                      {group.title}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E3E6EC] pt-4 text-[14px] text-[#687080]">
              <p aria-live="polite">
                Showing {matchingCount} of {TOTAL_SERVICE_COUNT} services
              </p>
              {hasFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#E3E6EC] px-4 text-[14px] font-medium text-[#111318] transition-colors duration-150 hover:border-[#111318]"
                >
                  Reset filters
                </button>
              )}
            </div>
          </div>

          {/* Empty state */}
          {filteredGroups.length === 0 ? (
            <div className="mt-10 rounded-[12px] border border-[#E3E6EC] bg-[#FFFFFF] px-6 py-14 text-center">
              <h2 className="font-[family-name:var(--font-display)] text-[24px] font-semibold text-[#111318]">
                No matching services found
              </h2>
              <p className="mx-auto mt-3 max-w-[46ch] text-[16px] leading-[1.6] text-[#687080]">
                Try a broader search word, switch back to All groups, or pick All businesses.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#365CFF] px-6 text-[15px] font-medium text-[#FFFFFF] transition-colors duration-150 hover:bg-[#294CE0]"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="mt-14 space-y-[72px]">
              {filteredGroups.map((group) => (
                <section key={group.id} id={group.id} className="scroll-mt-24">
                  <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
                    <div>
                      <h2 className="font-[family-name:var(--font-display)] text-[30px] font-semibold leading-[1.08] tracking-[-0.02em] text-[#111318] lg:text-[44px]">
                        {group.title}
                      </h2>
                      <p className="mt-2 max-w-[60ch] text-[16px] leading-[1.6] text-[#687080] lg:text-[17px]">
                        {group.summary}
                      </p>
                    </div>
                    <p className="text-[14px] text-[#687080]">
                      {group.services.length}{' '}
                      {group.services.length === 1 ? 'service' : 'services'}
                    </p>
                  </div>

                  {/* Small workflow drawing per group joined by fine cobalt lines */}
                  <GroupWorkflowDrawing steps={group.workflow} label={group.workflowLabel} />

                  <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {group.services.map((service) => (
                      <article
                        key={service.id}
                        className="flex flex-col justify-between rounded-[12px] border border-[#E3E6EC] bg-[#FFFFFF] p-6"
                      >
                        <div>
                          <h3 className="font-[family-name:var(--font-display)] text-[20px] font-semibold leading-[1.2] text-[#111318]">
                            {service.name}
                          </h3>
                          <p className="mt-2.5 text-[16px] leading-[1.6] text-[#505866]">
                            {service.description}
                          </p>
                        </div>

                        <div className="mt-6 border-t border-[#E3E6EC] pt-4">
                          <p className="text-[14px] text-[#687080]">{service.price}</p>
                          <div className="mt-3 flex flex-wrap items-center gap-3">
                            <Link
                              to={AUDIT_HREF}
                              onClick={() => trackEvent('audit_click', { placement: 'services_card' })}
                              className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#365CFF] px-5 text-[14px] font-medium text-[#FFFFFF] whitespace-nowrap transition-colors duration-150 hover:bg-[#294CE0]"
                            >
                              Book a free AI audit
                            </Link>
                            {service.detailPath && (
                              <Link
                                to={service.detailPath}
                                className="inline-flex min-h-[44px] items-center gap-1.5 px-1 text-[14px] font-medium text-[#111318] transition-colors duration-150 hover:text-[#365CFF]"
                              >
                                Details
                                <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                              </Link>
                            )}
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
