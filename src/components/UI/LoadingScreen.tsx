import { useProgress } from '@react-three/drei';
import { AnimatePresence, motion } from 'framer-motion';

export function LoadingScreen() {
  const { active, progress } = useProgress();

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          key="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 grid place-items-center bg-bg-0"
        >
          <div className="flex flex-col items-center gap-4">
            <span className="font-display tracking-wide text-text-1 text-lg">
              PATENT EXPLORER
            </span>
            <div className="w-48 h-px bg-border overflow-hidden">
              <div
                className="h-full bg-accent transition-[width] duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="font-mono tabular text-text-2 text-xs">
              {Math.round(progress)}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
