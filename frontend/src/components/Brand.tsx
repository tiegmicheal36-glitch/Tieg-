import { Church } from 'lucide-react';

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`brand ${compact ? 'brand-compact' : ''}`}>
      <span className="brand-symbol"><Church size={24} strokeWidth={1.5} /></span>
      <span className="brand-copy">
        <strong>MOUNT ZION CITY</strong>
        <small>THE LAMB AND HIS 144,000</small>
      </span>
    </div>
  );
}
