import { BRAND_INFO } from '../data/siteData';

interface BrandLogoProps {
  variant?: 'main' | 'compact' | 'footer' | 'mobile';
}

export default function BrandLogo({ variant = 'compact' }: BrandLogoProps) {
  const imgSize =
    variant === 'main'
      ? 'h-14 w-14'
      : variant === 'footer'
        ? 'h-12 w-12'
        : variant === 'mobile'
          ? 'h-9 w-9'
          : 'h-10 w-10';

  return (
    <div className="flex items-center gap-3 select-none">
      <img
        src="/logo.jpg"
        alt="EXITO CREATORS Official Logo"
        draggable={false}
        className={`${imgSize} rounded-xl object-contain bg-[#080808] ring-1 ring-white/15`}
      />
      <div className="flex flex-col">
        <span
          className={`font-display font-bold tracking-wider text-white ${
            variant === 'main' ? 'text-xl' : variant === 'mobile' ? 'text-sm' : 'text-base'
          }`}
        >
          EXITO <span className="text-[#FFC107]">CREATORS</span>
        </span>
        {variant !== 'mobile' && (
          <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#999999]">
            {BRAND_INFO.tagline}
          </span>
        )}
      </div>
    </div>
  );
}
