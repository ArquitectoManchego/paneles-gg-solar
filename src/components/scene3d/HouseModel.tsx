'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getPatioTexture, getStandingSeamRoofTexture } from './textures';
import { HouseLandscape } from './HouseLandscape';

interface HouseModelProps {
  isNight: boolean;
  houseHasPower: boolean;
  usesCFE: boolean;
  isBlackout: boolean;
  isOffGrid?: boolean;
}

// Shared exact roof geometry constants (Ridge runs along Z, width along X)
export const ROOF_EAVE_Y = 2.35;
export const ROOF_RIDGE_Y = 4.15;
export const HOUSE_HALF_W = 2.2;
export const HOUSE_DEPTH = 5.0; // z from -2.5 to +2.5
export const ROOF_ANGLE = Math.atan2(ROOF_RIDGE_Y - ROOF_EAVE_Y, HOUSE_HALF_W);

export function HouseModel({
  isNight,
  houseHasPower,
  usesCFE,
  isBlackout,
  isOffGrid = false,
}: HouseModelProps) {
  const lampRef = useRef<THREE.PointLight>(null);

  const patioTex = useMemo(() => getPatioTexture(), []);
  const roofTex = useMemo(() => getStandingSeamRoofTexture(), []);

  // Extruded pentagonal house shell (exact gable triangle + vertical walls)
  const houseBodyGeom = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-HOUSE_HALF_W, 0);
    shape.lineTo(HOUSE_HALF_W, 0);
    shape.lineTo(HOUSE_HALF_W, ROOF_EAVE_Y);
    shape.lineTo(0, ROOF_RIDGE_Y);
    shape.lineTo(-HOUSE_HALF_W, ROOF_EAVE_Y);
    shape.closePath();

    const geom = new THREE.ExtrudeGeometry(shape, {
      depth: HOUSE_DEPTH,
      bevelEnabled: false,
    });
    geom.translate(0, 0, -HOUSE_DEPTH / 2);
    return geom;
  }, []);

  useFrame(({ clock }) => {
    if (!lampRef.current) return;
    const target = houseHasPower ? (isNight ? 3.4 : 0.65) : 0;
    lampRef.current.intensity = THREE.MathUtils.lerp(
      lampRef.current.intensity,
      target,
      0.1
    );
    if (isBlackout && !houseHasPower) {
      lampRef.current.intensity = Math.max(0, Math.sin(clock.elapsedTime * 18) * 0.04);
    }
  });

  const winColor = houseHasPower ? (isNight ? '#fef08a' : '#dbeafe') : '#1e293b';
  const winEmissive = houseHasPower ? (isNight ? '#fbbf24' : '#fef3c7') : '#020617';
  const winEmissiveInt = houseHasPower ? (isNight ? 1.55 : 0.25) : 0.02;

  const slopeOverhangX = HOUSE_HALF_W + 0.38;
  const slopeLen = Math.hypot(
    slopeOverhangX,
    slopeOverhangX * Math.tan(ROOF_ANGLE)
  );
  const midX = slopeOverhangX / 2;
  const midY = ROOF_RIDGE_Y - midX * Math.tan(ROOF_ANGLE) + 0.05;
  const roofLenZ = HOUSE_DEPTH + 0.72;

  // Standing seam rib Z coordinates
  const seamZs = useMemo(() => {
    const arr: number[] = [];
    for (let z = -2.7; z <= 2.71; z += 0.36) arr.push(Number(z.toFixed(2)));
    return arr;
  }, []);

  return (
    <group name="show-house">
      {/* Crisp White Diorama Plinth Platform */}
      <mesh position={[0, -0.18, 0.25]} receiveShadow castShadow>
        <boxGeometry args={[7.4, 0.36, 8.2]} />
        <meshStandardMaterial color="#f1f5f9" roughness={0.65} />
      </mesh>
      {/* Perimeter Grass Strip */}
      <mesh position={[0, 0.02, 0.25]} receiveShadow>
        <boxGeometry args={[7.1, 0.06, 7.9]} />
        <meshStandardMaterial color={isNight ? '#243c1d' : '#5f7d3a'} roughness={0.95} />
      </mesh>
      {/* Paved Concrete Patio Deck */}
      <mesh position={[0.18, 0.06, 0.08]} receiveShadow>
        <boxGeometry args={[6.15, 0.08, 6.85]} />
        <meshStandardMaterial map={patioTex} roughness={0.82} />
      </mesh>

      {/* Main White Gable House Volume */}
      <mesh geometry={houseBodyGeom} position={[0, 0.1, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#f5f7fa" roughness={0.72} />
      </mesh>

      {/* Left Roof Slope (-X, hosts the 12 solar panels) */}
      <group position={[-midX, midY + 0.1, 0]} rotation={[0, 0, ROOF_ANGLE]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[slopeLen, 0.11, roofLenZ]} />
          <meshStandardMaterial map={roofTex} roughness={0.55} metalness={0.35} />
        </mesh>
        {seamZs.map((z, i) => (
          <mesh key={`ls-${i}`} position={[0, 0.065, z]}>
            <boxGeometry args={[slopeLen, 0.03, 0.025]} />
            <meshStandardMaterial color="#383635" metalness={0.5} roughness={0.4} />
          </mesh>
        ))}
      </group>

      {/* Right Roof Slope (+X) */}
      <group position={[midX, midY + 0.1, 0]} rotation={[0, 0, -ROOF_ANGLE]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[slopeLen, 0.11, roofLenZ]} />
          <meshStandardMaterial map={roofTex} roughness={0.55} metalness={0.35} />
        </mesh>
        {seamZs.map((z, i) => (
          <mesh key={`rs-${i}`} position={[0, 0.065, z]}>
            <boxGeometry args={[slopeLen, 0.03, 0.025]} />
            <meshStandardMaterial color="#383635" metalness={0.5} roughness={0.4} />
          </mesh>
        ))}
      </group>

      {/* Roof Ridge Cap */}
      <mesh position={[0, ROOF_RIDGE_Y + 0.21, 0]} castShadow>
        <boxGeometry args={[0.24, 0.1, roofLenZ + 0.04]} />
        <meshStandardMaterial color="#3f3d3b" metalness={0.45} roughness={0.45} />
      </mesh>

      {/* White Modern Chimney (on +X back-right roof slope like reference photo) */}
      <mesh position={[0.75, 4.18, -0.45]} castShadow receiveShadow>
        <boxGeometry args={[0.68, 1.15, 0.72]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.7} />
      </mesh>

      {/* Corner Rain Gutters & Downspouts */}
      <mesh position={[-2.58, 2.15, 0]}>
        <boxGeometry args={[0.09, 0.09, roofLenZ]} />
        <meshStandardMaterial color="#64748b" metalness={0.5} roughness={0.4} />
      </mesh>
      <mesh position={[-2.24, 1.12, 2.48]}>
        <cylinderGeometry args={[0.035, 0.035, 2.1, 8]} />
        <meshStandardMaterial color="#64748b" metalness={0.4} />
      </mesh>
      <mesh position={[2.24, 1.12, 2.48]}>
        <cylinderGeometry args={[0.035, 0.035, 2.1, 8]} />
        <meshStandardMaterial color="#64748b" metalness={0.4} />
      </mesh>

      {/* LEFT WALL (-X): Wide Panoramic Multi-Pane Window */}
      <group position={[-2.21, 1.28, 0.05]}>
        {/* Outer Frame */}
        <mesh>
          <boxGeometry args={[0.08, 1.12, 3.25]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.5} />
        </mesh>
        {/* Illuminated Glass */}
        <mesh position={[-0.02, 0, 0]}>
          <boxGeometry args={[0.06, 0.98, 3.08]} />
          <meshStandardMaterial
            color={winColor}
            emissive={winEmissive}
            emissiveIntensity={winEmissiveInt}
            roughness={0.12}
            metalness={0.25}
          />
        </mesh>
        {/* Vertical Mullions */}
        {[-0.78, 0, 0.78].map((z, i) => (
          <mesh key={i} position={[-0.04, 0, z]}>
            <boxGeometry args={[0.04, 1.0, 0.05]} />
            <meshStandardMaterial color="#f8fafc" />
          </mesh>
        ))}
      </group>

      {/* FRONT GABLE WALL (+Z): Attic Square Window + Ledge */}
      <group position={[0, 3.05, 2.51]}>
        <mesh>
          <boxGeometry args={[0.78, 0.82, 0.08]} />
          <meshStandardMaterial color="#e2e8f0" />
        </mesh>
        <mesh position={[0, 0, 0.02]}>
          <boxGeometry args={[0.66, 0.7, 0.06]} />
          <meshStandardMaterial
            color={winColor}
            emissive={winEmissive}
            emissiveIntensity={winEmissiveInt}
            roughness={0.15}
          />
        </mesh>
        <mesh position={[0, 0, 0.05]}>
          <boxGeometry args={[0.04, 0.72, 0.03]} />
          <meshStandardMaterial color="#f8fafc" />
        </mesh>
        <mesh position={[0, 0, 0.05]}>
          <boxGeometry args={[0.68, 0.04, 0.03]} />
          <meshStandardMaterial color="#f8fafc" />
        </mesh>
        {/* Sleek Architectural Balcony Ledge Below Attic Window */}
        <mesh position={[0, -0.56, 0.08]} castShadow>
          <boxGeometry args={[1.42, 0.09, 0.18]} />
          <meshStandardMaterial color="#94a3b8" roughness={0.5} />
        </mesh>
      </group>

      {/* FRONT GABLE WALL (+Z): Ground Floor Sliding Glass Door & White Entry Door */}
      <group position={[-0.88, 1.12, 2.51]}>
        <mesh>
          <boxGeometry args={[1.45, 1.72, 0.08]} />
          <meshStandardMaterial color="#e2e8f0" />
        </mesh>
        <mesh position={[0, 0, 0.02]}>
          <boxGeometry args={[1.32, 1.58, 0.06]} />
          <meshStandardMaterial
            color={winColor}
            emissive={winEmissive}
            emissiveIntensity={winEmissiveInt}
            roughness={0.14}
            metalness={0.2}
          />
        </mesh>
        <mesh position={[0, 0, 0.05]}>
          <boxGeometry args={[0.05, 1.6, 0.04]} />
          <meshStandardMaterial color="#f8fafc" />
        </mesh>
      </group>
      {/* Crisp White Entry Door */}
      <mesh position={[0.24, 1.05, 2.52]} castShadow>
        <boxGeometry args={[0.68, 1.76, 0.08]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.55} />
      </mesh>
      {/* Door Handle */}
      <mesh position={[0.48, 1.02, 2.58]}>
        <boxGeometry args={[0.03, 0.18, 0.05]} />
        <meshStandardMaterial color="#64748b" metalness={0.7} />
      </mesh>

      {/* Interior Warm Light Spill */}
      <pointLight
        ref={lampRef}
        position={[-2.9, 1.5, 1.8]}
        color="#fbbf24"
        distance={8}
        intensity={1.2}
      />

      <HouseLandscape
        isNight={isNight}
        usesCFE={usesCFE}
        isBlackout={isBlackout}
        isOffGrid={isOffGrid}
      />
    </group>
  );
}
