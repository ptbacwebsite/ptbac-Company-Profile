import { useEffect } from 'react';
import { motion } from 'motion/react';
import { COMPANY_INFO } from '../data/companyProfile';
import { UI_COPY } from '../data/translations';
import { BrandLogo } from './BrandLogo';
import type { Language } from './LanguageSwitcher';
import { APPLE_EASE } from './MotionPrimitives';

interface OpeningSplashProps {
  language: Language;
  onComplete: () => void;
}

const SWELL_PATH_A =
  'M 0 120 C 240 42, 480 42, 720 120 C 960 198, 1200 198, 1440 120 C 1680 42, 1920 42, 2160 120 C 2400 198, 2640 198, 2880 120 L 2880 320 L 0 320 Z';
const SWELL_CREST_A =
  'M 0 120 C 240 42, 480 42, 720 120 C 960 198, 1200 198, 1440 120 C 1680 42, 1920 42, 2160 120 C 2400 198, 2640 198, 2880 120';

const SWELL_PATH_B =
  'M 0 135 C 240 208, 480 208, 720 135 C 960 62, 1200 62, 1440 135 C 1680 208, 1920 208, 2160 135 C 2400 62, 2640 62, 2880 135 L 2880 320 L 0 320 Z';
const SWELL_CREST_B =
  'M 0 135 C 240 208, 480 208, 720 135 C 960 62, 1200 62, 1440 135 C 1680 208, 1920 208, 2160 135 C 2400 62, 2640 62, 2880 135';

const WATER_DROPLETS = [
  { xOffset: -92, rise: -68, drift: -18, size: 'w-2 h-2', delay: 0.34, duration: 1.05 },
  { xOffset: -44, rise: -86, drift: -10, size: 'w-1.5 h-1.5', delay: 0.48, duration: 1.1 },
  { xOffset: 14, rise: -94, drift: 8, size: 'w-2 h-2', delay: 0.4, duration: 1.15 },
  { xOffset: 62, rise: -76, drift: 16, size: 'w-1.5 h-1.5', delay: 0.56, duration: 1.0 },
  { xOffset: 102, rise: -60, drift: 22, size: 'w-2 h-2', delay: 0.44, duration: 1.08 },
];

