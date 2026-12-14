import { useState } from 'react';
import type { EquipmentItem } from '../data/companyProfile';
import { EquipmentSchematic } from './EquipmentSchematic';

interface EquipmentVisualProps {
  item: EquipmentItem;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
}

export function EquipmentVisual({
  item,
  className = '',
  imageClassName = '',
  priority = false,
}: EquipmentVisualProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return <EquipmentSchematic variant={item.schematic} className={className} />;
  }

  const isDarkPhoto = item.imageStyle === 'contain-dark';

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden p-4 sm:p-5 ${
        isDarkPhoto ? 'bg-slate-900' : 'bg-white'
      } ${className}`}
    >
      <img
        src={item.imageUrl}
        alt={`${item.name} — ${item.principalName}`}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        onError={() => setHasError(true)}
        className={`w-full h-full object-contain object-center ${
          isDarkPhoto ? 'rounded-md' : ''
        } ${imageClassName}`}
      />
    </div>
  );
}
