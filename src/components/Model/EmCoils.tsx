import * as THREE from 'three'
import type { Patent } from '../../data/patents'
import type { Slot } from './GenericCraft'
import { partProps } from '../../lib/model'
import { METAL, ACCENT, ACCENT_2 } from '../../lib/theme'
import { SelectablePart } from './SelectablePart'

type Props = {
  patent: Patent
}

/**
 * Biconvex lens profile (half cross-section, revolved by latheGeometry).
 * Builds a flattened lenticular shell: thick at the axis, tapering to a
 * sharp equatorial rim, mirrored top/bottom -> saucer silhouette.
 */
function lensProfile(radius: number, halfHeight: number): THREE.Vector2[] {
  const pts: THREE.Vector2[] = []
  const steps = 18
  // top surface: from axis (x=0, y=+halfHeight) out to rim (x=radius, y~0)
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    const x = radius * Math.sin((t * Math.PI) / 2)
    const y = halfHeight * Math.cos((t * Math.PI) / 2)
    pts.push(new THREE.Vector2(x, y))
  }
  // bottom surface: rim back to axis (mirror)
  for (let i = 1; i <= steps; i++) {
    const t = i / steps
    const x = radius * Math.cos((t * Math.PI) / 2)
    const y = -halfHeight * Math.sin((t * Math.PI) / 2)
    pts.push(new THREE.Vector2(x, y))
  }
  return pts
}

const CAVITY_LENS = lensProfile(1.5, 0.42)
const GAS_LENS = lensProfile(0.55, 0.22)

/**
 * SLOTS_BY_PATENT: one entry per supported patent, exactly 5 Slots each,
 * ordered to match patent.parts in src/data/patents.ts.
 *
 * US20170025935A1 -> [cavity, coils, piezo, gas, hv]
 * US20210309394A1 -> [thrust-ring, sc-coils, field-cavity, cryo, control]
 */
const SLOTS_BY_PATENT: Record<string, Slot[]> = {
  // ---- Lenticular craft: hollow saucer + slender axial spike ----------------
  US20170025935A1: [
    // cavity: dominant flattened biconvex lens shell (revolved profile)
    {
      position: [0, 0, 0],
      explodeDir: [0, -0.6, 0],
      color: METAL.base,
      metalness: 0.65,
      roughness: 0.35,
      geometry: <latheGeometry args={[CAVITY_LENS, 64]} />,
    },
    // coils: concentric flat tori near the equatorial plane (largest of a set)
    {
      position: [0, 0, 0],
      rotation: [Math.PI / 2, 0, 0],
      explodeDir: [0, 0.7, 0],
      color: METAL.light,
      metalness: 0.9,
      roughness: 0.2,
      geometry: <torusGeometry args={[1.05, 0.05, 12, 64]} />,
    },
    // piezo: thin recessed band hugging the outer equatorial rim
    {
      position: [0, 0, 0],
      rotation: [Math.PI / 2, 0, 0],
      explodeDir: [1, 0, 0],
      color: METAL.dark,
      metalness: 0.8,
      roughness: 0.4,
      geometry: <torusGeometry args={[1.48, 0.04, 8, 80]} />,
    },
    // gas: transparent emissive ellipsoid suspended at the core
    {
      position: [0, 0.12, 0],
      explodeDir: [0, 1, 0],
      color: METAL.glass,
      emissive: ACCENT,
      metalness: 0.1,
      roughness: 0.15,
      geometry: <latheGeometry args={[GAS_LENS, 48]} />,
    },
    // hv: signature acute needle spike on the top pole + small root box
    {
      position: [0, 0.95, 0],
      explodeDir: [0, 1, 0],
      color: METAL.mid,
      emissive: ACCENT_2,
      metalness: 0.85,
      roughness: 0.3,
      geometry: <coneGeometry args={[0.07, 1.1, 24]} />,
    },
  ],

  // ---- Superconducting toroidal propulsion ring -----------------------------
  US20210309394A1: [
    // thrust-ring: large flat horizontal torus (dominant donut)
    {
      position: [0, 0, 0],
      rotation: [Math.PI / 2, 0, 0],
      explodeDir: [0, -0.5, 0],
      color: METAL.base,
      metalness: 0.7,
      roughness: 0.3,
      geometry: <torusGeometry args={[1.35, 0.42, 24, 80]} />,
    },
    // sc-coils: smaller concentric torus just inside the thrust ring
    {
      position: [0, 0, 0],
      rotation: [Math.PI / 2, 0, 0],
      explodeDir: [0, 0.6, 0],
      color: METAL.light,
      metalness: 0.95,
      roughness: 0.18,
      geometry: <torusGeometry args={[0.85, 0.16, 16, 64]} />,
    },
    // field-cavity: central emissive sphere/ring core at the hub
    {
      position: [0, 0, 0],
      explodeDir: [0, 1, 0],
      color: METAL.glass,
      emissive: ACCENT,
      metalness: 0.2,
      roughness: 0.2,
      geometry: <sphereGeometry args={[0.4, 32, 24]} />,
    },
    // cryo: compact box module on the outer rim
    {
      position: [1.5, -0.18, 0],
      explodeDir: [1, -0.3, 0],
      color: METAL.dark,
      metalness: 0.6,
      roughness: 0.5,
      geometry: <boxGeometry args={[0.4, 0.34, 0.5]} />,
    },
    // control: paired box module on the opposite rim
    {
      position: [-1.5, -0.18, 0],
      explodeDir: [-1, -0.3, 0],
      color: METAL.dark,
      metalness: 0.6,
      roughness: 0.5,
      geometry: <boxGeometry args={[0.4, 0.34, 0.5]} />,
    },
  ],
}

export function EmCoils({ patent }: Props) {
  const slots = SLOTS_BY_PATENT[patent.id] ?? SLOTS_BY_PATENT['US20170025935A1']

  return (
    <group>
      {patent.parts.map((part, i) => {
        const slot = slots[Math.min(i, slots.length - 1)]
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
