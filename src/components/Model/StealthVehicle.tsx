import * as THREE from 'three';
import type { Patent } from '../../data/patents';
import type { Slot } from './GenericCraft';
import { SelectablePart } from './SelectablePart';
import { partProps } from '../../lib/model';
import { METAL } from '../../lib/theme';

/**
 * stealth-vehicle (US5250950 — Lockheed F-117 faceted low-observable airframe).
 *
 * Fedele alle figure: TUTTO sfaccettato (flatShading ovunque), niente curve,
 * colori scuri near-black (METAL.dark/darker), edge alignment con bordi
 * rettilinei e paralleli. Silhouette: corpo orizzontale affusolato (asse di
 * volo +X) con muso a cuneo, ali a delta integrate, ugelli piatti posteriori,
 * prese d'aria rettangolari schermate sul dorso. L'accento lo applica
 * SelectablePart su hover/selezione. Mirror esatto del pattern di GenericCraft.
 *
 * faceted-body  → fusoliera a faccette: cono a poche facce (radialSegments=4)
 *                 allungato sull'asse X = cuneo sfaccettato muso→coda.
 * ram-coating   → "guscio" diamante sfaccettato (octahedron schiacciato) che
 *                 riveste il dorso del corpo, leggermente piu' largo.
 * shielded-intakes → presa d'aria piatta rettangolare schermata sul dorso
 *                 anteriore (box schiacciato inclinato).
 * low-sig-nozzles → ugello a slot rettangolare schiacciato in coda (box
 *                 height<<width, fessura orizzontale a bassa segnatura).
 * aligned-edges → ali a delta: prisma triangolare piatto e largo con bordi
 *                 rettilinei allineati (cono radialSegments=3 schiacciato su Y).
 */

// Profilo a cuneo del muso/corpo: latheGeometry a poche sezioni → faccette nette.
const NOSE_PROFILE: THREE.Vector2[] = [
  new THREE.Vector2(0.0, 0.0),
  new THREE.Vector2(0.34, 0.18),
  new THREE.Vector2(0.42, 0.55),
  new THREE.Vector2(0.22, 0.95),
  new THREE.Vector2(0.0, 1.05),
];

const SLOTS: Slot[] = [
  // 1 · faceted-body — fusoliera a cuneo sfaccettato, lungo l'asse di volo X.
  {
    geometry: <coneGeometry args={[0.62, 2.7, 4, 1]} />,
    position: [0, -0.05, 0],
    rotation: [0, Math.PI / 4, Math.PI / 2],
    scale: [1, 1, 0.62],
    explodeDir: [0, -0.9, 0],
    color: METAL.darker,
    metalness: 0.55,
    roughness: 0.8,
    flatShading: true,
  },
  // 2 · ram-coating — guscio diamante sfaccettato sul dorso (skin RAM scura).
  {
    geometry: <latheGeometry args={[NOSE_PROFILE, 4]} />,
    position: [-0.15, 0.12, 0],
    rotation: [0, Math.PI / 4, -Math.PI / 2],
    scale: [0.5, 1.55, 0.78],
    explodeDir: [0, 1.05, 0],
    color: METAL.dark,
    metalness: 0.35,
    roughness: 0.92,
    flatShading: true,
  },
  // 3 · shielded-intakes — presa d'aria piatta rettangolare schermata sul dorso.
  {
    geometry: <boxGeometry args={[0.55, 0.12, 0.7]} />,
    position: [0.55, 0.34, 0],
    rotation: [0, 0, -0.32],
    explodeDir: [0.4, 1.0, 0],
    color: METAL.darker,
    metalness: 0.6,
    roughness: 0.78,
    flatShading: true,
  },
  // 4 · low-sig-nozzles — ugello a slot rettangolare schiacciato in coda.
  {
    geometry: <boxGeometry args={[0.22, 0.16, 1.05]} />,
    position: [-1.32, -0.04, 0],
    explodeDir: [-1.2, 0, 0],
    color: METAL.dark,
    metalness: 0.7,
    roughness: 0.6,
    flatShading: true,
  },
  // 5 · aligned-edges — ali a delta piatte, bordi rettilinei allineati.
  {
    geometry: <coneGeometry args={[1.55, 1.0, 3, 1]} />,
    position: [-0.2, -0.18, 0],
    rotation: [Math.PI / 2, Math.PI / 2, 0],
    scale: [1, 1, 0.1],
    explodeDir: [0, -1.0, 0],
    color: METAL.mid,
    metalness: 0.6,
    roughness: 0.72,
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
          >
            {slot.geometry}
          </SelectablePart>
        );
      })}
    </group>
  );
}
