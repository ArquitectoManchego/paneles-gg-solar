'use client';

import { HotspotId } from '@/types/solar';
import { TechnicalNiche3D } from '../shared/TechnicalNiche3D';
import { RoofPanelArray3D } from '../shared/RoofPanelArray3D';
import { SmokedAcPanel3D } from '../shared/NomBoxes3D';
import { CfePedestal3D } from '../shared/CfePedestal3D';

interface OnGridMicroSystem3DProps {
  isNight: boolean;
  isBlackout: boolean;
  selectedHotspot: HotspotId | null;
  onSelectHotspot: (id: HotspotId) => void;
}

/** Preset 2: Microinversores MLPE — 3x Hoymiles HMS-2000-4T on roof + AC Combiner + DTU-Pro-S Gateway */
export function OnGridMicroSystem3D({
  isNight,
  isBlackout,
  selectedHotspot,
  onSelectHotspot,
}: OnGridMicroSystem3DProps) {
  const combinerSelected = selectedHotspot === 'mic-combiner';
  const dtuSelected = selectedHotspot === 'mic-dtu';

  return (
    <group name="ongrid-micro-system">
      <RoofPanelArray3D
        variant="micro-12"
        isNight={isNight}
        isBlackout={isBlackout}
        isSelected={selectedHotspot === 'mic-panels'}
        isMicroSelected={selectedHotspot === 'mic-micros'}
        onSelectPanels={() => onSelectHotspot('mic-panels')}
        onSelectMicros={() => onSelectHotspot('mic-micros')}
      />

      {/* Minimalist Wall Niche (no bulky string inverter!) */}
      <TechnicalNiche3D
        trunkingSegments={[
          { pos: [1.5, 1.56, 2.585], args: [1.22, 0.055, 0.06] },
        ]}
      >
        {/* Upper Left: AC Combiner Box IP65 (3 dedicated branch breakers + SPD) */}
        <group
          position={[1.14, 1.94, 2.615]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectHotspot('mic-combiner');
          }}
        >
          <mesh castShadow>
            <boxGeometry args={[0.34, 0.36, 0.12]} />
            <meshStandardMaterial
              color={combinerSelected ? '#fef3c7' : '#E2E8F0'}
              roughness={0.42}
            />
          </mesh>
          <mesh position={[0, 0.03, 0.062]}>
            <boxGeometry args={[0.24, 0.14, 0.015]} />
            <meshStandardMaterial color="#0f172a" roughness={0.25} />
          </mesh>
          {/* 3 Branch Breakers */}
          {[-0.06, 0, 0.06].map((bx, i) => (
            <mesh key={i} position={[bx, 0.03, 0.072]}>
              <boxGeometry args={[0.035, 0.07, 0.01]} />
              <meshStandardMaterial color="#38bdf8" />
            </mesh>
          ))}
          <mesh position={[0, -0.1, 0.065]}>
            <boxGeometry args={[0.24, 0.04, 0.01]} />
            <meshStandardMaterial color="#facc15" />
          </mesh>
        </group>

        {/* Upper Right: Hoymiles DTU-Pro-S Gateway with Dual Sub-1G / WiFi Antennas */}
        <group
          position={[1.76, 1.92, 2.605]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectHotspot('mic-dtu');
          }}
        >
          <mesh castShadow>
            <boxGeometry args={[0.28, 0.18, 0.07]} />
            <meshStandardMaterial
              color={dtuSelected ? '#e0f2fe' : '#F8FAFC'}
              roughness={0.3}
            />
          </mesh>
          {/* Dual vertical black antennas */}
          {[-0.1, 0.1].map((ax, i) => (
            <mesh key={i} position={[ax, 0.19, -0.01]} castShadow>
              <cylinderGeometry args={[0.01, 0.014, 0.24, 8]} />
              <meshStandardMaterial color="#181C20" roughness={0.4} />
            </mesh>
          ))}
          {/* Telemetry status LEDs */}
          {[-0.06, -0.02, 0.02, 0.06].map((lx, i) => (
            <mesh key={i} position={[lx, 0, 0.038]}>
              <sphereGeometry args={[0.012, 8, 8]} />
              <meshStandardMaterial
                color={isBlackout ? '#ef4444' : '#38bdf8'}
                emissive={isBlackout ? '#ef4444' : '#38bdf8'}
                emissiveIntensity={2.1}
              />
            </mesh>
          ))}
        </group>

        {/* Mid-Lower: AC Distribution Panel + Conduit */}
        <SmokedAcPanel3D
          position={[1.14, 1.24, 2.615]}
          isSelected={combinerSelected}
          onSelect={() => onSelectHotspot('mic-combiner')}
        />
        <mesh position={[1.14, 0.72, 2.585]} castShadow>
          <cylinderGeometry args={[0.022, 0.022, 0.85, 10]} />
          <meshStandardMaterial color="#94A3B8" metalness={0.65} roughness={0.35} />
        </mesh>
      </TechnicalNiche3D>

      <CfePedestal3D
        mode="bidirectional"
        isBlackout={isBlackout}
        isSelected={selectedHotspot === 'mic-cfe'}
        onSelect={() => onSelectHotspot('mic-cfe')}
      />
    </group>
  );
}
