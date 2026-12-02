'use client';

import { useMemo } from 'react';
import { HotspotId } from '@/types/solar';
import { getFroniusLcdTexture } from '../textures';
import { TechnicalNiche3D } from '../shared/TechnicalNiche3D';
import { RoofPanelArray3D } from '../shared/RoofPanelArray3D';
import { SuntreeDcBox3D, SmokedAcPanel3D } from '../shared/NomBoxes3D';
import { CfePedestal3D } from '../shared/CfePedestal3D';

interface OnGridStringSystem3DProps {
  isNight: boolean;
  isBlackout: boolean;
  selectedHotspot: HotspotId | null;
  onSelectHotspot: (id: HotspotId) => void;
}

/** Preset 1: Interconectado CFE — 12 Tier 1 panels + Fronius Primo 5 kW + NOM Grounding + Bidireccional CFE */
export function OnGridStringSystem3D({
  isNight,
  isBlackout,
  selectedHotspot,
  onSelectHotspot,
}: OnGridStringSystem3DProps) {
  const lcdTex = useMemo(() => getFroniusLcdTexture(), []);
  const online = !isBlackout && !isNight;
  const invSelected = selectedHotspot === 'str-fronius';

  return (
    <group name="ongrid-string-system">
      <RoofPanelArray3D
        variant="grid-12"
        isNight={isNight}
        isSelected={selectedHotspot === 'str-panels'}
        onSelectPanels={() => onSelectHotspot('str-panels')}
      />

      <TechnicalNiche3D
        trunkingSegments={[
          { pos: [1.5, 1.44, 2.585], args: [1.24, 0.055, 0.06] },
        ]}
      >
        {/* Upper Right: Fronius Primo 5.0-1 (Silver Chassis + Iconic Red Cover + LCD) */}
        <group
          position={[1.68, 1.88, 2.63]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectHotspot('str-fronius');
          }}
        >
          {/* Back brushed silver chassis */}
          <mesh castShadow>
            <boxGeometry args={[0.46, 0.62, 0.14]} />
            <meshStandardMaterial
              color={invSelected ? '#f8fafc' : '#CBD5E1'}
              metalness={0.55}
              roughness={0.32}
            />
          </mesh>
          {/* Iconic Fronius Red upper front faceplate (#E30613) */}
          <mesh position={[0, 0.06, 0.062]} castShadow>
            <boxGeometry args={[0.44, 0.44, 0.04]} />
            <meshStandardMaterial color="#E30613" roughness={0.35} metalness={0.15} />
          </mesh>
          {/* Crisp LCD production display */}
          <mesh position={[0, -0.05, 0.085]}>
            <planeGeometry args={[0.24, 0.15]} />
            <meshStandardMaterial
              map={lcdTex}
              emissive="#ffffff"
              emissiveMap={lcdTex}
              emissiveIntensity={online ? 1.15 : 0.12}
            />
          </mesh>
          {/* Operating / Anti-Island Status LED */}
          <mesh position={[0.14, 0.18, 0.088]}>
            <sphereGeometry args={[0.022, 10, 10]} />
            <meshStandardMaterial
              color={isBlackout ? '#ef4444' : online ? '#10b981' : '#38bdf8'}
              emissive={isBlackout ? '#ef4444' : online ? '#10b981' : '#38bdf8'}
              emissiveIntensity={2.2}
            />
          </mesh>
          {/* Solar.web WiFi Telemetry Fin (clickable hotspot) */}
          <group
            position={[0.18, 0.34, -0.01]}
            onClick={(e) => {
              e.stopPropagation();
              onSelectHotspot('str-monitor');
            }}
          >
            <mesh castShadow>
              <boxGeometry args={[0.045, 0.11, 0.035]} />
              <meshStandardMaterial
                color={selectedHotspot === 'str-monitor' ? '#fbbf24' : '#0f172a'}
              />
            </mesh>
            <mesh position={[0, 0.065, 0]}>
              <sphereGeometry args={[0.018, 8, 8]} />
              <meshStandardMaterial
                color="#38bdf8"
                emissive="#38bdf8"
                emissiveIntensity={isBlackout ? 0.2 : 2.0}
              />
            </mesh>
          </group>
        </group>

        {/* Upper Left: Stacked Suntree DC + Square D AC Protections */}
        <SuntreeDcBox3D
          position={[1.04, 2.08, 2.615]}
          isSelected={selectedHotspot === 'str-protections'}
          onSelect={() => onSelectHotspot('str-protections')}
        />
        <SmokedAcPanel3D
          position={[1.04, 1.74, 2.615]}
          isSelected={selectedHotspot === 'str-protections'}
          onSelect={() => onSelectHotspot('str-protections')}
        />

        {/* Lower Tier: Rigid Galvanized Conduit + Copper Grounding Busbar & Rod */}
        <group
          onClick={(e) => {
            e.stopPropagation();
            onSelectHotspot('str-protections');
          }}
        >
          {/* Galvanized steel conduits */}
          {[1.04, 1.54, 1.82].map((cx, i) => (
            <mesh key={i} position={[cx, 0.88, 2.575]} castShadow>
              <cylinderGeometry args={[0.02, 0.02, 1.1, 10]} />
              <meshStandardMaterial color="#94A3B8" metalness={0.65} roughness={0.35} />
            </mesh>
          ))}
          {/* Unistrut mounting bar */}
          <mesh position={[1.45, 0.92, 2.565]}>
            <boxGeometry args={[1.05, 0.045, 0.035]} />
            <meshStandardMaterial color="#64748B" metalness={0.6} />
          </mesh>
          {/* Copper Grounding Busbar & Rod descending to patio (NOM-001-SEDE Art. 690) */}
          <mesh position={[1.04, 0.68, 2.605]}>
            <boxGeometry args={[0.16, 0.04, 0.025]} />
            <meshStandardMaterial color="#B87333" metalness={0.85} roughness={0.25} />
          </mesh>
          <mesh position={[1.04, 0.42, 2.605]}>
            <cylinderGeometry args={[0.012, 0.012, 0.52, 8]} />
            <meshStandardMaterial color="#B87333" metalness={0.85} roughness={0.25} />
          </mesh>
        </group>
      </TechnicalNiche3D>

      <CfePedestal3D
        mode="bidirectional"
        isBlackout={isBlackout}
        isSelected={selectedHotspot === 'str-cfe'}
        onSelect={() => onSelectHotspot('str-cfe')}
      />
    </group>
  );
}
