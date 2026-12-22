import { useCallback, useEffect, useState } from 'react';
import { Phone } from 'lucide-react';
import { NAV_ITEMS, PagePath, SITE } from './data/siteData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingCallButton } from './components/CallWidgets';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { BrandsTypesPage } from './pages/BrandsTypesPage';
import { ContactPage } from './pages/ContactPage';
import { trackCallClick } from './utils/tracking';

const VALID_PATHS: PagePath[] = [
  '/',
  '/about-us/',
  '/refrigerator-repair-services/',
  '/refrigerator-brands-types/',
  '/contact-us/',
];

type RouteMatch = PagePath | 'not-found';

function resolveRoute(rawPathname: string): { route: RouteMatch; shouldCanonicalize: boolean } {
  const cleaned = rawPathname.toLowerCase();
  if (cleaned === '/' || cleaned === '') {
    return { route: '/', shouldCanonicalize: false };
  }
  const withTrailing = cleaned.endsWith('/') ? cleaned : `${cleaned}/`;
  if (VALID_PATHS.includes(withTrailing as PagePath)) {
    return {
      route: withTrailing as PagePath,
      shouldCanonicalize: rawPathname !== withTrailing,
    };
  }
  return { route: 'not-found', shouldCanonicalize: false };
}

export default function App() {
  const [route, setRoute] = useState<RouteMatch>(() =>
    typeof window !== 'undefined' ? resolveRoute(window.location.pathname).route : '/',
  );

  useEffect(() => {
    const { route: resolved, shouldCanonicalize } = resolveRoute(window.location.pathname);
    if (shouldCanonicalize && resolved !== 'not-found') {
      const nextUrl = `${resolved}${window.location.search}${window.location.hash}`;
      window.history.replaceState({}, '', nextUrl);
    }
    setRoute(resolved);
  }, []);

  const navigate = useCallback((path: PagePath) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setRoute(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(resolveRoute(window.location.pathname).route);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const activeNavPath: PagePath = route === 'not-found' ? '/' : route;

  const renderPage = () => {
    switch (route) {
      case '/about-us/':
        return <AboutPage onNavigate={navigate} />;
      case '/refrigerator-repair-services/':
        return <ServicesPage onNavigate={navigate} />;
      case '/refrigerator-brands-types/':
        return <BrandsTypesPage onNavigate={navigate} />;
      case '/contact-us/':
        return <ContactPage onNavigate={navigate} />;
      case 'not-found':
        return (
          <section className="py-24 sm:py-32 bg-[#F5F8FC]">
            <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
              <p className="text-sm font-semibold text-[#0755C9] mb-2">404</p>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#092B59]">
                Page Not Found
              </h1>
              <p className="mt-4 text-base text-[#334E72]">
                The link you opened could not be found. Choose one of our pages below or call us
                directly for refrigerator repair assistance in Delhi.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.path}
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(item.path);
                    }}
                    className="px-4 py-2.5 rounded-lg bg-white border border-[#D8E6F7] text-sm font-medium text-[#092B59] hover:border-[#0755C9] hover:text-[#0755C9] transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
              <a
                href={SITE.phoneHref}
                onClick={() => trackCallClick('hero', 'not_found')}
                className="mt-8 inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0755C9] text-white text-sm font-semibold hover:bg-[#092B59] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call Now · {SITE.phoneDisplay}</span>
              </a>
            </div>
          </section>
        );
      case '/':
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#092B59]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#0755C9] focus:text-white focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <Header currentPath={activeNavPath} onNavigate={navigate} />

      <main id="main-content" className="flex-1">
        {renderPage()}
      </main>

      <Footer onNavigate={navigate} />

      <FloatingCallButton />
    </div>
  );
}
