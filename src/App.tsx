import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import { DataProvider } from './context/DataContext';
import { useSiteData } from './context/siteContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ContactPage from './pages/ContactPage';
import { PrivacyPolicyPage, TermsPage } from './pages/LegalPages';
import NotFoundPage from './pages/NotFoundPage';

const AdminPage = lazy(() => import('./pages/AdminPage'));
const CorbelDashboard = lazy(() => import('./components/ui/corbel-sales-dashboard'));

function ScrollAndRevealManager() {
  const { pathname, hash } = useLocation();
  const { siteSettings } = useSiteData();

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    let rafId = 0;
    const raf = (t: number) => {
      lenis.raf(t);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname, hash]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (reduced) {
      targets.forEach((el) => el.classList.add('in'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18, rootMargin: '0px 0px -8% 0px' }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    const titles: Record<string, string> = {
      '/': siteSettings.seoTitle,
      '/about': 'About Us | EXITO CREATORS',
      '/services': 'Services | EXITO CREATORS',
      '/contact': 'Contact Us | EXITO CREATORS',
      '/admin': 'Admin Portal | EXITO CREATORS',
      '/privacy-policy': 'Privacy Policy | EXITO CREATORS',
      '/terms-and-conditions': 'Terms & Conditions | EXITO CREATORS',
    };
    document.title = titles[pathname] || 'EXITO CREATORS';
  }, [pathname, siteSettings.seoTitle]);

  return null;
}

export default function App() {
  return (
    <DataProvider>
      <BrowserRouter>
        <ScrollAndRevealManager />
        <div className="cb-mesh" aria-hidden="true" />
        <div className="page flex min-h-screen flex-col" id="top">
          <Navbar />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route
                path="/admin"
                element={
                  <Suspense
                    fallback={
                      <div className="flex min-h-screen items-center justify-center text-sm text-[#9aa6c4]">
                        Loading Admin Portal...
                      </div>
                    }
                  >
                    <AdminPage />
                  </Suspense>
                }
              />
              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="/terms-and-conditions" element={<TermsPage />} />
              <Route
                path="/corbel-demo"
                element={
                  <Suspense
                    fallback={
                      <div className="flex min-h-screen items-center justify-center text-sm text-[var(--muted)]">
                        Loading Corbel Dashboard...
                      </div>
                    }
                  >
                    <CorbelDashboard storeName="EXITO CREATORS" ownerName="HARISH KUMAR M" />
                  </Suspense>
                }
              />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </div>
          <Footer />
        </div>
      </BrowserRouter>
    </DataProvider>
  );
}
