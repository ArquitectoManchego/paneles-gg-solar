'use client';

import { useMemo } from 'react';
import { getSlottedTrunkingTexture } from '../textures';

interface TrunkingSegment {
  pos: [number, number, number];
  args: [number, number, number];
}

interface TechnicalNiche3DProps {
  children: React.ReactNode;
  trunkingSegments?: TrunkingSegment[];
}

/** Shallow built-in technical niche backing & dark slate perimeter frame on front-right wall */
export function TechnicalNiche3D({
  children,
  trunkingSegments = [],
}: TechnicalNiche3DProps) {
  const trunkingTex = useMemo(() => getSlottedTrunkingTexture(), []);

  return (
    <group name="technical-niche">
      {/* Light industrial niche backing panel */}
      <mesh position={[1.5, 1.25, 2.525]} receiveShadow>
        <boxGeometry args={[1.36, 2.22, 0.05]} />
        <meshStandardMaterial color="#DCE3EA" roughness={0.65} />
      </mesh>
      {/* Top, left, right perimeter trim frame */}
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

      {/* Optional industrial slotted gray cable trunking (#8E959B) */}
      {trunkingSegments.map((seg, idx) => (
        <mesh key={idx} position={seg.pos} castShadow>
          <boxGeometry args={seg.args} />
          <meshStandardMaterial
            map={trunkingTex}
            color="#9ba2a8"
            roughness={0.58}
            metalness={0.18}
          />
        </mesh>
      ))}

      {children}
    </group>
  );
}
