import type { ReactElement } from 'react';
import type { Patent } from '../../data/patents';
import { SelectablePart } from './SelectablePart';
import { partProps } from '../../lib/model';
import { ACCENT_2, METAL } from '../../lib/theme';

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
};

// generic-craft: lente/disco → hull-cavity · anello emettitori → em-emitters ·
// toro sottile (gas) → gas-layer · box → power · cilindretto centrale → control
const SLOTS: Slot[] = [
  {
    geometry: <sphereGeometry args={[1.5, 48, 32]} />,
    scale: [1, 0.34, 1],
    position: [0, 0, 0],
    explodeDir: [0, -1, 0],
    color: METAL.light,
    metalness: 0.85,
    roughness: 0.28,
  },
  {
    geometry: <torusGeometry args={[1.5, 0.09, 16, 64]} />,
    rotation: [Math.PI / 2, 0, 0],
    position: [0, 0.02, 0],
    explodeDir: [0, 0.7, 0],
    color: METAL.mid,
    metalness: 0.9,
    roughness: 0.25,
  },
  {
    geometry: <torusGeometry args={[1.72, 0.04, 12, 80]} />,
    rotation: [Math.PI / 2, 0, 0],
    position: [0, 0, 0],
    explodeDir: [0, 0.25, 0],
    color: METAL.glass,
    emissive: ACCENT_2,
    metalness: 0.25,
    roughness: 0.12,
  },
  {
    geometry: <boxGeometry args={[0.72, 0.28, 0.72]} />,
    position: [0, -0.42, 0],
    explodeDir: [0, -1.1, 0],
    color: METAL.dark,
    metalness: 0.7,
    roughness: 0.42,
  },
  {
    geometry: <cylinderGeometry args={[0.26, 0.32, 0.4, 32]} />,
    position: [0, 0.32, 0],
    explodeDir: [0, 1.1, 0],
    color: METAL.base,
    metalness: 0.8,
    roughness: 0.3,
  },
];

export function GenericCraft({ patent }: { patent: Patent }) {
  return (
    <group>
      {patent.parts.map((part, i) => {
        const slot = SLOTS[Math.min(i, SLOTS.length - 1)];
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
