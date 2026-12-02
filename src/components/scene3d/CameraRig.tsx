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
  'on-grid-string': { pos: [-7.4, 5.2, 8.6], target: [0.2, 1.7, 0.4] },
  'on-grid-micro': { pos: [-8.2, 5.8, 6.2], target: [-0.6, 2.2, 0.2] },
  'hybrid-backup': { pos: [-6.4, 4.9, 9.2], target: [0.4, 1.6, 0.7] },
  'off-grid': { pos: [-5.2, 4.2, 8.8], target: [0.45, 1.65, 0.95] },
  'backup-only': { pos: [-4.2, 4.0, 9.0], target: [1.1, 1.4, 1.6] },
  'zero-export': { pos: [-6.2, 5.0, 9.4], target: [0.6, 1.6, 0.8] },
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
