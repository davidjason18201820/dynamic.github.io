import { Component, useState, type ReactNode } from 'react';
import { Layout } from './components/Layout';
import { StylePreview } from './components/StylePreview';
import { findConceptProject } from './data/conceptProjects';
import { SERVICE_DETAILS } from './data/serviceDetails';
import { RouterProvider, useRouter } from './lib/router';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { InsightsPage } from './pages/InsightsPage';
import { PrivacyPolicyPage, TermsOfUsePage } from './pages/LegalPages';
import { NotFoundPage } from './pages/NotFoundPage';
import { PlatformsPage } from './pages/PlatformsPage';
import { PricingPage } from './pages/PricingPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ServicesPage } from './pages/ServicesPage';
import { WebsiteCheckerPage } from './pages/WebsiteCheckerPage';
import { WorkDetailPage } from './pages/WorkDetailPage';
import { WorkPage } from './pages/WorkPage';

function RouteSwitch() {
  const { pathname } = useRouter();
  const [isAiWorking, setIsAiWorking] = useState(false);

  if (pathname === '/style-preview') {
    return <StylePreview />;
  }

  if (pathname === '/') {
    return (
      <Layout isAiWorking={isAiWorking}>
        <HomePage onAiActiveChange={setIsAiWorking} />
      </Layout>
    );
  }

  if (pathname === '/services') {
    return (
      <Layout>
        <ServicesPage />
      </Layout>
    );
  }

  if (pathname.startsWith('/services/')) {
    const slug = pathname.slice('/services/'.length);
    const detail = SERVICE_DETAILS[slug];
    if (detail) {
      return (
        <Layout>
          <ServiceDetailPage detail={detail} />
        </Layout>
      );
    }
    return (
      <Layout>
        <NotFoundPage />
      </Layout>
    );
  }

  if (pathname === '/work') {
    return (
      <Layout>
        <WorkPage />
      </Layout>
    );
  }

  if (pathname.startsWith('/work/')) {
    const slug = pathname.slice('/work/'.length);
    const project = findConceptProject(slug);
    if (project) {
      return (
        <Layout>
          <WorkDetailPage project={project} />
        </Layout>
      );
    }
    return (
      <Layout>
        <NotFoundPage />
      </Layout>
    );
  }

  if (pathname === '/pricing') {
    return (
      <Layout>
        <PricingPage />
      </Layout>
    );
  }

  if (pathname === '/about') {
    return (
      <Layout>
        <AboutPage />
      </Layout>
    );
  }

  if (pathname === '/insights') {
    return (
      <Layout>
        <InsightsPage />
      </Layout>
    );
  }

  if (pathname === '/contact') {
    return (
      <Layout>
        <ContactPage />
      </Layout>
    );
  }

  if (pathname === '/website-checker') {
    return (
      <Layout>
        <WebsiteCheckerPage />
      </Layout>
    );
  }

  if (pathname === '/platforms') {
    return (
      <Layout>
        <PlatformsPage />
      </Layout>
    );
  }

  if (pathname === '/privacy') {
    return (
      <Layout>
        <PrivacyPolicyPage />
      </Layout>
    );
  }

  if (pathname === '/terms') {
    return (
      <Layout>
        <TermsOfUsePage />
      </Layout>
    );
  }

  return (
    <Layout>
      <NotFoundPage />
    </Layout>
  );
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#111318] px-6 text-center text-[#FFFFFF]">
          <div className="max-w-[460px] rounded-[12px] border border-[#2A2E37] bg-[#161920] p-8">
            <h1 className="font-[family-name:var(--font-display)] text-[26px] font-semibold text-[#FFFFFF]">
              Something went wrong
            </h1>
            <p className="mt-3 text-[15px] leading-[1.6] text-[#A9B0BD]">
              This view hit an unexpected error. Refresh the page or return to the home page.
            </p>
            <a
              href="/"
              className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#365CFF] px-6 text-[15px] font-medium text-[#FFFFFF] hover:bg-[#294CE0]"
            >
              Go home
            </a>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  return (
    <ErrorBoundary>
      <RouterProvider>
        <RouteSwitch />
      </RouterProvider>
    </ErrorBoundary>
  );
}
