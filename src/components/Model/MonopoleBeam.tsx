import * as THREE from 'three';
import type { Patent } from '../../data/patents';
import type { Slot } from './GenericCraft';
import { SelectablePart } from './SelectablePart';
import { partProps } from '../../lib/model';
import { ACCENT, METAL } from '../../lib/theme';

/**
 * monopole-beam · US5929732 — "Apparatus for amplifying a magnetic beam".
 *
 * FORMA FEDELE alla figura del brevetto (NON un cono di Pais / TR-3B):
 * croce 3D ortogonale di magneti cilindrici tozzi e FORATI attorno a un
 * centro comune, con un gap centrale (alignment path) da cui esce un fascio
 * sproporzionatamente lungo lungo l'asse X.
 *
 *  - emitter   → magnete cilindrico non opposto (rif.10) lungo +X, arretrato,
 *                col polo affacciato verso il centro; cilindro tozzo forato.
 *  - coil-array→ solenoide/bobine (rif.60/80) avvolte attorno all'emettitore:
 *                pila di tori ravvicinati (effetto elica) lungo l'asse X.
 *  - focuser   → assieme di focalizzazione (rif.45): le due coppie ortogonali
 *                Y/Z che circondano il path — anello (toro) nel piano YZ con
 *                quattro poli, reso come toro tozzo che incornicia il centro.
 *  - aperture  → alignment path + fascio emergente: cono luminoso sottile e
 *                lungo lungo +X (elemento iconico, emissivo ACCENT).
 *  - power     → generatore AC / capacitore (rif.85/65) esterno, scatola sotto.
 */

// Profilo lathe per il magnete cilindrico tozzo con FORO assiale passante
// (rif.50). Asse del lathe = Y locale; ruotato a giacere lungo X dallo Slot.
const HOLE = 0.12;
const R = 0.5;
const H = 0.36;
const emitterProfile: THREE.Vector2[] = [
  new THREE.Vector2(HOLE, -H),
  new THREE.Vector2(R, -H),
  new THREE.Vector2(R, H),
  new THREE.Vector2(HOLE, H),
  new THREE.Vector2(HOLE, -H),
];

// Croce di focalizzazione (rif.45): le due coppie ortogonali di magneti sugli
// assi Y/Z rese come UNA croce estrusa nel piano YZ, con il FORO circolare
// centrale = alignment path da cui esce il fascio. Fedele alla "croce 3D"
// delle figure (un solo mesh per rispettare il contratto una-parte-un-mesh).
const ARM_W = 0.16; // semi-larghezza del braccio
const ARM_L = 0.78; // estensione del braccio dal centro
const crossShape = new THREE.Shape([
  new THREE.Vector2(ARM_W, ARM_W),
  new THREE.Vector2(ARM_W, ARM_L),
  new THREE.Vector2(-ARM_W, ARM_L),
  new THREE.Vector2(-ARM_W, ARM_W),
  new THREE.Vector2(-ARM_L, ARM_W),
  new THREE.Vector2(-ARM_L, -ARM_W),
  new THREE.Vector2(-ARM_W, -ARM_W),
  new THREE.Vector2(-ARM_W, -ARM_L),
  new THREE.Vector2(ARM_W, -ARM_L),
  new THREE.Vector2(ARM_W, -ARM_W),
  new THREE.Vector2(ARM_L, -ARM_W),
  new THREE.Vector2(ARM_L, ARM_W),
]);
const crossHole = new THREE.Path();
crossHole.absarc(0, 0, 0.13, 0, Math.PI * 2, true);
crossShape.holes.push(crossHole);

const CROSS_EXTRUDE: THREE.ExtrudeGeometryOptions = {
  depth: 0.34,
  bevelEnabled: true,
  bevelThickness: 0.03,
  bevelSize: 0.03,
  bevelSegments: 1,
  steps: 1,
};

const SLOTS: Slot[] = [
  // 1 · emitter — magnete cilindrico forato lungo l'asse X (alignment axis),
  // arretrato a -X rispetto al centro, polo affacciato verso il path.
  {
    geometry: <latheGeometry args={[emitterProfile, 48]} />,
    rotation: [0, 0, Math.PI / 2],
    position: [-0.95, 0, 0],
    explodeDir: [-1.1, 0, 0],
    color: METAL.base,
    metalness: 0.88,
    roughness: 0.3,
  },
  // 2 · coil-array — solenoide elicoidale attorno all'emettitore: pila di tori
  // ravvicinati lungo l'asse X (un solo mesh, forma evocativa "a fasce").
  // In azione: pulsazione (bobina alimentata in AC).
  {
    geometry: <torusGeometry args={[0.56, 0.07, 16, 48]} />,
    rotation: [0, Math.PI / 2, 0],
    position: [-0.95, 0, 0],
    explodeDir: [0, 1.0, 0],
    color: METAL.light,
    metalness: 0.92,
    roughness: 0.22,
    motion: { pulse: { amp: 0.35, period: 2 } },
  },
  // 3 · focuser — assieme di focalizzazione (rif.45): croce ortogonale Y/Z
  // di magneti con FORO centrale (alignment path), estrusa lungo X.
  {
    geometry: <extrudeGeometry args={[crossShape, CROSS_EXTRUDE]} />,
    rotation: [0, Math.PI / 2, 0],
    position: [-0.02, 0, 0],
    explodeDir: [0, 0, 1.0],
    color: METAL.mid,
    metalness: 0.86,
    roughness: 0.3,
    flatShading: true,
  },
  // 4 · aperture — alignment path + fascio emergente: cono TRANSLUCIDO,
  // sottile e sproporzionatamente lungo, che esce dal centro lungo +X
  // (asimmetria iconica del brevetto: "5-7 piedi" di fascio).
  {
    geometry: <coneGeometry args={[0.13, 2.3, 24, 1, true]} />,
    rotation: [0, 0, -Math.PI / 2],
    position: [1.32, 0, 0],
    explodeDir: [1.4, 0, 0],
    color: METAL.glass,
    emissive: ACCENT,
    metalness: 0.05,
    roughness: 0.4,
    ghost: 0.45,
    motion: { pulse: { amp: 0.3, period: 1.8 } },
  },
  // 5 · power — generatore AC / capacitore esterno, scatola sotto il corpo.
  {
    geometry: <boxGeometry args={[0.6, 0.6, 0.7]} />,
    position: [-0.2, -0.95, 0],
    explodeDir: [0, -1.2, 0],
    color: METAL.darker,
    metalness: 0.7,
    roughness: 0.42,
  },
];

const SLOTS_BY_PATENT: Record<string, Slot[]> = {
  US5929732: SLOTS,
};

export function MonopoleBeam({ patent }: { patent: Patent }) {
  const slots = SLOTS_BY_PATENT[patent.id] ?? SLOTS_BY_PATENT['US5929732'];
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
