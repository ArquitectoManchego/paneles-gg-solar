'use client';

import { useMemo } from 'react';
import { FlowStream3D } from '../shared/FlowStream3D';

export function BackupUpsFlows({ isBlackout }: { isBlackout: boolean }) {
  const cfeActive = !isBlackout;

  const poleToCfePath: [number, number, number][] = useMemo(
    () => [
      [4.5, 3.95, 0.62],
      [3.35, 2.75, 1.55],
      [2.75, 1.32, 2.15],
    ],
    []
  );

  const cfeToInverterPath: [number, number, number][] = useMemo(
    () => [
      [2.75, 1.0, 2.22],
      [2.45, 1.22, 2.42],
      [1.92, 1.5, 2.65],
      [1.76, 1.72, 2.66],
    ],
    []
  );

  const invLynxBatPath: [number, number, number][] = useMemo(
    () => [
      [1.68, 1.66, 2.65],
      [1.68, 1.31, 2.65],
      [1.5, 1.12, 2.65],
      [1.24, 0.92, 2.66],
    ],
    []
  );
  const lynxBatRightPath: [number, number, number][] = useMemo(
    () => [
      [1.68, 1.31, 2.65],
      [1.76, 1.12, 2.65],
      [1.76, 0.92, 2.66],
    ],
    []
  );

  const invToHouseAcPath: [number, number, number][] = useMemo(
    () => [
      [1.52, 1.96, 2.66],
      [1.06, 2.0, 2.65],
      [1.06, 2.0, 2.24],
    ],
    []
  );

  return (
    <group name="backup-ups-flows">
      <FlowStream3D
        points={poleToCfePath}
        color="#38bdf8"
        active={cfeActive}
        speed={0.45}
        count={6}
      />
      <FlowStream3D
        points={cfeToInverterPath}
        color="#38bdf8"
        active={cfeActive}
        speed={0.62}
        count={4}
      />
      <FlowStream3D
        points={invLynxBatPath}
        color={isBlackout ? '#a855f7' : '#10b981'}
        active
        reverse={isBlackout}
        speed={isBlackout ? 0.78 : 0.45}
        count={4}
      />
      <FlowStream3D
        points={lynxBatRightPath}
        color={isBlackout ? '#a855f7' : '#10b981'}
        active
        reverse={isBlackout}
        speed={isBlackout ? 0.78 : 0.45}
        count={3}
      />
      <FlowStream3D
        points={invToHouseAcPath}
        color={isBlackout ? '#22d3ee' : '#22c55e'}
        active
        speed={0.72}
        count={4}
      />
    </group>
  );
}
