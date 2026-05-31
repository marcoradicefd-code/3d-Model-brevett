import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Info, List, X } from 'lucide-react'
import { Scene } from './components/Scene/Scene'
import { Header } from './components/UI/Header'
import { PatentList } from './components/UI/PatentList'
import { DetailPanel } from './components/UI/DetailPanel'
import { Controls } from './components/UI/Controls'
import { LoadingScreen } from './components/UI/LoadingScreen'
import { useAppStore } from './store/useAppStore'

type SheetName = 'list' | 'detail' | null

function App() {
  const nextPatent = useAppStore((s) => s.nextPatent)
  const prevPatent = useAppStore((s) => s.prevPatent)
  const selectPart = useAppStore((s) => s.selectPart)
  const resetView = useAppStore((s) => s.resetView)
  const selectedPartId = useAppStore((s) => s.selectedPartId)

  const reduceMotion = useReducedMotion()
  const [openSheet, setOpenSheet] = useState<SheetName>(null)

  // Navigazione da tastiera.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      const tag = target?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || target?.isContentEditable) return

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
        default:
          break
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [nextPatent, prevPatent, selectPart, resetView])

  // Su mobile, mostra automaticamente lo sheet dei dettagli quando si seleziona una parte.
  useEffect(() => {
    if (selectedPartId !== null) {
      setOpenSheet((current) => (current === 'list' ? current : 'detail'))
    }
  }, [selectedPartId])

  const sheetTransition = reduceMotion
    ? { duration: 0 }
    : { type: 'spring' as const, stiffness: 320, damping: 34 }

  const closeSheet = () => setOpenSheet(null)

  return (
    <div className="h-screen w-screen overflow-hidden bg-bg-0 text-text-1">
      <div className="grid h-full w-full grid-cols-1 md:grid-cols-[280px_1fr] lg:grid-cols-[320px_1fr_360px]">
        {/* SINISTRA: elenco brevetti (tablet + desktop) */}
        <aside className="hidden h-full min-h-0 overflow-y-auto border-r border-border bg-bg-1/60 md:block">
          <PatentList />
        </aside>

        {/* CENTRO: scena 3D con overlay flottanti */}
        <main className="relative min-h-0">
          <div className="absolute inset-0">
            <Scene />
          </div>

          <div className="pointer-events-none absolute left-0 top-0 m-4 lg:m-6">
            <div className="pointer-events-auto">
              <Header />
            </div>
          </div>

          <div className="pointer-events-none absolute bottom-0 left-1/2 mb-6 -translate-x-1/2">
            <div className="pointer-events-auto">
              <Controls />
            </div>
          </div>
        </main>

        {/* DESTRA: pannello dettagli (solo desktop) */}
        <aside className="hidden h-full min-h-0 overflow-y-auto border-l border-border bg-bg-1/60 lg:block">
          <DetailPanel />
        </aside>
      </div>

      {/* Pulsanti flottanti (mobile / tablet) */}
      <div className="absolute bottom-6 right-4 z-30 flex flex-col gap-3 lg:hidden">
        <button
          type="button"
          aria-label="Mostra i dettagli della parte"
          onClick={() => setOpenSheet('detail')}
          className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-card border border-border bg-surface text-text-1 shadow-lg transition-colors duration-200 hover:border-accent/40 md:hidden"
        >
          <Info className="h-5 w-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label="Mostra l'elenco dei brevetti"
          onClick={() => setOpenSheet('list')}
          className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-card border border-border bg-surface text-text-1 shadow-lg transition-colors duration-200 hover:border-accent/40 md:hidden"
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
            role="dialog"
            aria-modal="true"
            aria-label={openSheet === 'list' ? 'Elenco dei brevetti' : 'Dettagli della parte'}
            className="absolute inset-x-0 bottom-0 z-50 flex max-h-[85vh] flex-col rounded-t-2xl border-t border-border bg-surface lg:hidden"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={sheetTransition}
          >
            <div className="relative flex items-center justify-center px-4 pb-2 pt-3">
              <div className="h-1.5 w-10 rounded-full bg-text-3/50" aria-hidden="true" />
              <button
                type="button"
                aria-label="Chiudi il pannello"
                onClick={closeSheet}
                className="absolute right-3 top-2 flex h-9 w-9 cursor-pointer items-center justify-center rounded-card text-text-2 transition-colors duration-200 hover:bg-bg-1 hover:text-text-1"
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
