'use client';

import { useMemo } from 'react';
import { HotspotId } from '@/types/solar';
import { getGxTouchTexture, getSlottedTrunkingTexture } from '../textures';

interface OffGridMidLowerTier3DProps {
  isNight: boolean;
  selectedHotspot: HotspotId | null;
  onSelectHotspot: (id: HotspotId) => void;
}

const BSLBATT_XS = [1.02, 1.34, 1.66, 1.98];

/** Middle tier (MPPT + 2x Lynx + slotted gray trunking), Lower tier (4x BSLBATT), and GX Touch display */
export function OffGridMidLowerTier3D({
  isNight,
  selectedHotspot,
  onSelectHotspot,
}: OffGridMidLowerTier3DProps) {
  const trunkingTex = useMemo(() => getSlottedTrunkingTexture(), []);
  const gxTouchTex = useMemo(() => getGxTouchTexture(), []);

  const busSelected = selectedHotspot === 'offgrid-mppt-lynx';
  const batSelected = selectedHotspot === 'offgrid-bslbatt';
  const gxSelected = selectedHotspot === 'offgrid-gx-touch';

  return (
    <group name="offgrid-mid-lower-tiers">
      {/* MIDDLE TIER: Slotted Industrial Gray Cable Trunking Frame (#8E959B) */}
      <group name="slotted-trunking-frame">
        {[
          { pos: [1.5, 1.61, 2.59] as [number, number, number], args: [1.28, 0.06, 0.07] as [number, number, number] },
          { pos: [1.5, 1.05, 2.59] as [number, number, number], args: [1.28, 0.06, 0.07] as [number, number, number] },
          { pos: [0.89, 1.33, 2.59] as [number, number, number], args: [0.055, 0.56, 0.07] as [number, number, number] },
          { pos: [1.24, 1.33, 2.59] as [number, number, number], args: [0.055, 0.56, 0.07] as [number, number, number] },
          { pos: [2.11, 1.33, 2.59] as [number, number, number], args: [0.055, 0.56, 0.07] as [number, number, number] },
        ].map((bar, idx) => (
          <mesh key={idx} position={bar.pos} castShadow>
            <boxGeometry args={bar.args} />
            <meshStandardMaterial
              map={trunkingTex}
              color="#9ba2a8"
              roughness={0.58}
              metalness={0.18}
            />
          </mesh>
        ))}
      </group>

      {/* MIDDLE TIER EQUIPMENTS: 1x SmartSolar MPPT 250/100 + 2x Lynx Distributor 1000 */}
      <group
        onClick={(e) => {
          e.stopPropagation();
          onSelectHotspot('offgrid-mppt-lynx');
        }}
      >
        {/* Victron SmartSolar MPPT 250/100 (left bay) */}
        <group position={[1.065, 1.33, 2.61]}>
          <mesh castShadow>
            <boxGeometry args={[0.24, 0.3, 0.11]} />
            <meshStandardMaterial
              color={busSelected ? '#0284c7' : '#0066B3'}
              metalness={0.25}
              roughness={0.38}
            />
          </mesh>
          <mesh position={[0, -0.09, 0.004]}>
            <boxGeometry args={[0.242, 0.016, 0.108]} />
            <meshStandardMaterial color="#D9232E" />
          </mesh>
          <mesh position={[0, -0.14, 0]}>
            <boxGeometry args={[0.24, 0.085, 0.106]} />
            <meshStandardMaterial color="#181C20" roughness={0.55} />
          </mesh>
          <mesh position={[0, 0.04, 0.057]}>
            <boxGeometry args={[0.09, 0.06, 0.008]} />
            <meshStandardMaterial
              color="#0f172a"
              emissive="#38bdf8"
              emissiveIntensity={0.45}
            />
          </mesh>
        </group>

        {/* 2x Victron Lynx Distributor 1000 coupled horizontally (right bay) */}
        {[1.49, 1.86].map((lx, idx) => (
          <group key={idx} position={[lx, 1.33, 2.605]}>
            <mesh castShadow>
              <boxGeometry args={[0.35, 0.2, 0.1]} />
              <meshStandardMaterial
                color={busSelected ? '#0ea5e9' : '#0086A8'}
                metalness={0.28}
                roughness={0.36}
              />
            </mesh>
            <mesh position={[0, -0.045, 0.003]}>
              <boxGeometry args={[0.352, 0.015, 0.098]} />
              <meshStandardMaterial color="#D9232E" />
            </mesh>
            {/* Dark fuse-status strip with green LED indicators */}
            <mesh position={[0, 0.025, 0.052]}>
              <boxGeometry args={[0.28, 0.04, 0.008]} />
              <meshStandardMaterial color="#181C20" />
            </mesh>
            {[-0.09, -0.03, 0.03, 0.09].map((fx, fIdx) => (
              <mesh key={fIdx} position={[fx, 0.025, 0.057]}>
                <boxGeometry args={[0.014, 0.014, 0.005]} />
                <meshStandardMaterial
                  color="#00FF66"
                  emissive="#00FF66"
                  emissiveIntensity={isNight ? 2.1 : 1.2}
                />
              </mesh>
            ))}
          </group>
        ))}

        {/* Inter-Lynx DC busbar coupler collar */}
        <mesh position={[1.675, 1.33, 2.605]}>
          <boxGeometry args={[0.04, 0.17, 0.09]} />
          <meshStandardMaterial color="#181C20" roughness={0.5} />
        </mesh>
      </group>

      {/* LOWER TIER: 4x BSLBATT LiFePO4 Powerwall-style Batteries */}
      <group
        onClick={(e) => {
          e.stopPropagation();
          onSelectHotspot('offgrid-bslbatt');
        }}
      >
        {BSLBATT_XS.map((bx, idx) => (
          <group key={idx} position={[bx, 0.59, 2.62]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[0.26, 0.64, 0.13]} />
              <meshStandardMaterial
                color={batSelected ? '#fffbeb' : '#F8FAFC'}
                roughness={0.32}
                metalness={0.12}
              />
            </mesh>
            {/* Upper-third dark horizontal band with micro-LEDs */}
            <mesh position={[0, 0.15, 0.067]}>
              <boxGeometry args={[0.256, 0.065, 0.012]} />
              <meshStandardMaterial color="#111827" roughness={0.35} />
            </mesh>
            {[-0.06, -0.02, 0.02, 0.06].map((mx, mIdx) => (
              <mesh key={mIdx} position={[mx, 0.15, 0.075]}>
                <boxGeometry args={[0.014, 0.014, 0.005]} />
                <meshStandardMaterial
                  color={mIdx === 3 ? '#38bdf8' : '#10b981'}
                  emissive={mIdx === 3 ? '#38bdf8' : '#10b981'}
                  emissiveIntensity={isNight ? 2.4 : 1.5}
                />
              </mesh>
            ))}
            {/* Bottom black + red accent trim */}
            <mesh position={[0, -0.22, 0.066]}>
              <boxGeometry args={[0.24, 0.045, 0.008]} />
              <meshStandardMaterial color="#181C20" />
            </mesh>
            <mesh position={[0, -0.19, 0.067]}>
              <boxGeometry args={[0.24, 0.014, 0.008]} />
              <meshStandardMaterial color="#DC2626" />
            </mesh>
          </group>
        ))}
      </group>

      {/* EXTERIOR MONITOR: Victron GX Touch mounted on the wall to the left of the niche */}
      <group
        position={[0.7, 1.56, 2.525]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectHotspot('offgrid-gx-touch');
        }}
      >
        <mesh castShadow>
          <boxGeometry args={[0.19, 0.13, 0.025]} />
          <meshStandardMaterial
            color={gxSelected ? '#fbbf24' : '#94A3B8'}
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
            emissiveIntensity={isNight ? 1.35 : 0.85}
            roughness={0.2}
          />
        </mesh>
      </group>
    </group>
  );
}
