import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Info, List, X } from 'lucide-react'
const Scene = lazy(() =>
  import('./components/Scene/Scene').then((m) => ({ default: m.Scene })),
)
import { gsap, useGSAP } from './lib/gsap'
import { Header } from './components/UI/Header'
import { HeroTitle } from './components/UI/HeroTitle'
import { PatentList } from './components/UI/PatentList'
import { DetailPanel } from './components/UI/DetailPanel'
import { Controls } from './components/UI/Controls'
import { LoadingScreen } from './components/UI/LoadingScreen'
import { getPatent } from './data/patents'
import { useAppStore } from './store/useAppStore'

type SheetName = 'list' | 'detail' | null

/**
 * Layout "product preview" (adattamento del riferimento KINETIC al sistema
 * MASTER): la scena 3D occupa l'intero viewport come un backdrop fotografico
 * e l'interfaccia galleggia sopra in pannelli di vetro smerigliato. Sinistra:
 * elenco brevetti. Destra: dossier. In alto brand e CTA con freccia; in basso
 * il titolo hero del brevetto e la toolbar a pillola.
 */
function App() {
  const nextPatent = useAppStore((s) => s.nextPatent)
  const prevPatent = useAppStore((s) => s.prevPatent)
  const selectPart = useAppStore((s) => s.selectPart)
  const resetView = useAppStore((s) => s.resetView)
  const toggleAnimating = useAppStore((s) => s.toggleAnimating)
  const selectedPatentId = useAppStore((s) => s.selectedPatentId)
  const patent = getPatent(selectedPatentId)

  const reduceMotion = useReducedMotion()
  const [openSheet, setOpenSheet] = useState<SheetName>(null)

  const appRef = useRef<HTMLDivElement | null>(null)
  const triggerRef = useRef<HTMLElement | null>(null)
  const sheetRef = useRef<HTMLDivElement | null>(null)

  // Entrance choreography (GSAP): i pannelli di vetro scivolano in posizione
  // una sola volta al mount; reduced-motion li lascia statici.
  useGSAP(
    () => {
      if (reduceMotion) return
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out', duration: 0.6 },
      })
      tl.from('[data-enter="brand"]', { y: -14, opacity: 0 }, 0.05)
        .from('[data-enter="cta"]', { y: -14, opacity: 0 }, 0.12)
        .from('[data-enter="list"]', { x: -22, opacity: 0 }, 0.18)
        .from('[data-enter="detail"]', { x: 22, opacity: 0 }, 0.26)
        .from('[data-enter="controls"]', { y: 18, opacity: 0 }, 0.34)
    },
    { scope: appRef, dependencies: [reduceMotion] },
  )

  // Navigazione da tastiera.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      const tag = target?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || target?.isContentEditable) return

      // Quando lo sheet modale è aperto, la tastiera non deve attraversarlo:
      // solo Escape (chiude) e Tab (confinato, gestito sotto) restano attivi.
      if (openSheet !== null) {
        if (event.key === 'Escape') {
          event.preventDefault()
          setOpenSheet(null)
          return
        }
        if (event.key === 'Tab') {
          const root = sheetRef.current
          if (!root) return
          const focusables = root.querySelectorAll<HTMLElement>(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
          )
          if (focusables.length === 0) return
          const first = focusables[0]
          const last = focusables[focusables.length - 1]
          const active = document.activeElement
          if (event.shiftKey && active === first) {
            event.preventDefault()
            last.focus()
          } else if (!event.shiftKey && active === last) {
            event.preventDefault()
            first.focus()
          }
          return
        }
        return
      }

      switch (event.key) {
        case 'ArrowDown':
        case 'ArrowRight':
          event.preventDefault()
          nextPatent()
          break
        case 'ArrowUp':
        case 'ArrowLeft':
          event.preventDefault()
          prevPatent()
          break
        case 'Escape':
          selectPart(null)
          break
        case 'r':
        case 'R':
          resetView()
          break
        case 'a':
        case 'A':
          toggleAnimating()
          break
        default:
          break
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [nextPatent, prevPatent, selectPart, resetView, toggleAnimating, openSheet])

  // Su mobile, mostra automaticamente lo sheet dei dettagli quando si seleziona
  // una parte (sottoscrizione allo store: lo stato esterno cambia -> callback).
  // Su desktop (lg+) il dossier è già visibile: aprire lo sheet lì renderebbe
  // inert tutta la UI con un dialog invisibile (lg:hidden).
  useEffect(() => {
    return useAppStore.subscribe((state, prev) => {
      if (state.selectedPartId === null) return
      if (state.selectedPartId === prev.selectedPartId) return
      if (window.matchMedia('(min-width: 1024px)').matches) return
      setOpenSheet((current) => (current === 'list' ? current : 'detail'))
    })
  }, [])

  // Se il viewport attraversa il breakpoint lg con lo sheet aperto, chiudilo:
  // sopra lg lo sheet non esiste visivamente ma bloccherebbe l'input (inert).
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const onChange = () => {
      if (mq.matches) setOpenSheet(null)
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // Focus trap: focus iniziale all'apertura, ripristino sul trigger alla chiusura.
  useEffect(() => {
    if (openSheet !== null) {
      triggerRef.current = document.activeElement as HTMLElement
      requestAnimationFrame(() => {
        const first = sheetRef.current?.querySelector<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        )
        first?.focus()
      })
    } else {
      triggerRef.current?.focus()
      triggerRef.current = null
    }
  }, [openSheet])

  const sheetTransition = reduceMotion
    ? { duration: 0 }
    : { type: 'spring' as const, stiffness: 320, damping: 34 }

  const closeSheet = () => setOpenSheet(null)

  return (
    <div
      ref={appRef}
      className="relative h-dvh w-screen overflow-hidden bg-bg-0 text-text-1"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:m-2 focus:rounded-(--radius-m) focus:bg-surface focus:px-3 focus:py-2 focus:text-text-1"
      >
        Vai al contenuto
      </a>

      {/* Scena 3D a tutto schermo, sotto ogni pannello */}
      <div className="absolute inset-0" inert={openSheet !== null}>
        <Suspense fallback={<LoadingScreen />}>
          <Scene />
        </Suspense>
      </div>

      {/* Scrim basso: garantisce il contrasto del titolo hero sul 3D */}
      <div
        aria-hidden="true"
        className="hero-scrim pointer-events-none absolute inset-x-0 bottom-0 h-44 short:h-24"
      />

      {/* HUD flottante */}
      <div
        className="pointer-events-none absolute inset-0 flex flex-col"
        inert={openSheet !== null}
      >
        <header className="flex items-start justify-between gap-3 p-4 pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] pt-[max(1rem,env(safe-area-inset-top))] lg:p-6 lg:pl-[max(1.5rem,env(safe-area-inset-left))] lg:pr-[max(1.5rem,env(safe-area-inset-right))] lg:pt-[max(1.5rem,env(safe-area-inset-top))]">
          <div data-enter="brand" className="pointer-events-auto">
            <Header />
          </div>

          <a
            data-enter="cta"
            href={patent.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Vedi il brevetto ${patent.id} alla fonte (apre in una nuova scheda)`}
            className="glass-pill pointer-events-auto inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-(--radius-pill) px-3.5 text-sm text-text-1 transition-[border-color,color] duration-200 hover:border-accent/40 hover:text-accent"
          >
            <span className="hidden sm:inline">Vedi brevetto</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </header>

        <div className="flex min-h-0 flex-1 items-stretch justify-between gap-4 px-4 pb-4 pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] lg:gap-6 lg:px-6 lg:pb-6 lg:pl-[max(1.5rem,env(safe-area-inset-left))] lg:pr-[max(1.5rem,env(safe-area-inset-right))]">
          {/* SINISTRA: elenco brevetti (tablet + desktop) */}
          <aside
            data-enter="list"
            aria-label="Elenco brevetti"
            className="glass pointer-events-auto hidden w-[280px] min-h-0 flex-col overflow-hidden rounded-(--radius-l) md:flex xl:w-[320px]"
          >
            <PatentList />
          </aside>

          {/* CENTRO: caption hero in basso, sopra la toolbar */}
          <main
            id="main-content"
            tabIndex={-1}
            className="pointer-events-none flex min-w-0 flex-1 flex-col justify-end pb-20 pr-14 short:pb-16 lg:pr-0"
          >
            <HeroTitle />
          </main>

          {/* DESTRA: dossier del brevetto (solo desktop) */}
          <aside
            data-enter="detail"
            aria-label="Dettagli del brevetto"
            className="glass pointer-events-auto hidden w-[330px] min-h-0 flex-col overflow-hidden rounded-(--radius-l) lg:flex xl:w-[360px]"
          >
            <DetailPanel />
          </aside>
        </div>

        <div
          data-enter="controls"
          className="pointer-events-auto absolute bottom-[calc(1rem+env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 lg:bottom-[calc(1.5rem+env(safe-area-inset-bottom))]"
        >
          <Controls />
        </div>
      </div>

      {/* Pulsanti flottanti (mobile / tablet) */}
      <div
        className="absolute bottom-[calc(1.5rem+env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-30 flex flex-col gap-3 lg:hidden"
        inert={openSheet !== null}
      >
        <button
          type="button"
          aria-label="Mostra i dettagli della parte"
          onClick={() => setOpenSheet('detail')}
          className="glass-pill flex h-12 w-12 cursor-pointer items-center justify-center rounded-(--radius-m) text-text-1 transition-colors duration-200 hover:border-accent/40"
        >
          <Info className="h-5 w-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label="Mostra l'elenco dei brevetti"
          onClick={() => setOpenSheet('list')}
          className="glass-pill flex h-12 w-12 cursor-pointer items-center justify-center rounded-(--radius-m) text-text-1 transition-colors duration-200 hover:border-accent/40 md:hidden"
        >
          <List className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Bottom sheet (mobile / tablet) */}
      <AnimatePresence>
        {openSheet !== null && (
          <motion.div
            key="sheet-overlay"
            className="absolute inset-0 z-40 bg-bg-0/70 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.2 }}
            onClick={closeSheet}
            aria-hidden="true"
          />
        )}

        {openSheet !== null && (
          <motion.div
            key="sheet-panel"
            ref={sheetRef}
            role="dialog"
            aria-modal="true"
            aria-label={openSheet === 'list' ? 'Elenco dei brevetti' : 'Dettagli della parte'}
            className="absolute inset-x-0 bottom-0 z-50 flex max-h-[85dvh] flex-col rounded-t-(--radius-l) border-t border-(--hairline) bg-surface pb-[env(safe-area-inset-bottom)] lg:hidden"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={sheetTransition}
          >
            <div className="relative flex items-center justify-center px-4 pb-2 pt-3">
              <div className="h-1.5 w-10 rounded-(--radius-pill) bg-text-3/50" aria-hidden="true" />
              <button
                type="button"
                aria-label="Chiudi il pannello"
                onClick={closeSheet}
                className="absolute right-3 top-2 flex h-9 w-9 cursor-pointer items-center justify-center rounded-(--radius-m) text-text-2 transition-colors duration-200 hover:bg-bg-1 hover:text-text-1"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto">
              {openSheet === 'list' ? <PatentList /> : <DetailPanel />}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Overlay di caricamento, sempre montato */}
      <LoadingScreen />
    </div>
  )
}

export default App
