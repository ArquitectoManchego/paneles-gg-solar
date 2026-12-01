'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { SolarConfigurationSpec } from '@/types/solar';

interface EnergyFlowParticlesProps {
  config: SolarConfigurationSpec;
  isNight: boolean;
  isBlackout: boolean;
}

interface FlowStreamProps {
  points: [number, number, number][];
  color: string;
  active: boolean;
  reverse?: boolean;
  speed?: number;
  count?: number;
}

function FlowStream({
  points,
  color,
  active,
  reverse = false,
  speed = 0.45,
  count = 5,
}: FlowStreamProps) {
  const curve = useMemo(
    () => new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p))),
    [points]
  );

  const tubeGeom = useMemo(
    () => new THREE.TubeGeometry(curve, 24, 0.028, 8, false),
    [curve]
  );

  const meshRefs = useRef<(THREE.Mesh | null)[]>([]);

  useFrame(({ clock }) => {
    if (!active) return;
    const tBase = clock.getElapsedTime() * speed;
    for (let i = 0; i < count; i++) {
      const m = meshRefs.current[i];
      if (!m) continue;
      let t = (tBase + i / count) % 1;
      if (reverse) t = 1 - t;
      const pos = curve.getPointAt(t);
      m.position.copy(pos);
    }
  });

  return (
    <group>
      <mesh geometry={tubeGeom}>
        <meshStandardMaterial
          color={active ? color : '#334155'}
          emissive={active ? color : '#000000'}
          emissiveIntensity={active ? 0.45 : 0}
          roughness={0.5}
        />
      </mesh>
      {active &&
        Array.from({ length: count }).map((_, i) => (
          <mesh
            key={i}
            ref={(el) => {
              meshRefs.current[i] = el;
            }}
          >
            <sphereGeometry args={[0.075, 10, 10]} />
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

export function EnergyFlowParticles({
  config,
  isNight,
  isBlackout,
}: EnergyFlowParticlesProps) {
  const solarGenerating =
    config.usesPanels &&
    !isNight &&
    (config.hasBlackoutBackup || !isBlackout);

  const batteryCharging =
    config.usesBatteries &&
    !isBlackout &&
    ((config.usesPanels && !isNight) || config.id === 'backup-only');

  const batteryDischarging =
    config.usesBatteries && (isBlackout || isNight);

  const gridActive = config.usesCFE && !isBlackout;

  const exportingToGrid =
    gridActive &&
    solarGenerating &&
    config.id !== 'zero-export' &&
    config.id !== 'backup-only';

  const importingFromGrid =
    gridActive &&
    (!solarGenerating || config.id === 'backup-only');

  const housePowered =
    config.hasBlackoutBackup ||
    (config.usesCFE && !isBlackout);

  const pvToInverterPath: [number, number, number][] = useMemo(
    () => [
      [0.6, 3.18, 0.55],
      [2.15, 3.05, 0.55],
      [2.15, 2.1, 0.55],
    ],
    []
  );

  const inverterToBatteryPath: [number, number, number][] = useMemo(
    () => [
      [2.22, 1.4, 0.55],
      [2.22, 1.05, 0.55],
    ],
    []
  );

  const inverterToProtectionsPath: [number, number, number][] = useMemo(
    () => [
      [2.15, 1.68, 0.25],
      [2.15, 1.58, -0.22],
    ],
    []
  );

  const protectionsToCfePath: [number, number, number][] = useMemo(
    () => [
      [2.15, 1.52, -0.68],
      [2.15, 1.48, -1.18],
    ],
    []
  );

  const cfeToPolePath: [number, number, number][] = useMemo(
    () => [
      [2.15, 1.72, -1.35],
      [2.15, 2.95, -1.35],
      [3.4, 3.7, -0.9],
      [4.75, 4.1, -0.4],
    ],
    []
  );

  const protectionsToHousePath: [number, number, number][] = useMemo(
    () => [
      [2.05, 1.55, -0.45],
      [1.3, 1.55, -0.45],
    ],
    []
  );

  return (
    <group name="energy-flows">
      {config.usesPanels && (
        <FlowStream
          points={pvToInverterPath}
          color="#fbbf24"
          active={solarGenerating}
          speed={0.6}
          count={5}
        />
      )}

      {config.usesBatteries && (
        <FlowStream
          points={inverterToBatteryPath}
          color={batteryDischarging ? '#22d3ee' : '#10b981'}
          active={batteryCharging || batteryDischarging}
          reverse={batteryDischarging}
          speed={0.8}
          count={3}
        />
      )}

      <FlowStream
        points={inverterToProtectionsPath}
        color={batteryDischarging ? '#22d3ee' : '#34d399'}
        active={housePowered}
        speed={0.7}
        count={3}
      />

      <FlowStream
        points={protectionsToHousePath}
        color={batteryDischarging ? '#22d3ee' : '#fbbf24'}
        active={housePowered}
        speed={0.75}
        count={2}
      />

      {config.usesCFE && (
        <>
          <FlowStream
            points={protectionsToCfePath}
            color={exportingToGrid ? '#10b981' : '#38bdf8'}
            active={exportingToGrid || importingFromGrid}
            reverse={importingFromGrid}
            speed={0.7}
            count={3}
          />
          <FlowStream
            points={cfeToPolePath}
            color={exportingToGrid ? '#10b981' : '#38bdf8'}
            active={exportingToGrid || importingFromGrid}
            reverse={importingFromGrid}
            speed={0.45}
            count={6}
          />
        </>
      )}
    </group>
  );
}
