import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  ContactShadows,
  Environment,
  Lightformer,
  OrbitControls,
} from '@react-three/drei';
import {
  Bloom,
  EffectComposer,
  SMAA,
  Vignette,
} from '@react-three/postprocessing';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { getPatent } from '../../data/patents';
import { useAppStore } from '../../store/useAppStore';
import { ACCENT, DAMP } from '../../lib/theme';
import { ModelFactory } from '../Model/ModelFactory';

const DevPerf = import.meta.env.DEV
  ? lazy(() => import('./DevPerf'))
  : null;

const DEFAULT_TARGET = new THREE.Vector3(0, 0, 0);
const DEFAULT_DISTANCE = 5.7;
const FOCUS_DISTANCE = 3.6;

/** Brief scale/opacity intro when a model mounts (drives demand-mode frames). */
function MountReveal({
  children,
  reduced,
}: {
  children: React.ReactNode;
  reduced: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null!);
  const invalidate = useThree((s) => s.invalidate);

  useEffect(() => {
    invalidate();
  }, [invalidate]);

  useFrame((_, rawDt) => {
    const group = groupRef.current;
    if (!group) return;
    if (reduced) {
      group.scale.setScalar(1);
      return;
    }
    const dt = Math.min(rawDt, 0.05);
    const s = THREE.MathUtils.damp(group.scale.x, 1, DAMP.material, dt);
    group.scale.setScalar(s);
    if (Math.abs(s - 1) > 1e-3) invalidate();
  });

  return (
    <group ref={groupRef} scale={reduced ? 1 : 0.9}>
      {children}
    </group>
  );
}

/**
 * Manual camera focus: when a part is selected, eases controls.target to the
 * part center and pulls the camera in to frame it; on deselect / reset it
 * returns to the default target and distance. Self-drives frames in demand mode.
 */
function CameraRig({ reduced }: { reduced: boolean }) {
  const controls = useThree((s) => s.controls) as OrbitControlsImpl | null;
  const camera = useThree((s) => s.camera);
  const scene = useThree((s) => s.scene);
  const invalidate = useThree((s) => s.invalidate);

  const selectedPartId = useAppStore((s) => s.selectedPartId);
  const resetNonce = useAppStore((s) => s.resetNonce);

  const targetPos = useRef(new THREE.Vector3());
  const targetDist = useRef(DEFAULT_DISTANCE);

  useEffect(() => {
    if (selectedPartId) {
      let found: THREE.Object3D | null = null;
      scene.traverse((obj) => {
        if (!found && obj.userData?.partId === selectedPartId) found = obj;
      });
      if (found) {
        new THREE.Box3().setFromObject(found).getCenter(targetPos.current);
        targetDist.current = FOCUS_DISTANCE;
        invalidate();
        return;
      }
    }
    targetPos.current.copy(DEFAULT_TARGET);
    targetDist.current = DEFAULT_DISTANCE;
    invalidate();
  }, [selectedPartId, resetNonce, scene, invalidate]);

  useFrame((_, rawDt) => {
    if (!controls) return;

    const tgt = controls.target as THREE.Vector3;

    // Reduced motion: snap directly to the final framing, no damping.
    if (reduced) {
      tgt.copy(targetPos.current);
      const dir = camera.position.clone().sub(tgt);
      const curDist = dir.length();
      if (curDist > 1e-4) {
        dir.multiplyScalar(targetDist.current / curDist);
        camera.position.copy(tgt).add(dir);
      }
      controls.update();
      return;
    }

    const dt = Math.min(rawDt, 0.05);
    tgt.x = THREE.MathUtils.damp(tgt.x, targetPos.current.x, DAMP.camera, dt);
    tgt.y = THREE.MathUtils.damp(tgt.y, targetPos.current.y, DAMP.camera, dt);
    tgt.z = THREE.MathUtils.damp(tgt.z, targetPos.current.z, DAMP.camera, dt);

    const dir = camera.position.clone().sub(tgt);
    const curDist = dir.length();
    const nextDist = THREE.MathUtils.damp(curDist, targetDist.current, DAMP.camera, dt);
    if (curDist > 1e-4) {
      dir.multiplyScalar(nextDist / curDist);
      camera.position.copy(tgt).add(dir);
    }

    controls.update();

    const settledTarget =
      Math.abs(tgt.x - targetPos.current.x) < 1e-3 &&
      Math.abs(tgt.y - targetPos.current.y) < 1e-3 &&
      Math.abs(tgt.z - targetPos.current.z) < 1e-3;
    const settledDist = Math.abs(nextDist - targetDist.current) < 1e-3;
    if (!settledTarget || !settledDist) invalidate();
  });

  return null;
}

