import type { Patent } from '../../data/patents';
import type { Slot } from './GenericCraft';
import { SelectablePart } from './SelectablePart';
import { partProps } from '../../lib/model';
import { ACCENT_2, METAL } from '../../lib/theme';

/**
 * lift-vehicle — shape condivisa da 2 brevetti, mappata per INDICE su patent.id.
 * Ogni brevetto ha una silhouette DIVERSA e fedele alle figure reali:
 *
 *  US5797563  → WINGED-BODY (jet convenzionale con sistema microonde-plasma):
 *    body fusoliera capsule lungo X · flow-system bolla di plasma translucida
 *    che avvolge il mezzo (firma del brevetto) · leading-edge barra raccordata
 *    davanti alle ali · control-surfaces ali piatte lungo Z · trailing-edge
 *    slat dietro alle ali.
 *
 *  US11027816 → TOROID-LIFTER (anello cavo a galleggiamento sotto vuoto):
 *    lift-structure grande toro orizzontale che domina · upper-surface calotta
 *    anulare di pannelli sul dorso · intakes pompe da vuoto sotto la scocca ·
 *    propulsion disco rotore al perimetro · frame payload sospeso nel foro.
 *
 * Mirrors the canonical GenericCraft pattern: 5 SLOTS per patent, una geometria
 * per parte. Colori neutri da METAL; l'accento lo applica SelectablePart.
 */

const WINGED_BODY: Slot[] = [
  // body — fusoliera affusolata, capsule orizzontale lungo X
  {
    geometry: <capsuleGeometry args={[0.5, 1.9, 12, 28]} />,
    rotation: [0, 0, Math.PI / 2],
    position: [0, 0, 0],
    explodeDir: [0, -0.9, 0],
    color: METAL.light,
    metalness: 0.86,
    roughness: 0.26,
  },
  // flow-system — la FIRMA del brevetto: bolla di plasma/aria rarefatta che
  // avvolge il velivolo (ghost translucido emissivo, come nelle FIG 2/3)
  {
    geometry: <sphereGeometry args={[1, 40, 28]} />,
    scale: [2.05, 0.72, 1.05],
    position: [0.1, 0, 0],
    explodeDir: [0, 1.1, 0],
    color: METAL.glass,
    emissive: ACCENT_2,
    metalness: 0.05,
    roughness: 0.45,
    ghost: 0.14,
    motion: { pulse: { amp: 0.16, period: 3 } },
  },
  // leading-edge — bordo d'attacco raccordato lungo l'apertura alare (con i
  // radome di trasmissione): barra cilindrica sottile davanti alle ali
  {
    geometry: <cylinderGeometry args={[0.05, 0.05, 2.9, 16]} />,
    rotation: [Math.PI / 2, 0, 0],
    position: [0.44, -0.04, 0],
    explodeDir: [1.2, 0, 0],
    color: METAL.light,
    metalness: 0.88,
    roughness: 0.24,
  },
  // control-surfaces — ali piatte e larghe lungo Z, spessore minimo
  {
    geometry: <boxGeometry args={[1.0, 0.06, 3.0]} />,
    position: [-0.1, -0.04, 0],
    explodeDir: [0, 0, 1.3],
    color: METAL.base,
    metalness: 0.78,
    roughness: 0.34,
  },
  // trailing-edge — bordo d'uscita con gli array di radome più ampi: slat
  // sottile dietro alle ali
  {
    geometry: <boxGeometry args={[0.18, 0.045, 2.9]} />,
    position: [-0.7, -0.04, 0],
    explodeDir: [-1.3, 0, 0],
    color: METAL.dark,
    metalness: 0.74,
    roughness: 0.36,
  },
];

const TOROID_LIFTER: Slot[] = [
  // lift-structure — grande toro orizzontale portante (asse verticale)
  {
    geometry: <torusGeometry args={[1.25, 0.34, 24, 72]} />,
    rotation: [Math.PI / 2, 0, 0],
    position: [0, 0, 0],
    explodeDir: [0, -1.0, 0],
    color: METAL.light,
    metalness: 0.85,
    roughness: 0.28,
  },
  // upper-surface — calotta anulare con i pannelli solari sull'arco superiore
  // del toro (le figure NON mostrano cupole: solo il dorso dell'anello)
  {
    geometry: <torusGeometry args={[1.25, 0.22, 14, 64]} />,
    rotation: [Math.PI / 2, 0, 0],
    scale: [1, 1, 0.45],
    position: [0, 0.26, 0],
    explodeDir: [0, 1.2, 0],
    color: METAL.darker,
    emissive: ACCENT_2,
    metalness: 0.5,
    roughness: 0.22,
  },
  // intakes — pompe da vuoto con valvole sul lato inferiore della scocca
  {
    geometry: <boxGeometry args={[0.36, 0.28, 0.36]} />,
    rotation: [0, Math.PI / 4, 0],
    position: [0.88, -0.34, 0.88],
    explodeDir: [0.7, -0.9, 0.7],
    color: METAL.dark,
    metalness: 0.66,
    roughness: 0.4,
  },
  // propulsion — disco rotore (elica) su supporto al perimetro esterno;
  // poche facce + flatShading così la rotazione si VEDE. In azione: gira.
  {
    geometry: <cylinderGeometry args={[0.36, 0.36, 0.06, 8]} />,
    rotation: [0, 0, Math.PI / 2],
    position: [-1.78, 0, 0],
    explodeDir: [-1.4, 0, 0],
    color: METAL.light,
    metalness: 0.85,
    roughness: 0.25,
    flatShading: true,
    motion: { spin: { axis: [0, 1, 0], speed: 9 } },
  },
  // frame — payload centrale sospeso nel foro del toro (tratto distintivo)
  {
    geometry: <cylinderGeometry args={[0.32, 0.32, 0.55, 24]} />,
    position: [0, -0.18, 0],
    explodeDir: [0, -1.3, 0],
    color: METAL.darker,
    metalness: 0.72,
    roughness: 0.42,
  },
];

const SLOTS_BY_PATENT: Record<string, Slot[]> = {
  US5797563: WINGED_BODY,
  US11027816: TOROID_LIFTER,
};

export function LiftVehicle({ patent }: { patent: Patent }) {
  const slots = SLOTS_BY_PATENT[patent.id] ?? SLOTS_BY_PATENT['US5797563'];
  return (
    <group>
      {patent.parts.map((part, i) => {
        const slot = slots[Math.min(i, slots.length - 1)];
        return (
          <SelectablePart
            key={part.id}
            {...partProps(patent, part.id)}
            index={i + 1}
            position={slot.position}
            rotation={slot.rotation}
            scale={slot.scale}
            explodeDir={slot.explodeDir}
            color={slot.color}
            emissive={slot.emissive}
            metalness={slot.metalness}
            roughness={slot.roughness}
            flatShading={slot.flatShading}
            ghost={slot.ghost}
            motion={slot.motion}
          >
            {slot.geometry}
          </SelectablePart>
        );
      })}
    </group>
  );
}