export function OpeningSplash({ language, onComplete }: OpeningSplashProps) {
  const t = UI_COPY[language].splash;

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      onComplete();
      return;
    }

    const timer = window.setTimeout(() => {
      onComplete();
    }, 2200);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' || event.key === 'Enter' || event.key === ' ') {
        onComplete();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onComplete]);

  return (
    <motion.div
      key="opening-splash"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.55, ease: APPLE_EASE }}
      onClick={onComplete}
      role="status"
      aria-label={COMPANY_INFO.name}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden px-6 cursor-pointer select-none bg-slate-50 dark:bg-[#090E17]"
    >
      {/* Atmospheric ocean horizon aura */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_58%,rgba(3,105,161,0.12)_0%,transparent_64%)] dark:bg-[radial-gradient(ellipse_at_50%_58%,rgba(14,165,233,0.16)_0%,transparent_64%)]"
        aria-hidden="true"
      />

      {/* Tier 1: Deep Ocean Swell (Rear layer) */}
      <motion.div
        initial={{ y: 120, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 140, x: '-5%', opacity: 0 }}
        transition={{ duration: 0.95, ease: APPLE_EASE }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[56vh] min-h-[280px] overflow-hidden z-0"
        aria-hidden="true"
      >
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: 'linear' }}
          className="w-[200%] h-full"
        >
          <svg
            viewBox="0 0 2880 320"
            preserveAspectRatio="none"
            className="w-full h-full block text-[#0F294D]/14 dark:text-[#0F294D]/85"
          >
            <path d={SWELL_PATH_A} fill="currentColor" />
            <path
              d={SWELL_CREST_A}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-sky-600/20 dark:text-sky-400/25"
            />
          </svg>
        </motion.div>
      </motion.div>

      {/* Tier 2: Mid Hydrodynamic Current (Counter-flowing layer) */}
      <motion.div
        initial={{ y: 140, opacity: 0 }}
        animate={{ y: 10, opacity: 1 }}
        exit={{ y: 160, x: '5%', opacity: 0 }}
        transition={{ duration: 1.05, delay: 0.08, ease: APPLE_EASE }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[48vh] min-h-[240px] overflow-hidden z-10"
        aria-hidden="true"
      >
        <motion.div
          animate={{ x: ['-50%', '0%'] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: 'linear' }}
          className="w-[200%] h-full"
        >
          <svg
            viewBox="0 0 2880 320"
            preserveAspectRatio="none"
            className="w-full h-full block text-[#0369A1]/18 dark:text-[#0369A1]/50"
          >
            <path d={SWELL_PATH_B} fill="currentColor" />
            <path
              d={SWELL_CREST_B}
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              className="text-sky-500/35 dark:text-sky-300/35"
            />
          </svg>
        </motion.div>
      </motion.div>

      {/* Center Stage: Expanding surface ripples, spray droplets, and buoyant BAC logo */}
      <div className="relative z-20 flex flex-col items-center">
        {/* Expanding surface displacement ripples at the waterline */}
        <div
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/4 w-72 h-24 flex items-center justify-center"
          aria-hidden="true"
        >
          <motion.span
            initial={{ scale: 0.45, opacity: 0 }}
            animate={{ scale: [0.45, 1.35], opacity: [0, 0.55, 0] }}
            transition={{ duration: 1.35, delay: 0.32, ease: 'easeOut' }}
            className="absolute inset-0 rounded-full border border-sky-600/35 dark:border-sky-300/40"
          />
          <motion.span
            initial={{ scale: 0.35, opacity: 0 }}
            animate={{ scale: [0.35, 1.55], opacity: [0, 0.4, 0] }}
            transition={{ duration: 1.5, delay: 0.62, ease: 'easeOut' }}
            className="absolute inset-0 rounded-full border border-[#0F294D]/25 dark:border-sky-400/30"
          />
        </div>

        {/* Rising water spray droplets as the mark breaks the swell */}
        <div
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          aria-hidden="true"
        >
          {WATER_DROPLETS.map((drop, index) => (
            <motion.span
              key={index}
              initial={{ x: drop.xOffset, y: 18, scale: 0.4, opacity: 0 }}
              animate={{
                x: drop.xOffset + drop.drift,
                y: drop.rise,
                scale: [0.5, 1, 0.6],
                opacity: [0, 0.75, 0],
              }}
              transition={{
                duration: drop.duration,
                delay: drop.delay,
                ease: 'easeOut',
              }}
              className={`absolute rounded-full bg-sky-500/55 dark:bg-sky-300/65 ${drop.size}`}
            />
          ))}
        </div>

        {/* Buoyant logo emergence & continuous water bobbing */}
        <motion.div
          initial={{ y: 76, scale: 0.84, rotate: -3.5, opacity: 0 }}
          animate={{
            y: [76, -12, 4, -2, 0],
            scale: [0.84, 1.04, 0.99, 1, 1],
            rotate: [-3.5, 1.8, -0.8, 0.3, 0],
            opacity: [0, 1, 1, 1, 1],
          }}
          exit={{ y: -24, scale: 0.96, opacity: 0 }}
          transition={{ duration: 1.35, delay: 0.18, ease: APPLE_EASE }}
        >
          <motion.div
            animate={{
              y: [0, -5, 0, -2, 0],
              rotate: [0, 0.7, 0, -0.5, 0],
            }}
            transition={{
              duration: 2.8,
              delay: 1.4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <BrandLogo size="lg" priority className="shadow-xl" />
          </motion.div>
        </motion.div>

        {/* Clean oceanic typography tagline settling beneath the crest */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.55, delay: 0.85, ease: APPLE_EASE }}
          className="mt-6 text-center font-mono text-[11px] sm:text-xs font-semibold tracking-wide text-[#0F294D] dark:text-slate-100"
        >
          {t.tagline}
        </motion.p>
      </div>

      {/* Tier 3: Foreground Seafoam Crest (Surges high on arrival, then ebbs & parts cleanly) */}
      <motion.div
        initial={{ y: 145, opacity: 0 }}
        animate={{ y: [145, -16, 26], opacity: [0, 1, 0.92] }}
        exit={{ y: 185, opacity: 0 }}
        transition={{ duration: 1.65, times: [0, 0.42, 1], ease: APPLE_EASE }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[40vh] min-h-[200px] overflow-hidden z-30"
        aria-hidden="true"
      >
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 4.1, repeat: Infinity, ease: 'linear' }}
          className="w-[200%] h-full"
        >
          <svg
            viewBox="0 0 2880 320"
            preserveAspectRatio="none"
            className="w-full h-full block text-sky-500/14 dark:text-sky-400/20"
          >
            <path d={SWELL_PATH_A} fill="currentColor" />
            <path
              d={SWELL_CREST_A}
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              className="text-white/75 dark:text-sky-200/45"
            />
          </svg>
        </motion.div>
      </motion.div>

      {/* Quiet, accessible skip cue */}
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.45, delay: 0.65, ease: APPLE_EASE }}
        className="absolute bottom-6 inset-x-0 text-center text-xs font-medium tracking-wide text-slate-600/85 dark:text-slate-300/80 z-40"
      >
        {t.skipHint}
      </motion.span>
    </motion.div>
  );
}
