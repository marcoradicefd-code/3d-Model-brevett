import type { Patent } from '../../data/patents'
import type { Slot } from './GenericCraft'
import { partProps } from '../../lib/model'
import { METAL, ACCENT_2 } from '../../lib/theme'
import { SelectablePart } from './SelectablePart'

const SLOTS: Slot[] = [
  {
    position: [0, 0, 0],
    rotation: [0, Math.PI / 6, 0],
    explodeDir: [0, -1, 0],
    color: METAL.base,
    metalness: 0.7,
    roughness: 0.35,
    flatShading: true,
    geometry: <cylinderGeometry args={[1.75, 1.95, 0.42, 3]} />,
  },
  {
    position: [0, 0.04, 0],
    rotation: [Math.PI / 2, 0, 0],
    explodeDir: [0, 0.7, 0],
    color: METAL.mid,
    emissive: ACCENT_2,
    metalness: 0.8,
    roughness: 0.3,
    geometry: <torusGeometry args={[1.55, 0.08, 8, 48]} />,
  },
  {
    position: [0, 0.05, 0],
    explodeDir: [0, 1.1, 0],
    color: METAL.light,
    metalness: 0.75,
    roughness: 0.25,
    geometry: <cylinderGeometry args={[0.4, 0.42, 0.55, 32]} />,
  },
  {
    position: [0, -0.18, 0],
    rotation: [Math.PI / 2, 0, 0],
    explodeDir: [0, -1.1, 0],
    color: METAL.dark,
    metalness: 0.85,
    roughness: 0.3,
    geometry: <torusGeometry args={[0.95, 0.07, 12, 48]} />,
  },
  {
    position: [0, 0.22, 0],
    explodeDir: [0, 1.3, 0],
    color: METAL.base,
    metalness: 0.7,
    roughness: 0.35,
    geometry: <sphereGeometry args={[0.6, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />,
  },
]

export function TriangleCraft({ patent }: { patent: Patent }) {
  return (
    <group>
      {patent.parts.map((part, i) => {
        const slot = SLOTS[i]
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
        )
      })}
    </group>
  )
}
