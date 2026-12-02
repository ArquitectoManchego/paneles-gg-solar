'use client';

import { useMemo } from 'react';
import { FlowStream3D } from '../shared/FlowStream3D';

export function OnGridStringFlows({
  isNight,
  isBlackout,
}: {
  isNight: boolean;
  isBlackout: boolean;
}) {
  const solarGenerating = !isNight && !isBlackout;
  const gridImporting = isNight && !isBlackout;

  const pvToFroniusPath: [number, number, number][] = useMemo(
    () => [
      [-1.15, 3.25, 1.95],
      [-0.25, 4.0, 2.56],
      [1.04, 2.6, 2.62],
      [1.04, 2.08, 2.64],
      [1.46, 1.92, 2.66],
    ],
    []
  );

  const froniusToHouseAcPath: [number, number, number][] = useMemo(
    () => [
      [1.68, 1.56, 2.65],
      [1.5, 1.44, 2.65],
      [1.04, 1.74, 2.64],
      [1.04, 1.74, 2.24],
    ],
    []
  );

  const acToCfePath: [number, number, number][] = useMemo(
    () => [
      [1.04, 1.66, 2.64],
      [1.92, 1.44, 2.64],
      [2.45, 1.22, 2.42],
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
    <group name="ongrid-string-flows">
      <FlowStream3D
        points={pvToFroniusPath}
        color="#fbbf24"
        active={solarGenerating}
        speed={0.55}
        count={6}
      />
      <FlowStream3D
        points={froniusToHouseAcPath}
        color={gridImporting ? '#38bdf8' : '#22c55e'}
        active={solarGenerating || gridImporting}
        speed={0.7}
        count={4}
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
