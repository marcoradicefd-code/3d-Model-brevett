import { create } from 'zustand';
import { patents } from '../data/patents';

const ANIM_KEY = 'patent-explorer:animations';

function readAnimatingPreference(): boolean {
  try {
    return localStorage.getItem(ANIM_KEY) !== 'off';
  } catch {
    return true;
  }
}

function writeAnimatingPreference(value: boolean): void {
  try {
    localStorage.setItem(ANIM_KEY, value ? 'on' : 'off');
  } catch {
    // Storage non disponibile (private mode): la preferenza vale per la sessione.
  }
}

type AppState = {
  selectedPatentId: string;
  selectedPartId: string | null;
  exploded: boolean;
  wireframe: boolean;
  /**
   * Impostazione utente "animazioni prototipo" (persistita). Il valore
   * effettivo a runtime è `animating && !prefersReducedMotion`.
   */
  animating: boolean;
  /** Bumped to request a camera reset; Scene listens to changes. */
  resetNonce: number;
  selectPatent: (id: string) => void;
  selectPart: (id: string | null) => void;
  toggleExploded: () => void;
  toggleWireframe: () => void;
  toggleAnimating: () => void;
  resetView: () => void;
  nextPatent: () => void;
  prevPatent: () => void;
};

export const useAppStore = create<AppState>((set, get) => ({
  selectedPatentId: patents[0].id,
  selectedPartId: null,
  exploded: false,
  wireframe: false,
  animating: readAnimatingPreference(),
  resetNonce: 0,
  selectPatent: (id) => set({ selectedPatentId: id, selectedPartId: null, exploded: false }),
  selectPart: (id) => set({ selectedPartId: id }),
  toggleExploded: () => set((s) => ({ exploded: !s.exploded })),
  toggleWireframe: () => set((s) => ({ wireframe: !s.wireframe })),
  toggleAnimating: () =>
    set((s) => {
      const animating = !s.animating;
      writeAnimatingPreference(animating);
      return { animating };
    }),
  resetView: () =>
    set((s) => ({ selectedPartId: null, exploded: false, resetNonce: s.resetNonce + 1 })),
  nextPatent: () => {
    const i = patents.findIndex((p) => p.id === get().selectedPatentId);
    set({
      selectedPatentId: patents[(i + 1) % patents.length].id,
      selectedPartId: null,
      exploded: false,
    });
  },
  prevPatent: () => {
    const i = patents.findIndex((p) => p.id === get().selectedPatentId);
    set({
      selectedPatentId: patents[(i - 1 + patents.length) % patents.length].id,
      selectedPartId: null,
      exploded: false,
    });
  },
}));
