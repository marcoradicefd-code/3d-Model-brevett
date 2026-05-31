import { RotateCcw, Boxes, Grid3x3 } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export function Controls() {
  const exploded = useAppStore((s) => s.exploded);
  const wireframe = useAppStore((s) => s.wireframe);
  const toggleExploded = useAppStore((s) => s.toggleExploded);
  const toggleWireframe = useAppStore((s) => s.toggleWireframe);
  const resetView = useAppStore((s) => s.resetView);

  const baseButton =
    'h-9 w-9 grid place-items-center rounded-(--radius-pill) cursor-pointer transition-all duration-200 ease-[var(--ease)]';
  const inactiveButton = `${baseButton} text-text-2 hover:bg-surface`;
  const activeButton = `${baseButton} bg-accent/15 text-accent border border-accent/40`;

  return (
    <div className="flex items-center gap-2 bg-bg-0/50 backdrop-blur border border-border rounded-(--radius-pill) px-2 py-1.5">
      <button
        type="button"
        onClick={resetView}
        aria-label="Reimposta camera"
        title="Reimposta camera"
        className={inactiveButton}
      >
        <RotateCcw className="h-4 w-4" aria-hidden="true" />
      </button>

      <div className="w-px h-5 bg-border" aria-hidden="true" />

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
