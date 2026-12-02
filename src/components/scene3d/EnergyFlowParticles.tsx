'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { SolarConfigurationSpec } from '@/types/solar';
import { OffGridEnergyFlows } from './offgrid/OffGridEnergyFlows';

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
    () => new THREE.TubeGeometry(curve, 24, 0.024, 8, false),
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
      m.position.copy(curve.getPointAt(t));
    }
  });

  return (
    <group>
      <mesh geometry={tubeGeom}>
        <meshStandardMaterial
          color={active ? color : '#475569'}
          emissive={active ? color : '#000000'}
          emissiveIntensity={active ? 0.5 : 0}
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
            <sphereGeometry args={[0.068, 10, 10]} />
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
  if (config.id === 'off-grid') {
    return <OffGridEnergyFlows isNight={isNight} />;
  }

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

  // Conduit paths aligned to the pitched solar roof -> front-right equipment bay -> CFE pedestal -> CFE pole
  const pvToInverterPath: [number, number, number][] = useMemo(
    () => [
      [-1.15, 3.25, 1.95],
      [-0.2, 4.02, 2.55],
      [1.38, 2.95, 2.58],
      [1.38, 1.96, 2.58],
    ],
    []
  );

  const inverterToBatteryPath: [number, number, number][] = useMemo(
    () => [
      [1.38, 1.32, 2.64],
      [1.38, 1.02, 2.64],
    ],
    []
  );

  const inverterToProtectionsPath: [number, number, number][] = useMemo(
    () => [
      [1.62, 1.58, 2.6],
      [1.82, 1.56, 2.6],
    ],
    []
  );

  const protectionsToHousePath: [number, number, number][] = useMemo(
    () => [
      [1.98, 1.56, 2.52],
      [1.98, 1.56, 2.1],
    ],
    []
  );

  const protectionsToCfePath: [number, number, number][] = useMemo(
    () => [
      [2.16, 1.48, 2.56],
      [2.5, 1.25, 2.42],
      [2.75, 1.02, 2.22],
    ],
    []
  );

  const cfeToPolePath: [number, number, number][] = useMemo(
    () => [
      [2.75, 1.32, 2.15],
      [3.35, 2.75, 1.55],
      [4.5, 3.95, 0.62],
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
          speed={0.55}
          count={6}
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
        speed={0.75}
        count={2}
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
            speed={0.65}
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
