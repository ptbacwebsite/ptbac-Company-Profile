import { motion } from 'motion/react';
import { UI_COPY } from '../data/translations';
import type { Language } from './LanguageSwitcher';
import { APPLE_EASE, RevealBlock, StaggerGrid } from './MotionPrimitives';
import { SectionBackdrop } from './SectionBackdrop';

const SERVICES_BG_IMAGE = '/src/assets/images/bg_services_engineering_1796724363486.jpg';

export function ServicesGrid({ language }: { language: Language }) {
  const t = UI_COPY[language].services;

  return (
    <section
      id="services"
      className="relative overflow-hidden py-16 sm:py-20 border-b border-slate-200 dark:border-slate-800"
    >
      <SectionBackdrop
        src={SERVICES_BG_IMAGE}
        alt="Marine engineers inspecting a stainless steel fluid coupling on a hydrostatic test rig"
        opacityClass="opacity-70 dark:opacity-65"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <RevealBlock className="max-w-2xl mb-10 sm:mb-12">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F294D] dark:text-slate-100">
            {t.heading}
          </h2>
        </RevealBlock>

        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {t.items.map((service) => (
            <motion.article
              key={service.number}
              variants={{
                hidden: { opacity: 0, y: 22 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.6, ease: APPLE_EASE },
                },
              }}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2, ease: APPLE_EASE }}
              className="p-6 sm:p-8 rounded-xl bg-white/92 dark:bg-[#111827]/90 backdrop-blur-xs border border-slate-200 dark:border-slate-800 hover:border-sky-600/40 dark:hover:border-sky-400/40 transition-colors flex flex-col justify-between"
            >
              <div>
                <h3 className="font-display text-xl font-bold text-[#0F294D] dark:text-slate-100 flex items-baseline gap-2">
                  <span className="font-mono text-sky-700 dark:text-sky-400 tabular-nums">
                    {service.number}.
                  </span>
                  <span>{service.title}</span>
                </h3>

                <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  {service.description}
                </p>
              </div>

              <ul className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      className="mt-2.5 w-2.5 h-px bg-sky-700 dark:bg-sky-400 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
