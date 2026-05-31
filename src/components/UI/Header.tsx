import { ChevronRight } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { getPatent } from '../../data/patents';
import type { Patent } from '../../data/patents';

export function Header() {
  const selectedPatentId = useAppStore((s) => s.selectedPatentId);
  const patent: Patent = getPatent(selectedPatentId);

  return (
    <div className="rounded-card bg-bg-0/40 px-3 py-2 backdrop-blur transition-colors duration-200">
      <div className="flex items-baseline gap-1.5 font-display text-sm font-semibold leading-none text-text-1">
        <span>PATENT</span>
        <span className="text-text-2">/ EXPLORER</span>
      </div>

      <div className="mt-1.5 flex items-center gap-1.5">
        <span className="text-xs uppercase tracking-wider text-text-2">{patent.category}</span>
        <ChevronRight size={12} className="shrink-0 text-text-3" aria-hidden />
        <span className="font-mono text-xs tabular-nums text-accent">{patent.id}</span>
      </div>
    </div>
  );
}
