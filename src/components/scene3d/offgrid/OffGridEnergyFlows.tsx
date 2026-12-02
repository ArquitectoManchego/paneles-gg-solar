'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface FlowStreamProps {
  points: [number, number, number][];
  color: string;
  active: boolean;
  speed?: number;
  count?: number;
}

function OffGridFlowStream({
  points,
  color,
  active,
  speed = 0.55,
  count = 4,
}: FlowStreamProps) {
  const curve = useMemo(
    () => new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p))),
    [points]
  );

  const tubeGeom = useMemo(
    () => new THREE.TubeGeometry(curve, 24, 0.018, 8, false),
    [curve]
  );

  const meshRefs = useRef<(THREE.Mesh | null)[]>([]);

  useFrame(({ clock }) => {
    if (!active) return;
    const tBase = clock.getElapsedTime() * speed;
    for (let i = 0; i < count; i++) {
      const m = meshRefs.current[i];
      if (!m) continue;
      const t = (tBase + i / count) % 1;
      m.position.copy(curve.getPointAt(t));
    }
  });

  if (!active) return null;

  return (
    <group>
      <mesh geometry={tubeGeom}>
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.65}
          roughness={0.4}
        />
      </mesh>
      {Array.from({ length: count }).map((_, i) => (
        <mesh
          key={i}
          ref={(el) => {
            meshRefs.current[i] = el;
          }}
        >
          <sphereGeometry args={[0.048, 10, 10]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={2.8}
          />
        </mesh>
      ))}
    </group>
  );
}

/** Day/Night energy flows exclusively for the 3-phase Off-Grid Victron + BSLBATT system (no CFE) */
export function OffGridEnergyFlows({ isNight }: { isNight: boolean }) {
  // DAY: Roof Panels -> Suntree DC -> SmartSolar MPPT (Yellow)
  const pvToMpptPath: [number, number, number][] = useMemo(
    () => [
      [-1.15, 3.25, 1.95],
      [-0.25, 4.0, 2.56],
      [0.99, 2.65, 2.62],
      [0.99, 2.13, 2.65],
      [1.065, 1.48, 2.64],
    ],
    []
  );

  // DAY: MPPT -> 2x Lynx Distributor (Blue DC)
  const mpptToLynxPath: [number, number, number][] = useMemo(
    () => [
      [1.18, 1.33, 2.64],
      [1.49, 1.33, 2.64],
      [1.86, 1.33, 2.64],
    ],
    []
  );

  // DAY Split A: Lynx -> 4x BSLBATT Batteries Charge (Green)
  const lynxToBatLeftPath: [number, number, number][] = useMemo(
    () => [
      [1.62, 1.24, 2.64],
      [1.42, 1.05, 2.65],
      [1.18, 0.96, 2.66],
      [1.18, 0.84, 2.66],
    ],
    []
  );
  const lynxToBatRightPath: [number, number, number][] = useMemo(
    () => [
      [1.72, 1.24, 2.64],
      [1.82, 1.05, 2.65],
      [1.82, 0.84, 2.66],
    ],
    []
  );

  // DAY Split B: Lynx -> 3x MultiPlus-II DC Feed (Blue DC)
  const lynxToInvDayPath: [number, number, number][] = useMemo(
    () => [
      [1.62, 1.43, 2.64],
      [1.62, 1.61, 2.65],
      [1.32, 1.74, 2.65],
    ],
    []
  );
  const lynxToInvRightDayPath: [number, number, number][] = useMemo(
    () => [
      [1.68, 1.43, 2.64],
      [1.78, 1.61, 2.65],
      [1.92, 1.74, 2.65],
    ],
    []
  );

  // NIGHT: 4x BSLBATT Batteries -> 2x Lynx -> 3x MultiPlus-II Discharge (Purple)
  const batLeftToLynxNightPath: [number, number, number][] = useMemo(
    () => [
      [1.18, 0.84, 2.66],
      [1.18, 1.05, 2.65],
      [1.49, 1.28, 2.64],
    ],
    []
  );
  const batRightToLynxNightPath: [number, number, number][] = useMemo(
    () => [
      [1.82, 0.84, 2.66],
      [1.82, 1.05, 2.65],
      [1.76, 1.28, 2.64],
    ],
    []
  );
  const lynxToInvNightPath: [number, number, number][] = useMemo(
    () => [
      [1.62, 1.41, 2.64],
      [1.62, 1.61, 2.65],
      [1.32, 1.74, 2.65],
    ],
    []
  );
  const lynxToInvRightNightPath: [number, number, number][] = useMemo(
    () => [
      [1.68, 1.41, 2.64],
      [1.78, 1.61, 2.65],
      [1.92, 1.74, 2.65],
    ],
    []
  );

  // DAY & NIGHT: 3x MultiPlus-II -> AC Panel -> House (3-Phase Green AC L1, L2, L3)
  const invToHouseAcPath: [number, number, number][] = useMemo(
    () => [
      [1.92, 2.18, 2.65],
      [1.62, 2.21, 2.65],
      [1.32, 2.18, 2.65],
      [1.12, 1.92, 2.65],
      [0.99, 1.85, 2.63],
      [0.99, 1.85, 2.22],
    ],
    []
  );

  return (
    <group name="offgrid-energy-flows">
      {/* DAYTIME SOLAR + CHARGING + DC FEED */}
      <OffGridFlowStream
        points={pvToMpptPath}
        color="#fbbf24"
        active={!isNight}
        speed={0.55}
        count={6}
      />
      <OffGridFlowStream
        points={mpptToLynxPath}
        color="#38bdf8"
        active={!isNight}
        speed={0.75}
        count={3}
      />
      <OffGridFlowStream
        points={lynxToBatLeftPath}
        color="#10b981"
        active={!isNight}
        speed={0.75}
        count={3}
      />
      <OffGridFlowStream
        points={lynxToBatRightPath}
        color="#10b981"
        active={!isNight}
        speed={0.75}
        count={3}
      />
      <OffGridFlowStream
        points={lynxToInvDayPath}
        color="#38bdf8"
        active={!isNight}
        speed={0.8}
        count={3}
      />
      <OffGridFlowStream
        points={lynxToInvRightDayPath}
        color="#38bdf8"
        active={!isNight}
        speed={0.8}
        count={3}
      />

      {/* NIGHTTIME BATTERY DISCHARGE (PURPLE) */}
      <OffGridFlowStream
        points={batLeftToLynxNightPath}
        color="#a855f7"
        active={isNight}
        speed={0.75}
        count={3}
      />
      <OffGridFlowStream
        points={batRightToLynxNightPath}
        color="#a855f7"
        active={isNight}
        speed={0.75}
        count={3}
      />
      <OffGridFlowStream
        points={lynxToInvNightPath}
        color="#a855f7"
        active={isNight}
        speed={0.8}
        count={3}
      />
      <OffGridFlowStream
        points={lynxToInvRightNightPath}
        color="#a855f7"
        active={isNight}
        speed={0.8}
        count={3}
      />

      {/* CONTINUOUS 3-PHASE AC POWER TO HOUSE (GREEN) */}
      <OffGridFlowStream
        points={invToHouseAcPath}
        color="#22c55e"
        active
        speed={0.65}
        count={5}
      />
    </group>
  );
}
