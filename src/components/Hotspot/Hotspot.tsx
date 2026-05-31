/**
 * Numbered marker anchored to a 3D part (rendered inside a drei <Html> by
 * SelectablePart, so it follows the part during exploded view). Clicking it
 * selects the part. Pulses when its part is active; dims when another is active.
 */
export type HotspotProps = {
  number: number;
  selected: boolean;
  dimmed: boolean;
  onSelect: () => void;
};

export function Hotspot({ number, selected, dimmed, onSelect }: HotspotProps) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
      aria-label={`Seleziona parte ${number}`}
      className={[
        'grid h-6 w-6 cursor-pointer place-items-center rounded-(--radius-pill) border font-mono text-[11px] tabular transition-all duration-200',
        selected
          ? 'scale-110 animate-pulse border-accent bg-accent text-bg-0 shadow-[0_0_16px_-2px_var(--color-accent)]'
          : 'border-accent/50 bg-bg-0/70 text-accent backdrop-blur-sm hover:bg-accent/20',
        dimmed ? 'opacity-30' : 'opacity-100',
      ].join(' ')}
    >
      {number}
    </button>
  );
}
