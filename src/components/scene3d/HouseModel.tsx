'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface HouseModelProps {
  isNight: boolean;
  houseHasPower: boolean;
  usesCFE: boolean;
  isBlackout: boolean;
}

export function HouseModel({
  isNight,
  houseHasPower,
  usesCFE,
  isBlackout,
}: HouseModelProps) {
  const lampRef = useRef<THREE.PointLight>(null);

  useFrame(({ clock }) => {
    if (lampRef.current) {
      const targetIntensity = houseHasPower ? (isNight ? 3.2 : 0.7) : 0;
      lampRef.current.intensity = THREE.MathUtils.lerp(
        lampRef.current.intensity,
        targetIntensity,
        0.1
      );
      if (isBlackout && !houseHasPower) {
        lampRef.current.intensity = Math.max(0, Math.sin(clock.elapsedTime * 20) * 0.05);
      }
    }
  });

  const windowEmissive = houseHasPower ? (isNight ? '#fbbf24' : '#fde68a') : '#0f172a';
  const windowEmissiveIntensity = houseHasPower ? (isNight ? 1.6 : 0.35) : 0.05;

  return (
    <group name="show-house">
      {/* Ground Plinth & Yard */}
      <mesh position={[0, -0.25, 0]} receiveShadow>
        <boxGeometry args={[12.5, 0.5, 9.5]} />
        <meshStandardMaterial color={isNight ? '#0f172a' : '#1e293b'} roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.02, 0]} receiveShadow>
        <boxGeometry args={[11.6, 0.06, 8.6]} />
        <meshStandardMaterial color={isNight ? '#132a1e' : '#1e3a2b'} roughness={0.95} />
      </mesh>
      {/* Concrete Patio Base */}
      <mesh position={[-0.6, 0.08, 0.2]} receiveShadow>
        <boxGeometry args={[7.4, 0.14, 5.8]} />
        <meshStandardMaterial color="#334155" roughness={0.85} />
      </mesh>

      {/* Main Architectural House Body */}
      <mesh position={[-1.0, 1.45, -0.2]} castShadow receiveShadow>
        <boxGeometry args={[5.4, 2.6, 4.2]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.6} />
      </mesh>

      {/* Warm Wood Accent Facade */}
      <mesh position={[-2.9, 1.45, 1.92]} castShadow>
        <boxGeometry args={[1.5, 2.5, 0.12]} />
        <meshStandardMaterial color="#92400e" roughness={0.75} />
      </mesh>

      {/* Modern Roof Parapet & Angled Solar Deck */}
      <mesh position={[-1.0, 2.86, -0.2]} castShadow receiveShadow>
        <boxGeometry args={[5.8, 0.24, 4.6]} />
        <meshStandardMaterial color="#334155" roughness={0.5} />
      </mesh>
      {/* Subtle Sloped Roof Riser for Panels */}
      <mesh position={[-1.0, 3.05, -0.3]} rotation={[0.14, 0, 0]} receiveShadow>
        <boxGeometry args={[5.2, 0.12, 3.9]} />
        <meshStandardMaterial color="#475569" roughness={0.7} />
      </mesh>

      {/* Technical Equipment Wall (Right Facade — Clean Showcase) */}
      <mesh position={[1.82, 1.35, -0.2]} castShadow receiveShadow>
        <boxGeometry args={[0.28, 2.4, 3.8]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.55} />
      </mesh>
      {/* Equipment Wall Dark Backing Plate */}
      <mesh position={[1.98, 1.4, -0.2]} receiveShadow>
        <boxGeometry args={[0.05, 2.1, 3.5]} />
        <meshStandardMaterial color="#1e293b" roughness={0.5} />
      </mesh>

      {/* Front Glass Windows (Respond to Power State) */}
      <mesh position={[-0.6, 1.55, 1.92]}>
        <boxGeometry args={[2.3, 1.25, 0.08]} />
        <meshStandardMaterial
          color={houseHasPower ? '#fef3c7' : '#1e293b'}
          emissive={windowEmissive}
          emissiveIntensity={windowEmissiveIntensity}
          roughness={0.2}
          metalness={0.3}
        />
      </mesh>
      {/* Window Mullion */}
      <mesh position={[-0.6, 1.55, 1.97]}>
        <boxGeometry args={[0.08, 1.28, 0.05]} />
        <meshStandardMaterial color="#0f172a" />
      </mesh>

      {/* Front Door */}
      <mesh position={[-2.9, 1.08, 1.99]}>
        <boxGeometry args={[0.85, 1.85, 0.08]} />
        <meshStandardMaterial color="#451a03" roughness={0.6} />
      </mesh>

      {/* Side Window */}
      <mesh position={[-3.72, 1.55, -0.1]}>
        <boxGeometry args={[0.08, 1.2, 2.0]} />
        <meshStandardMaterial
          color={houseHasPower ? '#fef3c7' : '#1e293b'}
          emissive={windowEmissive}
          emissiveIntensity={windowEmissiveIntensity}
          roughness={0.2}
        />
      </mesh>

      {/* Interior Warm Spill Light */}
      <pointLight
        ref={lampRef}
        position={[-0.6, 1.6, 2.6]}
        color="#fbbf24"
        distance={7}
        intensity={1.5}
      />

      {/* Minimalist Architectural Trees */}
      {[-4.6, -4.4].map((x, idx) => (
        <group key={idx} position={[x, 0.05, idx === 0 ? 2.4 : -2.3]}>
          <mesh position={[0, 0.5, 0]} castShadow>
            <cylinderGeometry args={[0.09, 0.13, 1.0, 8]} />
            <meshStandardMaterial color="#5c4033" />
          </mesh>
          <mesh position={[0, 1.35, 0]} castShadow>
            <coneGeometry args={[0.62, 1.4, 7]} />
            <meshStandardMaterial color={isNight ? '#14532d' : '#15803d'} roughness={0.85} />
          </mesh>
        </group>
      ))}

      {/* Exterior CFE Utility Pole (Hidden in Off-Grid) */}
      {usesCFE && (
        <group position={[4.8, 0.05, -0.4]}>
          {/* Concrete Pole */}
          <mesh position={[0, 2.35, 0]} castShadow>
            <cylinderGeometry args={[0.11, 0.17, 4.7, 10]} />
            <meshStandardMaterial color="#64748b" roughness={0.9} />
          </mesh>
          {/* Crossarm */}
          <mesh position={[0, 4.2, 0]} castShadow>
            <boxGeometry args={[1.5, 0.1, 0.1]} />
            <meshStandardMaterial color="#475569" />
          </mesh>
          {/* CFE Transformer Drum */}
          <mesh position={[-0.22, 3.55, 0]} castShadow>
            <cylinderGeometry args={[0.22, 0.22, 0.65, 12]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.35} roughness={0.5} />
          </mesh>
          {/* Grid Status Beacon on Pole */}
          <mesh position={[0, 4.55, 0]}>
            <sphereGeometry args={[0.14, 12, 12]} />
            <meshStandardMaterial
              color={isBlackout ? '#ef4444' : '#38bdf8'}
              emissive={isBlackout ? '#ef4444' : '#38bdf8'}
              emissiveIntensity={isBlackout ? 2.5 : 1.5}
            />
          </mesh>
        </group>
      )}
    </group>
  );
}
