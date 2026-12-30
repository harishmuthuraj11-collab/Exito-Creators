import { useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import BrandLogo from './BrandLogo';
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
    <footer className="relative z-10 border-t border-[rgba(150,175,230,.12)] bg-[rgba(4,6,15,.65)] backdrop-blur-md text-[#9aa6c4]">
      <div className="mx-auto max-w-[1180px] px-6 py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Summary */}
          <div className="space-y-4">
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
              className="inline-block cursor-pointer select-none focus:outline-none"
              aria-label="EXITO CREATORS"
            >
              <BrandLogo variant="footer" />
            </div>
            <p className="text-xs leading-relaxed text-[#9aa6c4]">
              {BRAND_INFO.philosophy} Website development, application development, freelancing,
              business software, academic projects, and AI solutions.
            </p>
            <div className="flex flex-wrap gap-2">
              {BRAND_INFO.socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-[rgba(150,175,230,.12)] bg-[rgba(12,18,38,.55)] px-3 py-1.5 text-xs text-[#9aa6c4] transition hover:border-[#5df0a8]/50 hover:text-[#5df0a8]"
                >
                  {s.name}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6b7796]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs">
              <li>
                <Link to="/" className="hover:text-[#f3f6ff] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#f3f6ff] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#f3f6ff] transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#f3f6ff] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Service Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6b7796]">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs">
              {services
                .filter((s) => s.status === 'published')
                .map((s) => (
                  <li key={s.id}>
                    <Link
                      to={`/services#${s.slug}`}
                      className="hover:text-[#5df0a8] transition-colors"
                    >
                      {s.title}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6b7796]">
              Contact Information
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-[#9aa6c4]">
              <li>
                <a
                  href={`mailto:${siteSettings.contactEmail}`}
                  className="hover:text-[#5df0a8] transition-colors"
                >
                  {siteSettings.contactEmail}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${siteSettings.phone.replace(/\s+/g, '')}`}
                  className="hover:text-[#5df0a8] transition-colors"
                >
                  {siteSettings.phone}
                </a>
              </li>
              <li>{siteSettings.officeAddress}</li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Legal Links */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[rgba(150,175,230,.12)] pt-8 text-xs text-[#6b7796] sm:flex-row">
          <p>&copy; {CURRENT_YEAR} EXITO CREATORS. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-[#f3f6ff] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-[#f3f6ff] transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
