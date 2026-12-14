import { useRef, useState } from 'react';
import { ArrowDownRight, FileText } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { COMPANY_INFO } from '../data/companyProfile';
import { UI_COPY } from '../data/translations';
import type { Language } from './LanguageSwitcher';
import { APPLE_EASE } from './MotionPrimitives';

const HERO_RIG_IMAGE = '/src/assets/images/hero_offshore_rig_1796721175709.jpg';

export function HeroSection({ language }: { language: Language }) {
  const [imgError, setImgError] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const t = UI_COPY[language].hero;

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const backdropY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const backdropScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);

  return (
    <section
      ref={heroRef}
      id="top"
      className="relative overflow-hidden pt-14 pb-20 sm:pt-20 sm:pb-24 border-b border-slate-200 dark:border-slate-800"
    >
      {/* Offshore Marine Rig Backdrop at 40% opacity with Apple-style scroll parallax */}
      {!imgError && (
        <motion.div
          style={{ y: backdropY, scale: backdropScale }}
          className="pointer-events-none absolute inset-0 z-0 will-change-transform"
          aria-hidden="true"
        >
          <img
            src={HERO_RIG_IMAGE}
            alt="Offshore oil and gas production platform and marine jack-up rig at sea"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-50/75 via-slate-50/45 to-slate-50/25 dark:from-[#090E17]/80 dark:via-[#090E17]/55 dark:to-[#090E17]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-transparent to-slate-50/35 dark:from-[#090E17] dark:via-transparent dark:to-[#090E17]/40" />
        </motion.div>
      )}

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Hero Stack */}
        <div className="max-w-3xl flex flex-col justify-between py-2">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: APPLE_EASE }}
                className="text-xs sm:text-sm font-semibold text-sky-800 dark:text-sky-400 tracking-wide mb-4"
              >
                {t.kicker}
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.08, ease: APPLE_EASE }}
                className="font-display font-bold tracking-tight text-[#0F294D] dark:text-slate-100 text-balance leading-[1.08]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
              >
                {t.headline}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.16, ease: APPLE_EASE }}
                className="mt-6 text-base sm:text-lg text-slate-700 dark:text-slate-200 leading-relaxed max-w-xl"
              >
                {t.subtitle}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.24, ease: APPLE_EASE }}
                className="mt-8 flex flex-wrap items-center gap-4"
              >
                <motion.a
                  href="#equipment"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold bg-[#0369A1] text-white hover:bg-[#0F294D] dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950"
                >
                  <span>{t.ctaExplore}</span>
                  <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                </motion.a>

                <motion.a
                  href={COMPANY_INFO.profilePdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-medium border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-[#0F294D] dark:text-slate-200 hover:border-slate-400 dark:hover:border-slate-500 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 dark:focus-visible:ring-sky-400"
                >
                  <FileText className="w-4 h-4 text-sky-700 dark:text-sky-400" aria-hidden="true" />
                  <span>{t.ctaPdf}</span>
                </motion.a>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.32, ease: APPLE_EASE }}
              className="mt-10 pt-6 border-t border-slate-300/80 dark:border-slate-700/80 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-slate-700 dark:text-slate-300"
            >
              {t.sectors.map((sector, idx) => (
                <span key={sector} className="inline-flex items-center gap-4">
                  <span>{sector}</span>
                  {idx < t.sectors.length - 1 && <span aria-hidden="true">·</span>}
                </span>
              ))}
            </motion.div>
        </div>
      </div>
    </section>
  );
}
