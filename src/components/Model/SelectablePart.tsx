import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Html } from '@react-three/drei';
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
 *  - when another part is selected, this part dims (opacity) to focus attention;
 *  - exploded view -> animates along `explodeDir`;
 *  - wireframe toggle -> mirrors the store flag;
 *  - drives its own animation under `frameloop="demand"` via invalidate().
 *
 * Usage:
 *   <SelectablePart partId="hull" name={p.name} description={p.description}
 *                   position={[0,0,0]} explodeDir={[0,1,0]} color={METAL.base}>
 *     <cylinderGeometry args={[1, 1, 0.3, 64]} />
 *   </SelectablePart>
 */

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
};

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
}: SelectablePartProps) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const matRef = useRef<THREE.MeshStandardMaterial>(null!);
  const [hovered, setHovered] = useState(false);

  const invalidate = useThree((s) => s.invalidate);
  const selectedPartId = useAppStore((s) => s.selectedPartId);
  const exploded = useAppStore((s) => s.exploded);
  const wireframe = useAppStore((s) => s.wireframe);
  const selectPart = useAppStore((s) => s.selectPart);

  const isSelected = selectedPartId === partId;
  const anySelected = selectedPartId !== null;
  const dimmed = anySelected && !isSelected;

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
  }, [exploded, isSelected, dimmed, hovered, wireframe, invalidate]);

  useFrame((_, rawDt) => {
    const mesh = meshRef.current;
    const mat = matRef.current;
    if (!mesh || !mat) return;
    const dt = Math.min(rawDt, 0.05);

    const f = exploded ? EXPLODE_DISTANCE : 0;
    const tx = position[0] + explodeDir[0] * f;
    const ty = position[1] + explodeDir[1] * f;
    const tz = position[2] + explodeDir[2] * f;

    mesh.position.x = THREE.MathUtils.damp(mesh.position.x, tx, DAMP.position, dt);
    mesh.position.y = THREE.MathUtils.damp(mesh.position.y, ty, DAMP.position, dt);
    mesh.position.z = THREE.MathUtils.damp(mesh.position.z, tz, DAMP.position, dt);

    // Accent emissive carries the SELECTION state only (teal = "this is
    // selected"), not diffuse hover styling. Hover feedback is conveyed by the
    // cursor + tooltip instead, so the accent stays meaningful.
    const targetEmissive = isSelected ? 1.1 : 0;
    const targetOpacity = dimmed ? 0.16 : 1;
    mat.emissiveIntensity = THREE.MathUtils.damp(
      mat.emissiveIntensity,
      targetEmissive,
      DAMP.material,
      dt,
    );
    mat.opacity = THREE.MathUtils.damp(mat.opacity, targetOpacity, DAMP.material, dt);

    // Keep the material in the (cheaper) opaque pass while it is at rest at full
    // opacity; only enable blending during a dim/undim transition. Flipping the
    // flag imperatively (vs. a declarative `transparent={dimmed}`) avoids a
    // one-frame opaque pop mid-fade and only recompiles on the few state changes.
    const needsBlend = targetOpacity < 1 || mat.opacity < 0.999;
    if (mat.transparent !== needsBlend) {
      mat.transparent = needsBlend;
      mat.needsUpdate = true;
    }

    const settled =
      Math.abs(mesh.position.x - tx) < 1e-3 &&
      Math.abs(mesh.position.y - ty) < 1e-3 &&
      Math.abs(mesh.position.z - tz) < 1e-3 &&
      Math.abs(mat.emissiveIntensity - targetEmissive) < 2e-3 &&
      Math.abs(mat.opacity - targetOpacity) < 2e-3;
    if (!settled) invalidate();
  });

  return (
    <mesh
      ref={meshRef}
      position={position}
      rotation={rotation}
      scale={scale}
      castShadow
      receiveShadow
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
        emissiveIntensity={0}
        metalness={metalness}
        roughness={roughness}
        flatShading={flatShading}
        wireframe={wireframe}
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
  );
}
