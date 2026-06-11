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
 * Dumbbell profile for US20210309394A1 (lathe along local Y, then laid along X):
 * a thin boom with two blocky end masses. The patent figures show a MECHANICAL
 * apparatus (hub + two extendable masses on a single axis), not a coil reactor;
 * see patent-figure-specs.json "faithfulNotes" for that patent.
 */
const DUMBBELL_PROFILE: THREE.Vector2[] = [
  new THREE.Vector2(0.0, -1.68),
  new THREE.Vector2(0.24, -1.68),
  new THREE.Vector2(0.24, -1.2),
  new THREE.Vector2(0.045, -1.08),
  new THREE.Vector2(0.045, 1.08),
  new THREE.Vector2(0.24, 1.2),
  new THREE.Vector2(0.24, 1.68),
  new THREE.Vector2(0.0, 1.68),
]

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
    // coils: concentric flat tori near the equatorial plane (largest of a set);
    // in azione: pulsazione (avvolgimenti eccitati a RF)
    {
      position: [0, 0, 0],
      rotation: [Math.PI / 2, 0, 0],
      explodeDir: [0, 0.7, 0],
      color: METAL.light,
      metalness: 0.9,
      roughness: 0.2,
      geometry: <torusGeometry args={[1.05, 0.05, 12, 64]} />,
      motion: { pulse: { amp: 0.4, period: 2.2 } },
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
    // gas: translucent emissive ellipsoid suspended at the core (SF6 a ~20 bar);
    // ghost -> visibile in exploded view e selezionabile da hotspot/pannello
    {
      position: [0, 0.12, 0],
      explodeDir: [0, 1, 0],
      color: METAL.glass,
      emissive: ACCENT,
      metalness: 0.1,
      roughness: 0.3,
      ghost: 0.5,
      geometry: <latheGeometry args={[GAS_LENS, 48]} />,
      motion: { pulse: { amp: 0.2, period: 2.6 } },
    },
    // hv: signature acute needle spike on the top pole + small root box;
    // in azione: la punta carica pulsa (stress elettrostatico)
    {
      position: [0, 0.95, 0],
      explodeDir: [0, 1, 0],
      color: METAL.mid,
      emissive: ACCENT_2,
      metalness: 0.85,
      roughness: 0.3,
      geometry: <coneGeometry args={[0.07, 1.1, 24]} />,
      motion: { pulse: { amp: 0.35, period: 2.6 } },
    },
  ],

  // ---- US20210309394A1 "Anti-gravity drive": apparato MECCANICO a manubrio --
  // Fedele alle figure (FIG.7-9): hub centrale con puleggia/cuscinetto e
  // avvolgitori, masse propellabili simmetriche alle estremita' di un unico
  // asse orizzontale, assorbitore di forze in coda. Nessun reattore a bobine.
  US20210309394A1: [
    // thrust-ring -> puleggia / corona di cuscinetto del payload assembly
    // (anello coassiale al boom, attorno al quale passano i cavi)
    {
      position: [0.52, 0, 0],
      rotation: [0, Math.PI / 2, 0],
      explodeDir: [0, 1, 0],
      color: METAL.light,
      metalness: 0.9,
      roughness: 0.22,
      geometry: <torusGeometry args={[0.4, 0.07, 14, 48]} />,
    },
    // sc-coils -> gruppo avvolgitore (reel): rocchetto cilindrico flangiato
    {
      position: [-0.58, 0, 0],
      rotation: [0, 0, Math.PI / 2],
      explodeDir: [0, -0.9, 0.3],
      color: METAL.mid,
      metalness: 0.84,
      roughness: 0.3,
      geometry: <cylinderGeometry args={[0.2, 0.2, 0.34, 28]} />,
    },
    // field-cavity -> housing/hub centrale del payload assembly
    {
      position: [0, 0, 0],
      rotation: [0, 0, Math.PI / 2],
      explodeDir: [0, 0, -1.1],
      color: METAL.base,
      metalness: 0.75,
      roughness: 0.32,
      geometry: <cylinderGeometry args={[0.3, 0.3, 0.78, 32]} />,
    },
    // cryo -> tail force absorber: modulo tronco-conico in coda
    {
      position: [-0.97, 0, 0],
      rotation: [0, 0, Math.PI / 2],
      explodeDir: [-1.2, 0, 0],
      color: METAL.dark,
      metalness: 0.62,
      roughness: 0.45,
      geometry: <cylinderGeometry args={[0.13, 0.22, 0.4, 24]} />,
    },
    // control -> mass directing mechanism: boom sottile con le due masse
    // propellabili alle estremita' (lathe a manubrio, steso lungo X);
    // in azione: estensione/ritrazione telescopica delle masse (LA
    // rivendicazione del brevetto, FIG.7-8)
    {
      position: [0, 0, 0],
      rotation: [0, 0, Math.PI / 2],
      explodeDir: [0, 1.1, 0],
      color: METAL.mid,
      metalness: 0.82,
      roughness: 0.3,
      geometry: <latheGeometry args={[DUMBBELL_PROFILE, 32]} />,
      motion: { stretch: { min: 0.6, period: 6 } },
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
            ghost={slot.ghost}
            motion={slot.motion}
          >
            {slot.geometry}
          </SelectablePart>
        )
      })}
    </group>
  )
}
