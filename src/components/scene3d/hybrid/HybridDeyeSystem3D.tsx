'use client';

import { useMemo } from 'react';
import { HotspotId } from '@/types/solar';
import { getDeyeScreenTexture, getSmartMeterLcdTexture } from '../textures';
import { TechnicalNiche3D } from '../shared/TechnicalNiche3D';
import { RoofPanelArray3D } from '../shared/RoofPanelArray3D';
import { SuntreeDcBox3D, SmokedAcPanel3D } from '../shared/NomBoxes3D';
import { CfePedestal3D } from '../shared/CfePedestal3D';

interface HybridDeyeSystem3DProps {
  isNight: boolean;
  isBlackout: boolean;
  selectedHotspot: HotspotId | null;
  onSelectHotspot: (id: HotspotId) => void;
}

/** Preset 3: Híbrido con Respaldo — Deye 8 kW Split-Phase + 3x LiFePO4 (15.3 kWh) + Subpanel Críticas + Smart Meter */
export function HybridDeyeSystem3D({
  isNight,
  isBlackout,
  selectedHotspot,
  onSelectHotspot,
}: HybridDeyeSystem3DProps) {
  const deyeScreenTex = useMemo(() => getDeyeScreenTexture(), []);
  const smartTex = useMemo(() => getSmartMeterLcdTexture(), []);

  const haloColor = isBlackout ? '#22d3ee' : '#10b981';
  const deyeSelected = selectedHotspot === 'hyb-deye';
  const batSelected = selectedHotspot === 'hyb-batteries';
  const smartSelected = selectedHotspot === 'hyb-smart-dc';

  return (
    <group name="hybrid-deye-system">
      <RoofPanelArray3D
        variant="grid-12"
        isNight={isNight}
        isSelected={deyeSelected}
        onSelectPanels={() => onSelectHotspot('hyb-deye')}
      />

      <TechnicalNiche3D
        trunkingSegments={[
          { pos: [1.5, 1.5, 2.585], args: [1.26, 0.055, 0.065] },
          { pos: [1.5, 1.12, 2.585], args: [1.26, 0.055, 0.065] },
          { pos: [0.9, 1.31, 2.585], args: [0.055, 0.38, 0.065] },
          { pos: [2.1, 1.31, 2.585], args: [0.055, 0.38, 0.065] },
        ]}
      >
        <pointLight
          position={[1.48, 1.93, 2.78]}
          color={haloColor}
          intensity={isBlackout ? 1.5 : isNight ? 1.1 : 0.3}
          distance={2.6}
        />

        {/* Upper Left: Suntree FV DC Protection Box */}
        <SuntreeDcBox3D
          position={[1.0, 1.98, 2.615]}
          isSelected={smartSelected}
          onSelect={() => onSelectHotspot('hyb-smart-dc')}
        />

        {/* Upper Center: Deye SUN-8K-SG01LP1-US Split-Phase 120/240V */}
        <group
          position={[1.48, 1.93, 2.63]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectHotspot('hyb-deye');
          }}
        >
          {/* Rear vertical emerald/cyan halo strips */}
          {[-0.215, 0.215].map((lx, idx) => (
            <mesh key={idx} position={[lx, 0, -0.055]}>
              <boxGeometry args={[0.025, 0.52, 0.02]} />
              <meshStandardMaterial
                color={haloColor}
                emissive={haloColor}
                emissiveIntensity={isBlackout ? 3.2 : isNight ? 2.2 : 1.1}
              />
            </mesh>
          ))}
          {/* Pearl white body + black side cooling heatsinks */}
          <mesh castShadow>
            <boxGeometry args={[0.4, 0.56, 0.14]} />
            <meshStandardMaterial
              color={deyeSelected ? '#fffbeb' : '#F8FAFC'}
              roughness={0.3}
              metalness={0.18}
            />
          </mesh>
          <mesh position={[-0.205, 0, -0.01]}>
            <boxGeometry args={[0.03, 0.52, 0.12]} />
            <meshStandardMaterial color="#181C20" roughness={0.6} />
          </mesh>
          <mesh position={[0.205, 0, -0.01]}>
            <boxGeometry args={[0.03, 0.52, 0.12]} />
            <meshStandardMaterial color="#181C20" roughness={0.6} />
          </mesh>
          {/* Color LCD Touchscreen */}
          <mesh position={[0, 0.06, 0.072]}>
            <planeGeometry args={[0.22, 0.15]} />
            <meshStandardMaterial
              map={deyeScreenTex}
              emissive="#ffffff"
              emissiveMap={deyeScreenTex}
              emissiveIntensity={isNight || isBlackout ? 1.3 : 0.85}
            />
          </mesh>
          {/* Bottom wiring gland skirt */}
          <mesh position={[0, -0.24, 0]}>
            <boxGeometry args={[0.38, 0.08, 0.13]} />
            <meshStandardMaterial color="#1e293b" />
          </mesh>
        </group>

        {/* Upper Right: Critical Loads Subpanel + Manual Bypass Rotary Switch */}
        <SmokedAcPanel3D
          position={[1.96, 2.02, 2.615]}
          isSelected={selectedHotspot === 'hyb-subpanel'}
          onSelect={() => onSelectHotspot('hyb-subpanel')}
        />
        <group
          position={[1.96, 1.74, 2.61]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectHotspot('hyb-subpanel');
          }}
        >
          <mesh castShadow>
            <boxGeometry args={[0.2, 0.16, 0.09]} />
            <meshStandardMaterial color="#E2E8F0" roughness={0.45} />
          </mesh>
          <mesh position={[0, 0, 0.048]}>
            <boxGeometry args={[0.07, 0.07, 0.015]} />
            <meshStandardMaterial color="#facc15" />
          </mesh>
          <mesh position={[0, 0, 0.06]}>
            <boxGeometry args={[0.035, 0.05, 0.016]} />
            <meshStandardMaterial color="#ef4444" />
          </mesh>
        </group>

        {/* Middle Tier: 250A DC Battery Breaker + Smart Meter CT */}
        <group
          position={[1.18, 1.31, 2.61]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectHotspot('hyb-smart-dc');
          }}
        >
          <mesh castShadow>
            <boxGeometry args={[0.22, 0.22, 0.1]} />
            <meshStandardMaterial color="#1e293b" roughness={0.45} />
          </mesh>
          <mesh position={[0, 0, 0.055]}>
            <boxGeometry args={[0.08, 0.1, 0.02]} />
            <meshStandardMaterial color="#dc2626" />
          </mesh>
        </group>

        <group
          position={[1.82, 1.31, 2.61]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectHotspot('hyb-smart-dc');
          }}
        >
          <mesh castShadow>
            <boxGeometry args={[0.24, 0.2, 0.09]} />
            <meshStandardMaterial color="#1e293b" roughness={0.35} />
          </mesh>
          <mesh position={[0, 0, 0.048]}>
            <planeGeometry args={[0.18, 0.12]} />
            <meshStandardMaterial
              map={smartTex}
              emissive="#ffffff"
              emissiveMap={smartTex}
              emissiveIntensity={isBlackout ? 0.25 : 1.0}
            />
          </mesh>
        </group>

        {/* Lower Tier: 3x Modular LiFePO4 Battery Stack (15.3 kWh) */}
        <group
          position={[1.5, 0.58, 2.63]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectHotspot('hyb-batteries');
          }}
        >
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.82, 0.78, 0.16]} />
            <meshStandardMaterial color="#181C20" metalness={0.35} roughness={0.45} />
          </mesh>
          {[-0.23, 0, 0.23].map((y, idx) => (
            <group key={idx} position={[0, y, 0.015]}>
              <mesh>
                <boxGeometry args={[0.74, 0.19, 0.15]} />
                <meshStandardMaterial
                  color={batSelected ? '#fffbeb' : '#F8FAFC'}
                  roughness={0.32}
                />
              </mesh>
              <mesh position={[0, 0, 0.078]}>
                <boxGeometry args={[0.48, 0.03, 0.01]} />
                <meshStandardMaterial
                  color={haloColor}
                  emissive={haloColor}
                  emissiveIntensity={isBlackout ? 2.6 : 1.7}
                />
              </mesh>
            </group>
          ))}
          {/* 2/0 AWG Red & Black battery power leads rising to trunking */}
          <mesh position={[-0.18, 0.46, 0]}>
            <cylinderGeometry args={[0.016, 0.016, 0.2, 8]} />
            <meshStandardMaterial color="#dc2626" />
          </mesh>
          <mesh position={[-0.1, 0.46, 0]}>
            <cylinderGeometry args={[0.016, 0.016, 0.2, 8]} />
            <meshStandardMaterial color="#0f172a" />
          </mesh>
        </group>
      </TechnicalNiche3D>

      <CfePedestal3D
        mode="bidirectional"
        isBlackout={isBlackout}
        isSelected={selectedHotspot === 'hyb-cfe'}
        onSelect={() => onSelectHotspot('hyb-cfe')}
      />
    </group>
  );
}
