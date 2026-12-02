'use client';

import { useMemo } from 'react';
import { HotspotId } from '@/types/solar';
import { getGxTouchTexture } from '../textures';
import { TechnicalNiche3D } from '../shared/TechnicalNiche3D';
import { SmokedAcPanel3D } from '../shared/NomBoxes3D';
import { CfePedestal3D } from '../shared/CfePedestal3D';

interface BackupUpsSystem3DProps {
  isNight: boolean;
  isBlackout: boolean;
  selectedHotspot: HotspotId | null;
  onSelectHotspot: (id: HotspotId) => void;
}

/** Preset 4: Solo Baterías (UPS Solar-Ready) — No roof panels, Victron 5kVA + Lynx + 2x LiFePO4 (10 kWh) + GX Touch */
export function BackupUpsSystem3D({
  isNight,
  isBlackout,
  selectedHotspot,
  onSelectHotspot,
}: BackupUpsSystem3DProps) {
  const gxTouchTex = useMemo(() => getGxTouchTexture(), []);
  const ledIntensity = isBlackout ? 3.5 : isNight ? 2.4 : 1.3;

  return (
    <group name="backup-ups-system">
      <TechnicalNiche3D
        trunkingSegments={[
          { pos: [1.5, 1.5, 2.585], args: [1.26, 0.055, 0.065] },
          { pos: [1.5, 1.12, 2.585], args: [1.26, 0.055, 0.065] },
          { pos: [0.9, 1.31, 2.585], args: [0.055, 0.38, 0.065] },
          { pos: [2.1, 1.31, 2.585], args: [0.055, 0.38, 0.065] },
        ]}
      >
        <pointLight
          position={[1.68, 1.94, 2.75]}
          color="#06B6D4"
          intensity={isBlackout ? 1.5 : isNight ? 1.1 : 0.25}
          distance={2.4}
        />

        {/* Upper Left: Critical Loads Subpanel + Manual Bypass Switch */}
        <SmokedAcPanel3D
          position={[1.06, 2.0, 2.615]}
          isSelected={selectedHotspot === 'bkp-subpanel'}
          onSelect={() => onSelectHotspot('bkp-subpanel')}
        />
        <group
          position={[1.06, 1.72, 2.61]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectHotspot('bkp-subpanel');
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

        {/* Upper Right: 1x Victron MultiPlus-II 48/5000 with Cyan Backlight LEDs */}
        <group
          position={[1.68, 1.94, 2.63]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectHotspot('bkp-multiplus');
          }}
        >
          {[-0.17, 0.17].map((lx, i) => (
            <mesh key={i} position={[lx, 0, -0.055]}>
              <boxGeometry args={[0.028, 0.48, 0.022]} />
              <meshStandardMaterial
                color="#06B6D4"
                emissive="#06B6D4"
                emissiveIntensity={ledIntensity}
              />
            </mesh>
          ))}
          <mesh castShadow>
            <boxGeometry args={[0.32, 0.42, 0.14]} />
            <meshStandardMaterial
              color={selectedHotspot === 'bkp-multiplus' ? '#0284c7' : '#0066B3'}
              metalness={0.25}
              roughness={0.38}
            />
          </mesh>
          <mesh position={[0, -0.13, 0.005]}>
            <boxGeometry args={[0.322, 0.02, 0.138]} />
            <meshStandardMaterial color="#D9232E" />
          </mesh>
          <mesh position={[0, -0.2, 0]}>
            <boxGeometry args={[0.32, 0.11, 0.134]} />
            <meshStandardMaterial color="#181C20" roughness={0.55} />
          </mesh>
          {[-0.05, 0, 0.05].map((dx, i) => (
            <mesh key={i} position={[dx, 0.08, 0.073]}>
              <boxGeometry args={[0.016, 0.016, 0.008]} />
              <meshStandardMaterial
                color={i === 0 ? '#06B6D4' : '#00FF66'}
                emissive={i === 0 ? '#06B6D4' : '#00FF66'}
                emissiveIntensity={2.0}
              />
            </mesh>
          ))}
        </group>

        {/* Middle Tier: DC Battery Disconnect + 1x Victron Lynx Distributor 1000 (Solar-Ready) */}
        <group
          position={[1.08, 1.31, 2.61]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectHotspot('bkp-lynx');
          }}
        >
          <mesh castShadow>
            <boxGeometry args={[0.2, 0.22, 0.1]} />
            <meshStandardMaterial color="#1e293b" roughness={0.45} />
          </mesh>
          <mesh position={[0, 0, 0.055]}>
            <boxGeometry args={[0.075, 0.09, 0.02]} />
            <meshStandardMaterial color="#dc2626" />
          </mesh>
        </group>

        <group
          position={[1.68, 1.31, 2.605]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectHotspot('bkp-lynx');
          }}
        >
          <mesh castShadow>
            <boxGeometry args={[0.48, 0.22, 0.1]} />
            <meshStandardMaterial
              color={selectedHotspot === 'bkp-lynx' ? '#0ea5e9' : '#0086A8'}
              metalness={0.28}
              roughness={0.36}
            />
          </mesh>
          <mesh position={[0, -0.05, 0.003]}>
            <boxGeometry args={[0.482, 0.016, 0.098]} />
            <meshStandardMaterial color="#D9232E" />
          </mesh>
          <mesh position={[0, 0.025, 0.052]}>
            <boxGeometry args={[0.38, 0.045, 0.008]} />
            <meshStandardMaterial color="#181C20" />
          </mesh>
          {[-0.12, -0.04, 0.04, 0.12].map((fx, i) => (
            <mesh key={i} position={[fx, 0.025, 0.057]}>
              <boxGeometry args={[0.016, 0.016, 0.005]} />
              <meshStandardMaterial
                color={i === 3 ? '#38bdf8' : '#00FF66'}
                emissive={i === 3 ? '#38bdf8' : '#00FF66'}
                emissiveIntensity={1.8}
              />
            </mesh>
          ))}
        </group>

        {/* Lower Tier: 2x Wall-Mounted LiFePO4 Batteries (10 kWh total) */}
        <group
          onClick={(e) => {
            e.stopPropagation();
            onSelectHotspot('bkp-batteries');
          }}
        >
          {[1.24, 1.76].map((bx, idx) => (
            <group key={idx} position={[bx, 0.59, 2.62]}>
              <mesh castShadow receiveShadow>
                <boxGeometry args={[0.32, 0.66, 0.14]} />
                <meshStandardMaterial
                  color={selectedHotspot === 'bkp-batteries' ? '#fffbeb' : '#F8FAFC'}
                  roughness={0.32}
                />
              </mesh>
              <mesh position={[0, 0.16, 0.072]}>
                <boxGeometry args={[0.316, 0.068, 0.012]} />
                <meshStandardMaterial color="#111827" roughness={0.35} />
              </mesh>
              {[-0.075, -0.025, 0.025, 0.075].map((mx, mIdx) => (
                <mesh key={mIdx} position={[mx, 0.16, 0.08]}>
                  <boxGeometry args={[0.016, 0.016, 0.005]} />
                  <meshStandardMaterial
                    color={isBlackout ? '#22d3ee' : '#10b981'}
                    emissive={isBlackout ? '#22d3ee' : '#10b981'}
                    emissiveIntensity={2.2}
                  />
                </mesh>
              ))}
              <mesh position={[0, -0.23, 0.072]}>
                <boxGeometry args={[0.28, 0.045, 0.008]} />
                <meshStandardMaterial color="#181C20" />
              </mesh>
              <mesh position={[0, -0.2, 0.073]}>
                <boxGeometry args={[0.28, 0.014, 0.008]} />
                <meshStandardMaterial color="#DC2626" />
              </mesh>
            </group>
          ))}
        </group>
      </TechnicalNiche3D>

      {/* Exterior Wall Monitor: Victron GX Touch */}
      <group
        position={[0.7, 1.56, 2.525]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectHotspot('bkp-cfe-gx');
        }}
      >
        <mesh castShadow>
          <boxGeometry args={[0.19, 0.13, 0.025]} />
          <meshStandardMaterial
            color={selectedHotspot === 'bkp-cfe-gx' ? '#fbbf24' : '#94A3B8'}
            metalness={0.65}
            roughness={0.3}
          />
        </mesh>
        <mesh position={[0, 0, 0.014]}>
          <planeGeometry args={[0.165, 0.105]} />
          <meshStandardMaterial
            map={gxTouchTex}
            emissive="#ffffff"
            emissiveMap={gxTouchTex}
            emissiveIntensity={isNight || isBlackout ? 1.35 : 0.85}
          />
        </mesh>
      </group>

      <CfePedestal3D
        mode="standard"
        isBlackout={isBlackout}
        isSelected={selectedHotspot === 'bkp-cfe-gx'}
        onSelect={() => onSelectHotspot('bkp-cfe-gx')}
      />
    </group>
  );
}
