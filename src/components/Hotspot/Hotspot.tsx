/**
 * Numbered marker anchored to a 3D part (rendered inside a drei <Html> by
 * SelectablePart, so it follows the part during exploded view). Clicking it
 * selects the part. The outer button extends the hit area beyond the visual
 * ring; idle markers pulse slowly (MASTER §6.4), the selected one keeps a
 * stable glow.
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
      aria-pressed={selected}
      className={[
        'grid h-9 w-9 cursor-pointer place-items-center rounded-(--radius-pill) bg-transparent transition-opacity duration-200',
        dimmed ? 'opacity-30' : 'opacity-100',
      ].join(' ')}
    >
      <span
        aria-hidden="true"
        className={[
          'grid h-6 w-6 place-items-center rounded-(--radius-pill) border font-mono text-[11px] tabular transition-all duration-200',
          selected
            ? 'scale-110 border-accent bg-accent text-bg-0 shadow-[0_0_16px_-2px_var(--color-accent)]'
            : 'border-accent/50 bg-bg-0/70 text-accent backdrop-blur-sm hover:bg-accent/20',
          !selected && !dimmed ? 'hotspot-idle' : '',
        ].join(' ')}
      >
        {number}
      </span>
    </button>
  );
}
