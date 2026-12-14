import { COMPANY_INFO } from '../data/companyProfile';
import { UI_COPY } from '../data/translations';
import type { Language } from './LanguageSwitcher';
import { RevealBlock } from './MotionPrimitives';
import { SectionBackdrop } from './SectionBackdrop';

const ABOUT_BG_IMAGE = '/src/assets/images/bg_about_terminal_1796724362123.jpg';

export function AboutVisionSection({ language }: { language: Language }) {
  const t = UI_COPY[language].about;

  return (
    <section
      id="about"
      className="relative overflow-hidden py-16 sm:py-20 border-b border-slate-200 dark:border-slate-800"
    >
      <SectionBackdrop
        src={ABOUT_BG_IMAGE}
        alt="Aerial view of coastal fuel terminal jetty, white storage tanks, and docked oil tanker"
        opacityClass="opacity-75 dark:opacity-65"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Corporate Background */}
          <RevealBlock className="lg:col-span-6 p-6 sm:p-8 rounded-xl bg-white/88 dark:bg-[#111827]/88 backdrop-blur-xs border border-slate-200 dark:border-slate-800">
            <p className="text-xs font-semibold text-sky-800 dark:text-sky-300 tracking-wide mb-3">
              {t.kicker}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F294D] dark:text-slate-100 text-balance">
              {t.heading}
            </h2>
            <div className="mt-5 space-y-4 text-base text-slate-700 dark:text-slate-200 leading-relaxed">
              {t.backgroundParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <dl className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 grid grid-cols-2 gap-6">
              <div>
                <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t.incorporatedLabel}
                </dt>
                <dd className="mt-1 font-mono text-sm font-semibold text-[#0F294D] dark:text-slate-100 tabular-nums">
                  {t.incorporatedValue}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t.heritageLabel}
                </dt>
                <dd className="mt-1 font-mono text-sm font-semibold text-[#0F294D] dark:text-slate-100 tabular-nums">
                  {t.heritageValue}
                </dd>
              </div>
              <div className="col-span-2">
                <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t.hqLabel}
                </dt>
                <dd className="mt-1 text-sm text-slate-700 dark:text-slate-200">
                  {COMPANY_INFO.address.building}, {COMPANY_INFO.address.street},{' '}
                  {COMPANY_INFO.address.cityRegion}
                </dd>
              </div>
            </dl>
          </RevealBlock>

          {/* Right Column: Vision & Mission */}
          <div className="lg:col-span-6 space-y-5">
            <RevealBlock delay={0.08}>
              <div className="p-6 sm:p-8 rounded-xl bg-white/92 dark:bg-[#111827]/90 backdrop-blur-xs border border-slate-200 dark:border-slate-800 transition-transform duration-200 hover:-translate-y-0.5">
                <div className="flex items-center justify-between gap-4 mb-3">
                  <h3 className="font-display text-lg font-semibold text-[#0F294D] dark:text-slate-100">
                    {t.visionTitle}
                  </h3>
                  <span className="font-mono text-xs text-slate-400 dark:text-slate-500 tabular-nums">
                    01
                  </span>
                </div>
                <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                  &ldquo;{t.visionText}&rdquo;
                </p>
              </div>
            </RevealBlock>

            <RevealBlock delay={0.16}>
              <div className="p-6 sm:p-8 rounded-xl bg-white/92 dark:bg-[#111827]/90 backdrop-blur-xs border border-slate-200 dark:border-slate-800 transition-transform duration-200 hover:-translate-y-0.5">
                <div className="flex items-center justify-between gap-4 mb-3">
                  <h3 className="font-display text-lg font-semibold text-[#0F294D] dark:text-slate-100">
                    {t.missionTitle}
                  </h3>
                  <span className="font-mono text-xs text-slate-400 dark:text-slate-500 tabular-nums">
                    02
                  </span>
                </div>
                <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                  &ldquo;{t.missionText}&rdquo;
                </p>
              </div>
            </RevealBlock>
          </div>
        </div>
      </div>
    </section>
  );
}
