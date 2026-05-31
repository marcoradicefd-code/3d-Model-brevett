import type { Patent } from '../../data/patents';
import type { Slot } from './GenericCraft';
import { SelectablePart } from './SelectablePart';
import { partProps } from '../../lib/model';
import { METAL } from '../../lib/theme';

// gyro-rotor: volano (disco spesso) → flywheel · anello cardanico → gimbal ·
// barra → arm · cilindretto → motor · base → frame
const SLOTS: Slot[] = [
  {
    geometry: <cylinderGeometry args={[1.1, 1.1, 0.35, 48]} />,
    position: [0, 0.2, 0],
    explodeDir: [0, 1, 0],
    color: METAL.light,
    metalness: 0.85,
    roughness: 0.25,
  },
  {
    geometry: <torusGeometry args={[1.38, 0.07, 16, 64]} />,
    rotation: [Math.PI / 2, 0, 0],
    position: [0, 0.2, 0],
    explodeDir: [0, 0.4, 0],
    color: METAL.mid,
    metalness: 0.9,
    roughness: 0.22,
  },
  {
    geometry: <boxGeometry args={[2.5, 0.13, 0.2]} />,
    position: [0, -0.05, 0],
    explodeDir: [0, 0, 1.2],
    color: METAL.base,
    metalness: 0.75,
    roughness: 0.32,
  },
  {
    geometry: <cylinderGeometry args={[0.28, 0.28, 0.6, 24]} />,
    position: [0, -0.55, 0],
    explodeDir: [0, -1, 0],
    color: METAL.dark,
    metalness: 0.7,
    roughness: 0.4,
  },
  {
    geometry: <boxGeometry args={[1.6, 0.18, 1.6]} />,
    position: [0, -0.95, 0],
    explodeDir: [0, -1.2, 0],
    color: METAL.darker,
    metalness: 0.6,
    roughness: 0.4,
  },
];

export function GyroRotor({ patent }: { patent: Patent }) {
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
