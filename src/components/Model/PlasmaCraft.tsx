import type { Patent } from '../../data/patents';
import type { Slot } from './GenericCraft';
import { SelectablePart } from './SelectablePart';
import { partProps } from '../../lib/model';
import { ACCENT, METAL } from '../../lib/theme';

/**
 * plasma-craft — mirrors the canonical GenericCraft pattern exactly.
 *
 * Una geometria per parte (5 parti per brevetto, 5 SLOTS mappati per indice):
 *  - camera plasma  → lente schiacciata (sphere scalata)
 *  - elettrodi      → anello sul bordo (torus)
 *  - iniettori      → cilindretto centrale
 *  - schermo campo  → toro luminoso sottile (emissive ACCENT)
 *  - ugello         → cono posteriore
 */
const SLOTS: Slot[] = [
  {
    geometry: <sphereGeometry args={[1.4, 48, 32]} />,
    scale: [1, 0.42, 1],
    position: [0, 0, 0],
    explodeDir: [0, -0.6, 0],
    color: METAL.light,
    metalness: 0.85,
    roughness: 0.28,
  },
  {
    geometry: <torusGeometry args={[1.2, 0.08, 12, 48]} />,
    rotation: [Math.PI / 2, 0, 0],
    position: [0, 0.06, 0],
    explodeDir: [0, 0.7, 0],
    color: METAL.mid,
    metalness: 0.9,
    roughness: 0.25,
  },
  {
    geometry: <cylinderGeometry args={[0.22, 0.28, 0.5, 24]} />,
    position: [0, 0.28, 0],
    explodeDir: [0, 1.1, 0],
    color: METAL.base,
    metalness: 0.8,
    roughness: 0.3,
  },
  {
    geometry: <torusGeometry args={[1.62, 0.04, 12, 80]} />,
    rotation: [Math.PI / 2, 0, 0],
    position: [0, 0, 0],
    explodeDir: [0, 0.35, 0],
    color: METAL.glass,
    emissive: ACCENT,
    metalness: 0.2,
    roughness: 0.1,
  },
  {
    geometry: <coneGeometry args={[0.5, 0.9, 32]} />,
    rotation: [Math.PI, 0, 0],
    position: [0, -0.65, 0],
    explodeDir: [0, -1.2, 0],
    color: METAL.dark,
    metalness: 0.7,
    roughness: 0.4,
  },
];

export function PlasmaCraft({ patent }: { patent: Patent }) {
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
