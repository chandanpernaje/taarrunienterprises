import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';

export interface RouteLocation {
  pathname: string;
  search: URLSearchParams;
  hash: string;
}

interface RouterContextValue {
  location: RouteLocation;
  navigate: (to: string, options?: { replace?: boolean; scrollTop?: boolean }) => void;
  isActive: (path: string, exact?: boolean) => boolean;
}

const RouterContext = createContext<RouterContextValue | null>(null);

function normalizeBasePath(): string {
  const raw = import.meta.env.BASE_URL || '/';
  const trimmed = raw.endsWith('/') ? raw.slice(0, -1) : raw;
  return trimmed === '/' ? '' : trimmed;
}

function stripBase(fullPathname: string): string {
  const base = normalizeBasePath();
  let path = fullPathname || '/';
  if (base && (path === base || path.startsWith(`${base}/`))) {
    path = path.slice(base.length) || '/';
  }
  if (!path.startsWith('/')) path = `/${path}`;
  if (path.length > 1 && path.endsWith('/')) {
    path = path.slice(0, -1);
  }
  return path;
}

function withBase(appPath: string): string {
  const base = normalizeBasePath();
  const normalized = appPath.startsWith('/') ? appPath : `/${appPath}`;
  return `${base}${normalized}` || '/';
}

function readWindowLocation(): RouteLocation {
  return {
    pathname: stripBase(window.location.pathname),
    search: new URLSearchParams(window.location.search),
    hash: window.location.hash || '',
  };
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [location, setLocation] = useState<RouteLocation>(() => readWindowLocation());

  useEffect(() => {
    const onPopState = () => {
      setLocation(readWindowLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback(
    (to: string, options?: { replace?: boolean; scrollTop?: boolean }) => {
      const url = new URL(to, window.location.origin);
      const nextAppPath = stripBase(url.pathname);
      const nextFullUrl = `${withBase(nextAppPath)}${url.search}${url.hash}`;

      if (options?.replace) {
        window.history.replaceState({}, '', nextFullUrl);
      } else {
        window.history.pushState({}, '', nextFullUrl);
      }

      setLocation({
        pathname: nextAppPath,
        search: new URLSearchParams(url.search),
        hash: url.hash || '',
      });

      if (url.hash) {
        if (nextAppPath === location.pathname) {
          window.requestAnimationFrame(() => {
            const targetId = url.hash.slice(1);
            const el = targetId ? document.getElementById(targetId) : null;
            if (el) {
              el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          });
        }
      } else if (options?.scrollTop !== false) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [location.pathname]
  );

  const isActive = useCallback(
    (path: string, exact = false) => {
      const normalized = path.length > 1 && path.endsWith('/') ? path.slice(0, -1) : path;
      if (exact) return location.pathname === normalized;
      if (normalized === '/') return location.pathname === '/';
      return (
        location.pathname === normalized || location.pathname.startsWith(`${normalized}/`)
      );
    },
    [location.pathname]
  );

  const value = useMemo(
    () => ({ location, navigate, isActive }),
    [location, navigate, isActive]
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

interface LinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: string;
}

/**
 * Client-side navigation anchor supporting middle-click / modifier keys natively.
 */
export function Link({ to, onClick, ...rest }: LinkProps) {
  const { navigate } = useRouter();

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey
    ) {
      return;
    }
    e.preventDefault();
    navigate(to);
  };

  return <a href={withBase(to)} onClick={handleClick} {...rest} />;
}
