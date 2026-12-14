import { useEffect } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PRINCIPALS, type EquipmentItem } from '../data/companyProfile';
import { getEquipmentCopy, UI_COPY } from '../data/translations';
import { EquipmentVisual } from './EquipmentVisual';
import type { Language } from './LanguageSwitcher';
import { APPLE_EASE } from './MotionPrimitives';

interface TechnicalDossierModalProps {
  language: Language;
  item: EquipmentItem | null;
  onClose: () => void;
  onRequestQuote: (item: EquipmentItem) => void;
}

export function TechnicalDossierModal({
  language,
  item,
  onClose,
  onRequestQuote,
}: TechnicalDossierModalProps) {
  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  const t = UI_COPY[language].modal;
  const principal = item ? PRINCIPALS.find((p) => p.id === item.principalId) : undefined;
  const copy = item ? getEquipmentCopy(item, language) : null;

  return (
    <AnimatePresence>
      {item && copy && (
        <motion.div
          key="dossier-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: APPLE_EASE }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/70 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dossier-title"
          onClick={onClose}
        >
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.28, ease: APPLE_EASE }}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 px-6 py-5 bg-white/95 dark:bg-[#111827]/95 backdrop-blur-xs border-b border-slate-200 dark:border-slate-800">
              <div>
                <div className="flex items-center flex-wrap gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-mono font-medium text-sky-700 dark:text-sky-400 tabular-nums">
                    {item.code}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{item.principalName}</span>
                  <span aria-hidden="true">·</span>
                  <span>{copy.applicationCategory}</span>
                </div>
                <h3
                  id="dossier-title"
                  className="mt-1.5 font-display text-xl sm:text-2xl font-bold text-[#0F294D] dark:text-slate-100"
                >
                  {copy.name}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={t.closeAria}
                className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Product Photography Showcase */}
            <EquipmentVisual
              item={item}
              priority
              className="aspect-[16/9] w-full border-b border-slate-200 dark:border-slate-800"
            />

            {/* Dossier Content */}
            <div className="p-6 space-y-6">
              <div>
                <h4 className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-2">
                  {t.overviewHeading}
                </h4>
                <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                  {copy.summary}
                </p>
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                  {t.operatingEnv}{' '}
                  <span className="text-slate-700 dark:text-slate-200">
                    {copy.operatingEnvironment}
                  </span>
                </p>
              </div>

              {/* Product Highlights */}
              <div>
                <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3">
                  {t.techProfileHeading}
                </h4>
                <dl className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 divide-y divide-slate-200 dark:divide-slate-800">
                  {copy.specifications.map((spec) => (
                    <div key={spec.label} className="px-4 py-3">
                      <dt className="text-sm font-semibold text-[#0F294D] dark:text-slate-100">
                        {spec.label}
                      </dt>
                      <dd className="mt-1 text-sm text-slate-700 dark:text-slate-300 leading-relaxed tabular-nums">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Key Advantages & Benefits */}
              <div>
                <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3">
                  {t.advantagesHeading}
                </h4>
                <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {copy.highlights.map((highlight) => {
                    const colonIndex = highlight.indexOf(':');
                    const hasLabel = colonIndex > 0;
                    const label = hasLabel ? highlight.slice(0, colonIndex) : '';
                    const description = hasLabel ? highlight.slice(colonIndex + 1).trimStart() : highlight;

                    return (
                      <li key={highlight} className="flex items-start gap-2.5">
                        <span
                          className="mt-2.5 w-2.5 h-px bg-sky-700 dark:bg-sky-400 shrink-0"
                          aria-hidden="true"
                        />
                        <span>
                          {hasLabel ? (
                            <>
                              <strong className="font-semibold text-[#0F294D] dark:text-slate-100">
                                {label}:
                              </strong>{' '}
                              {description}
                            </>
                          ) : (
                            highlight
                          )}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Actions */}
              <div className="pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
                {principal ? (
                  <a
                    href={principal.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-[#0369A1] dark:hover:text-sky-400 transition-colors"
                  >
                    <span>
                      {t.manufacturerSite} ({principal.name})
                    </span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span />
                )}

                <motion.button
                  type="button"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onRequestQuote(item)}
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#0369A1] text-white hover:bg-[#0F294D] dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  {t.requestQuote}
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
