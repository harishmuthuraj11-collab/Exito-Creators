import { motion } from 'framer-motion';

/**
 * Signature Onda liquid-chrome violet orb seen in the Hero and Footer.
 */
export function OndaLiquidOrb({ size = 'lg' }: { size?: 'lg' | 'sm' }) {
  const dims =
    size === 'sm'
      ? 'h-32 w-32 sm:h-40 sm:w-40'
      : 'h-60 w-60 sm:h-72 sm:w-72 lg:h-80 lg:w-80';

  return (
    <div className={`relative ${dims} shrink-0 select-none`} aria-hidden="true">
      <div className="absolute inset-0 rounded-full bg-[#7c3aed]/35 blur-2xl" />
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
        className="relative h-full w-full overflow-hidden rounded-full border border-white/15 shadow-[inset_0_0_40px_rgba(0,0,0,0.65),0_20px_60px_rgba(99,56,246,0.35)]"
        style={{
          background:
            'radial-gradient(circle at 30% 25%, #e9d5ff 0%, #8b5cf6 28%, #4c1d95 58%, #090514 90%)',
        }}
      >
        {/* Flowing liquid-chrome ribbon overlays */}
        <motion.div
          animate={{ scale: [1, 1.08, 1], rotate: [0, -25, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -inset-6 opacity-75 mix-blend-screen"
          style={{
            background:
              'conic-gradient(from 40deg at 50% 50%, transparent 0deg, rgba(196,181,253,0.7) 65deg, transparent 140deg, rgba(124,58,237,0.9) 220deg, transparent 310deg)',
          }}
        />
        <div
          className="absolute inset-2 rounded-full opacity-55"
          style={{
            background:
              'radial-gradient(ellipse at 70% 75%, rgba(255,255,255,0.45) 0%, transparent 50%)',
          }}
        />
      </motion.div>
    </div>
  );
}

/**
 * Signature Onda circular violet orbital diagram for the Working Process section.
 */
export function OndaOrbitDiagram({ activeStep = 0 }: { activeStep?: number }) {
  return (
    <div className="relative mx-auto flex h-64 w-64 items-center justify-center sm:h-72 sm:w-72 select-none">
      <svg viewBox="0 0 240 240" className="h-full w-full" fill="none" aria-hidden="true">
        <circle
          cx="120"
          cy="120"
          r="94"
          stroke="#6338F6"
          strokeWidth="1.5"
          strokeOpacity="0.6"
        />
        <circle
          cx="120"
          cy="120"
          r="94"
          stroke="#6338F6"
          strokeWidth="2.5"
          strokeDasharray="110 480"
          strokeLinecap="round"
        />
        {[0, 60, 120, 180, 240, 300].map((deg, idx) => {
          const rad = (deg * Math.PI) / 180;
          const cx = 120 + 94 * Math.cos(rad);
          const cy = 120 + 94 * Math.sin(rad);
          const active = idx === activeStep;
          return (
            <circle
              key={deg}
              cx={cx}
              cy={cy}
              r={active ? 7 : 4.5}
              fill={active ? '#6338F6' : '#a78bfa'}
              opacity={active ? 1 : 0.75}
            />
          );
        })}
      </svg>
      <div className="absolute text-center">
        <span className="font-display text-3xl font-extrabold text-[#6338F6]">
          0{activeStep + 1}
        </span>
        <p className="mt-0.5 text-[11px] font-medium uppercase tracking-widest opacity-60">
          Process Loop
        </p>
      </div>
    </div>
  );
}
