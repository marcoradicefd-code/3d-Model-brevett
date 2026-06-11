import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { Select } from '@react-three/postprocessing';
import { useReducedMotion } from 'framer-motion';
import * as THREE from 'three';
import { useAppStore } from '../../store/useAppStore';
import { ACCENT, DAMP, EXPLODE_DISTANCE, METAL } from '../../lib/theme';
import { PartTooltip } from '../UI/PartTooltip';
import { Hotspot } from '../Hotspot/Hotspot';

/**
 * SHARED CONTRACT — every procedural model part wraps its geometry in this.
 *
 * Responsibilities (do not reimplement in model components):
 *  - tags the mesh with userData = { partId, name, description } (used by Hotspots
 *    and camera focus to locate the part);
 *  - hover  -> `cursor: pointer` + reveals the tooltip (no accent emissive:
 *    the accent emissive is reserved for the selected state only);
 *  - click  -> selects/deselects the part in the store;
 *  - selected -> wrapped in <Select> so the Scene's Outline effect draws a thin
 *    accent silhouette (MASTER §8 "highlight selezione");
 *  - when another part is selected, this part dims (opacity) to focus attention;
 *  - exploded view -> animates along `explodeDir`;
 *  - wireframe toggle -> mirrors the store flag;
 *  - "prototipo in azione": applies the declarative `motion` spec (spin/orbit/
 *    pulse/stretch) when the user setting is on AND reduced-motion is off;
 *    orbit/stretch return to rest while a part is selected (camera focus stays
 *    stable), spin keeps the part's center so it can continue;
 *  - drives its own animation under `frameloop="demand"` via invalidate().
 *
 * `ghost` marks field/plasma/gas parts (translucent envelopes from the patent
 * figures): the mesh renders at the given base opacity with no depth-write, no
 * shadows and NO raycast, so it neither steals pointer events from the solid
 * geometry it encloses nor occludes the inner hotspot markers. Ghost parts stay
 * selectable through their numbered hotspot and the DetailPanel parts list.
 *
 * Usage:
 *   <SelectablePart partId="hull" name={p.name} description={p.description}
 *                   position={[0,0,0]} explodeDir={[0,1,0]} color={METAL.base}
 *                   motion={{ spin: { axis: [0, 1, 0], speed: 0.7 } }}>
 *     <cylinderGeometry args={[1, 1, 0.3, 64]} />
 *   </SelectablePart>
 */

/** Animazione dichiarativa "prototipo in azione" di una parte. */
export type PartMotion = {
  /** Rotazione propria: rad/s attorno a un asse LOCALE della mesh. */
  spin?: { axis: [number, number, number]; speed: number };
  /** Rivoluzione attorno all'asse Y del modello (origine scena): rad/s. */
  orbit?: number;
  /** Respiro dell'emissive: da base a base+amp, periodo in secondi. */
  pulse?: { amp: number; period: number };
  /** Telescopico: scala lungo l'asse locale Y da 1 a min, periodo in secondi. */
  stretch?: { min: number; period: number };
};

export type SelectablePartProps = {
  partId: string;
  name: string;
  description: string;
  /** Geometry element(s), e.g. <boxGeometry .../>. */
  children: ReactNode;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number | [number, number, number];
  /** Unit-ish direction the part moves toward in exploded view. */
  explodeDir?: [number, number, number];
  /** 1-based number shown in the part's hotspot marker. */
  index?: number;
  color?: string;
  emissive?: string;
  metalness?: number;
  roughness?: number;
  flatShading?: boolean;
  /** Base opacity for translucent field/plasma parts (see contract notes). */
  ghost?: number;
  /** Animazione "in azione" della parte (vedi PartMotion). */
  motion?: PartMotion;
};

const noRaycast = () => null;

// Scratch objects condivisi (un solo thread: usati e consumati nello stesso frame).
const Y_AXIS = new THREE.Vector3(0, 1, 0);
const _qOrbit = new THREE.Quaternion();
const _qSpin = new THREE.Quaternion();
const _spinAxis = new THREE.Vector3();

/** Normalizza un angolo in [-PI, PI] per il rientro lungo l'arco più corto. */
function normalizeAngle(a: number): number {
  return Math.atan2(Math.sin(a), Math.cos(a));
}

/**
 * Fase iniziale deterministica dal partId: desincronizza le pulsazioni tra
 * le parti senza chiamate impure durante il render.
 */
function phaseFor(id: string): number {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 997;
  return (h / 997) * Math.PI * 2;
}

