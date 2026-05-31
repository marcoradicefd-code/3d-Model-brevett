import type { Patent } from '../../data/patents';
import { patentsByCategory } from '../../data/patents';
import { useAppStore } from '../../store/useAppStore';

export function PatentList() {
  const selectedPatentId = useAppStore((s) => s.selectedPatentId);
  const selectPatent = useAppStore((s) => s.selectPatent);
  const groups = patentsByCategory();

  return (
    <div className="h-full overflow-y-auto scroll-thin flex flex-col gap-1 p-3">
      {groups.map((group) => (
        <div key={group.category} className="flex flex-col gap-1">
          <div className="text-text-3 text-[11px] uppercase tracking-wider my-2">
            {group.category}
          </div>

          {group.items.map((patent: Patent) => {
            const isActive = patent.id === selectedPatentId;

            return (
              <button
                key={patent.id}
                type="button"
                aria-current={isActive ? 'true' : undefined}
                onClick={() => selectPatent(patent.id)}
                className={[
                  'group w-full cursor-pointer rounded-card border-l-2 px-3 py-2 text-left',
                  'transition-[background-color,border-color,box-shadow] duration-200',
                  '[transition-timing-function:var(--ease)]',
                  isActive
                    ? 'border-accent bg-surface shadow-[0_0_12px_-2px_var(--accent)]'
                    : 'border-transparent hover:border-accent/40 hover:bg-surface/60',
                ].join(' ')}
              >
                <span
                  className={[
                    'block font-mono text-xs tabular-nums',
                    isActive ? 'text-accent' : 'text-text-2',
                  ].join(' ')}
                >
                  {patent.id}
                </span>
                <span className="mt-0.5 block text-sm text-text-1 line-clamp-2">
                  {patent.title}
                </span>
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
