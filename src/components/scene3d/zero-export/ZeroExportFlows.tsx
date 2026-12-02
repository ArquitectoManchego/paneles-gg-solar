'use client';

import { useMemo } from 'react';
import { FlowStream3D } from '../shared/FlowStream3D';

export function ZeroExportFlows({
  isNight,
  isBlackout,
}: {
  isNight: boolean;
  isBlackout: boolean;
}) {
  const solarGenerating = !isNight && !isBlackout;
  const gridImporting = isNight && !isBlackout;

  const pvToHuaweiPath: [number, number, number][] = useMemo(
    () => [
      [-1.15, 3.25, 1.95],
      [-0.25, 4.0, 2.56],
      [1.04, 2.6, 2.62],
      [1.04, 2.08, 2.64],
      [1.47, 1.92, 2.66],
    ],
    []
  );

  const huaweiToHousePath: [number, number, number][] = useMemo(
    () => [
      [1.68, 1.62, 2.65],
      [1.48, 1.46, 2.65],
      [1.04, 1.74, 2.64],
      [1.04, 1.74, 2.24],
    ],
    []
  );

  // Orange RS485 control telemetry from CT clamps -> Smart Meter -> Huawei SUN2000
  const ctToHuaweiControlPath: [number, number, number][] = useMemo(
    () => [
      [2.54, 1.07, 2.3],
      [2.1, 1.24, 2.55],
      [1.68, 1.18, 2.66],
      [1.68, 1.64, 2.66],
    ],
    []
  );

  // Unidirectional grid import at night only (ZERO export in daytime!)
  const cfeToPoleImportPath: [number, number, number][] = useMemo(
    () => [
      [4.5, 3.95, 0.62],
      [3.35, 2.75, 1.55],
      [2.75, 1.32, 2.15],
    ],
    []
  );
  const cfeToHouseImportPath: [number, number, number][] = useMemo(
    () => [
      [2.75, 1.0, 2.22],
      [2.45, 1.2, 2.42],
      [1.92, 1.46, 2.64],
      [1.04, 1.74, 2.64],
    ],
    []
  );

  return (
    <group name="zero-export-flows">
      <FlowStream3D
        points={pvToHuaweiPath}
        color="#fbbf24"
        active={solarGenerating}
        speed={0.55}
        count={6}
      />
      <FlowStream3D
        points={huaweiToHousePath}
        color={gridImporting ? '#38bdf8' : '#22c55e'}
        active={solarGenerating || gridImporting}
        speed={0.7}
        count={4}
      />
      {/* Dynamic Zero-Export RS485 telemetry loop */}
      <FlowStream3D
        points={ctToHuaweiControlPath}
        color="#f97316"
        active={solarGenerating}
        speed={0.95}
        count={4}
        tubeRadius={0.013}
        sphereRadius={0.036}
      />
      {/* Unidirectional import only at night; daytime keeps ZERO particles going out to CFE */}
      <FlowStream3D
        points={cfeToHouseImportPath}
        color="#38bdf8"
        active={gridImporting}
        speed={0.6}
        count={4}
      />
      <FlowStream3D
        points={cfeToPoleImportPath}
        color="#38bdf8"
        active={gridImporting}
        speed={0.45}
        count={6}
      />
    </group>
  );
}
