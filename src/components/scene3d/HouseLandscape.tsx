'use client';

interface HouseLandscapeProps {
  isNight: boolean;
  usesCFE: boolean;
  isBlackout: boolean;
  isOffGrid?: boolean;
}

function ManicuredShrub({
  position,
  scale = 1,
  isNight,
}: {
  position: [number, number, number];
  scale?: number;
  isNight: boolean;
}) {
  const c1 = isNight ? '#1f4425' : '#4a7031';
  const c2 = isNight ? '#28572e' : '#5e883c';
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.28, 0]} castShadow receiveShadow>
        <dodecahedronGeometry args={[0.29, 1]} />
        <meshStandardMaterial color={c1} roughness={0.92} />
      </mesh>
      <mesh position={[0.07, 0.44, 0.05]} castShadow>
        <dodecahedronGeometry args={[0.2, 1]} />
        <meshStandardMaterial color={c2} roughness={0.9} />
      </mesh>
      <mesh position={[-0.08, 0.22, -0.06]} castShadow>
        <dodecahedronGeometry args={[0.19, 1]} />
        <meshStandardMaterial color={c1} roughness={0.95} />
      </mesh>
    </group>
  );
}

function CornerTree({
  position,
  isNight,
}: {
  position: [number, number, number];
  isNight: boolean;
}) {
  const leafDark = isNight ? '#1d4222' : '#4d7430';
  const leafLight = isNight ? '#2a5a30' : '#6b9441';
  return (
    <group position={position}>
      <mesh position={[0, 0.55, 0]} castShadow>
        <cylinderGeometry args={[0.05, 0.09, 1.1, 8]} />
        <meshStandardMaterial color="#5c4635" roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.22, 0]} castShadow>
        <dodecahedronGeometry args={[0.48, 1]} />
        <meshStandardMaterial color={leafDark} roughness={0.9} />
      </mesh>
      <mesh position={[0.24, 1.1, 0.16]} castShadow>
        <dodecahedronGeometry args={[0.34, 1]} />
        <meshStandardMaterial color={leafLight} roughness={0.88} />
      </mesh>
      <mesh position={[-0.22, 1.18, -0.14]} castShadow>
        <dodecahedronGeometry args={[0.35, 1]} />
        <meshStandardMaterial color={leafLight} roughness={0.88} />
      </mesh>
      <mesh position={[0.04, 1.52, -0.04]} castShadow>
        <dodecahedronGeometry args={[0.3, 1]} />
        <meshStandardMaterial color={leafLight} roughness={0.88} />
      </mesh>
    </group>
  );
}

export function HouseLandscape({
  isNight,
  usesCFE,
  isBlackout,
  isOffGrid = false,
}: HouseLandscapeProps) {
  // Perimeter shrubs along left (-X) and front (+Z) manicured grass strips, matching the reference photo
  const leftShrubZ = [-3.0, -2.0, -1.0, 0.0, 1.0, 2.0, 3.0];
  const frontShrubX = [-2.2, -1.2, -0.2, 0.8, 1.8, 2.8];

  return (
    <group name="house-landscape">
      {/* Left Perimeter Shrubs (-X border) */}
      {leftShrubZ.map((z, i) => (
        <ManicuredShrub
          key={`ls-${i}`}
          position={[-3.32, 0.06, z]}
          scale={0.88 + (i % 3) * 0.09}
          isNight={isNight}
        />
      ))}

      {/* Front Perimeter Shrubs (+Z border) */}
      {frontShrubX.map((x, i) => (
        <ManicuredShrub
          key={`fs-${i}`}
          position={[x, 0.06, 3.82]}
          scale={0.86 + ((i + 1) % 3) * 0.08}
          isNight={isNight}
        />
      ))}

      {/* Right Rear Accent Shrubs */}
      <ManicuredShrub position={[3.35, 0.06, 3.45]} scale={1.1} isNight={isNight} />
      <ManicuredShrub position={[-3.3, 0.06, -3.55]} scale={1.15} isNight={isNight} />

      {/* Hero Leafy Corner Tree (Front-Left corner just like reference) */}
      <CornerTree position={[-2.95, 0.06, 3.35]} isNight={isNight} />

      {/* Warm Wooden Patio Planter Box beside sliding door */}
      <group position={[-0.9, 0.25, 2.82]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.92, 0.36, 0.36]} />
          <meshStandardMaterial color="#8b5a36" roughness={0.8} />
        </mesh>
        <mesh position={[0, 0.22, 0]}>
          <dodecahedronGeometry args={[0.24, 1]} />
          <meshStandardMaterial color={isNight ? '#1e4620' : '#4f7a32'} roughness={0.9} />
        </mesh>
        <mesh position={[0.26, 0.24, 0]}>
          <dodecahedronGeometry args={[0.2, 1]} />
          <meshStandardMaterial color={isNight ? '#265828' : '#659442'} roughness={0.9} />
        </mesh>
      </group>

      {/* Small Wooden Entry Planter Box (hidden in Off-Grid to keep technical wall unobstructed) */}
      {!isOffGrid && (
        <group position={[0.68, 0.22, 2.82]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.58, 0.3, 0.32]} />
            <meshStandardMaterial color="#8b5a36" roughness={0.8} />
          </mesh>
          <mesh position={[0, 0.22, 0]}>
            <dodecahedronGeometry args={[0.2, 1]} />
            <meshStandardMaterial color={isNight ? '#1f4922' : '#588337'} roughness={0.9} />
          </mesh>
        </group>
      )}

      {/* Sleek CFE Utility Pole (Back-Right off the plinth — hidden in Off-Grid) */}
      {usesCFE && (
        <group position={[4.55, -0.15, 0.6]}>
          <mesh position={[0, 2.3, 0]} castShadow>
            <cylinderGeometry args={[0.09, 0.14, 4.6, 12]} />
            <meshStandardMaterial color="#94a3b8" roughness={0.85} />
          </mesh>
          <mesh position={[0, 4.15, 0]} castShadow>
            <boxGeometry args={[0.1, 0.1, 1.35]} />
            <meshStandardMaterial color="#64748b" />
          </mesh>
          <mesh position={[-0.2, 3.55, 0]} castShadow>
            <cylinderGeometry args={[0.2, 0.2, 0.58, 12]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.35} roughness={0.45} />
          </mesh>
          <mesh position={[0, 4.5, 0]}>
            <sphereGeometry args={[0.13, 12, 12]} />
            <meshStandardMaterial
              color={isBlackout ? '#ef4444' : '#38bdf8'}
              emissive={isBlackout ? '#ef4444' : '#38bdf8'}
              emissiveIntensity={isBlackout ? 2.6 : 1.6}
            />
          </mesh>
        </group>
      )}
    </group>
  );
}
