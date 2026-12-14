import { COMPANY_INFO } from '../data/companyProfile';
import { UI_COPY } from '../data/translations';
import { BrandLogo } from './BrandLogo';
import { LanguageSwitcher, type Language } from './LanguageSwitcher';
import { ThemeSwitcher, type ThemeMode } from './ThemeSwitcher';

interface FooterProps {
  theme: ThemeMode;
  onThemeChange: (mode: ThemeMode) => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

export function Footer({ theme, onThemeChange, language, onLanguageChange }: FooterProps) {
  const nav = UI_COPY[language].nav;
  const foot = UI_COPY[language].footer;

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B111E] py-12">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 pb-8 border-b border-slate-200 dark:border-slate-800">
          <div className="max-w-md">
            <a
              href="#top"
              className="inline-flex items-center gap-3 font-display text-lg font-bold tracking-tight text-[#0F294D] dark:text-slate-100 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 dark:focus-visible:ring-sky-400"
            >
              <BrandLogo size="md" />
              <span>{COMPANY_INFO.name}</span>
            </a>
            <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              {COMPANY_INFO.address.building}, {COMPANY_INFO.address.street},{' '}
              {COMPANY_INFO.address.cityRegion}, {COMPANY_INFO.address.country}
            </p>
            <p className="mt-2 font-mono text-xs text-sky-700 dark:text-sky-400">
              <a href={`mailto:${COMPANY_INFO.email}`} className="hover:underline">
                {COMPANY_INFO.email}
              </a>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-600 dark:text-slate-300">
            <a href="#about" className="hover:text-[#0F294D] dark:hover:text-white transition-colors">
              {nav.about}
            </a>
            <a href="#services" className="hover:text-[#0F294D] dark:hover:text-white transition-colors">
              {nav.services}
            </a>
            <a href="#equipment" className="hover:text-[#0F294D] dark:hover:text-white transition-colors">
              {nav.equipment}
            </a>
            <a href="#principals" className="hover:text-[#0F294D] dark:hover:text-white transition-colors">
              {nav.principals}
            </a>
            <a href="#experience" className="hover:text-[#0F294D] dark:hover:text-white transition-colors">
              {nav.experience}
            </a>
            <a
              href={COMPANY_INFO.profilePdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#0F294D] dark:hover:text-white transition-colors"
            >
              {nav.mega.profilePdf}
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <LanguageSwitcher language={language} onChange={onLanguageChange} />
            <ThemeSwitcher theme={theme} onChange={onThemeChange} />
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
          <span>
            &copy; {new Date().getFullYear()} {COMPANY_INFO.name}. {foot.rights}
          </span>
          <span>{foot.tagline}</span>
        </div>
      </div>
    </footer>
  );
}
