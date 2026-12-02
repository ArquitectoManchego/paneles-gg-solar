'use client';

import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { SolarConfigId } from '@/types/solar';

interface CameraRigProps {
  configId: SolarConfigId;
  resetSignal: number;
}

// Isometric 3/4 view matching reference photo: solar roof on left (-X), gable front + equipment on right (+Z)
const CAMERA_PRESETS: Record<
  SolarConfigId,
  { pos: [number, number, number]; target: [number, number, number] }
> = {
  'on-grid-string': { pos: [-5.8, 4.5, 9.0], target: [0.45, 1.65, 0.85] },
  'on-grid-micro': { pos: [-6.6, 5.1, 8.0], target: [-0.25, 2.05, 0.65] },
  'hybrid-backup': { pos: [-5.0, 4.1, 9.0], target: [0.65, 1.55, 1.05] },
  'off-grid': { pos: [-5.2, 4.2, 8.8], target: [0.45, 1.65, 0.95] },
  'backup-only': { pos: [-3.4, 3.6, 8.8], target: [1.25, 1.35, 1.75] },
  'zero-export': { pos: [-5.2, 4.2, 9.1], target: [0.65, 1.55, 1.05] },
};

export function CameraRig({ configId, resetSignal }: CameraRigProps) {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const { camera } = useThree();
  const isAnimating = useRef(true);
  const desiredPos = useRef(new THREE.Vector3(-7.4, 5.2, 8.6));
  const desiredTarget = useRef(new THREE.Vector3(0.2, 1.7, 0.4));

  useEffect(() => {
    const preset = CAMERA_PRESETS[configId];
    desiredPos.current.set(...preset.pos);
    desiredTarget.current.set(...preset.target);
    isAnimating.current = true;
  }, [configId, resetSignal]);

  useFrame(() => {
    if (!isAnimating.current || !controlsRef.current) return;
    camera.position.lerp(desiredPos.current, 0.06);
    controlsRef.current.target.lerp(desiredTarget.current, 0.06);
    controlsRef.current.update();

    if (
      camera.position.distanceTo(desiredPos.current) < 0.08 &&
      controlsRef.current.target.distanceTo(desiredTarget.current) < 0.08
    ) {
      isAnimating.current = false;
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.08}
      minDistance={5.5}
      maxDistance={17}
      maxPolarAngle={Math.PI / 2.15}
      onStart={() => {
        isAnimating.current = false;
      }}
    />
  );
}
