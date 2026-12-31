import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { isExternalHref } from './siteConfig';

interface RouterContextValue {
  pathname: string;
  hash: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

function normalizePathname(raw: string): string {
  if (!raw || raw === '/') {
    return '/';
  }
  const withoutTrailing = raw.replace(/\/+$/, '');
  return withoutTrailing || '/';
}

function splitTarget(to: string): { path: string; hash: string } {
  const hashIndex = to.indexOf('#');
  if (hashIndex === -1) {
    return { path: normalizePathname(to), hash: '' };
  }
  const pathPart = to.slice(0, hashIndex) || '/';
  const hashPart = to.slice(hashIndex);
  return { path: normalizePathname(pathPart), hash: hashPart };
}

function scrollToTarget(hash: string) {
  if (hash) {
    const id = hash.slice(1);
    window.requestAnimationFrame(() => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'auto', block: 'start' });
        return;
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    });
    return;
  }
  window.scrollTo({ top: 0, behavior: 'auto' });
}

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [pathname, setPathname] = useState<string>(() =>
    normalizePathname(window.location.pathname)
  );
  const [hash, setHash] = useState<string>(() => window.location.hash || '');

  useEffect(() => {
    const handlePopState = () => {
      const nextPath = normalizePathname(window.location.pathname);
      const nextHash = window.location.hash || '';
      setPathname(nextPath);
      setHash(nextHash);
      scrollToTarget(nextHash);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (window.location.hash) {
      scrollToTarget(window.location.hash);
    }
  }, []);

  const navigate = useCallback((to: string) => {
    if (isExternalHref(to) || to.startsWith('mailto:')) {
      window.location.assign(to);
      return;
    }

    const { path: nextPath, hash: nextHash } = splitTarget(to);
    const fullUrl = `${nextPath}${nextHash}`;
    const currentUrl = `${normalizePathname(window.location.pathname)}${window.location.hash || ''}`;

    if (fullUrl !== currentUrl) {
      window.history.pushState({}, '', fullUrl);
    }

    setPathname(nextPath);
    setHash(nextHash);
    scrollToTarget(nextHash);
  }, []);

  const value = useMemo(
    () => ({ pathname, hash, navigate }),
    [pathname, hash, navigate]
  );

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used inside RouterProvider');
  }
  return ctx;
}

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  onNavigate?: () => void;
}

export function Link({ to, onClick, onNavigate, children, ...rest }: LinkProps) {
  const { navigate } = useRouter();

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) {
      return;
    }

    if (isExternalHref(to) || to.startsWith('mailto:')) {
      onNavigate?.();
      return;
    }

    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }

    event.preventDefault();
    navigate(to);
    onNavigate?.();
  };

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
