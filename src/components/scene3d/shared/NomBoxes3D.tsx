'use client';

interface BoxProps {
  position: [number, number, number];
  isSelected?: boolean;
  onSelect: () => void;
}

/** Compact white Suntree FV DC Protection Box with rotary disconnect handle */
export function SuntreeDcBox3D({
  position,
  isSelected = false,
  onSelect,
}: BoxProps) {
  return (
    <group
      position={position}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
    >
      <mesh castShadow>
        <boxGeometry args={[0.22, 0.21, 0.11]} />
        <meshStandardMaterial
          color={isSelected ? '#fef3c7' : '#F8FAFC'}
          roughness={0.4}
        />
      </mesh>
      <mesh position={[0, 0.02, 0.056]}>
        <boxGeometry args={[0.14, 0.075, 0.012]} />
        <meshStandardMaterial color="#1e293b" roughness={0.25} />
      </mesh>
      {/* Red/yellow DC rotary disconnect */}
      <mesh position={[-0.03, -0.055, 0.062]}>
        <boxGeometry args={[0.045, 0.045, 0.015]} />
        <meshStandardMaterial color="#facc15" />
      </mesh>
      <mesh position={[-0.03, -0.055, 0.072]}>
        <boxGeometry args={[0.026, 0.026, 0.012]} />
        <meshStandardMaterial color="#ef4444" />
      </mesh>
    </group>
  );
}

/** AC distribution / critical-loads panel with smoked translucent black front door */
export function SmokedAcPanel3D({
  position,
  isSelected = false,
  onSelect,
}: BoxProps) {
  return (
    <group
      position={position}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
    >
      <mesh castShadow>
        <boxGeometry args={[0.24, 0.27, 0.11]} />
        <meshStandardMaterial
          color={isSelected ? '#fde68a' : '#CBD5E1'}
          metalness={0.3}
          roughness={0.45}
        />
      </mesh>
      {[-0.05, 0, 0.05].map((bx, i) => (
        <mesh key={i} position={[bx, 0.01, 0.045]}>
          <boxGeometry args={[0.03, 0.08, 0.02]} />
          <meshStandardMaterial color="#334155" />
        </mesh>
      ))}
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
  );
}
