import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, MousePointerClick } from 'lucide-react';

import { getPart, getPatent } from '../../data/patents';
import { useAppStore } from '../../store/useAppStore';

export function DetailPanel() {
  const selectedPatentId = useAppStore((s) => s.selectedPatentId);
  const selectedPartId = useAppStore((s) => s.selectedPartId);

  const patent = getPatent(selectedPatentId);

  const part =
    selectedPartId != null ? getPart(patent, selectedPartId) : undefined;
  const partIndex =
    part != null ? patent.parts.findIndex((p) => p.id === part.id) : -1;
  const partNumber =
    partIndex >= 0 ? String(partIndex + 1).padStart(2, '0') : '';

  const partsCount = patent.parts.length;
  const abstract = `Il brevetto descrive ${patent.title.toLowerCase()}. Il modello evidenzia ${partsCount} ${
    partsCount === 1 ? 'componente principale' : 'componenti principali'
  }; selezionane uno per la descrizione.`;

  return (
    <aside className="flex h-full flex-col gap-4 overflow-y-auto scroll-thin p-5">
      <header className="flex flex-col gap-2">
        <span className="self-start rounded-pill border border-border px-2 py-0.5 text-[11px] uppercase text-text-3">
          {patent.category}
        </span>

        <h2 className="font-display text-xl leading-tight tracking-tight text-text-1">
          {patent.title}
        </h2>

        <p className="font-mono tabular text-sm text-accent">{patent.id}</p>

        <a
          href={patent.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Vedi brevetto ${patent.id} (apre in una nuova scheda)`}
          className="inline-flex cursor-pointer items-center gap-1.5 self-start text-sm text-accent transition-colors duration-150 hover:underline"
        >
          <ExternalLink size={14} aria-hidden="true" />
          Vedi brevetto
        </a>
      </header>

      <p className="text-sm leading-relaxed text-text-2">{abstract}</p>

      <AnimatePresence mode="wait" initial={false}>
        {part ? (
          <motion.div
            key={`part-${part.id}`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="flex flex-col gap-2 rounded-card border border-border bg-surface p-4">
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-xs text-accent">{partNumber}</span>
                <h3 className="font-display text-base leading-tight text-text-1">
                  {part.name}
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-text-2">
                {part.description}
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="part-empty"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="flex flex-col items-center gap-2 rounded-card border border-border bg-surface p-4 text-center">
              <MousePointerClick
                size={18}
                className="text-text-3"
                aria-hidden="true"
              />
              <p className="text-sm text-text-3">
                Seleziona una parte del modello
              </p>
              <p className="text-xs leading-relaxed text-text-3">
                Clicca su un componente del modello 3D per leggerne la
                descrizione.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </aside>
  );
}
