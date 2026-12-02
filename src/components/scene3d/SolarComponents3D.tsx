'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { HotspotId, SolarConfigurationSpec } from '@/types/solar';
import { HOUSE_HALF_W, ROOF_ANGLE, ROOF_RIDGE_Y } from './HouseModel';
import { getSolarPanelTexture } from './textures';
import { OffGridVictronSystem3D } from './offgrid/OffGridVictronSystem3D';

interface SolarComponents3DProps {
  config: SolarConfigurationSpec;
  isNight: boolean;
  isBlackout: boolean;
  selectedHotspot: HotspotId | null;
  onSelectHotspot: (id: HotspotId) => void;
}

function AnimatedVisibility({
  visible,
  children,
}: {
  visible: boolean;
  children: React.ReactNode;
}) {
  const groupRef = useRef<THREE.Group>(null);
  useFrame(() => {
    if (!groupRef.current) return;
    const target = visible ? 1 : 0.001;
    groupRef.current.scale.lerp(new THREE.Vector3(target, target, target), 0.14);
    groupRef.current.visible = groupRef.current.scale.x > 0.02;
  });
  return <group ref={groupRef}>{children}</group>;
}

export function SolarComponents3D({
  config,
  isNight,
  isBlackout,
  selectedHotspot,
  onSelectHotspot,
}: SolarComponents3DProps) {
  const solarTex = useMemo(() => getSolarPanelTexture(), []);

  // Exact center of the -X pitched roof slope
  const slopeOverhangX = HOUSE_HALF_W + 0.38;
  const midX = slopeOverhangX / 2;
  const midY = ROOF_RIDGE_Y - midX * Math.tan(ROOF_ANGLE) + 0.15;

  // 3 rows along slope (local X) × 4 columns along ridge (local Z) = 12 flush panels (matches reference!)
  const panelGrid = useMemo(() => {
    const rows = [-0.88, 0, 0.88];
    const cols = [-1.47, -0.49, 0.49, 1.47];
    const coords: [number, number][] = [];
    for (const r of rows) {
      for (const c of cols) coords.push([r, c]);
    }
    return coords;
  }, []);

  const inverterAccent =
    config.id === 'hybrid-backup'
      ? '#10b981'
      : config.id === 'off-grid'
      ? '#a855f7'
      : config.id === 'backup-only'
      ? '#06b6d4'
      : '#f59e0b';

  const inverterOnline = config.hasBlackoutBackup || (!isBlackout && !isNight);
  const isOffGrid = config.id === 'off-grid';

  return (
    <group name="solar-equipment">
      {/* 1. FLUSH-MOUNTED 12-PANEL SOLAR ARRAY ON PITCHED ROOF */}
      <AnimatedVisibility visible={config.usesPanels && !isOffGrid}>
        <group
          position={[-midX, midY, 0]}
          rotation={[0, 0, ROOF_ANGLE]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectHotspot('panels');
          }}
        >
          {/* Anodized Aluminum Mounting Rails */}
          {[-1.12, -0.64, -0.24, 0.24, 0.64, 1.12].map((rx, idx) => (
            <mesh key={idx} position={[rx, 0.055, 0]}>
              <boxGeometry args={[0.04, 0.04, 4.08]} />
              <meshStandardMaterial color="#cbd5e1" metalness={0.75} roughness={0.3} />
            </mesh>
          ))}

          {/* 4x3 Gridded Tier 1 Solar Panels */}
          {panelGrid.map(([rx, cz], idx) => (
            <group key={idx} position={[rx, 0.105, cz]}>
              {/* Crisp Silver Aluminum Frame */}
              <mesh castShadow>
                <boxGeometry args={[0.84, 0.036, 0.94]} />
                <meshStandardMaterial
                  color={selectedHotspot === 'panels' ? '#fbbf24' : '#e2e8f0'}
                  metalness={0.7}
                  roughness={0.25}
                />
              </mesh>
              {/* Glass Silicon Cell Surface */}
              <mesh position={[0, 0.02, 0]}>
                <boxGeometry args={[0.78, 0.008, 0.88]} />
                <meshStandardMaterial
                  map={solarTex}
                  emissive={!isNight ? '#1d4ed8' : '#020617'}
                  emissiveIntensity={!isNight ? 0.18 : 0.03}
                  metalness={0.55}
                  roughness={0.14}
                />
              </mesh>
            </group>
          ))}
        </group>
      </AnimatedVisibility>

      {/* 2. MICROINVERTERS (MLPE mounted cleanly along lower roof eave + DTU on wall) */}
      <AnimatedVisibility visible={config.usesMicroinverters}>
        <group
          onClick={(e) => {
            e.stopPropagation();
            onSelectHotspot('microinverters');
          }}
        >
          {[-1.0, 0, 1.0].map((z, idx) => (
            <group key={idx} position={[-2.42, 2.38, z]}>
              <mesh castShadow>
                <boxGeometry args={[0.2, 0.12, 0.34]} />
                <meshStandardMaterial color="#0284c7" metalness={0.5} roughness={0.3} />
              </mesh>
              <mesh position={[-0.11, 0, 0]}>
                <sphereGeometry args={[0.04, 8, 8]} />
                <meshStandardMaterial
                  color={isBlackout ? '#ef4444' : '#38bdf8'}
                  emissive={isBlackout ? '#ef4444' : '#38bdf8'}
                  emissiveIntensity={2.2}
                />
              </mesh>
            </group>
          ))}
          {/* DTU Gateway on Front-Right Technical Wall */}
          <mesh position={[1.38, 1.72, 2.57]} castShadow>
            <boxGeometry args={[0.3, 0.34, 0.14]} />
            <meshStandardMaterial color="#0ea5e9" roughness={0.35} />
          </mesh>
        </group>
      </AnimatedVisibility>

      {/* 3. SLEEK RESIDENTIAL INVERTER (Front-Right Technical Zone) */}
      <AnimatedVisibility visible={!config.usesMicroinverters && !isOffGrid}>
        <group
          position={[1.38, 1.62, 2.58]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectHotspot('inverter');
          }}
        >
          <mesh castShadow>
            <boxGeometry args={[0.52, 0.68, 0.2]} />
            <meshStandardMaterial
              color={selectedHotspot === 'inverter' ? '#fffbeb' : '#f8fafc'}
              metalness={0.2}
              roughness={0.32}
            />
          </mesh>
          <mesh position={[0, 0.3, 0.01]}>
            <boxGeometry args={[0.52, 0.08, 0.2]} />
            <meshStandardMaterial color={inverterAccent} />
          </mesh>
          <mesh position={[0, 0.04, 0.11]}>
            <boxGeometry args={[0.28, 0.18, 0.02]} />
            <meshStandardMaterial
              color={inverterOnline ? inverterAccent : '#ef4444'}
              emissive={inverterOnline ? inverterAccent : '#ef4444'}
              emissiveIntensity={inverterOnline ? 1.8 : 1.0}
            />
          </mesh>
        </group>
      </AnimatedVisibility>

      {/* 4. LiFePO4 MODULAR BATTERY STACK (Clean white tower on patio) */}
      <AnimatedVisibility visible={config.usesBatteries && !isOffGrid}>
        <group
          position={[1.38, 0.58, 2.66]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectHotspot('battery');
          }}
        >
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.62, 0.92, 0.32]} />
            <meshStandardMaterial color="#1e293b" metalness={0.35} roughness={0.4} />
          </mesh>
          {[-0.26, 0, 0.26].map((y, idx) => (
            <group key={idx} position={[0, y, 0.02]}>
              <mesh>
                <boxGeometry args={[0.56, 0.21, 0.3]} />
                <meshStandardMaterial color="#f8fafc" roughness={0.35} />
              </mesh>
              <mesh position={[0, 0, 0.16]}>
                <boxGeometry args={[0.36, 0.035, 0.02]} />
                <meshStandardMaterial
                  color={isBlackout ? '#22d3ee' : '#10b981'}
                  emissive={isBlackout ? '#22d3ee' : '#10b981'}
                  emissiveIntensity={2.0}
                />
              </mesh>
            </group>
          ))}
        </group>
      </AnimatedVisibility>

      {/* 5. NOM-001-SEDE PROTECTION CABINET */}
      <AnimatedVisibility visible={!isOffGrid}>
        <group
          position={[1.98, 1.56, 2.56]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectHotspot('protections');
          }}
        >
          <mesh castShadow>
            <boxGeometry args={[0.38, 0.5, 0.18]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.35} roughness={0.4} />
          </mesh>
          <mesh position={[0, 0.08, 0.1]}>
            <boxGeometry args={[0.12, 0.12, 0.04]} />
            <meshStandardMaterial color="#ef4444" />
          </mesh>
          <mesh position={[0, -0.14, 0.1]}>
            <boxGeometry args={[0.28, 0.06, 0.02]} />
            <meshStandardMaterial color="#facc15" />
          </mesh>
        </group>
      </AnimatedVisibility>

      {/* 6. SMART METER + CT SENSORS */}
      <AnimatedVisibility visible={config.usesSmartMeter}>
        <group
          position={[1.98, 0.94, 2.55]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectHotspot('smart-meter');
          }}
        >
          <mesh castShadow>
            <boxGeometry args={[0.28, 0.28, 0.14]} />
            <meshStandardMaterial color="#1e293b" roughness={0.35} />
          </mesh>
          <mesh position={[0, 0.02, 0.08]}>
            <boxGeometry args={[0.18, 0.1, 0.02]} />
            <meshStandardMaterial
              color="#f97316"
              emissive="#f97316"
              emissiveIntensity={2.2}
            />
          </mesh>
        </group>
      </AnimatedVisibility>

      {/* 7. CFE BIDIRECTIONAL METER PEDESTAL (Right edge of patio) */}
      <AnimatedVisibility visible={config.usesCFE}>
        <group
          position={[2.75, 0.72, 2.15]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectHotspot('cfe-meter');
          }}
        >
          {/* Sleek Concrete Pedestal */}
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.34, 1.24, 0.34]} />
            <meshStandardMaterial color="#e2e8f0" roughness={0.7} />
          </mesh>
          {/* Meter Socket */}
          <mesh position={[0, 0.24, 0.18]}>
            <boxGeometry args={[0.24, 0.32, 0.1]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.4} />
          </mesh>
          {/* Glass Dome */}
          <mesh position={[0, 0.24, 0.26]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.095, 0.095, 0.1, 16]} />
            <meshStandardMaterial
              color={isBlackout ? '#ef4444' : '#38bdf8'}
              emissive={isBlackout ? '#ef4444' : '#0284c7'}
              emissiveIntensity={1.5}
              transparent
              opacity={0.85}
            />
          </mesh>
        </group>
      </AnimatedVisibility>

      {/* 8. OFF-GRID 3-PHASE 9 kVA VICTRON + BSLBATT SYSTEM (Exclusively mounted in 'off-grid') */}
      {isOffGrid && (
        <OffGridVictronSystem3D
          isNight={isNight}
          selectedHotspot={selectedHotspot}
          onSelectHotspot={onSelectHotspot}
        />
      )}
    </group>
  );
}
