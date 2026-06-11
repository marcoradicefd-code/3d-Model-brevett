import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { MousePointerClick } from 'lucide-react';

import { getPart, getPatent } from '../../data/patents';
import { useAppStore } from '../../store/useAppStore';

/**
 * Dossier del brevetto selezionato: titolo, abstract a doppio registro,
 * elenco numerato dei componenti (alternativa accessibile al canvas 3D,
 * MASTER §9: tutta l'informazione senza richiedere interazione 3D) e
 * scheda della parte selezionata.
 */
export function DetailPanel() {
  const selectedPatentId = useAppStore((s) => s.selectedPatentId);
  const selectedPartId = useAppStore((s) => s.selectedPartId);
  const selectPart = useAppStore((s) => s.selectPart);
  const reduceMotion = useReducedMotion();

  const patent = getPatent(selectedPatentId);

  const part =
    selectedPartId != null ? getPart(patent, selectedPartId) : undefined;
  const partIndex =
    part != null ? patent.parts.findIndex((p) => p.id === part.id) : -1;
  const partNumber =
    partIndex >= 0 ? String(partIndex + 1).padStart(2, '0') : '';

  // Anima solo transform/opacity (MASTER §7); reduced-motion -> fade istantaneo.
  const cardTransition = reduceMotion
    ? { duration: 0 }
    : { duration: 0.22, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <div className="flex h-full flex-col gap-5 overflow-y-auto scroll-thin p-5">
      <header className="flex flex-col gap-2">
        <span className="overline self-start rounded-(--radius-s) border border-(--hairline) px-2 py-0.5 text-accent-2">
          {patent.category}
        </span>

        <h2 className="font-display text-xl leading-tight tracking-tight text-text-1">
          {patent.title}
        </h2>

        <p className="font-mono tabular text-sm text-accent">{patent.id}</p>
      </header>

      <section aria-label="Descrizione del brevetto" className="flex flex-col gap-2">
        <h3 className="overline text-text-2">Descrizione</h3>
        <p className="text-sm leading-relaxed text-text-2">{patent.abstract}</p>
      </section>

      <section aria-label="Componenti del modello" className="flex flex-col gap-2">
        <div className="flex items-baseline justify-between">
          <h3 className="overline text-text-2">Componenti</h3>
          <span className="font-mono text-xs tabular-nums text-text-2">
            {String(patent.parts.length).padStart(2, '0')}
          </span>
        </div>

        <ul className="m-0 flex list-none flex-col gap-1 p-0">
          {patent.parts.map((p, i) => {
            const isActive = p.id === selectedPartId;
            return (
              <li key={p.id}>
                <button
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => selectPart(isActive ? null : p.id)}
                  className={[
                    'flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-(--radius-m) border px-3 py-2 text-left',
                    'transition-[background-color,border-color,box-shadow] duration-200 [transition-timing-function:var(--ease)]',
                    isActive
                      ? 'border-accent/50 bg-accent/10 shadow-[0_0_12px_-4px_var(--accent-glow)]'
                      : 'border-transparent hover:border-(--hairline) hover:bg-surface/70',
                  ].join(' ')}
                >
                  <span
                    className={[
                      'font-mono text-xs tabular-nums',
                      isActive ? 'text-accent' : 'text-text-2',
                    ].join(' ')}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="text-sm text-text-1">{p.name}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <AnimatePresence mode="wait" initial={false}>
        {part ? (
          <motion.div
            key={`part-${part.id}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={cardTransition}
          >
            <div className="flex flex-col gap-2 rounded-(--radius-l) border border-(--hairline) bg-surface/80 p-4">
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
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={cardTransition}
          >
            <div className="flex flex-col items-center gap-2 rounded-(--radius-l) border border-(--hairline) bg-surface/80 p-4 text-center">
              <MousePointerClick
                size={18}
                className="text-text-3"
                aria-hidden="true"
              />
              <p className="text-sm text-text-2">
                Seleziona una parte del modello
              </p>
              <p className="text-xs leading-relaxed text-text-2">
                Clicca un componente nel modello 3D, un hotspot numerato o una
                voce dell&apos;elenco qui sopra per leggerne la descrizione.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
