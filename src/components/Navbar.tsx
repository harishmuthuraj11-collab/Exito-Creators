import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Contact Us', to: '/contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('exito_theme');
    return saved === 'light' ? 'light' : 'dark';
  });
  const location = useLocation();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('exito_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 py-4 pointer-events-none">
      <div className="mx-auto flex max-w-[1220px] items-center justify-between px-6">
        {/* Left: Brand Logo + Wordmark */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          aria-label="EXITO CREATORS Home"
          className="pointer-events-auto inline-flex items-center gap-2.5 rounded-full bg-[#0a0a0c]/90 px-3.5 py-1.5 backdrop-blur-md border border-white/10 shadow-lg"
        >
          <img
            src="/logo.jpg"
            alt="EXITO CREATORS Logo"
            draggable={false}
            className="h-7 w-7 rounded-full object-contain bg-[#080808]"
          />
          <span className="font-display text-base font-extrabold tracking-tight text-white">
            EXITO<span className="text-[#6338f6]">.</span>
          </span>
        </Link>

        {/* Center: Floating Black Pill Navigation (exact Onda style) */}
        <nav
          className="onda-nav-pill pointer-events-auto hidden md:flex items-center gap-6 rounded-full bg-[#0a0a0c] px-7 py-2.5 border border-white/15 shadow-[0_12px_32px_rgba(0,0,0,0.35)]"
          aria-label="Primary Navigation"
        >
          {NAV_LINKS.map((link) => {
            const active = isActive(link.to);
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`text-[13px] font-medium transition-colors ${
                  active ? 'text-[#a78bfa]' : 'text-white/85 hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Theme Toggle + Violet Pill CTA */}
        <div className="pointer-events-auto flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#0a0a0c]/90 border border-white/15 text-white shadow-lg backdrop-blur-md transition hover:border-[#6338f6] cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#6338f6] px-5 py-2.5 text-[13px] font-semibold text-white shadow-[0_10px_28px_rgba(99,56,246,0.4)] transition hover:bg-[#5227e8]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-white" />
            <span>Start a project</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden items-center justify-center rounded-full bg-[#0a0a0c] border border-white/15 p-2.5 text-white shadow-lg cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="pointer-events-auto md:hidden mx-4 mt-3 overflow-hidden rounded-3xl border border-white/15 bg-[#0a0a0c] p-4 shadow-2xl"
          >
            <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
              {NAV_LINKS.map((link) => {
                const active = isActive(link.to);
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-2xl px-4 py-3 text-sm font-medium ${
                      active ? 'bg-white/10 text-[#a78bfa]' : 'text-white/85 hover:bg-white/5'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 rounded-full bg-[#6338f6] px-5 py-3 text-sm font-semibold text-white"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
                Start a project
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
