/** Small label shown over a hovered 3D part (rendered inside a drei <Html>). */
export function PartTooltip({ label }: { label: string }) {
  return (
    <div className="pointer-events-none -translate-y-4 select-none whitespace-nowrap rounded-(--radius-l) border border-accent/40 bg-bg-0/85 px-2 py-1 font-mono text-[11px] tracking-wide text-accent shadow-[0_0_18px_-6px_var(--color-accent)] backdrop-blur-sm">
      {label}
    </div>
  );
}
