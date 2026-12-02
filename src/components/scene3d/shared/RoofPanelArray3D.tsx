'use client';

import { useMemo } from 'react';
import { HOUSE_HALF_W, ROOF_ANGLE, ROOF_RIDGE_Y } from '../HouseModel';
import { getSolarPanelTexture } from '../textures';

interface RoofPanelArray3DProps {
  variant: 'grid-12' | 'compact-10' | 'micro-12';
  isNight: boolean;
  isBlackout?: boolean;
  isSelected?: boolean;
  isMicroSelected?: boolean;
  onSelectPanels: () => void;
  onSelectMicros?: () => void;
}

const MICRO_ZS = [-1.18, 0, 1.18];

/** Pitched roof flush panel array supporting 3x4 String, 2x5 Compact, and 3x4 + Hoymiles MLPE */
export function RoofPanelArray3D({
  variant,
  isNight,
  isBlackout = false,
  isSelected = false,
  isMicroSelected = false,
  onSelectPanels,
  onSelectMicros,
}: RoofPanelArray3DProps) {
  const solarTex = useMemo(() => getSolarPanelTexture(), []);

  const slopeOverhangX = HOUSE_HALF_W + 0.38;
  const midX = slopeOverhangX / 2;
  const midY = ROOF_RIDGE_Y - midX * Math.tan(ROOF_ANGLE) + 0.15;

  const isCompact10 = variant === 'compact-10';

  const panelGrid = useMemo(() => {
    const rows = isCompact10 ? [-0.555, 0.555] : [-0.88, 0, 0.88];
    const cols = isCompact10
      ? [-1.61, -0.805, 0, 0.805, 1.61]
      : [-1.47, -0.49, 0.49, 1.47];
    const coords: [number, number][] = [];
    for (const r of rows) {
      for (const c of cols) coords.push([r, c]);
    }
    return coords;
  }, [isCompact10]);

  const railXs = isCompact10
    ? [-0.82, -0.28, 0.28, 0.82]
    : [-1.12, -0.64, -0.24, 0.24, 0.64, 1.12];

  const panelSize: [number, number, number] = isCompact10
    ? [1.08, 0.036, 0.78]
    : [0.84, 0.036, 0.94];
  const cellSize: [number, number, number] = isCompact10
    ? [1.02, 0.008, 0.73]
    : [0.78, 0.008, 0.88];

  return (
    <group
      name="roof-panel-array"
      position={[-midX, midY, 0]}
      rotation={[0, 0, ROOF_ANGLE]}
      onClick={(e) => {
        e.stopPropagation();
        onSelectPanels();
      }}
    >
      {/* Continuous anodized aluminum mounting rails */}
      {railXs.map((rx, idx) => (
        <mesh key={idx} position={[rx, 0.055, 0]}>
          <boxGeometry args={[0.04, 0.04, 4.12]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.75} roughness={0.28} />
        </mesh>
      ))}

      {/* Flush-mounted Tier 1 monocrystalline panels */}
      {panelGrid.map(([rx, cz], idx) => (
        <group key={idx} position={[rx, 0.105, cz]}>
          <mesh castShadow>
            <boxGeometry args={panelSize} />
            <meshStandardMaterial
              color={isSelected ? '#fbbf24' : '#e2e8f0'}
              metalness={0.72}
              roughness={0.24}
            />
          </mesh>
          <mesh position={[0, 0.02, 0]}>
            <boxGeometry args={cellSize} />
            <meshStandardMaterial
              map={solarTex}
              color={isCompact10 ? '#7ea1c9' : '#93b4d8'}
              emissive={!isNight ? '#1d4ed8' : '#020617'}
              emissiveIntensity={!isNight ? 0.2 : 0.03}
              metalness={0.6}
              roughness={0.14}
            />
          </mesh>
        </group>
      ))}

      {/* Hoymiles HMS-2000-4T Microinverters + Armored AC Trunk Bus along eave (micro-12 only) */}
      {variant === 'micro-12' && (
        <group
          onClick={(e) => {
            e.stopPropagation();
            onSelectMicros?.();
          }}
        >
          {/* Armored black AC trunk cable running continuously across the lower eave */}
          <mesh position={[-1.44, 0.065, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.024, 0.024, 4.15, 10]} />
            <meshStandardMaterial color="#181C20" roughness={0.45} />
          </mesh>

          {MICRO_ZS.map((z, idx) => (
            <group key={idx} position={[-1.44, 0.08, z]}>
              {/* Cast aluminum finned microinverter body */}
              <mesh castShadow>
                <boxGeometry args={[0.24, 0.07, 0.38]} />
                <meshStandardMaterial
                  color={isMicroSelected ? '#38bdf8' : '#64748b'}
                  metalness={0.75}
                  roughness={0.32}
                />
              </mesh>
              {/* Heatsink ribs */}
              {[-0.1, 0, 0.1].map((rz, rIdx) => (
                <mesh key={rIdx} position={[0, 0.04, rz]}>
                  <boxGeometry args={[0.22, 0.02, 0.03]} />
                  <meshStandardMaterial color="#334155" metalness={0.6} />
                </mesh>
              ))}
              {/* Cyan / Red status LED visible from 3/4 view */}
              <mesh position={[-0.13, 0.01, 0]}>
                <sphereGeometry args={[0.036, 10, 10]} />
                <meshStandardMaterial
                  color={isBlackout ? '#ef4444' : isNight ? '#334155' : '#38bdf8'}
                  emissive={isBlackout ? '#ef4444' : isNight ? '#000000' : '#38bdf8'}
                  emissiveIntensity={isBlackout ? 2.4 : isNight ? 0 : 2.3}
                />
              </mesh>
            </group>
          ))}
        </group>
      )}
    </group>
  );
}
