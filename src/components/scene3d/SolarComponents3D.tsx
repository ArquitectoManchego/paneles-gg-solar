'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { HotspotId, SolarConfigurationSpec } from '@/types/solar';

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
  const panelCoords: [number, number][] = [
    [-2.5, -1.15],
    [-1.5, -1.15],
    [-0.5, -1.15],
    [0.5, -1.15],
    [-2.5, 0.45],
    [-1.5, 0.45],
    [-0.5, 0.45],
    [0.5, 0.45],
  ];

  const inverterColor =
    config.id === 'hybrid-backup'
      ? '#10b981'
      : config.id === 'off-grid'
      ? '#a855f7'
      : config.id === 'backup-only'
      ? '#06b6d4'
      : '#f59e0b';

  const inverterOnline = config.hasBlackoutBackup || (!isBlackout && !isNight);

  return (
    <group name="solar-equipment">
      {/* 1. ROOF SOLAR PANELS */}
      <AnimatedVisibility visible={config.usesPanels}>
        <group
          position={[0, 3.28, 0]}
          rotation={[0.14, 0, 0]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectHotspot('panels');
          }}
        >
          {/* Aluminum Mounting Rails */}
          {[-1.55, -0.75, 0.05, 0.85].map((z, idx) => (
            <mesh key={idx} position={[-1.0, -0.06, z]}>
              <boxGeometry args={[4.4, 0.05, 0.06]} />
              <meshStandardMaterial color="#cbd5e1" metalness={0.7} roughness={0.3} />
            </mesh>
          ))}
          {panelCoords.map(([x, z], idx) => (
            <group key={idx} position={[x, 0.02, z]}>
              {/* Frame */}
              <mesh castShadow>
                <boxGeometry args={[0.92, 0.05, 1.45]} />
                <meshStandardMaterial
                  color={selectedHotspot === 'panels' ? '#fbbf24' : '#94a3b8'}
                  metalness={0.7}
                  roughness={0.3}
                />
              </mesh>
              {/* Photovoltaic Glass Cell Face */}
              <mesh position={[0, 0.032, 0]}>
                <boxGeometry args={[0.86, 0.01, 1.38]} />
                <meshStandardMaterial
                  color="#0c2340"
                  emissive={!isNight ? '#1d4ed8' : '#020617'}
                  emissiveIntensity={!isNight ? 0.28 : 0.04}
                  metalness={0.85}
                  roughness={0.12}
                />
              </mesh>
            </group>
          ))}
        </group>
      </AnimatedVisibility>

      {/* 2. MICROINVERTERS (MLPE under roof + DTU box) */}
      <AnimatedVisibility visible={config.usesMicroinverters}>
        <group
          onClick={(e) => {
            e.stopPropagation();
            onSelectHotspot('microinverters');
          }}
        >
          {[-2.0, 0.0].map((x, idx) => (
            <group key={idx} position={[x, 3.12, 1.35]}>
              <mesh castShadow>
                <boxGeometry args={[0.42, 0.14, 0.24]} />
                <meshStandardMaterial color="#0284c7" metalness={0.5} roughness={0.3} />
              </mesh>
              <mesh position={[0, 0.08, 0.1]}>
                <sphereGeometry args={[0.045, 8, 8]} />
                <meshStandardMaterial
                  color={isBlackout ? '#ef4444' : '#38bdf8'}
                  emissive={isBlackout ? '#ef4444' : '#38bdf8'}
                  emissiveIntensity={2}
                />
              </mesh>
            </group>
          ))}
          {/* DTU Monitoring Box on Wall */}
          <mesh position={[2.08, 1.95, 0.55]} castShadow>
            <boxGeometry args={[0.14, 0.36, 0.28]} />
            <meshStandardMaterial color="#0ea5e9" roughness={0.35} />
          </mesh>
        </group>
      </AnimatedVisibility>

      {/* 3. CENTRAL / HYBRID / OFF-GRID INVERTER */}
      <AnimatedVisibility visible={!config.usesMicroinverters}>
        <group
          position={[2.12, 1.75, 0.55]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectHotspot('inverter');
          }}
        >
          <mesh castShadow>
            <boxGeometry args={[0.24, 0.78, 0.58]} />
            <meshStandardMaterial
              color={selectedHotspot === 'inverter' ? '#f8fafc' : '#e2e8f0'}
              metalness={0.25}
              roughness={0.35}
            />
          </mesh>
          {/* Top Accent Cap */}
          <mesh position={[0.02, 0.35, 0]}>
            <boxGeometry args={[0.24, 0.09, 0.58]} />
            <meshStandardMaterial color={inverterColor} />
          </mesh>
          {/* Glowing Status Screen */}
          <mesh position={[0.13, 0.08, 0]}>
            <boxGeometry args={[0.02, 0.24, 0.32]} />
            <meshStandardMaterial
              color={inverterOnline ? inverterColor : '#ef4444'}
              emissive={inverterOnline ? inverterColor : '#ef4444'}
              emissiveIntensity={inverterOnline ? 1.8 : 1.0}
            />
          </mesh>
        </group>
      </AnimatedVisibility>

      {/* 4. LiFePO4 BATTERY BANK */}
      <AnimatedVisibility visible={config.usesBatteries}>
        <group
          position={[2.18, 0.72, 0.55]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectHotspot('battery');
          }}
        >
          {/* Rack Housing */}
          <mesh castShadow>
            <boxGeometry args={[0.36, 0.96, 0.72]} />
            <meshStandardMaterial color="#0f172a" metalness={0.4} roughness={0.4} />
          </mesh>
          {/* 3 Lithium Modules inside Rack */}
          {[-0.28, 0, 0.28].map((y, idx) => (
            <group key={idx} position={[0.04, y, 0]}>
              <mesh>
                <boxGeometry args={[0.32, 0.22, 0.64]} />
                <meshStandardMaterial color="#f1f5f9" roughness={0.4} />
              </mesh>
              <mesh position={[0.17, 0, 0]}>
                <boxGeometry args={[0.02, 0.04, 0.42]} />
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

      {/* 5. NOM-001-SEDE PROTECTIONS CABINET */}
      <group
        position={[2.1, 1.55, -0.45]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectHotspot('protections');
        }}
      >
        <mesh castShadow>
          <boxGeometry args={[0.2, 0.58, 0.46]} />
          <meshStandardMaterial color="#64748b" metalness={0.3} roughness={0.45} />
        </mesh>
        {/* Red DC Disconnect Handle */}
        <mesh position={[0.11, 0.1, 0]}>
          <boxGeometry args={[0.05, 0.14, 0.14]} />
          <meshStandardMaterial color="#ef4444" />
        </mesh>
        {/* Yellow Warning Strip */}
        <mesh position={[0.11, -0.14, 0]}>
          <boxGeometry args={[0.02, 0.08, 0.34]} />
          <meshStandardMaterial color="#facc15" />
        </mesh>
      </group>

      {/* 6. SMART METER (Zero Export / Hybrid) */}
      <AnimatedVisibility visible={config.usesSmartMeter}>
        <group
          position={[2.08, 0.92, -0.45]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectHotspot('smart-meter');
          }}
        >
          <mesh castShadow>
            <boxGeometry args={[0.16, 0.32, 0.32]} />
            <meshStandardMaterial color="#1e293b" roughness={0.35} />
          </mesh>
          <mesh position={[0.09, 0.02, 0]}>
            <boxGeometry args={[0.02, 0.12, 0.2]} />
            <meshStandardMaterial
              color="#f97316"
              emissive="#f97316"
              emissiveIntensity={2.0}
            />
          </mesh>
        </group>
      </AnimatedVisibility>

      {/* 7. CFE BIDIRECTIONAL METER */}
      <AnimatedVisibility visible={config.usesCFE}>
        <group
          position={[2.1, 1.48, -1.35]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectHotspot('cfe-meter');
          }}
        >
          <mesh castShadow>
            <boxGeometry args={[0.18, 0.48, 0.34]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.4} roughness={0.4} />
          </mesh>
          {/* Glass Dome */}
          <mesh position={[0.13, 0.02, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.12, 0.12, 0.12, 16]} />
            <meshStandardMaterial
              color={isBlackout ? '#ef4444' : '#38bdf8'}
              emissive={isBlackout ? '#ef4444' : '#0284c7'}
              emissiveIntensity={1.4}
              transparent
              opacity={0.85}
            />
          </mesh>
        </group>
      </AnimatedVisibility>
    </group>
  );
}
