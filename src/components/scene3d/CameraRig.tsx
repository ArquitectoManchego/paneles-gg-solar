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

const CAMERA_PRESETS: Record<
  SolarConfigId,
  { pos: [number, number, number]; target: [number, number, number] }
> = {
  'on-grid-string': { pos: [7.8, 5.4, 7.6], target: [0.4, 1.6, 0] },
  'on-grid-micro': { pos: [5.4, 6.2, 6.8], target: [-0.6, 2.2, 0.2] },
  'hybrid-backup': { pos: [8.2, 4.8, 6.4], target: [0.8, 1.5, -0.1] },
  'off-grid': { pos: [6.8, 5.1, 7.2], target: [0.2, 1.5, 0.1] },
  'backup-only': { pos: [7.6, 3.8, 5.2], target: [1.5, 1.3, -0.2] },
  'zero-export': { pos: [8.6, 4.9, 5.8], target: [1.0, 1.6, -0.4] },
};

export function CameraRig({ configId, resetSignal }: CameraRigProps) {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const { camera } = useThree();
  const isAnimating = useRef(true);
  const desiredPos = useRef(new THREE.Vector3(7.8, 5.4, 7.6));
  const desiredTarget = useRef(new THREE.Vector3(0.4, 1.6, 0));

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
      minDistance={5}
      maxDistance={16}
      maxPolarAngle={Math.PI / 2.12}
      onStart={() => {
        isAnimating.current = false;
      }}
    />
  );
}
