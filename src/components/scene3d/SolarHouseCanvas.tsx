'use client';

import { Suspense, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, Stars } from '@react-three/drei';
import {
  AlertTriangle,
  Eye,
  EyeOff,
  Moon,
  RotateCcw,
  Sun,
  Zap,
  ZapOff,
} from 'lucide-react';
import { HotspotId, SolarConfigurationSpec } from '@/types/solar';
import { HOTSPOT_DETAILS } from '@/data/configurations';
import { HouseModel } from './HouseModel';
import { SolarComponents3D } from './SolarComponents3D';
import { EnergyFlowParticles } from './EnergyFlowParticles';
import { HotspotOverlay } from './HotspotOverlay';
import { CameraRig } from './CameraRig';

interface SolarHouseCanvasProps {
  config: SolarConfigurationSpec;
  isNight: boolean;
  onToggleNight: () => void;
  isBlackout: boolean;
  onToggleBlackout: () => void;
}

export function SolarHouseCanvas({
  config,
  isNight,
  onToggleNight,
  isBlackout,
  onToggleBlackout,
}: SolarHouseCanvasProps) {
  const [selectedHotspot, setSelectedHotspot] = useState<HotspotId | null>(null);
  const [showLabels, setShowLabels] = useState(true);
  const [resetSignal, setResetSignal] = useState(0);

  const houseHasPower = config.hasBlackoutBackup || (config.usesCFE && !isBlackout);
  const activeHotspot =
    selectedHotspot && config.activeComponents.includes(selectedHotspot)
      ? HOTSPOT_DETAILS[selectedHotspot]
      : null;

  return (
    <div
      data-testid="scene3d-canvas-container"
      className="relative h-[460px] w-full overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 shadow-2xl sm:h-[540px]"
    >
      {/* Top Status Telemetry Bar */}
      <div className="pointer-events-none absolute left-3 right-3 top-3 z-10 flex flex-wrap items-center justify-between gap-2">
        <div className="pointer-events-auto flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold backdrop-blur-md ${
              houseHasPower
                ? 'border-emerald-500/40 bg-emerald-950/80 text-emerald-300'
                : 'border-red-500/50 bg-red-950/85 text-red-300'
            }`}
          >
            {houseHasPower ? <Zap className="h-3.5 w-3.5" /> : <ZapOff className="h-3.5 w-3.5" />}
            Casa: {houseHasPower ? 'Con Energía' : 'Sin Luz (Anti-Isla)'}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-900/85 px-3 py-1 text-xs font-medium text-slate-200 backdrop-blur-md">
            Red CFE:{' '}
            {!config.usesCFE
              ? 'No requerida (Off-Grid)'
              : isBlackout
              ? 'Apagón Simulado'
              : 'Activa'}
          </span>
        </div>

        {/* Interactive Simulation Controls */}
        <div className="pointer-events-auto flex items-center gap-1.5">
          <button
            type="button"
            data-testid="scene3d-daynight-toggle-btn"
            onClick={onToggleNight}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900/90 px-2.5 py-1.5 text-xs font-semibold text-slate-100 backdrop-blur-md transition hover:border-amber-400"
          >
            {isNight ? <Sun className="h-3.5 w-3.5 text-amber-400" /> : <Moon className="h-3.5 w-3.5 text-sky-400" />}
            {isNight ? 'Día' : 'Noche'}
          </button>

          {config.usesCFE && (
            <button
              type="button"
              data-testid="scene3d-blackout-toggle-btn"
              onClick={onToggleBlackout}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold backdrop-blur-md transition ${
                isBlackout
                  ? 'border-red-500 bg-red-500/20 text-red-200'
                  : 'border-slate-700 bg-slate-900/90 text-slate-100 hover:border-red-400'
              }`}
            >
              <AlertTriangle className="h-3.5 w-3.5 text-red-400" />
              {isBlackout ? 'Restaurar CFE' : 'Simular Apagón'}
            </button>
          )}

          <button
            type="button"
            data-testid="scene3d-labels-toggle-btn"
            aria-label={showLabels ? 'Ocultar etiquetas 3D' : 'Mostrar etiquetas 3D'}
            onClick={() => setShowLabels((v) => !v)}
            className="rounded-lg border border-slate-700 bg-slate-900/90 p-1.5 text-slate-200 backdrop-blur-md transition hover:border-amber-400"
          >
            {showLabels ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            data-testid="scene3d-camera-reset-btn"
            aria-label="Restablecer cámara 3D"
            onClick={() => setResetSignal((n) => n + 1)}
            className="rounded-lg border border-slate-700 bg-slate-900/90 p-1.5 text-slate-200 backdrop-blur-md transition hover:border-amber-400"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Three.js Studio Architectural Canvas */}
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [-7.4, 5.2, 8.6], fov: 36 }}
        onPointerMissed={() => setSelectedHotspot(null)}
      >
        <color attach="background" args={[isNight ? '#040a18' : '#1b2e1e']} />
        <fog attach="fog" args={[isNight ? '#040a18' : '#1b2e1e', 18, 34]} />

        {/* Architectural Studio Lighting (soft sky/ground hemisphere + warm sunlight + cool rim fill) */}
        <hemisphereLight
          args={[
            isNight ? '#1e3a8a' : '#f8fafc',
            isNight ? '#090d16' : '#3d5232',
            isNight ? 0.55 : 1.15,
          ]}
        />
        <directionalLight
          position={isNight ? [-7, 9, -6] : [-9, 13, 8]}
          intensity={isNight ? 0.45 : 2.1}
          color={isNight ? '#93c5fd' : '#fffdf5'}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-camera-left={-8}
          shadow-camera-right={8}
          shadow-camera-top={8}
          shadow-camera-bottom={-8}
          shadow-bias={-0.0004}
        />
        <directionalLight
          position={[8, 6, -6]}
          intensity={isNight ? 0.25 : 0.65}
          color={isNight ? '#60a5fa' : '#e0f2fe'}
        />

        {/* Sun / Moon Visual Orb */}
        <mesh position={isNight ? [-7.5, 7.2, -6] : [-8.5, 8.2, -5.5]}>
          <sphereGeometry args={[0.62, 20, 20]} />
          <meshStandardMaterial
            color={isNight ? '#e2e8f0' : '#fde047'}
            emissive={isNight ? '#94a3b8' : '#f59e0b'}
            emissiveIntensity={isNight ? 0.8 : 2.0}
          />
        </mesh>

        {isNight && <Stars radius={45} depth={20} count={900} factor={2.5} fade />}

        <Suspense fallback={null}>
          <HouseModel
            isNight={isNight}
            houseHasPower={houseHasPower}
            usesCFE={config.usesCFE}
            isBlackout={isBlackout}
            isOffGrid={config.id === 'off-grid'}
          />
          <SolarComponents3D
            config={config}
            isNight={isNight}
            isBlackout={isBlackout}
            selectedHotspot={selectedHotspot}
            onSelectHotspot={setSelectedHotspot}
          />
          <EnergyFlowParticles
            config={config}
            isNight={isNight}
            isBlackout={isBlackout}
          />
          <HotspotOverlay
            config={config}
            selectedHotspot={selectedHotspot}
            onSelectHotspot={setSelectedHotspot}
            showLabels={showLabels}
          />
          <ContactShadows
            position={[0, -0.35, 0.25]}
            opacity={0.45}
            scale={15}
            blur={2.2}
            far={4}
          />
          <CameraRig configId={config.id} resetSignal={resetSignal} />
        </Suspense>
      </Canvas>

      {/* Bottom Interactive Hint or Hotspot Inspector Drawer */}
      {activeHotspot ? (
        <div
          data-testid="scene3d-hotspot-inspector"
          className="absolute bottom-3 left-3 right-3 z-20 rounded-xl border border-amber-500/40 bg-slate-900/95 p-3.5 shadow-xl backdrop-blur-md sm:left-auto sm:max-w-sm"
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-amber-400">
                {activeHotspot.subtitle}
              </p>
              <h4 className="text-sm font-bold text-white">{activeHotspot.title}</h4>
            </div>
            <button
              type="button"
              data-testid="scene3d-hotspot-close-btn"
              onClick={() => setSelectedHotspot(null)}
              className="rounded px-1.5 py-0.5 text-xs text-slate-400 hover:bg-slate-800 hover:text-white"
            >
              ✕
            </button>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
            {activeHotspot.description}
          </p>
          <p className="mt-2 rounded-md bg-slate-800/90 px-2.5 py-1 text-[11px] font-medium text-emerald-300">
            {activeHotspot.specHighlight}
          </p>
        </div>
      ) : (
        <div className="pointer-events-none absolute bottom-3 left-3 z-10 rounded-lg border border-slate-800 bg-slate-900/75 px-3 py-1.5 text-[11px] text-slate-300 backdrop-blur-md">
          Arrastra para rotar 360° · Haz clic en cualquier etiqueta para inspeccionar
        </div>
      )}
    </div>
  );
}
