import { Globe } from 'lucide-react';

export type Language = 'en' | 'id';

interface LanguageSwitcherProps {
  language: Language;
  onChange: (nextLang: Language) => void;
}

export function LanguageSwitcher({ language, onChange }: LanguageSwitcherProps) {
  return (
    <div
      role="group"
      aria-label="Language selector"
      className="inline-flex items-center gap-0.5 p-1 rounded-lg bg-slate-100 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700"
    >
      <span className="pl-1.5 pr-1 text-slate-500 dark:text-slate-400" aria-hidden="true">
        <Globe className="w-3.5 h-3.5" />
      </span>

      <button
        type="button"
        onClick={() => onChange('en')}
        aria-pressed={language === 'en'}
        aria-label="Switch to English"
        className={`px-2 py-1.5 rounded-md font-mono text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 dark:focus-visible:ring-sky-400 ${
          language === 'en'
            ? 'bg-white text-[#0F294D] shadow-xs dark:bg-slate-950 dark:text-sky-400'
            : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
        }`}
      >
        EN
      </button>

      <button
        type="button"
        onClick={() => onChange('id')}
        aria-pressed={language === 'id'}
        aria-label="Ubah ke Bahasa Indonesia"
        className={`px-2 py-1.5 rounded-md font-mono text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 dark:focus-visible:ring-sky-400 ${
          language === 'id'
            ? 'bg-white text-[#0F294D] shadow-xs dark:bg-slate-950 dark:text-sky-400'
            : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
        }`}
      >
        ID
      </button>
    </div>
  );
}
