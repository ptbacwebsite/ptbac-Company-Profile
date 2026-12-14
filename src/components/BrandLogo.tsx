import { useState } from 'react';
import { COMPANY_INFO } from '../data/companyProfile';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  priority?: boolean;
}

const SIZE_CLASSES: Record<NonNullable<BrandLogoProps['size']>, string> = {
  sm: 'h-8 sm:h-9 px-1.5 py-1 rounded-lg',
  md: 'h-12 px-2.5 py-1.5 rounded-xl',
  lg: 'h-24 sm:h-28 px-4 py-3 rounded-2xl',
};

export function BrandLogo({
  size = 'sm',
  className = '',
  priority = false,
}: BrandLogoProps) {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <span
        className={`inline-flex items-center justify-center bg-white text-[#0F294D] font-display font-bold tracking-tight border border-slate-200 dark:border-white/20 ${SIZE_CLASSES[size]} ${className}`}
      >
        BAC
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center justify-center bg-white border border-slate-200/90 dark:border-white/20 shadow-xs shrink-0 select-none ${SIZE_CLASSES[size]} ${className}`}
    >
      <img
        src="/assets/brand/bac-logo.png"
        alt={`${COMPANY_INFO.name} (BAC) logo`}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="h-full w-auto object-contain block"
      />
    </span>
  );
}