export function Scene() {
  // Reactive: honors a runtime toggle of the OS "reduce motion" setting.
  const reduced = useReducedMotion() ?? false;
  const [autoRotate, setAutoRotate] = useState(!reduced);
  const idleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const selectedPatentId = useAppStore((s) => s.selectedPatentId);
  const selectPart = useAppStore((s) => s.selectPart);
  const patent = getPatent(selectedPatentId);

  // When reduced motion turns on at runtime, stop auto-rotation and cancel any
  // pending idle timer so the scene does not resume spinning.
  useEffect(() => {
    if (reduced) {
      if (idleTimer.current) {
        clearTimeout(idleTimer.current);
        idleTimer.current = null;
      }
      setAutoRotate(false);
    }
  }, [reduced]);

  useEffect(() => {
    return () => {
      if (idleTimer.current) clearTimeout(idleTimer.current);
    };
  }, []);

  return (
    <Canvas
      dpr={[1, 1.5]}
      shadows
      gl={{ antialias: false, powerPreference: 'high-performance' }}
      camera={{ position: [3.4, 2.2, 4.4], fov: 42, near: 0.1, far: 100 }}
      frameloop={autoRotate ? 'always' : 'demand'}
      onPointerMissed={() => selectPart(null)}
    >
      {DevPerf && (
        <Suspense fallback={null}>
          <DevPerf />
        </Suspense>
      )}

      <ambientLight intensity={0.35} />
      <directionalLight
        castShadow
        position={[5, 8, 5]}
        intensity={1.1}
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
        shadow-camera-near={1}
        shadow-camera-far={20}
        shadow-camera-left={-4}
        shadow-camera-right={4}
        shadow-camera-top={4}
        shadow-camera-bottom={-4}
      />
      <directionalLight position={[-6, 4, -5]} intensity={0.25} />

      <Environment resolution={256}>
        <Lightformer
          form="rect"
          intensity={1.4}
          color="#ffffff"
          position={[0, 6, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[10, 10, 1]}
        />
        <Lightformer
          form="rect"
          intensity={0.3}
          color={ACCENT}
          position={[-5, 1, 2]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[6, 4, 1]}
        />
        <Lightformer
          form="rect"
          intensity={0.4}
          color="#cfd3da"
          position={[5, 1, -2]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[6, 4, 1]}
        />
      </Environment>

      <Suspense fallback={null}>
        <MountReveal key={patent.id} reduced={reduced}>
          <ModelFactory patent={patent} />
        </MountReveal>
      </Suspense>

      <ContactShadows
        key={patent.id}
        frames={1}
        position={[0, -1.25, 0]}
        opacity={0.5}
        scale={12}
        blur={2.6}
        far={4}
        color="#0a0a0b"
      />

      <CameraRig reduced={reduced} />

      <OrbitControls
        makeDefault
        enableDamping
        dampingFactor={0.08}
        enablePan={false}
        minDistance={3}
        maxDistance={9}
        minPolarAngle={0.25}
        maxPolarAngle={Math.PI / 1.9}
        autoRotate={autoRotate}
        autoRotateSpeed={0.55}
        onStart={() => {
          if (idleTimer.current) clearTimeout(idleTimer.current);
          setAutoRotate(false);
        }}
        onEnd={() => {
          if (reduced) return;
          if (idleTimer.current) clearTimeout(idleTimer.current);
          idleTimer.current = setTimeout(() => setAutoRotate(true), 3500);
        }}
      />

      <EffectComposer multisampling={0}>
        <Bloom luminanceThreshold={0.9} intensity={0.4} mipmapBlur />
        <Vignette eskil={false} offset={0.25} darkness={0.3} />
        <SMAA />
      </EffectComposer>
    </Canvas>
  );
}
