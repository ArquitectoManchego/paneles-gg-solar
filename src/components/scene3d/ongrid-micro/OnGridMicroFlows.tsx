'use client';

import { useMemo } from 'react';
import { FlowStream3D } from '../shared/FlowStream3D';

export function OnGridMicroFlows({
  isNight,
  isBlackout,
}: {
  isNight: boolean;
  isBlackout: boolean;
}) {
  const solarGenerating = !isNight && !isBlackout;
  const gridImporting = isNight && !isBlackout;

  // Short DC harvest into microinverters on eave, immediately converted to AC trunk
  const eaveAcTrunkPath: [number, number, number][] = useMemo(
    () => [
      [-2.18, 2.48, -0.8],
      [-2.18, 2.48, 0.9],
      [-2.18, 2.48, 2.05],
      [1.14, 2.42, 2.62],
      [1.14, 1.94, 2.65],
    ],
    []
  );

  // Subtle cyan wireless telemetry pulse from roof micros to DTU antennas
  const telemetryToDtuPath: [number, number, number][] = useMemo(
    () => [
      [-2.18, 2.55, 1.25],
      [-0.4, 2.85, 2.35],
      [1.76, 2.15, 2.61],
    ],
    []
  );

  const combinerToHousePath: [number, number, number][] = useMemo(
    () => [
      [1.14, 1.74, 2.64],
      [1.14, 1.24, 2.64],
      [1.14, 1.24, 2.24],
    ],
    []
  );

  const acToCfePath: [number, number, number][] = useMemo(
    () => [
      [1.14, 1.56, 2.64],
      [1.92, 1.56, 2.64],
      [2.45, 1.25, 2.42],
      [2.75, 1.0, 2.22],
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
    <group name="ongrid-micro-flows">
      <FlowStream3D
        points={eaveAcTrunkPath}
        color="#38bdf8"
        active={solarGenerating}
        speed={0.62}
        count={6}
      />
      <FlowStream3D
        points={telemetryToDtuPath}
        color="#38bdf8"
        active={solarGenerating}
        speed={0.9}
        count={3}
        tubeRadius={0.008}
        sphereRadius={0.032}
        showInactiveConduit={false}
      />
      <FlowStream3D
        points={combinerToHousePath}
        color={gridImporting ? '#38bdf8' : '#22c55e'}
        active={solarGenerating || gridImporting}
        speed={0.7}
        count={3}
      />
      <FlowStream3D
        points={acToCfePath}
        color={solarGenerating ? '#10b981' : '#38bdf8'}
        active={solarGenerating || gridImporting}
        reverse={gridImporting}
        speed={0.65}
        count={4}
      />
      <FlowStream3D
        points={cfeToPolePath}
        color={solarGenerating ? '#10b981' : '#38bdf8'}
        active={solarGenerating || gridImporting}
        reverse={gridImporting}
        speed={0.45}
        count={6}
      />
    </group>
  );
}
