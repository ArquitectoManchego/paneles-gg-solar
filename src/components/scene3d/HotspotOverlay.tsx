'use client';

import { Html } from '@react-three/drei';
import { HotspotId, SolarConfigurationSpec } from '@/types/solar';

interface HotspotOverlayProps {
  config: SolarConfigurationSpec;
  selectedHotspot: HotspotId | null;
  onSelectHotspot: (id: HotspotId) => void;
  showLabels: boolean;
}

const HOTSPOT_POSITIONS: Record<HotspotId, [number, number, number]> = {
  panels: [-1.0, 3.85, -0.3],
  microinverters: [-0.9, 3.45, 1.55],
  inverter: [2.45, 2.25, 0.55],
  battery: [2.52, 0.72, 0.55],
  protections: [2.42, 1.98, -0.45],
  'smart-meter': [2.42, 0.85, -0.45],
  'cfe-meter': [2.42, 1.88, -1.35],
};

const HOTSPOT_SHORT_LABEL: Record<HotspotId, string> = {
  panels: 'Paneles Tier 1',
  microinverters: 'Microinversores',
  inverter: 'Inversor',
  battery: 'Baterías LiFePO4',
  protections: 'Protecciones NOM',
  'smart-meter': 'Smart Meter CT',
  'cfe-meter': 'Medidor CFE',
};

export function HotspotOverlay({
  config,
  selectedHotspot,
  onSelectHotspot,
  showLabels,
}: HotspotOverlayProps) {
  if (!showLabels) return null;

  return (
    <group>
      {config.activeComponents.map((id) => {
        const isSelected = selectedHotspot === id;
        return (
          <Html
            key={id}
            position={HOTSPOT_POSITIONS[id]}
            center
            distanceFactor={12}
            zIndexRange={[20, 0]}
          >
            <button
              type="button"
              data-testid={`scene3d-hotspot-${id}-btn`}
              onClick={(e) => {
                e.stopPropagation();
                onSelectHotspot(id);
              }}
              className={`whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-semibold shadow-lg backdrop-blur-md transition-all ${
                isSelected
                  ? 'scale-110 border-amber-400 bg-amber-500 text-slate-950'
                  : 'border-white/25 bg-slate-900/85 text-slate-100 hover:border-amber-400 hover:bg-slate-800'
              }`}
            >
              <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-current align-middle" />
              {HOTSPOT_SHORT_LABEL[id]}
            </button>
          </Html>
        );
      })}
    </group>
  );
}
