'use client';

interface CfePedestal3DProps {
  mode: 'bidirectional' | 'standard' | 'zero-export';
  isBlackout: boolean;
  isSelected?: boolean;
  onSelect: () => void;
}

/** Concrete CFE utility meter pedestal with Bidirectional, Standard, or Zero-Export anti-export ring */
export function CfePedestal3D({
  mode,
  isBlackout,
  isSelected = false,
  onSelect,
}: CfePedestal3DProps) {
  const domeColor = isBlackout
    ? '#ef4444'
    : mode === 'zero-export'
    ? '#f97316'
    : mode === 'standard'
    ? '#06b6d4'
    : '#38bdf8';

  return (
    <group
      name="cfe-pedestal"
      position={[2.75, 0.72, 2.15]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
    >
      {/* Sleek concrete pedestal */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.34, 1.24, 0.34]} />
        <meshStandardMaterial
          color={isSelected ? '#fef3c7' : '#e2e8f0'}
          roughness={0.7}
        />
      </mesh>
      {/* Meter socket */}
      <mesh position={[0, 0.24, 0.18]}>
        <boxGeometry args={[0.24, 0.32, 0.1]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.4} />
      </mesh>
      {/* Glass meter dome */}
      <mesh position={[0, 0.24, 0.26]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.095, 0.095, 0.1, 16]} />
        <meshStandardMaterial
          color={domeColor}
          emissive={domeColor}
          emissiveIntensity={1.6}
          transparent
          opacity={0.86}
        />
      </mesh>

      {/* Bidirectional badge strip */}
      {mode === 'bidirectional' && (
        <mesh position={[0, 0.48, 0.175]}>
          <boxGeometry args={[0.22, 0.045, 0.02]} />
          <meshStandardMaterial
            color={isBlackout ? '#ef4444' : '#10b981'}
            emissive={isBlackout ? '#ef4444' : '#10b981'}
            emissiveIntensity={1.2}
          />
        </mesh>
      )}

      {/* Zero-Export physical anti-export shield ring on top feed */}
      {mode === 'zero-export' && (
        <group position={[0, 0.66, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.14, 0.024, 10, 24]} />
            <meshStandardMaterial
              color="#f97316"
              emissive="#f97316"
              emissiveIntensity={isBlackout ? 0.3 : 1.9}
            />
          </mesh>
        </group>
      )}
    </group>
  );
}
