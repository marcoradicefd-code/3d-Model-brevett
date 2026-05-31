import * as THREE from 'three';
import type { Patent } from '../../data/patents';
import type { Slot } from './GenericCraft';
import { SelectablePart } from './SelectablePart';
import { partProps } from '../../lib/model';
import { METAL, ACCENT, ACCENT_2 } from '../../lib/theme';

// --- Triangular (TR-3B style) geometry helpers ---------------------------
// Flat delta planform: a 3-sided cylinder squashed in Y acts as the plate.
// A 3-segment cylinder's first radial vertex points to +X; rotating the part
// by +90 deg about Y swings that vertex to +Z so the nose points forward.
const HULL_NOSE_FIX = Math.PI / 2;

// Lathe profile for a low hemispherical dome (radius r, height h).
function domeProfile(r: number, h: number): THREE.Vector2[] {
  const pts: THREE.Vector2[] = [];
  const steps = 10;
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * (Math.PI / 2);
    pts.push(new THREE.Vector2(Math.cos(t) * r, Math.sin(t) * h));
  }
  return pts;
}

const DOME_PROFILE = domeProfile(0.55, 0.32);

// === Patent US20170313446A1 - Triangular Spacecraft ======================
// Order: hull, vertex-emitters, core-cavity, generator, dome
const TRIANGULAR_SPACECRAFT: Slot[] = [
  // 1. hull - thin equilateral triangular prism (flat plate), nose forward
  {
    position: [0, 0, 0],
    rotation: [0, HULL_NOSE_FIX, 0],
    scale: [1, 1, 1],
    explodeDir: [0, -0.4, 0],
    color: METAL.dark,
    metalness: 0.6,
    roughness: 0.55,
    flatShading: true,
    geometry: <cylinderGeometry args={[1.7, 1.7, 0.42, 3, 1]} />,
  },
  // 2. vertex-emitters - emitter array running along the triangular edges,
  //    evoked by a thin emissive 3-sided ring tracing the hull perimeter,
  //    its corners landing on the three vertices.
  {
    position: [0, -0.16, 0],
    rotation: [0, HULL_NOSE_FIX, 0],
    explodeDir: [0, -0.9, 0],
    color: METAL.light,
    emissive: ACCENT,
    metalness: 0.8,
    roughness: 0.3,
    flatShading: true,
    geometry: <cylinderGeometry args={[1.55, 1.55, 0.12, 3, 1, true]} />,
  },
  // 3. core-cavity - shallow cylindrical cavity / sphere on belly center
  {
    position: [0, -0.32, 0],
    explodeDir: [0, -0.7, 0],
    color: METAL.darker,
    emissive: ACCENT_2,
    metalness: 0.4,
    roughness: 0.7,
    geometry: <sphereGeometry args={[0.46, 24, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />,
  },
  // 4. generator - flat disc / short cylinder in the center of the hull
  {
    position: [0, 0.04, 0],
    explodeDir: [0.9, 0, 0],
    color: METAL.base,
    emissive: ACCENT,
    metalness: 0.85,
    roughness: 0.25,
    geometry: <cylinderGeometry args={[0.5, 0.5, 0.16, 32]} />,
  },
  // 5. dome - low hemispherical dome on top center
  {
    position: [0, 0.21, 0],
    explodeDir: [0, 0.9, 0],
    color: METAL.glass,
    metalness: 0.3,
    roughness: 0.15,
    geometry: <latheGeometry args={[DOME_PROFILE, 32]} />,
  },
];

// === Patent US20060145019A1 - Triangular Spacecraft (St. Clair) ==========
// Order (matches dataset): hull, corner-electrodes, top-dome, central-ring, hv-supply
const DIPOLE_SPACECRAFT: Slot[] = [
  // 1. hull - thin equilateral triangular plate, delta planform, nose forward
  {
    position: [0, 0, 0],
    rotation: [0, HULL_NOSE_FIX, 0],
    explodeDir: [0, 0.3, 0],
    color: METAL.dark,
    metalness: 0.6,
    roughness: 0.55,
    flatShading: true,
    geometry: <cylinderGeometry args={[1.7, 1.7, 0.4, 3, 1]} />,
  },
  // 2. corner-electrodes - the three sharp VERTICAL charged edges at the
  //    corners, evoked by a tall open 3-sided prism whose three vertical
  //    edges land exactly on the triangle vertices (copper plates meeting).
  {
    position: [0, 0, 0],
    rotation: [0, HULL_NOSE_FIX, 0],
    explodeDir: [0, 0.5, 0],
    color: METAL.light,
    emissive: ACCENT,
    metalness: 0.9,
    roughness: 0.2,
    flatShading: true,
    geometry: <cylinderGeometry args={[1.7, 1.7, 0.62, 3, 1, true]} />,
  },
  // 3. top-dome - hemispherical dome on the top center of the plate
  {
    position: [0, 0.2, 0],
    explodeDir: [0, 0.9, 0],
    color: METAL.glass,
    metalness: 0.3,
    roughness: 0.15,
    geometry: <latheGeometry args={[DOME_PROFILE, 32]} />,
  },
  // 4. central-ring - flat torus lying flat on the belly, concentric
  {
    position: [0, -0.26, 0],
    rotation: [Math.PI / 2, 0, 0],
    explodeDir: [0, -0.7, 0],
    color: METAL.base,
    emissive: ACCENT_2,
    metalness: 0.8,
    roughness: 0.3,
    geometry: <torusGeometry args={[0.55, 0.1, 16, 48]} />,
  },
  // 5. hv-supply - small box under the plate (HV electrostatic generator)
  {
    position: [0, -0.42, 0],
    explodeDir: [0, -1, 0],
    color: METAL.darker,
    metalness: 0.55,
    roughness: 0.6,
    flatShading: true,
    geometry: <boxGeometry args={[0.5, 0.28, 0.5]} />,
  },
];

const SLOTS_BY_PATENT: Record<string, Slot[]> = {
  US20170313446A1: TRIANGULAR_SPACECRAFT,
  US20060145019A1: DIPOLE_SPACECRAFT,
};

export function TriangleCraft({ patent }: { patent: Patent }) {
  const slots = SLOTS_BY_PATENT[patent.id] ?? SLOTS_BY_PATENT['US20170313446A1'];
  return (
    <group>
      {patent.parts.map((part, i) => {
        const slot = slots[Math.min(i, slots.length - 1)];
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
