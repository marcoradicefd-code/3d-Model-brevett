import { ChevronRight } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { getPatent } from '../../data/patents';
import type { Patent } from '../../data/patents';

export function Header() {
  const selectedPatentId = useAppStore((s) => s.selectedPatentId);
  const patent: Patent = getPatent(selectedPatentId);

  return (
    <div className="glass-pill rounded-(--radius-l) px-3.5 py-2.5">
      <h1 className="flex items-baseline gap-1.5 font-display text-sm font-semibold leading-none text-text-1">
        <span>PATENT</span>
        <span className="text-text-2">/ EXPLORER</span>
      </h1>

      <div className="mt-1.5 flex items-center gap-1.5">
        <span className="overline hidden text-text-2 sm:inline">{patent.category}</span>
        <ChevronRight size={12} className="hidden shrink-0 text-text-3 sm:inline" aria-hidden />
        <span className="font-mono text-xs tabular-nums text-accent">{patent.id}</span>
      </div>
    </div>
  );
}
