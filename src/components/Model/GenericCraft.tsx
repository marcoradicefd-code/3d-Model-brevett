import type { ReactElement } from 'react';
import * as THREE from 'three';
import type { Patent } from '../../data/patents';
import { SelectablePart, type PartMotion } from './SelectablePart';
import { partProps } from '../../lib/model';
import { ACCENT, ACCENT_2, METAL } from '../../lib/theme';

/**
 * CANONICAL MODEL PATTERN — mirror this exactly in the other shape components.
 *
 * Rules:
 *  - Define exactly one `Slot` per geometric element (one mesh = one clickable part).
 *  - There are 5 parts per patent; define 5 SLOTS, mapped by index to `patent.parts`.
 *  - One geometry per part (use a single evocative shape for "plural" parts).
 *  - Keep the whole model inside ~a 3-unit cube centered at the origin, resting
 *    roughly on y in [-1, 1.2] (ground/ContactShadows sit at y ≈ -1.2).
 *  - Neutral METAL colors so the ACCENT (hover/select, applied by SelectablePart)
 *    stays meaningful; give each slot a distinct `explodeDir`.
 */
export type Slot = {
  geometry: ReactElement;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number | [number, number, number];
  explodeDir: [number, number, number];
  color?: string;
  emissive?: string;
  metalness?: number;
  roughness?: number;
  flatShading?: boolean;
  /** Base opacity for translucent field/plasma parts (see SelectablePart). */
  ghost?: number;
  /** Animazione "prototipo in azione" della parte (see SelectablePart). */
  motion?: PartMotion;
};

// ── US10144532B2 — "Craft using an inertial mass reduction device" (Pais cone)
// FAITHFUL SILHOUETTE: a tall, tapered cone (apex up) with a double wall, a ring
// of small radial EM emitters on the wall, a translucent ellipsoidal plasma halo
// enveloping it, an emissive power core inside, and a small control box at the base.
//
// Lathe profile for the resonant-cavity shell: a slightly concave tapered cone,
// apex at top (y≈+1.15), flared base (y≈-0.95). Built bottom→top.
const conePoints: THREE.Vector2[] = [
  new THREE.Vector2(0.0, -0.95),
  new THREE.Vector2(0.74, -0.95),
  new THREE.Vector2(0.7, -0.7),
  new THREE.Vector2(0.58, -0.3),
  new THREE.Vector2(0.44, 0.15),
  new THREE.Vector2(0.28, 0.6),
  new THREE.Vector2(0.12, 0.95),
  new THREE.Vector2(0.0, 1.15),
];

// generic-craft (US10144532B2): cono affusolato → hull-cavity · anello emettitori
// radiali → em-emitters · alone ellissoidale plasma → gas-layer · nucleo emissivo
// → power · box alla base → control
const CONE_SLOTS: Slot[] = [
  // 1) hull-cavity — guscio conico esterno (cavità risonante), apice in alto
  {
    geometry: <latheGeometry args={[conePoints, 64]} />,
    position: [0, 0, 0],
    explodeDir: [0, 1, 0],
    color: METAL.light,
    metalness: 0.88,
    roughness: 0.26,
  },
  // 2) em-emitters — anello di piccoli cilindri radiali sulla parete (toro
  //    evocativo); in azione: pulsazione dell'emissive (emettitori eccitati)
  {
    geometry: <torusGeometry args={[0.62, 0.07, 12, 48]} />,
    rotation: [Math.PI / 2, 0, 0],
    position: [0, -0.4, 0],
    explodeDir: [0, -0.6, 0],
    color: METAL.mid,
    emissive: ACCENT,
    metalness: 0.92,
    roughness: 0.22,
    motion: { pulse: { amp: 0.4, period: 2.6 } },
  },
  // 3) gas-layer — alone ellissoidale TRANSLUCIDO emissivo (vacuum plasma):
  // ghost -> non ruba i click al cono interno e lascia visibili i suoi hotspot
  {
    geometry: <sphereGeometry args={[0.95, 40, 28]} />,
    scale: [1.0, 1.45, 1.0],
    position: [0, 0.05, 0],
    explodeDir: [1, 0.25, 0],
    color: METAL.glass,
    emissive: ACCENT_2,
    metalness: 0.05,
    roughness: 0.45,
    ghost: 0.16,
    motion: { pulse: { amp: 0.18, period: 3.2 } },
  },
  // 4) power — nucleo centrale emissivo (sorgente ad alta densità); in azione
  //    respira lentamente (accumulo/rilascio di energia)
  {
    geometry: <cylinderGeometry args={[0.16, 0.2, 1.1, 24]} />,
    position: [0, -0.1, 0],
    explodeDir: [0, 1.2, 0],
    color: METAL.base,
    emissive: ACCENT,
    metalness: 0.6,
    roughness: 0.3,
    motion: { pulse: { amp: 0.5, period: 2.1 } },
  },
  // 5) control — piccolo box presso la base (sistema di controllo)
  {
    geometry: <boxGeometry args={[0.46, 0.26, 0.46]} />,
    position: [0, -0.84, 0.58],
    explodeDir: [0, -1, 1.1],
    color: METAL.dark,
    metalness: 0.7,
    roughness: 0.42,
  },
];

const SLOTS_BY_PATENT: Record<string, Slot[]> = {
  US10144532B2: CONE_SLOTS,
};

export function GenericCraft({ patent }: { patent: Patent }) {
  const slots = SLOTS_BY_PATENT[patent.id] ?? SLOTS_BY_PATENT['US10144532B2'];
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
