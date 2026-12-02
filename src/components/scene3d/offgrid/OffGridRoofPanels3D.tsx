'use client';

import { useMemo } from 'react';
import { HotspotId } from '@/types/solar';
import { HOUSE_HALF_W, ROOF_ANGLE, ROOF_RIDGE_Y } from '../HouseModel';
import { getSolarPanelTexture } from '../textures';

interface OffGridRoofPanels3DProps {
  isNight: boolean;
  selectedHotspot: HotspotId | null;
  onSelectHotspot: (id: HotspotId) => void;
}

/** 10-panel compact continuous monocrystalline table (2 rows x 5 cols) for the Off-Grid preset */
export function OffGridRoofPanels3D({
  isNight,
  selectedHotspot,
  onSelectHotspot,
}: OffGridRoofPanels3DProps) {
  const solarTex = useMemo(() => getSolarPanelTexture(), []);

  const slopeOverhangX = HOUSE_HALF_W + 0.38;
  const midX = slopeOverhangX / 2;
  const midY = ROOF_RIDGE_Y - midX * Math.tan(ROOF_ANGLE) + 0.15;

  const panelGrid = useMemo(() => {
    const rows = [-0.555, 0.555];
    const cols = [-1.61, -0.805, 0, 0.805, 1.61];
    const coords: [number, number][] = [];
    for (const r of rows) {
      for (const c of cols) coords.push([r, c]);
    }
    return coords;
  }, []);

  const isHighlighted = selectedHotspot === 'offgrid-mppt-lynx';

  return (
    <group
      name="offgrid-roof-panels"
      position={[-midX, midY, 0]}
      rotation={[0, 0, ROOF_ANGLE]}
      onClick={(e) => {
        e.stopPropagation();
        onSelectHotspot('offgrid-mppt-lynx');
      }}
    >
      {/* Continuous anodized aluminum mounting rails */}
      {[-0.82, -0.28, 0.28, 0.82].map((rx, idx) => (
        <mesh key={idx} position={[rx, 0.055, 0]}>
          <boxGeometry args={[0.04, 0.04, 4.12]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.75} roughness={0.28} />
        </mesh>
      ))}

      {/* 2 x 5 = 10 flush-mounted monocrystalline panels */}
      {panelGrid.map(([rx, cz], idx) => (
        <group key={idx} position={[rx, 0.105, cz]}>
          <mesh castShadow>
            <boxGeometry args={[1.08, 0.036, 0.78]} />
            <meshStandardMaterial
              color={isHighlighted ? '#fbbf24' : '#e2e8f0'}
              metalness={0.72}
              roughness={0.24}
            />
          </mesh>
          <mesh position={[0, 0.02, 0]}>
            <boxGeometry args={[1.02, 0.008, 0.73]} />
            <meshStandardMaterial
              map={solarTex}
              color="#7ea1c9"
              emissive={!isNight ? '#0f294d' : '#020617'}
              emissiveIntensity={!isNight ? 0.22 : 0.03}
              metalness={0.62}
              roughness={0.14}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}
