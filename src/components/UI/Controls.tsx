import { RotateCcw, Boxes, Grid3x3, Play, Pause } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import { useAppStore } from '../../store/useAppStore';

export function Controls() {
  const exploded = useAppStore((s) => s.exploded);
  const wireframe = useAppStore((s) => s.wireframe);
  const animating = useAppStore((s) => s.animating);
  const toggleExploded = useAppStore((s) => s.toggleExploded);
  const toggleWireframe = useAppStore((s) => s.toggleWireframe);
  const toggleAnimating = useAppStore((s) => s.toggleAnimating);
  const resetView = useAppStore((s) => s.resetView);
  const reduced = useReducedMotion() ?? false;

  // Touch target 44px su mobile, 40px da lg in su (densità desktop).
  const baseButton =
    'h-11 w-11 lg:h-10 lg:w-10 grid place-items-center rounded-(--radius-pill) cursor-pointer transition-all duration-200 ease-[var(--ease)]';
  const inactiveButton = `${baseButton} text-text-2 hover:bg-surface hover:text-text-1`;
  const activeButton = `${baseButton} bg-accent/15 text-accent border border-accent/40`;
  const disabledButton = `${baseButton} cursor-not-allowed text-text-2 opacity-40`;

  return (
    <div className="glass-pill flex items-center gap-2 rounded-(--radius-pill) px-2 py-1.5">
      <button
        type="button"
        onClick={resetView}
        aria-label="Reimposta camera"
        title="Reimposta camera (R)"
        className={inactiveButton}
      >
        <RotateCcw className="h-4 w-4" aria-hidden="true" />
      </button>

      <div className="h-5 w-px bg-(--hairline)" aria-hidden="true" />

      {/* Impostazione "animazioni prototipo": persiste tra le sessioni.
          Con prefers-reduced-motion attivo il sistema vince e il toggle
          è disabilitato. */}
      <button
        type="button"
        onClick={reduced ? undefined : toggleAnimating}
        aria-label="Animazioni del prototipo"
        aria-pressed={!reduced && animating}
        aria-disabled={reduced}
        title={
          reduced
            ? 'Animazioni disattivate dal sistema (riduzione del movimento attiva)'
            : 'Animazioni del prototipo (A)'
        }
        className={reduced ? disabledButton : animating ? activeButton : inactiveButton}
      >
        {!reduced && animating ? (
          <Pause className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Play className="h-4 w-4" aria-hidden="true" />
        )}
      </button>

      <button
        type="button"
        onClick={toggleExploded}
        aria-label="Vista esplosa"
        title="Vista esplosa"
        aria-pressed={exploded}
        className={exploded ? activeButton : inactiveButton}
      >
        <Boxes className="h-4 w-4" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={toggleWireframe}
        aria-label="Wireframe"
        title="Wireframe"
        aria-pressed={wireframe}
        className={wireframe ? activeButton : inactiveButton}
      >
        <Grid3x3 className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
