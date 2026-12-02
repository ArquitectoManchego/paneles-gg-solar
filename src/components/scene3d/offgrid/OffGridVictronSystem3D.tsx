'use client';

import { HotspotId } from '@/types/solar';
import { OffGridRoofPanels3D } from './OffGridRoofPanels3D';
import { OffGridUpperTier3D } from './OffGridUpperTier3D';
import { OffGridMidLowerTier3D } from './OffGridMidLowerTier3D';

interface OffGridVictronSystem3DProps {
  isNight: boolean;
  selectedHotspot: HotspotId | null;
  onSelectHotspot: (id: HotspotId) => void;
}

/** Complete 3-phase 9 kVA 48V Off-Grid Victron + BSLBATT technical arrangement */
export function OffGridVictronSystem3D({
  isNight,
  selectedHotspot,
  onSelectHotspot,
}: OffGridVictronSystem3DProps) {
  return (
    <group name="offgrid-victron-system">
      {/* Shallow architectural technical niche backing & crisp frame on front-right wall */}
      <mesh position={[1.5, 1.25, 2.525]} receiveShadow>
        <boxGeometry args={[1.36, 2.22, 0.05]} />
        <meshStandardMaterial color="#DCE3EA" roughness={0.65} />
      </mesh>
      {/* Top, Left, Right shallow niche trim frame */}
      <mesh position={[1.5, 2.37, 2.55]} castShadow>
        <boxGeometry args={[1.4, 0.04, 0.1]} />
        <meshStandardMaterial color="#334155" roughness={0.5} />
      </mesh>
      <mesh position={[0.81, 1.25, 2.55]} castShadow>
        <boxGeometry args={[0.04, 2.24, 0.1]} />
        <meshStandardMaterial color="#334155" roughness={0.5} />
      </mesh>
      <mesh position={[2.19, 1.25, 2.55]} castShadow>
        <boxGeometry args={[0.04, 2.24, 0.1]} />
        <meshStandardMaterial color="#334155" roughness={0.5} />
      </mesh>

      {/* Subtle emerald backlight wash behind the 3 MultiPlus-II inverters */}
      <pointLight
        position={[1.62, 1.97, 2.75]}
        color="#00FF66"
        intensity={isNight ? 1.4 : 0.25}
        distance={2.6}
      />

      <OffGridRoofPanels3D
        isNight={isNight}
        selectedHotspot={selectedHotspot}
        onSelectHotspot={onSelectHotspot}
      />
      <OffGridUpperTier3D
        isNight={isNight}
        selectedHotspot={selectedHotspot}
        onSelectHotspot={onSelectHotspot}
      />
      <OffGridMidLowerTier3D
        isNight={isNight}
        selectedHotspot={selectedHotspot}
        onSelectHotspot={onSelectHotspot}
      />
    </group>
  );
}
