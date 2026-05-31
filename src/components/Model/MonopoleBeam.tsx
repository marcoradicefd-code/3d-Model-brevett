import type { Patent } from '../../data/patents';
import type { Slot } from './GenericCraft';
import { SelectablePart } from './SelectablePart';
import { partProps } from '../../lib/model';
import { ACCENT, METAL } from '../../lib/theme';

// monopole-beam: asse del dispositivo lungo Z.
// cilindro principale → emitter · anello bobine → coil-array ·
// cono → focuser · toro luminoso alla punta → aperture · box sotto → power
const SLOTS: Slot[] = [
  {
    geometry: <cylinderGeometry args={[0.45, 0.45, 2.0, 32]} />,
    rotation: [Math.PI / 2, 0, 0],
    position: [0, 0, -0.2],
    explodeDir: [0, 0, -1],
    color: METAL.base,
    metalness: 0.85,
    roughness: 0.3,
  },
  {
    geometry: <torusGeometry args={[0.62, 0.08, 16, 48]} />,
    position: [0, 0, 0.2],
    explodeDir: [0, 0.8, 0],
    color: METAL.mid,
    metalness: 0.9,
    roughness: 0.25,
  },
  {
    geometry: <coneGeometry args={[0.55, 0.7, 32]} />,
    rotation: [Math.PI / 2, 0, 0],
    position: [0, 0, 0.95],
    explodeDir: [0, 0, 1],
    color: METAL.light,
    metalness: 0.8,
    roughness: 0.32,
  },
  {
    geometry: <torusGeometry args={[0.34, 0.07, 16, 48]} />,
    position: [0, 0, 1.32],
    explodeDir: [0, 0, 1.3],
    color: METAL.glass,
    emissive: ACCENT,
    metalness: 0.2,
    roughness: 0.1,
  },
  {
    geometry: <boxGeometry args={[0.7, 0.7, 0.6]} />,
    position: [0, -0.75, -0.6],
    explodeDir: [0, -1.2, 0],
    color: METAL.darker,
    metalness: 0.7,
    roughness: 0.4,
  },
];

export function MonopoleBeam({ patent }: { patent: Patent }) {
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
