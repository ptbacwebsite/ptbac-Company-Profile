import { useState } from 'react';
import { Check, Copy, FileText, Mail, MapPin } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyProfile';
import { UI_COPY } from '../data/translations';
import type { Language } from './LanguageSwitcher';
import { RevealBlock } from './MotionPrimitives';
import { SectionBackdrop } from './SectionBackdrop';

const SALES_BG_IMAGE = '/src/assets/images/bg_sales_engineering_1796827177022.jpg';

export function InquiryFormSection({ language }: { language: Language }) {
  const [copied, setCopied] = useState(false);
  const t = UI_COPY[language].contact;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(COMPANY_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: ignore if clipboard access is blocked
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden py-16 sm:py-20">
      <SectionBackdrop
        src={SALES_BG_IMAGE}
        alt="Corporate marine engineering advisory office overlooking a deepwater port and offshore vessels"
        opacityClass="opacity-70 dark:opacity-60"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <RevealBlock className="lg:col-span-5 flex flex-col">
            <div className="flex-1 p-6 sm:p-8 rounded-xl bg-white/90 dark:bg-[#111827]/90 backdrop-blur-xs border border-slate-200 dark:border-slate-800 flex flex-col justify-center">
              <p className="text-xs font-semibold text-sky-800 dark:text-sky-300 tracking-wide mb-3">
                {t.kicker}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F294D] dark:text-slate-100 text-balance">
                {t.heading}
              </h2>
              <p className="mt-4 text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                {t.subtitle}
              </p>
            </div>
          </RevealBlock>

          <RevealBlock delay={0.1} className="lg:col-span-7 flex flex-col">
            <div className="flex-1 p-6 sm:p-8 rounded-xl bg-white/94 dark:bg-[#111827]/92 backdrop-blur-xs border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-6">
              {/* Prominent Direct Sales Email */}
              <div className="p-5 sm:p-6 rounded-xl bg-slate-50/90 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                  <Mail className="w-4 h-4 text-sky-700 dark:text-sky-400 shrink-0" aria-hidden="true" />
                  <span>{t.directEmail}</span>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="font-mono text-xl sm:text-2xl font-bold text-[#0369A1] dark:text-sky-400 hover:underline break-all"
                  >
                    {COMPANY_INFO.email}
                  </a>

                  <div className="flex items-center gap-2.5 shrink-0">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-sky-600/50 dark:hover:border-sky-400/50 transition-colors"
                    >
                      {copied ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>{copied ? t.copiedEmail : t.copyEmail}</span>
                    </button>

                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-[#0369A1] text-white hover:bg-[#0F294D] dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.sendEmail}</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Head Office & Brochure */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-slate-200 dark:border-slate-800">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 mt-1 text-sky-700 dark:text-sky-400 shrink-0" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {t.headOffice}
                    </div>
                    <address className="mt-1 not-italic text-sm text-[#0F294D] dark:text-slate-200 leading-relaxed">
                      {COMPANY_INFO.address.building}
                      <br />
                      {COMPANY_INFO.address.street}
                      <br />
                      {COMPANY_INFO.address.cityRegion}
                      <br />
                      {COMPANY_INFO.address.country}
                    </address>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <FileText className="w-4 h-4 mt-1 text-sky-700 dark:text-sky-400 shrink-0" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {t.brochure}
                    </div>
                    <a
                      href={COMPANY_INFO.profilePdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block text-sm font-medium text-[#0F294D] dark:text-slate-200 hover:text-[#0369A1] dark:hover:text-sky-400 transition-colors"
                    >
                      {t.downloadPdf}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
