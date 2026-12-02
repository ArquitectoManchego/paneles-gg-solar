'use client';

import { useMemo } from 'react';
import { FlowStream3D } from '../shared/FlowStream3D';

export function HybridDeyeFlows({
  isNight,
  isBlackout,
}: {
  isNight: boolean;
  isBlackout: boolean;
}) {
  const solarGenerating = !isNight;
  const gridActive = !isBlackout;
  const batteryCharging = !isNight && !isBlackout;
  const batteryDischarging = isNight || isBlackout;
  const exportingToCfe = gridActive && !isNight;

  const pvToDeyePath: [number, number, number][] = useMemo(
    () => [
      [-1.15, 3.25, 1.95],
      [-0.25, 4.0, 2.56],
      [1.0, 2.55, 2.62],
      [1.0, 1.98, 2.65],
      [1.32, 1.94, 2.67],
    ],
    []
  );

  const deyeBatteryPath: [number, number, number][] = useMemo(
    () => [
      [1.38, 1.65, 2.66],
      [1.18, 1.31, 2.66],
      [1.32, 0.96, 2.67],
    ],
    []
  );

  const deyeToSubpanelPath: [number, number, number][] = useMemo(
    () => [
      [1.68, 1.95, 2.66],
      [1.96, 2.02, 2.65],
      [1.96, 2.02, 2.24],
    ],
    []
  );

  const acToCfePath: [number, number, number][] = useMemo(
    () => [
      [1.82, 1.5, 2.64],
      [2.1, 1.31, 2.64],
      [2.48, 1.18, 2.42],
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
    <group name="hybrid-deye-flows">
      <FlowStream3D
        points={pvToDeyePath}
        color="#fbbf24"
        active={solarGenerating}
        speed={0.55}
        count={6}
      />
      <FlowStream3D
        points={deyeBatteryPath}
        color={batteryDischarging ? '#a855f7' : '#10b981'}
        active={batteryCharging || batteryDischarging}
        reverse={batteryDischarging}
        speed={0.75}
        count={4}
      />
      <FlowStream3D
        points={deyeToSubpanelPath}
        color={isBlackout ? '#22d3ee' : '#22c55e'}
        active
        speed={0.72}
        count={4}
      />
      <FlowStream3D
        points={acToCfePath}
        color={exportingToCfe ? '#10b981' : '#38bdf8'}
        active={gridActive}
        reverse={isNight && gridActive}
        speed={0.62}
        count={4}
      />
      <FlowStream3D
        points={cfeToPolePath}
        color={exportingToCfe ? '#10b981' : '#38bdf8'}
        active={gridActive}
        reverse={isNight && gridActive}
        speed={0.45}
        count={6}
      />
    </group>
  );
}
