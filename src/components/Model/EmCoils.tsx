import type { Patent } from '../../data/patents'
import type { Slot } from './GenericCraft'
import { partProps } from '../../lib/model'
import { METAL, ACCENT_2 } from '../../lib/theme'
import { SelectablePart } from './SelectablePart'

// em-coils: toro esterno → cavity/thrust-ring · toro interno → coils/sc-coils ·
// sfera centrale → piezo/field-cavity · box laterale → gas/cryo · box opposto → hv/control
const SLOTS: Slot[] = [
  {
    geometry: <torusGeometry args={[1.45, 0.13, 20, 80]} />,
    rotation: [Math.PI / 2, 0, 0],
    position: [0, 0, 0],
    explodeDir: [0, 0.2, 0],
    color: METAL.mid,
    metalness: 0.85,
    roughness: 0.28,
  },
  {
    geometry: <torusGeometry args={[1.02, 0.1, 16, 64]} />,
    rotation: [Math.PI / 2, 0, 0],
    position: [0, 0, 0],
    explodeDir: [0, 0.8, 0],
    color: METAL.light,
    metalness: 0.9,
    roughness: 0.22,
  },
  {
    geometry: <sphereGeometry args={[0.5, 32, 24]} />,
    position: [0, 0, 0],
    explodeDir: [0, 1.2, 0],
    color: METAL.base,
    emissive: ACCENT_2,
    metalness: 0.7,
    roughness: 0.3,
  },
  {
    geometry: <boxGeometry args={[0.5, 0.6, 0.5]} />,
    position: [1.55, -0.1, 0],
    explodeDir: [1.3, 0, 0],
    color: METAL.dark,
    metalness: 0.7,
    roughness: 0.4,
  },
  {
    geometry: <boxGeometry args={[0.5, 0.8, 0.5]} />,
    position: [-1.55, -0.1, 0],
    explodeDir: [-1.3, 0, 0],
    color: METAL.darker,
    metalness: 0.65,
    roughness: 0.4,
  },
]

export function EmCoils({ patent }: { patent: Patent }) {
  return (
    <group>
      {patent.parts.map((part, i) => {
        const slot = SLOTS[Math.min(i, SLOTS.length - 1)]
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
