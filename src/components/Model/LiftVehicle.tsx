import type { Patent } from '../../data/patents';
import type { Slot } from './GenericCraft';
import { SelectablePart } from './SelectablePart';
import { partProps } from '../../lib/model';
import { METAL } from '../../lib/theme';

/**
 * lift-vehicle — shape condivisa da 2 brevetti, mappata per INDICE:
 *  US5797563:   body · flow-system · leading-edge · control-surfaces · trailing-edge
 *  US11027816:  lift-structure · upper-surface · intakes · propulsion · frame
 *
 * Mirrors the canonical GenericCraft pattern: 5 SLOTS, una geometria per parte.
 * slot0 corpo/struttura → capsula orizzontale · slot1 flusso/superficie → canopy ·
 * slot2 bordo/ingressi → box anteriore · slot3 superfici/propulsione → ali ·
 * slot4 bordo d'uscita/telaio → box posteriore.
 */
const SLOTS: Slot[] = [
  {
    geometry: <capsuleGeometry args={[0.55, 2.0, 8, 24]} />,
    rotation: [0, 0, Math.PI / 2],
    position: [0, 0, 0],
    explodeDir: [0, -0.6, 0],
    color: METAL.light,
    metalness: 0.85,
    roughness: 0.28,
  },
  {
    geometry: <sphereGeometry args={[0.9, 32, 24]} />,
    scale: [1.8, 0.5, 0.9],
    position: [0, 0.42, 0],
    explodeDir: [0, 1, 0],
    color: METAL.glass,
    metalness: 0.25,
    roughness: 0.12,
  },
  {
    geometry: <boxGeometry args={[0.45, 0.45, 1.3]} />,
    position: [1.25, 0, 0],
    explodeDir: [1.2, 0, 0],
    color: METAL.mid,
    metalness: 0.8,
    roughness: 0.32,
  },
  {
    geometry: <boxGeometry args={[0.9, 0.07, 2.6]} />,
    position: [-0.3, -0.05, 0],
    explodeDir: [0, 0, 1.2],
    color: METAL.base,
    metalness: 0.75,
    roughness: 0.34,
  },
  {
    geometry: <boxGeometry args={[0.6, 0.32, 1.0]} />,
    position: [-1.3, -0.18, 0],
    explodeDir: [-1.2, 0, 0],
    color: METAL.darker,
    metalness: 0.7,
    roughness: 0.4,
  },
];

export function LiftVehicle({ patent }: { patent: Patent }) {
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
