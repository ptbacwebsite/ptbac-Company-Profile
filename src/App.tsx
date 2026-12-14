import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { AboutVisionSection } from './components/AboutVisionSection';
import { EquipmentGallery, type PrincipalFilter } from './components/EquipmentGallery';
import { ExperienceSection, type ExperienceFilter } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { InquiryFormSection } from './components/InquiryFormSection';
import type { Language } from './components/LanguageSwitcher';
import { Navbar } from './components/Navbar';
import { OpeningSplash } from './components/OpeningSplash';
import { PrincipalsSection } from './components/PrincipalsSection';
import { ServicesGrid } from './components/ServicesGrid';
import { TechnicalDossierModal } from './components/TechnicalDossierModal';
import type { ThemeMode } from './components/ThemeSwitcher';
import type { EquipmentItem, PrincipalId } from './data/companyProfile';

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = window.localStorage.getItem('bac-theme');
    if (saved === 'dark' || saved === 'light') {
      return saved;
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = window.localStorage.getItem('bac-lang');
    if (saved === 'en' || saved === 'id') {
      return saved;
    }
    return 'en';
  } catch {
    return 'en';
  }
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const [activePrincipal, setActivePrincipal] = useState<PrincipalFilter>('all');
  const [experienceFilter, setExperienceFilter] = useState<ExperienceFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEquipment, setSelectedEquipment] = useState<EquipmentItem | null>(null);
  const [showOpening, setShowOpening] = useState(true);

  const handleSplashComplete = useCallback(() => {
    setShowOpening(false);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('bac-theme', theme);
    } catch {
      // Ignore storage write errors in restricted browsing contexts
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      window.localStorage.setItem('bac-lang', language);
    } catch {
      // Ignore storage write errors in restricted browsing contexts
    }
  }, [language]);

  const handleRequestQuote = () => {
    setSelectedEquipment(null);
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleJumpToPrincipal = (principalId: PrincipalId | 'all') => {
    setActivePrincipal(principalId);
    setSearchQuery('');
    const equipmentEl = document.getElementById('equipment');
    equipmentEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleJumpToSearch = (query: string) => {
    setActivePrincipal('all');
    setSearchQuery(query);
    const equipmentEl = document.getElementById('equipment');
    equipmentEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleJumpToExperience = (filter: ExperienceFilter) => {
    setExperienceFilter(filter);
    const expEl = document.getElementById('experience');
    expEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {showOpening && (
          <OpeningSplash language={language} onComplete={handleSplashComplete} />
        )}
      </AnimatePresence>

      <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#090E17] text-slate-900 dark:text-slate-100 transition-colors duration-150">
        <Navbar
          theme={theme}
          onThemeChange={setTheme}
          language={language}
          onLanguageChange={setLanguage}
          onFilterByPrincipal={handleJumpToPrincipal}
          onFilterBySearch={handleJumpToSearch}
          onFilterExperience={handleJumpToExperience}
          onSelectEquipment={setSelectedEquipment}
        />

        <main className="flex-1">
          <HeroSection language={language} />
          <AboutVisionSection language={language} />
          <ServicesGrid language={language} />
          <EquipmentGallery
            language={language}
            activePrincipal={activePrincipal}
            onPrincipalChange={setActivePrincipal}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onSelectEquipment={setSelectedEquipment}
          />
          <PrincipalsSection language={language} onFilterByPrincipal={handleJumpToPrincipal} />
          <ExperienceSection
            language={language}
            activeFilter={experienceFilter}
            onFilterChange={setExperienceFilter}
          />
          <InquiryFormSection language={language} />
        </main>

        <Footer
          theme={theme}
          onThemeChange={setTheme}
          language={language}
          onLanguageChange={setLanguage}
        />

        <TechnicalDossierModal
          language={language}
          item={selectedEquipment}
          onClose={() => setSelectedEquipment(null)}
          onRequestQuote={handleRequestQuote}
        />
      </div>
    </MotionConfig>
  );
}
