import * as THREE from 'three';
import type { Patent } from '../../data/patents';
import type { Slot } from './GenericCraft';
import { SelectablePart } from './SelectablePart';
import { partProps } from '../../lib/model';
import { ACCENT, ACCENT_2, METAL } from '../../lib/theme';

/**
 * lift-vehicle — shape condivisa da 2 brevetti, mappata per INDICE su patent.id.
 * Ogni brevetto ha una silhouette DIVERSA e fedele alle figure reali:
 *
 *  US5797563  → WINGED-BODY (velivolo affusolato):
 *    body fusoliera capsule lungo X · flow-system canopy basso sul dorso ·
 *    leading-edge cuneo affilato al muso · control-surfaces ali piatte lungo Z ·
 *    trailing-edge impennaggio sottile in coda.
 *
 *  US11027816 → TOROID-LIFTER (struttura a portanza anulare):
 *    lift-structure grande toro orizzontale che domina · upper-surface cupola
 *    sopra l'anello · intakes prese sul fronte · propulsion ugelli posteriori ·
 *    frame carrello sotto.
 *
 * Mirrors the canonical GenericCraft pattern: 5 SLOTS per patent, una geometria
 * per parte. Colori neutri da METAL; l'accento lo applica SelectablePart.
 */

// Cupola a lathe (mezzo profilo ruotato) per il dorso del toroide.
const DOME_PROFILE: THREE.Vector2[] = [
  new THREE.Vector2(0.0, 0.55),
  new THREE.Vector2(0.28, 0.5),
  new THREE.Vector2(0.52, 0.4),
  new THREE.Vector2(0.72, 0.26),
  new THREE.Vector2(0.86, 0.12),
  new THREE.Vector2(0.95, 0.0),
];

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
  // flow-system — canopy/dorso curvo basso, sfera molto schiacciata sul dorso
  {
    geometry: <sphereGeometry args={[1, 32, 24]} />,
    scale: [1.4, 0.35, 0.7],
    position: [0.2, 0.46, 0],
    explodeDir: [0, 1.1, 0],
    color: METAL.glass,
    emissive: ACCENT_2,
    metalness: 0.22,
    roughness: 0.1,
  },
  // leading-edge — cuneo affilato al muso (cono che punta in X+)
  {
    geometry: <coneGeometry args={[0.5, 1.1, 24]} />,
    rotation: [0, 0, -Math.PI / 2],
    position: [1.55, 0, 0],
    explodeDir: [1.3, 0, 0],
    color: METAL.mid,
    metalness: 0.82,
    roughness: 0.3,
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
  // trailing-edge — impennaggio verticale sottile in coda (X-)
  {
    geometry: <boxGeometry args={[0.5, 0.7, 0.07]} />,
    position: [-1.5, 0.28, 0],
    explodeDir: [-1.3, 0.2, 0],
    color: METAL.dark,
    metalness: 0.72,
    roughness: 0.4,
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
  // upper-surface — dorso a cupola sopra l'anello (lathe)
  {
    geometry: <latheGeometry args={[DOME_PROFILE, 48]} />,
    scale: [1.35, 1.0, 1.35],
    position: [0, 0.05, 0],
    explodeDir: [0, 1.2, 0],
    color: METAL.glass,
    emissive: ACCENT_2,
    metalness: 0.3,
    roughness: 0.14,
  },
  // intakes — prese d'aria sul fronte del toro (X+)
  {
    geometry: <boxGeometry args={[0.42, 0.34, 0.9]} />,
    position: [1.38, 0, 0],
    explodeDir: [1.3, 0, 0],
    color: METAL.mid,
    emissive: ACCENT,
    metalness: 0.8,
    roughness: 0.3,
  },
  // propulsion — ugelli/cilindri di spinta posteriori (X-)
  {
    geometry: <cylinderGeometry args={[0.26, 0.32, 0.85, 28]} />,
    rotation: [0, 0, Math.PI / 2],
    position: [-1.55, 0, 0],
    explodeDir: [-1.4, 0, 0],
    color: METAL.dark,
    metalness: 0.75,
    roughness: 0.36,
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
          >
            {slot.geometry}
          </SelectablePart>
        );
      })}
    </group>
  );
}
