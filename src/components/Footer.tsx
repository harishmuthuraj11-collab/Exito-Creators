import { useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { OndaLiquidOrb } from './OndaOrb';
import { BRAND_INFO } from '../data/siteData';
import { useSiteData } from '../context/siteContext';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const { services, siteSettings } = useSiteData();
  const navigate = useNavigate();
  const tapCountRef = useRef(0);
  const tapTimerRef = useRef<number | null>(null);

  const handleLogoTap = () => {
    tapCountRef.current += 1;
    if (tapTimerRef.current !== null) {
      window.clearTimeout(tapTimerRef.current);
    }
    if (tapCountRef.current >= 3) {
      tapCountRef.current = 0;
      tapTimerRef.current = null;
      navigate('/admin');
      return;
    }
    tapTimerRef.current = window.setTimeout(() => {
      tapCountRef.current = 0;
      tapTimerRef.current = null;
    }, 1500);
  };

  return (
    <footer className="relative z-10 border-t border-[var(--cb-line)] bg-[#14202a] text-[#f3f7f8]">
      <div className="mx-auto max-w-[1220px] px-6 pt-16 pb-10">
        {/* Top Statement + Liquid Orb (3-tap logo opens Admin Portal) */}
        <div className="flex flex-wrap items-center gap-8 pb-16 border-b border-white/10">
          <div
            role="button"
            tabIndex={0}
            onClick={handleLogoTap}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleLogoTap();
              }
            }}
            className="inline-flex items-center gap-6 cursor-pointer select-none focus:outline-none"
            aria-label="EXITO CREATORS"
          >
            <span className="font-display text-6xl font-extrabold tracking-tight text-white sm:text-8xl">
              Bye<span className="text-[#a9d2f1]">.</span>
            </span>
            <OndaLiquidOrb size="sm" />
          </div>

          <div
            role="button"
            tabIndex={0}
            onClick={handleLogoTap}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleLogoTap();
              }
            }}
            className="ml-auto hidden sm:block cursor-pointer select-none focus:outline-none"
            aria-label="EXITO CREATORS Footer Logo"
          >
            <BrandLogo variant="footer" />
          </div>
        </div>

        {/* 3-Column Links + CTA Box matching the video footer */}
        <div className="grid gap-10 py-14 md:grid-cols-12">
          <div className="md:col-span-2">
            <h3 className="text-xs font-medium text-white/45">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/85">
              <li>
                <Link to="/" className="hover:text-[#a78bfa] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#a78bfa] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#a78bfa] transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#a78bfa] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-medium text-white/45">Services</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/85">
              {services
                .filter((s) => s.status === 'published')
                .map((s) => (
                  <li key={s.id}>
                    <Link
                      to={`/services#${s.slug}`}
                      className="hover:text-[#a78bfa] transition-colors"
                    >
                      {s.title}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-medium text-white/45">Talk</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/85">
              <li>
                <a
                  href={`mailto:${siteSettings.contactEmail}`}
                  className="hover:text-[#a78bfa] transition-colors"
                >
                  {siteSettings.contactEmail}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${siteSettings.phone.replace(/\s+/g, '')}`}
                  className="hover:text-[#a78bfa] transition-colors"
                >
                  {siteSettings.phone}
                </a>
              </li>
              <li className="text-white/60 text-xs">{siteSettings.officeAddress}</li>
            </ul>

            <h3 className="mt-6 text-xs font-medium text-white/45">Follow</h3>
            <div className="mt-3 flex flex-wrap gap-3 text-sm text-white/85">
              {BRAND_INFO.socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#a78bfa] transition-colors"
                >
                  {s.name}
                </a>
              ))}
            </div>
          </div>

          {/* Right Action Box */}
          <div className="md:col-span-4 flex flex-col justify-between">
            <div>
              <p className="font-display text-xl font-bold text-white">
                {BRAND_INFO.tagline}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-white/60">
                {BRAND_INFO.philosophy}
              </p>
              <Link
                to="/contact"
                className="mt-5 flex items-center justify-between rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm text-white/85 transition hover:border-[#a9d2f1] hover:text-white"
              >
                <span>Start a conversation</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-xs text-white/50 sm:flex-row">
          <p>&copy; {CURRENT_YEAR} EXITO CREATORS. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
