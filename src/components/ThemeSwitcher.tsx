import { Moon, Sun } from 'lucide-react';

export type ThemeMode = 'light' | 'dark';

interface ThemeSwitcherProps {
  theme: ThemeMode;
  onChange: (nextTheme: ThemeMode) => void;
  compactOnTablet?: boolean;
}

export function ThemeSwitcher({
  theme,
  onChange,
  compactOnTablet = false,
}: ThemeSwitcherProps) {
  const labelClass = compactOnTablet ? 'hidden lg:inline' : '';

  return (
    <div
      role="group"
      aria-label="Color theme switcher"
      className="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700"
    >
      <button
        type="button"
        onClick={() => onChange('light')}
        aria-pressed={theme === 'light'}
        aria-label="Light theme"
        className={`inline-flex items-center gap-1.5 px-2.5 lg:px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 dark:focus-visible:ring-sky-400 ${
          theme === 'light'
            ? 'bg-white text-[#0F294D] shadow-xs'
            : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
        }`}
      >
        <Sun className="w-3.5 h-3.5" aria-hidden="true" />
        <span className={labelClass}>Light</span>
      </button>

      <button
        type="button"
        onClick={() => onChange('dark')}
        aria-pressed={theme === 'dark'}
        aria-label="Dark theme"
        className={`inline-flex items-center gap-1.5 px-2.5 lg:px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 dark:focus-visible:ring-sky-400 ${
          theme === 'dark'
            ? 'bg-slate-950 text-sky-400 shadow-xs'
            : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
        }`}
      >
        <Moon className="w-3.5 h-3.5" aria-hidden="true" />
        <span className={labelClass}>Dark</span>
      </button>
    </div>
  );
}
