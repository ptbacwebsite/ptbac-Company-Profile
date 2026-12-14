import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

interface SectionBackdropProps {
  src: string;
  alt: string;
  opacityClass?: string;
}

export function SectionBackdrop({
  src,
  alt,
  opacityClass = 'opacity-70 dark:opacity-65',
}: SectionBackdropProps) {
  const [imgError, setImgError] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1.04, 1.08]);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {!imgError ? (
        <motion.div
          style={{ y, scale }}
          className="absolute -inset-y-12 inset-x-0 will-change-transform"
        >
          <img
            src={src}
            alt={alt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className={`w-full h-full object-cover object-center ${opacityClass}`}
          />
        </motion.div>
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-slate-100 via-sky-50/40 to-slate-200/50 dark:from-[#090E17] dark:via-slate-900/80 dark:to-[#0D1526]" />
      )}

      {/* Light edge feathering so the middle photography stays vivid while headings remain crisp */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50/80 via-slate-50/20 to-slate-50/75 dark:from-[#090E17]/80 dark:via-[#090E17]/25 dark:to-[#090E17]/75" />
    </div>
  );
}
