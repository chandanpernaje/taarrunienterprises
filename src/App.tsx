import { useCallback, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { RouterProvider, useRouter } from './router';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import QuickContactWidget from './components/QuickContactWidget';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import PortfolioPage from './pages/PortfolioPage';
import ClientsPage from './pages/ClientsPage';
import ProcessPage from './pages/ProcessPage';
import CareersPage from './pages/CareersPage';
import BlogPage from './pages/BlogPage';
import ContactPage from './pages/ContactPage';
import PrivacyPage from './pages/PrivacyPage';

const ROUTE_TITLES: Record<string, string> = {
  '/': 'Taarruni Design Solutions | Digital Marketing, IT Solutions & All India Branding',
  '/about': 'About Us | Taarruni Design Solutions',
  '/services': 'Services | Taarruni Design Solutions',
  '/services/marketing': 'Marketing Solutions | Taarruni Design Solutions',
  '/services/it-solutions': 'IT Solutions | Taarruni Design Solutions',
  '/services/all-india-branding': 'All India Branding | Taarruni Design Solutions',
  '/services/architectural-civil': 'Architectural & Civil | Taarruni Design Solutions',
  '/portfolio': 'Portfolio & Work Index | Taarruni Design Solutions',
  '/clients': 'Clients & Testimonials | Taarruni Design Solutions',
  '/process': 'Our Process | Taarruni Design Solutions',
  '/careers': 'Careers | Taarruni Design Solutions',
  '/blog': 'Blog & Insights | Taarruni Design Solutions',
  '/contact': 'Contact & Request Quote | Taarruni Design Solutions',
  '/privacy-policy': 'Privacy Policy | Taarruni Design Solutions',
};

function renderRoute(pathname: string) {
  if (pathname === '/') return <HomePage />;
  if (pathname === '/about') return <AboutPage />;
  if (pathname === '/services') return <ServicesPage />;
  if (pathname.startsWith('/services/')) {
    const pillarId = pathname.replace('/services/', '').split('/')[0];
    return <ServicesPage pillarId={pillarId} />;
  }
  if (pathname === '/portfolio') return <PortfolioPage />;
  if (pathname === '/clients') return <ClientsPage />;
  if (pathname === '/process') return <ProcessPage />;
  if (pathname === '/careers') return <CareersPage />;
  if (pathname === '/blog') return <BlogPage />;
  if (pathname === '/contact') return <ContactPage />;
  if (pathname === '/privacy-policy') return <PrivacyPage />;
  return <HomePage />;
}

function AppShell() {
  const { location } = useRouter();

  useEffect(() => {
    document.title =
      ROUTE_TITLES[location.pathname] ??
      'Taarruni Design Solutions | Digital Marketing, IT Solutions & All India Branding';
  }, [location.pathname]);

  const scrollToActiveHash = useCallback(() => {
    if (!location.hash) return;
    const targetId = decodeURIComponent(location.hash.slice(1));
    if (!targetId) return;

    let attempts = 0;
    const maxAttempts = 30;
    const tryScroll = () => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      attempts += 1;
      if (attempts < maxAttempts) {
        window.requestAnimationFrame(tryScroll);
      }
    };
    window.requestAnimationFrame(tryScroll);
  }, [location.hash]);

  useEffect(() => {
    scrollToActiveHash();
  }, [location.pathname, scrollToActiveHash]);

  return (
    <div className="min-h-screen w-full bg-white text-[#1F2421] flex flex-col">
      <Navbar />

      <main className="flex-1">
        <AnimatePresence mode="wait" onExitComplete={scrollToActiveHash}>
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          >
            {renderRoute(location.pathname)}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer showLeadBanner={location.pathname !== '/contact'} />
      <QuickContactWidget />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppShell />
    </RouterProvider>
  );
}
