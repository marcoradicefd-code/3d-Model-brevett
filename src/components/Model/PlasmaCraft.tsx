import * as THREE from 'three';
import type { Patent } from '../../data/patents';
import type { Slot } from './GenericCraft';
import { SelectablePart } from './SelectablePart';
import { partProps } from '../../lib/model';
import { ACCENT, ACCENT_2, METAL } from '../../lib/theme';

/**
 * PlasmaCraft — US20060102795A1 (Gochnour) "fusion plasma propulsion aircraft".
 *
 * Silhouette dalle figure (patent-figure-specs.json, silhouette="lens"):
 *   UFO/flying saucer LENTICOLARE classico — corpo a lente assialsimmetrico
 *   (due calotte emisferiche unite, top + bottom hull) molto piu' largo che alto
 *   (diametro:altezza ~3-4:1), pianta circolare; anello equatoriale di pale che
 *   sporge radialmente lungo tutto il perimetro; sul tetto svetta un
 *   cono/piramide centrale sormontato da un elettrodo a sfera.
 *
 * Le 5 parti (ordine dataset: plasma-chamber, electrodes, injectors,
 * field-shield, nozzle):
 *   1. plasma-chamber -> volume lenticolare interno + albero centrale (lathe)
 *   2. electrodes     -> cono/piramide centrale sul tetto + sfera all'apice
 *   3. injectors      -> colonne/cannoni al plasma radiali (corona di cilindretti)
 *   4. field-shield   -> scafo lenticolare esterno + campo magnetico equatoriale
 *   5. nozzle         -> anello anulare di pale che cinge l'equatore (~32 pale)
 */

// Profilo lenticolare interno (camera): lente schiacciata, ~3.5:1.
const CHAMBER_PROFILE: THREE.Vector2[] = [
  new THREE.Vector2(0.0, 0.34),
  new THREE.Vector2(0.4, 0.31),
  new THREE.Vector2(0.78, 0.24),
  new THREE.Vector2(1.05, 0.14),
  new THREE.Vector2(1.2, 0.0),
  new THREE.Vector2(1.05, -0.14),
  new THREE.Vector2(0.78, -0.24),
  new THREE.Vector2(0.4, -0.31),
  new THREE.Vector2(0.0, -0.34),
];

// Profilo lenticolare esterno (scafo ferromagnetico): leggermente piu' ampio.
const HULL_PROFILE: THREE.Vector2[] = [
  new THREE.Vector2(0.0, 0.46),
  new THREE.Vector2(0.45, 0.42),
  new THREE.Vector2(0.9, 0.33),
  new THREE.Vector2(1.25, 0.18),
  new THREE.Vector2(1.5, 0.0),
  new THREE.Vector2(1.25, -0.18),
  new THREE.Vector2(0.9, -0.33),
  new THREE.Vector2(0.45, -0.42),
  new THREE.Vector2(0.0, -0.46),
];

const SLOTS_BY_PATENT: Record<string, Slot[]> = {
  US20060102795A1: [
    // 1 — plasma-chamber: volume lenticolare interno (camera a lente).
    // Ghost emissivo: il plasma brilla attraverso lo scafo translucido,
    // come nelle sezioni delle figure.
    {
      geometry: <latheGeometry args={[CHAMBER_PROFILE, 72]} />,
      position: [0, 0, 0],
      explodeDir: [0, -1, 0],
      color: METAL.glass,
      emissive: ACCENT_2,
      metalness: 0.1,
      roughness: 0.35,
      ghost: 0.75,
      motion: { pulse: { amp: 0.22, period: 2.4 } },
    },
    // 2 — electrodes: cono/piramide centrale sul tetto + sfera all'apice.
    {
      geometry: <coneGeometry args={[0.34, 0.7, 6]} />,
      position: [0, 0.62, 0],
      explodeDir: [0, 1.3, 0],
      color: METAL.mid,
      metalness: 0.9,
      roughness: 0.24,
    },
    // 3 — injectors: corona di cannoni al plasma radiali sul tetto.
    //     In azione: la corona sfaccettata controruota (iniezione radiale).
    {
      geometry: <torusGeometry args={[0.62, 0.07, 6, 24]} />,
      rotation: [Math.PI / 2, 0, 0],
      position: [0, 0.36, 0],
      explodeDir: [0, 0.9, 0],
      color: METAL.base,
      metalness: 0.82,
      roughness: 0.34,
      flatShading: true,
      motion: { spin: { axis: [0, 0, 1], speed: -0.45 } },
    },
    // 4 — field-shield: scafo lenticolare ferromagnetico esterno (doppia
    // calotta) reso in CUTAWAY translucido, fedele alle viste in sezione:
    // lascia vedere la camera al plasma che brilla all'interno.
    {
      geometry: <latheGeometry args={[HULL_PROFILE, 80]} />,
      position: [0, 0, 0],
      explodeDir: [0, 0.4, 0],
      color: METAL.light,
      emissive: ACCENT_2,
      metalness: 0.3,
      roughness: 0.25,
      ghost: 0.4,
      motion: { pulse: { amp: 0.1, period: 3.6 } },
    },
    // 5 — nozzle: anello equatoriale di pale (~32 nelle figure), reso come
    // toro SFACCETTATO a segmenti netti che suggerisce le pale discrete.
    // In azione: l'anello di pale ruota (vortici orientati dal ring).
    {
      geometry: <torusGeometry args={[1.58, 0.13, 4, 32]} />,
      rotation: [Math.PI / 2, 0, 0],
      position: [0, 0, 0],
      explodeDir: [0, -1, 0],
      color: METAL.dark,
      emissive: ACCENT,
      metalness: 0.74,
      roughness: 0.4,
      flatShading: true,
      motion: { spin: { axis: [0, 0, 1], speed: 1.1 } },
    },
  ],
};

export function PlasmaCraft({ patent }: { patent: Patent }) {
  const slots = SLOTS_BY_PATENT[patent.id] ?? SLOTS_BY_PATENT['US20060102795A1'];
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
            ghost={slot.ghost}
            motion={slot.motion}
          >
            {slot.geometry}
          </SelectablePart>
        );
      })}
    </group>
  );
}
