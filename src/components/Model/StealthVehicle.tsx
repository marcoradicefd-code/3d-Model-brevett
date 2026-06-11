import * as THREE from 'three';
import type { Patent } from '../../data/patents';
import type { Slot } from './GenericCraft';
import { SelectablePart } from './SelectablePart';
import { partProps } from '../../lib/model';
import { METAL } from '../../lib/theme';

/**
 * stealth-vehicle (US5250950 — Lockheed F-117 faceted low-observable airframe).
 *
 * Fedele alle figure e alle faithfulNotes: TUTTO sfaccettato (flatShading,
 * nessuna curva), planform alignment (i bordi condividono pochi angoli
 * paralleli), prese d'aria schermate, ugelli a fessura piatta, skin RAM scura.
 *
 * Il corpo nasce da UN planform a freccia con trailing edge a W (firma F-117
 * vista dall'alto) estruso con bevel largo: il bevel genera i fianchi
 * inclinati (chines) che danno la sezione piramidale schiacciata.
 *
 * faceted-body  → fusoliera/ala blended: extrude del planform con chines.
 * ram-coating   → gobba dorsale sfaccettata (canopy + rivestimento RAM near-black).
 * shielded-intakes → presa piatta con labbro inclinato sul dorso del muso.
 * low-sig-nozzles → fessura larga e piattissima sul dorso di coda.
 * aligned-edges → cornice perimetrale sottile che materializza i bordi
 *                 allineati (leading/trailing edge a angoli condivisi).
 */

// Planform a freccia (X avanti, Y semiapertura). Trailing edge a W.
const PLANFORM_POINTS: [number, number][] = [
  [1.95, 0],
  [-0.55, 1.45],
  [-1.0, 1.0],
  [-0.66, 0.5],
  [-1.35, 0],
  [-0.66, -0.5],
  [-1.0, -1.0],
  [-0.55, -1.45],
];
const planformShape = new THREE.Shape(
  PLANFORM_POINTS.map(([x, y]) => new THREE.Vector2(x, y)),
);

// Bevel largo a 1 segmento = fianchi piani inclinati (chines), niente curve.
const BODY_EXTRUDE: THREE.ExtrudeGeometryOptions = {
  depth: 0.14,
  bevelEnabled: true,
  bevelThickness: 0.15,
  bevelSize: 0.24,
  bevelSegments: 1,
  steps: 1,
};

// Versione compatta dello stesso planform per la gobba dorsale (canopy RAM):
// stessa famiglia di angoli, scala ridotta -> planform alignment anche qui.
const HUMP_EXTRUDE: THREE.ExtrudeGeometryOptions = {
  depth: 0.1,
  bevelEnabled: true,
  bevelThickness: 0.16,
  bevelSize: 0.2,
  bevelSegments: 1,
  steps: 1,
};

const SLOTS: Slot[] = [
  // 1 · faceted-body — ala/fusoliera blended a faccette: planform esteso con
  //     chines dal bevel. L'extrude avviene lungo Z: ruotato piatto (Z->Y).
  {
    geometry: <extrudeGeometry args={[planformShape, BODY_EXTRUDE]} />,
    rotation: [-Math.PI / 2, 0, 0],
    position: [0, -0.07, 0],
    explodeDir: [0, -0.9, 0],
    color: METAL.dark,
    metalness: 0.55,
    roughness: 0.75,
    flatShading: true,
  },
  // 2 · ram-coating — gobba dorsale sfaccettata (canopy + skin RAM near-black,
  //     roughness altissima: assorbe, non riflette).
  {
    geometry: <extrudeGeometry args={[planformShape, HUMP_EXTRUDE]} />,
    rotation: [-Math.PI / 2, 0, 0],
    scale: [0.42, 1.4, 0.34],
    position: [0.42, 0.16, 0],
    explodeDir: [0, 1.05, 0],
    color: METAL.darker,
    metalness: 0.2,
    roughness: 0.95,
    flatShading: true,
  },
  // 3 · shielded-intakes — presa d'aria piatta con labbro inclinato che
  //     scherma le pale del compressore, sul dorso del muso.
  {
    geometry: <boxGeometry args={[0.42, 0.09, 0.8]} />,
    position: [1.0, 0.14, 0],
    rotation: [0, 0, -0.16],
    explodeDir: [0.5, 1.0, 0],
    color: METAL.darker,
    metalness: 0.6,
    roughness: 0.8,
    flatShading: true,
  },
  // 4 · low-sig-nozzles — fessura di scarico larga e piattissima (slot 2D)
  //     sul dorso di coda, bordo a pettine evocato dallo spessore minimo.
  {
    geometry: <boxGeometry args={[0.46, 0.05, 1.0]} />,
    position: [-0.98, 0.12, 0],
    explodeDir: [-1.2, 0.3, 0],
    color: METAL.dark,
    metalness: 0.7,
    roughness: 0.6,
    flatShading: true,
  },
  // 5 · aligned-edges — cornice perimetrale sottile, stessa famiglia di
  //     angoli del planform: materializza l'edge alignment selezionabile.
  {
    geometry: <extrudeGeometry args={[planformShape, BODY_EXTRUDE]} />,
    rotation: [-Math.PI / 2, 0, 0],
    scale: [1.02, 0.16, 1.02],
    position: [0, -0.07, 0],
    explodeDir: [0, 0, 1.3],
    color: METAL.mid,
    metalness: 0.75,
    roughness: 0.45,
    flatShading: true,
  },
];

const SLOTS_BY_PATENT: Record<string, Slot[]> = {
  US5250950: SLOTS,
};

export function StealthVehicle({ patent }: { patent: Patent }) {
  const slots = SLOTS_BY_PATENT[patent.id] ?? SLOTS_BY_PATENT['US5250950'];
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
