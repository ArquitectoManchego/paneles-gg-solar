'use client';

import { Html } from '@react-three/drei';
import { HotspotId, SolarConfigurationSpec } from '@/types/solar';

interface HotspotOverlayProps {
  config: SolarConfigurationSpec;
  selectedHotspot: HotspotId | null;
  onSelectHotspot: (id: HotspotId) => void;
  showLabels: boolean;
}

const ALL_HOTSPOTS: HotspotId[] = [
  'panels',
  'microinverters',
  'inverter',
  'battery',
  'protections',
  'smart-meter',
  'cfe-meter',
];

// Staggered positions so floating labels stay clearly separated from the default orbit view
const HOTSPOT_POSITIONS: Record<HotspotId, [number, number, number]> = {
  panels: [-1.2, 4.15, -0.35],
  microinverters: [-0.9, 3.35, 1.95],
  inverter: [2.35, 2.65, 1.15],
  battery: [2.5, 0.4, 1.25],
  protections: [2.35, 2.4, -0.45],
  'smart-meter': [2.5, 0.45, -0.65],
  'cfe-meter': [2.35, 2.05, -2.0],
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
  return (
    <group>
      {ALL_HOTSPOTS.map((id) => {
        const isVisible = showLabels && config.activeComponents.includes(id);
        const isSelected = selectedHotspot === id;
        return (
          <Html
            key={id}
            position={HOTSPOT_POSITIONS[id]}
            center
            distanceFactor={14}
            zIndexRange={[20, 0]}
          >
            <button
              type="button"
              data-testid={`scene3d-hotspot-${id}-btn`}
              tabIndex={isVisible ? 0 : -1}
              aria-hidden={!isVisible}
              onClick={(e) => {
                e.stopPropagation();
                if (isVisible) onSelectHotspot(id);
              }}
              className={`whitespace-nowrap rounded-full border px-2 py-0.5 text-[10px] font-semibold shadow-lg backdrop-blur-md transition-all duration-200 ${
                !isVisible
                  ? 'pointer-events-none scale-75 opacity-0'
                  : isSelected
                  ? 'scale-110 border-amber-400 bg-amber-500 text-slate-950 opacity-100'
                  : 'border-white/25 bg-slate-900/85 text-slate-100 opacity-100 hover:border-amber-400 hover:bg-slate-800'
              }`}
            >
              <span className="mr-1 inline-block h-1.5 w-1.5 rounded-full bg-current align-middle" />
              {HOTSPOT_SHORT_LABEL[id]}
            </button>
          </Html>
        );
      })}
    </group>
  );
}
