import type { Patent } from '../../data/patents';
import type { Slot } from './GenericCraft';
import { SelectablePart } from './SelectablePart';
import { partProps } from '../../lib/model';
import { METAL } from '../../lib/theme';

/**
 * stealth-vehicle — estetica low-poly sfaccettata: flatShading su tutti gli slot,
 * colori scuri e neutri da METAL (l'accento lo applica SelectablePart su
 * hover/selezione). Mirror esatto del pattern canonico di GenericCraft.
 *
 * octaedro schiacciato → faceted-body (fusoliera) · cono 4 lati → ram-coating
 * (rivestimento) · box laterale → shielded-intakes (prese) · cono 4 lati
 * orizzontale → low-sig-nozzles (ugelli) · box sottile inclinato → aligned-edges
 * (bordi).
 */
const SLOTS: Slot[] = [
  {
    geometry: <octahedronGeometry args={[1.3, 0]} />,
    scale: [1.7, 0.5, 1.0],
    explodeDir: [0, -0.6, 0],
    color: METAL.dark,
    metalness: 0.8,
    roughness: 0.35,
    flatShading: true,
  },
  {
    geometry: <coneGeometry args={[1.0, 0.5, 4]} />,
    position: [0, 0.32, 0],
    rotation: [0, Math.PI / 4, 0],
    explodeDir: [0, 1, 0],
    color: METAL.darker,
    metalness: 0.7,
    roughness: 0.4,
    flatShading: true,
  },
  {
    geometry: <boxGeometry args={[0.5, 0.25, 0.7]} />,
    position: [0.85, 0, 0.35],
    explodeDir: [1.1, 0, 0],
    color: METAL.dark,
    metalness: 0.75,
    roughness: 0.35,
    flatShading: true,
  },
  {
    geometry: <coneGeometry args={[0.3, 0.7, 4]} />,
    position: [-1.45, 0, 0],
    rotation: [0, 0, Math.PI / 2],
    explodeDir: [-1.2, 0, 0],
    color: METAL.darker,
    metalness: 0.7,
    roughness: 0.4,
    flatShading: true,
  },
  {
    geometry: <boxGeometry args={[2.7, 0.05, 0.5]} />,
    position: [0, -0.28, 0],
    rotation: [0, Math.PI / 12, 0],
    explodeDir: [0, -1, 0],
    color: METAL.mid,
    metalness: 0.85,
    roughness: 0.3,
    flatShading: true,
  },
];

export function StealthVehicle({ patent }: { patent: Patent }) {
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
