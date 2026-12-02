'use client';

import { useMemo } from 'react';
import { HotspotId } from '@/types/solar';
import { getSmartMeterLcdTexture } from '../textures';
import { TechnicalNiche3D } from '../shared/TechnicalNiche3D';
import { RoofPanelArray3D } from '../shared/RoofPanelArray3D';
import { SuntreeDcBox3D, SmokedAcPanel3D } from '../shared/NomBoxes3D';
import { CfePedestal3D } from '../shared/CfePedestal3D';

interface ZeroExportSystem3DProps {
  isNight: boolean;
  isBlackout: boolean;
  selectedHotspot: HotspotId | null;
  onSelectHotspot: (id: HotspotId) => void;
}

/** Preset 5: Cero Exportación — 10 compact panels + Huawei SUN2000 5 kW + Smart Meter DDSU666-H & CTs */
export function ZeroExportSystem3D({
  isNight,
  isBlackout,
  selectedHotspot,
  onSelectHotspot,
}: ZeroExportSystem3DProps) {
  const smartTex = useMemo(() => getSmartMeterLcdTexture(), []);
  const online = !isBlackout && !isNight;

  return (
    <group name="zero-export-system">
      <RoofPanelArray3D
        variant="compact-10"
        isNight={isNight}
        isSelected={selectedHotspot === 'zex-panels'}
        onSelectPanels={() => onSelectHotspot('zex-panels')}
      />

      <TechnicalNiche3D
        trunkingSegments={[
          { pos: [1.5, 1.46, 2.585], args: [1.24, 0.055, 0.06] },
          { pos: [1.68, 1.24, 2.585], args: [0.055, 0.44, 0.06] },
        ]}
      >
        {/* Upper Left: Stacked Suntree DC + NOM AC Panel */}
        <SuntreeDcBox3D
          position={[1.04, 2.08, 2.615]}
          isSelected={selectedHotspot === 'zex-protections'}
          onSelect={() => onSelectHotspot('zex-protections')}
        />
        <SmokedAcPanel3D
          position={[1.04, 1.74, 2.615]}
          isSelected={selectedHotspot === 'zex-protections'}
          onSelect={() => onSelectHotspot('zex-protections')}
        />

        {/* Upper Right: Huawei SUN2000-5KTL-L1 (Sleek Matte White + Glossy Black Center Strip) */}
        <group
          position={[1.68, 1.9, 2.625]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectHotspot('zex-huawei');
          }}
        >
          <mesh castShadow>
            <boxGeometry args={[0.42, 0.54, 0.13]} />
            <meshStandardMaterial
              color={selectedHotspot === 'zex-huawei' ? '#fffbeb' : '#F8FAFC'}
              roughness={0.28}
              metalness={0.1}
            />
          </mesh>
          {/* Glossy vertical black central band */}
          <mesh position={[0, 0, 0.067]}>
            <boxGeometry args={[0.12, 0.542, 0.01]} />
            <meshStandardMaterial color="#0F172A" roughness={0.12} metalness={0.4} />
          </mesh>
          {/* 3 Circular Huawei Status LEDs */}
          {[0.1, 0.03, -0.04].map((ly, i) => (
            <mesh key={i} position={[0, ly, 0.075]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.015, 0.015, 0.008, 12]} />
              <meshStandardMaterial
                color={isBlackout ? '#ef4444' : i === 0 ? '#10b981' : '#f97316'}
                emissive={isBlackout ? '#ef4444' : i === 0 ? '#10b981' : '#f97316'}
                emissiveIntensity={online || i === 0 ? 2.0 : 0.4}
              />
            </mesh>
          ))}
        </group>

        {/* Middle Tier: Huawei Smart Power Sensor DDSU666-H (0.00 kW EXP) */}
        <group
          position={[1.68, 1.18, 2.615]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectHotspot('zex-smart-ct');
          }}
        >
          <mesh castShadow>
            <boxGeometry args={[0.28, 0.22, 0.1]} />
            <meshStandardMaterial
              color={selectedHotspot === 'zex-smart-ct' ? '#431407' : '#1e293b'}
              roughness={0.35}
            />
          </mesh>
          <mesh position={[0, 0, 0.053]}>
            <planeGeometry args={[0.22, 0.14]} />
            <meshStandardMaterial
              map={smartTex}
              emissive="#ffffff"
              emissiveMap={smartTex}
              emissiveIntensity={isBlackout ? 0.2 : 1.15}
            />
          </mesh>
        </group>
      </TechnicalNiche3D>

      {/* 2 Physical Orange/Black CT Current Clamps embracing service conduit to CFE */}
      <group
        onClick={(e) => {
          e.stopPropagation();
          onSelectHotspot('zex-smart-ct');
        }}
      >
        {[
          [2.42, 1.14, 2.38] as [number, number, number],
          [2.54, 1.07, 2.3] as [number, number, number],
        ].map((pos, idx) => (
          <group key={idx} position={pos} rotation={[0.4, -0.5, 0.6]}>
            <mesh castShadow>
              <torusGeometry args={[0.06, 0.022, 10, 18]} />
              <meshStandardMaterial
                color="#f97316"
                emissive="#f97316"
                emissiveIntensity={isBlackout ? 0.2 : 1.1}
              />
            </mesh>
          </group>
        ))}
      </group>

      <CfePedestal3D
        mode="zero-export"
        isBlackout={isBlackout}
        isSelected={selectedHotspot === 'zex-cfe'}
        onSelect={() => onSelectHotspot('zex-cfe')}
      />
    </group>
  );
}