export function SelectablePart({
  partId,
  name,
  description,
  children,
  position = [0, 0, 0],
  rotation,
  scale,
  explodeDir = [0, 0, 0],
  index = 1,
  color = METAL.base,
  emissive = ACCENT,
  metalness = 0.8,
  roughness = 0.3,
  flatShading = false,
  ghost,
  motion,
}: SelectablePartProps) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const matRef = useRef<THREE.MeshStandardMaterial>(null!);
  const [hovered, setHovered] = useState(false);

  const invalidate = useThree((s) => s.invalidate);
  const selectedPartId = useAppStore((s) => s.selectedPartId);
  const exploded = useAppStore((s) => s.exploded);
  const wireframe = useAppStore((s) => s.wireframe);
  const animating = useAppStore((s) => s.animating);
  const selectPart = useAppStore((s) => s.selectPart);
  const reduced = useReducedMotion() ?? false;

  const isSelected = selectedPartId === partId;
  const anySelected = selectedPartId !== null;
  const dimmed = anySelected && !isSelected;
  const baseOpacity = ghost ?? 1;
  const restEmissive = ghost != null ? 0.35 : 0;

  // Stato del motore di animazione (fase, angoli, scala telescopica).
  const phaseRef = useRef(phaseFor(partId));
  const spinAngleRef = useRef(0);
  const orbitAngleRef = useRef(0);
  const stretchRef = useRef(1);

  const baseQuat = useMemo(
    () =>
      new THREE.Quaternion().setFromEuler(
        new THREE.Euler(rotation?.[0] ?? 0, rotation?.[1] ?? 0, rotation?.[2] ?? 0),
      ),
    [rotation],
  );
  const baseScale = useMemo<[number, number, number]>(() => {
    if (scale == null) return [1, 1, 1];
    if (typeof scale === 'number') return [scale, scale, scale];
    return scale;
  }, [scale]);

  // Cursor feedback for anything clickable.
  useEffect(() => {
    if (!hovered) return;
    document.body.style.cursor = 'pointer';
    return () => {
      document.body.style.cursor = '';
    };
  }, [hovered]);

  // Kick a frame whenever a target value changes (frameloop="demand").
  useEffect(() => {
    invalidate();
  }, [exploded, isSelected, dimmed, hovered, wireframe, animating, reduced, invalidate]);

  useFrame((_, rawDt) => {
    const mesh = meshRef.current;
    const mat = matRef.current;
    if (!mesh || !mat) return;
    const dt = Math.min(rawDt, 0.05);

    // Il motore gira solo se: spec presente, impostazione utente attiva e
    // nessuna richiesta di riduzione del movimento dal sistema.
    const motionActive = motion != null && animating && !reduced;
    // Le animazioni che spostano il baricentro rientrano quando una parte è
    // selezionata: il focus camera punta un bersaglio fermo.
    const structuralActive = motionActive && !anySelected;

    phaseRef.current += dt;
    const t = phaseRef.current;

    // --- Orbit (rivoluzione attorno all'asse Y del modello) ---------------
    if (motion?.orbit != null) {
      if (structuralActive) {
        orbitAngleRef.current += motion.orbit * dt;
      } else {
        orbitAngleRef.current = THREE.MathUtils.damp(
          normalizeAngle(orbitAngleRef.current),
          0,
          DAMP.position,
          dt,
        );
      }
    }
    const orbitAngle = motion?.orbit != null ? orbitAngleRef.current : 0;

    // --- Spin (rotazione propria, il centro non si sposta) ----------------
    if (motion?.spin && motionActive) {
      spinAngleRef.current += motion.spin.speed * dt;
    }

    // --- Stretch (telescopico lungo l'asse locale Y) -----------------------
    if (motion?.stretch) {
      const target = structuralActive
        ? 1 -
          (1 - motion.stretch.min) *
            (0.5 + 0.5 * Math.sin((t * Math.PI * 2) / motion.stretch.period))
        : 1;
      stretchRef.current = THREE.MathUtils.damp(stretchRef.current, target, DAMP.material, dt);
      mesh.scale.set(baseScale[0], baseScale[1] * stretchRef.current, baseScale[2]);
    }

    // --- Posizione: base + exploded, poi ruotata dall'orbit ----------------
    const f = exploded ? EXPLODE_DISTANCE : 0;
    let tx = position[0] + explodeDir[0] * f;
    const ty = position[1] + explodeDir[1] * f;
    let tz = position[2] + explodeDir[2] * f;
    if (orbitAngle !== 0) {
      const cos = Math.cos(orbitAngle);
      const sin = Math.sin(orbitAngle);
      const rx = cos * tx + sin * tz;
      tz = -sin * tx + cos * tz;
      tx = rx;
    }

    mesh.position.x = THREE.MathUtils.damp(mesh.position.x, tx, DAMP.position, dt);
    mesh.position.y = THREE.MathUtils.damp(mesh.position.y, ty, DAMP.position, dt);
    mesh.position.z = THREE.MathUtils.damp(mesh.position.z, tz, DAMP.position, dt);

    // --- Orientamento: orbit (mondo Y) * base * spin (asse locale) ---------
    if (motion?.spin || motion?.orbit != null) {
      _qOrbit.setFromAxisAngle(Y_AXIS, orbitAngle);
      if (motion.spin) {
        _spinAxis
          .set(motion.spin.axis[0], motion.spin.axis[1], motion.spin.axis[2])
          .normalize();
        _qSpin.setFromAxisAngle(_spinAxis, spinAngleRef.current);
      } else {
        _qSpin.identity();
      }
      mesh.quaternion.copy(_qOrbit).multiply(baseQuat).multiply(_qSpin);
    }

    // Accent emissive carries the SELECTION state only (teal = "this is
    // selected"), not diffuse hover styling. Hover feedback is conveyed by the
    // cursor + tooltip instead, so the accent stays meaningful. Il pulse dei
    // campi/plasma respira ATTORNO al livello di riposo, mai sopra la selezione.
    let targetEmissive = isSelected ? 1.1 : restEmissive;
    if (motion?.pulse && motionActive && !isSelected) {
      targetEmissive =
        restEmissive +
        motion.pulse.amp * (0.5 + 0.5 * Math.sin((t * Math.PI * 2) / motion.pulse.period));
    }
    const targetOpacity = dimmed ? Math.min(0.12, baseOpacity) : baseOpacity;
    mat.emissiveIntensity = THREE.MathUtils.damp(
      mat.emissiveIntensity,
      targetEmissive,
      DAMP.material,
      dt,
    );
    mat.opacity = THREE.MathUtils.damp(mat.opacity, targetOpacity, DAMP.material, dt);

    // Keep the material in the (cheaper) opaque pass while it is at rest at full
    // opacity; only enable blending during a dim/undim transition. Ghost parts
    // always blend. Flipping the flag imperatively (vs. a declarative
    // `transparent={dimmed}`) avoids a one-frame opaque pop mid-fade and only
    // recompiles on the few state changes.
    const needsBlend = baseOpacity < 1 || targetOpacity < 1 || mat.opacity < 0.999;
    if (mat.transparent !== needsBlend) {
      mat.transparent = needsBlend;
      mat.needsUpdate = true;
    }

    const settled =
      !motionActive &&
      Math.abs(mesh.position.x - tx) < 1e-3 &&
      Math.abs(mesh.position.y - ty) < 1e-3 &&
      Math.abs(mesh.position.z - tz) < 1e-3 &&
      Math.abs(mat.emissiveIntensity - targetEmissive) < 2e-3 &&
      Math.abs(mat.opacity - targetOpacity) < 2e-3 &&
      Math.abs(normalizeAngle(orbitAngleRef.current)) < 1e-3 &&
      Math.abs(stretchRef.current - 1) < 1e-3;
    if (!settled) invalidate();
  });

  return (
    <Select enabled={isSelected}>
      <mesh
        ref={meshRef}
        position={position}
        rotation={rotation}
        scale={scale}
        castShadow={ghost == null}
        receiveShadow={ghost == null}
        raycast={ghost != null ? noRaycast : undefined}
        userData={{ partId, name, description }}
        onClick={(e) => {
          e.stopPropagation();
          selectPart(isSelected ? null : partId);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
        }}
        onPointerOut={() => setHovered(false)}
      >
        {children}
        <meshStandardMaterial
          ref={matRef}
          color={color}
          emissive={emissive}
          emissiveIntensity={restEmissive}
          metalness={metalness}
          roughness={roughness}
          flatShading={flatShading}
          wireframe={wireframe}
          opacity={baseOpacity}
          transparent={baseOpacity < 1}
          depthWrite={ghost == null}
          envMapIntensity={1.15}
        />
        {(hovered || !dimmed) && (
          <Html center distanceFactor={10} zIndexRange={[40, 0]} occlude>
            <div className="relative grid place-items-center">
              <Hotspot
                number={index}
                selected={isSelected}
                dimmed={dimmed}
                onSelect={() => selectPart(isSelected ? null : partId)}
              />
              <div
                className={[
                  'pointer-events-none absolute bottom-full transition-opacity duration-150',
                  hovered ? 'opacity-100' : 'opacity-0',
                ].join(' ')}
                aria-hidden={!hovered}
              >
                <PartTooltip label={name} />
              </div>
            </div>
          </Html>
        )}
      </mesh>
    </Select>
  );
}
