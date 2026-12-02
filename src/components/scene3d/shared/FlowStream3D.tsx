'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export interface FlowStream3DProps {
  points: [number, number, number][];
  color: string;
  active: boolean;
  reverse?: boolean;
  speed?: number;
  count?: number;
  tubeRadius?: number;
  sphereRadius?: number;
  showInactiveConduit?: boolean;
}

/** Reusable glowing CatmullRom energy conduit with animated directional spheres */
export function FlowStream3D({
  points,
  color,
  active,
  reverse = false,
  speed = 0.55,
  count = 4,
  tubeRadius = 0.019,
  sphereRadius = 0.048,
  showInactiveConduit = true,
}: FlowStream3DProps) {
  const curve = useMemo(
    () => new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p))),
    [points]
  );

  const tubeGeom = useMemo(
    () => new THREE.TubeGeometry(curve, 24, tubeRadius, 8, false),
    [curve, tubeRadius]
  );

  const meshRefs = useRef<(THREE.Mesh | null)[]>([]);

  useFrame(({ clock }) => {
    if (!active) return;
    const tBase = clock.getElapsedTime() * speed;
    for (let i = 0; i < count; i++) {
      const m = meshRefs.current[i];
      if (!m) continue;
      let t = (tBase + i / count) % 1;
      if (reverse) t = 1 - t;
      m.position.copy(curve.getPointAt(t));
    }
  });

  if (!active && !showInactiveConduit) return null;

  return (
    <group>
      <mesh geometry={tubeGeom}>
        <meshStandardMaterial
          color={active ? color : '#334155'}
          emissive={active ? color : '#000000'}
          emissiveIntensity={active ? 0.6 : 0}
          roughness={0.45}
        />
      </mesh>
      {active &&
        Array.from({ length: count }).map((_, i) => (
          <mesh
            key={i}
            ref={(el) => {
              meshRefs.current[i] = el;
            }}
          >
            <sphereGeometry args={[sphereRadius, 10, 10]} />
            <meshStandardMaterial
              color={color}
              emissive={color}
              emissiveIntensity={2.8}
            />
          </mesh>
        ))}
    </group>
  );
}
