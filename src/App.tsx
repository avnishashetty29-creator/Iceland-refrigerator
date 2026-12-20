import { useCallback, useEffect, useState } from 'react';
import { PagePath } from './data/siteData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingCallButton } from './components/CallWidgets';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { BrandsTypesPage } from './pages/BrandsTypesPage';
import { ContactPage } from './pages/ContactPage';

const VALID_PATHS: PagePath[] = [
  '/',
  '/about-us/',
  '/refrigerator-repair-services/',
  '/refrigerator-brands-types/',
  '/contact-us/',
];

function normalizePath(rawPathname: string): PagePath {
  const cleaned = rawPathname.toLowerCase();
  if (cleaned === '/' || cleaned === '') return '/';
  const withTrailing = cleaned.endsWith('/') ? cleaned : `${cleaned}/`;
  if (VALID_PATHS.includes(withTrailing as PagePath)) {
    return withTrailing as PagePath;
  }
  return '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<PagePath>(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/',
  );

  const navigate = useCallback((path: PagePath) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const renderPage = () => {
    switch (currentPath) {
      case '/about-us/':
        return <AboutPage onNavigate={navigate} />;
      case '/refrigerator-repair-services/':
        return <ServicesPage onNavigate={navigate} />;
      case '/refrigerator-brands-types/':
        return <BrandsTypesPage onNavigate={navigate} />;
      case '/contact-us/':
        return <ContactPage onNavigate={navigate} />;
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

      <Header currentPath={currentPath} onNavigate={navigate} />

      <main id="main-content" className="flex-1">
        {renderPage()}
      </main>

      <Footer onNavigate={navigate} />

      <FloatingCallButton />
    </div>
  );
}
