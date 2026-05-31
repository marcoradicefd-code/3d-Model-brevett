import type { Patent } from '../../data/patents';
import { patents, patentsByCategory } from '../../data/patents';
import { useAppStore } from '../../store/useAppStore';

export function PatentList() {
  const selectedPatentId = useAppStore((s) => s.selectedPatentId);
  const selectPatent = useAppStore((s) => s.selectPatent);
  const groups = patentsByCategory();

  return (
    <nav aria-label="Brevetti" className="h-full overflow-y-auto scroll-thin">
      <div className="sticky top-0 z-10 flex items-center justify-between gap-2 border-b border-border bg-bg-0/80 px-3 py-2 backdrop-blur">
        <span className="overline text-text-2">Brevetti</span>
        <span className="font-mono text-xs tabular-nums text-text-2">{patents.length}</span>
      </div>

      <div className="flex flex-col gap-1 p-3">
        {groups.map((group) => {
          const headingId = `cat-${group.category.replace(/\s+/g, '-').toLowerCase()}`;
          return (
            <section key={group.category} aria-labelledby={headingId} className="flex flex-col gap-1">
              <h2 id={headingId} className="overline text-text-2 my-2">
                {group.category}
              </h2>

              <ul className="m-0 flex list-none flex-col gap-1 p-0">
                {group.items.map((patent: Patent) => {
                  const isActive = patent.id === selectedPatentId;

                  return (
                    <li key={patent.id}>
                      <button
                        type="button"
                        aria-current={isActive ? 'true' : undefined}
                        onClick={() => selectPatent(patent.id)}
                        className={[
                          'group w-full cursor-pointer rounded-(--radius-m) border-l-2 px-3 py-2 text-left',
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
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </nav>
  );
}
