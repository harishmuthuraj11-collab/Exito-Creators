import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import BrandLogo from './BrandLogo';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Contact Us', to: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-nav py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-[1180px] items-center justify-between px-6">
        <Link to="/" onClick={() => setMobileOpen(false)} aria-label="EXITO CREATORS Home">
          <span className="hidden sm:inline-block">
            <BrandLogo variant="compact" />
          </span>
          <span className="sm:hidden">
            <BrandLogo variant="mobile" />
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.to);
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`relative py-1.5 text-[14.5px] font-medium transition-colors ${
                  active ? 'text-[#5df0a8]' : 'text-[#9aa6c4] hover:text-[#f3f6ff]'
                }`}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-dot"
                    className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-mint-gradient"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Contact CTA + Mobile Hamburger */}
        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[rgba(150,175,230,.22)] bg-white/5 px-5 py-2 text-[14px] font-semibold text-[#f3f6ff] backdrop-blur-md transition hover:bg-white/10"
          >
            <span>Start Your Project</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden items-center justify-center rounded-xl border border-[rgba(150,175,230,.22)] bg-[rgba(12,18,38,.75)] p-2.5 text-white cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden border-b border-[rgba(150,175,230,.12)] bg-[#04060f]/95 backdrop-blur-xl"
          >
            <nav className="flex flex-col space-y-1 px-4 py-4" aria-label="Mobile Navigation">
              {NAV_LINKS.map((link) => {
                const active = isActive(link.to);
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-xl px-4 py-3 text-sm font-medium ${
                      active
                        ? 'bg-[rgba(16,24,48,.8)] text-[#5df0a8]'
                        : 'text-[#9aa6c4] hover:bg-white/5'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 rounded-full bg-mint-gradient px-5 py-3 text-sm font-semibold text-[#032018]"
              >
                Start Your Project
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
