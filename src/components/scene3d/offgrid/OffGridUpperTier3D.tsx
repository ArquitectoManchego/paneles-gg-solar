'use client';

import { HotspotId } from '@/types/solar';

interface OffGridUpperTier3DProps {
  isNight: boolean;
  selectedHotspot: HotspotId | null;
  onSelectHotspot: (id: HotspotId) => void;
}

const MULTIPLUS_XS = [1.32, 1.62, 1.92];

/** Upper tier: 3x Victron MultiPlus-II 48/3000 with emerald LED backlights + stacked DC/AC NOM boxes */
export function OffGridUpperTier3D({
  isNight,
  selectedHotspot,
  onSelectHotspot,
}: OffGridUpperTier3DProps) {
  const ledIntensity = isNight ? 3.4 : 1.25;
  const invSelected = selectedHotspot === 'offgrid-multiplus';
  const protSelected = selectedHotspot === 'offgrid-protections';

  return (
    <group name="offgrid-upper-tier">
      {/* 3x Victron MultiPlus-II 48/3000 in horizontal ventilated row */}
      <group
        onClick={(e) => {
          e.stopPropagation();
          onSelectHotspot('offgrid-multiplus');
        }}
      >
        {MULTIPLUS_XS.map((x, idx) => (
          <group key={idx} position={[x, 1.97, 2.63]}>
            {/* Vertical Emerald LED backlight strips on left & right rear edges */}
            {[-0.122, 0.122].map((lx, lIdx) => (
              <mesh key={lIdx} position={[lx, 0, -0.056]}>
                <boxGeometry args={[0.026, 0.44, 0.022]} />
                <meshStandardMaterial
                  color="#00FF66"
                  emissive="#00FF66"
                  emissiveIntensity={ledIntensity}
                />
              </mesh>
            ))}

            {/* Main Victron Blue enclosure (#0066B3) */}
            <mesh castShadow>
              <boxGeometry args={[0.23, 0.37, 0.13]} />
              <meshStandardMaterial
                color={invSelected ? '#0284c7' : '#0066B3'}
                metalness={0.25}
                roughness={0.38}
              />
            </mesh>

            {/* Thin horizontal Victron red accent stripe */}
            <mesh position={[0, -0.11, 0.005]}>
              <boxGeometry args={[0.232, 0.018, 0.128]} />
              <meshStandardMaterial color="#D9232E" roughness={0.4} />
            </mesh>

            {/* Black bottom connection cover (#181C20) */}
            <mesh position={[0, -0.175, 0]} castShadow>
              <boxGeometry args={[0.23, 0.11, 0.125]} />
              <meshStandardMaterial color="#181C20" roughness={0.55} />
            </mesh>

            {/* Front status indicator LEDs */}
            {[-0.04, 0, 0.04].map((dotX, dIdx) => (
              <mesh key={dIdx} position={[dotX, 0.06, 0.068]}>
                <boxGeometry args={[0.014, 0.014, 0.008]} />
                <meshStandardMaterial
                  color={dIdx === 0 ? '#00FF66' : '#38BDF8'}
                  emissive={dIdx === 0 ? '#00FF66' : '#38BDF8'}
                  emissiveIntensity={isNight ? 2.2 : 1.3}
                />
              </mesh>
            ))}
          </group>
        ))}
      </group>

      {/* Stacked NOM DC & AC Protection Boxes (left of inverters) */}
      <group
        onClick={(e) => {
          e.stopPropagation();
          onSelectHotspot('offgrid-protections');
        }}
      >
        {/* Top: White Suntree FV DC Protection Box */}
        <group position={[0.99, 2.13, 2.615]}>
          <mesh castShadow>
            <boxGeometry args={[0.22, 0.21, 0.11]} />
            <meshStandardMaterial
              color={protSelected ? '#fef3c7' : '#F8FAFC'}
              roughness={0.4}
            />
          </mesh>
          <mesh position={[0, 0.015, 0.056]}>
            <boxGeometry args={[0.14, 0.075, 0.012]} />
            <meshStandardMaterial color="#1e293b" roughness={0.25} />
          </mesh>
          <mesh position={[-0.03, 0.015, 0.063]}>
            <boxGeometry args={[0.035, 0.035, 0.01]} />
            <meshStandardMaterial color="#ef4444" />
          </mesh>
        </group>

        {/* Bottom: AC Distribution Panel with Smoked Translucent Black Door */}
        <group position={[0.99, 1.85, 2.615]}>
          <mesh castShadow>
            <boxGeometry args={[0.24, 0.27, 0.11]} />
            <meshStandardMaterial
              color={protSelected ? '#fde68a' : '#CBD5E1'}
              metalness={0.3}
              roughness={0.45}
            />
          </mesh>
          {/* Internal 3-phase breaker switches behind smoked door */}
          {[-0.05, 0, 0.05].map((bx, i) => (
            <mesh key={i} position={[bx, 0.01, 0.045]}>
              <boxGeometry args={[0.03, 0.08, 0.02]} />
              <meshStandardMaterial color="#334155" />
            </mesh>
          ))}
          {/* Smoked translucent black door */}
          <mesh position={[0, 0, 0.058]}>
            <boxGeometry args={[0.2, 0.22, 0.012]} />
            <meshStandardMaterial
              color="#0F172A"
              transparent
              opacity={0.82}
              roughness={0.14}
              metalness={0.25}
            />
          </mesh>
        </group>
      </group>
    </group>
  );
}
