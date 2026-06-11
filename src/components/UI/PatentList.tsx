import { useId, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import { gsap, useGSAP } from '../../lib/gsap';
import type { Patent } from '../../data/patents';
import { patents, patentsByCategory } from '../../data/patents';
import { useAppStore } from '../../store/useAppStore';

function normalize(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function PatentList() {
  const selectedPatentId = useAppStore((s) => s.selectedPatentId);
  const selectPatent = useAppStore((s) => s.selectPatent);
  const [query, setQuery] = useState('');
  const reduce = useReducedMotion();
  const listRef = useRef<HTMLDivElement>(null);
  const uid = useId();

  const q = normalize(query.trim());
  const groups = patentsByCategory()
    .map((group) => ({
      ...group,
      items: q
        ? group.items.filter(
            (p) => normalize(p.id).includes(q) || normalize(p.title).includes(q),
          )
        : group.items,
    }))
    .filter((g) => g.items.length > 0);
  const shown = groups.reduce((n, g) => n + g.items.length, 0);

  // Sober stagger reveal of the rows when the filter changes (30-50ms/item).
  useGSAP(
    () => {
      if (reduce) return;
      gsap.fromTo(
        '[data-row]',
        { y: 8, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.22, ease: 'power2.out', stagger: 0.025 },
      );
    },
    { dependencies: [q, reduce], scope: listRef },
  );

  return (
    <nav aria-label="Brevetti" className="flex h-full min-h-0 flex-col">
      <div className="border-b border-(--hairline) p-3">
        <div className="flex items-center justify-between gap-2 px-1 pb-2">
          <span className="overline text-text-2">Brevetti</span>
          <span aria-live="polite" className="font-mono text-xs tabular-nums text-text-2">
            {q ? `${shown}/${patents.length}` : patents.length}
          </span>
        </div>

        {/* Search pill (MASTER §6.3): icona lente, valore mono, focus accent. */}
        <div className="relative">
          <label htmlFor={`${uid}-search`} className="sr-only">
            Cerca per codice o titolo
          </label>
          <Search
            size={14}
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-3"
          />
          <input
            id={`${uid}-search`}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cerca codice o titolo"
            autoComplete="off"
            spellCheck={false}
            className="h-9 w-full rounded-(--radius-pill) border border-(--hairline) bg-bg-0/50 pl-8 pr-8 font-mono text-xs text-text-1 outline-none transition-[border-color,box-shadow] duration-200 placeholder:font-sans placeholder:text-text-3 focus:border-accent/50 focus:shadow-[0_0_12px_-4px_var(--accent-glow)]"
          />
          {query !== '' && (
            <button
              type="button"
              aria-label="Azzera la ricerca"
              onClick={() => setQuery('')}
              className="absolute right-1.5 top-1/2 grid h-6 w-6 -translate-y-1/2 cursor-pointer place-items-center rounded-(--radius-pill) text-text-2 transition-colors duration-150 hover:bg-surface hover:text-text-1"
            >
              <X size={13} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <div ref={listRef} className="min-h-0 flex-1 overflow-y-auto scroll-thin">
        {shown === 0 ? (
          <div className="flex flex-col items-center gap-3 px-4 py-10 text-center">
            <p className="text-sm text-text-2">
              Nessun brevetto trovato per &laquo;{query.trim()}&raquo;.
            </p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="cursor-pointer rounded-(--radius-pill) border border-(--hairline) px-3 py-1.5 text-xs text-text-1 transition-colors duration-200 hover:border-accent/40 hover:text-accent"
            >
              Azzera ricerca
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-1 p-3">
            {groups.map((group) => {
              const headingId = `${uid}-cat-${group.category.replace(/\s+/g, '-').toLowerCase()}`;
              return (
                <section
                  key={group.category}
                  aria-labelledby={headingId}
                  className="flex flex-col gap-1"
                >
                  <h2 id={headingId} className="overline text-text-2 my-2">
                    {group.category}
                  </h2>

                  <ul className="m-0 flex list-none flex-col gap-1 p-0">
                    {group.items.map((patent: Patent) => {
                      const isActive = patent.id === selectedPatentId;

                      return (
                        <li key={patent.id} data-row>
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
        )}
      </div>
    </nav>
  );
}
