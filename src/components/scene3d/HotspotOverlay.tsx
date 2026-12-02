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
  'offgrid-multiplus',
  'offgrid-mppt-lynx',
  'offgrid-bslbatt',
  'offgrid-protections',
  'offgrid-gx-touch',
];

// Clearly separated 3D anchor coordinates for the front-left-to-right isometric camera
const HOTSPOT_POSITIONS: Record<HotspotId, [number, number, number]> = {
  panels: [-1.45, 3.85, -0.35],
  microinverters: [-2.65, 2.5, 1.35],
  inverter: [1.1, 2.45, 2.85],
  battery: [1.05, 0.3, 3.15],
  protections: [2.25, 2.05, 2.75],
  'smart-meter': [2.35, 0.8, 2.95],
  'cfe-meter': [3.45, 1.75, 2.0],
  'offgrid-multiplus': [1.88, 2.56, 2.75],
  'offgrid-protections': [0.78, 2.38, 2.72],
  'offgrid-gx-touch': [0.16, 1.56, 2.74],
  'offgrid-mppt-lynx': [2.56, 1.38, 2.72],
  'offgrid-bslbatt': [1.65, 0.16, 3.05],
};

const HOTSPOT_SHORT_LABEL: Record<HotspotId, string> = {
  panels: 'Paneles Tier 1',
  microinverters: 'Microinversores',
  inverter: 'Inversor',
  battery: 'Baterías LiFePO4',
  protections: 'Protecciones NOM',
  'smart-meter': 'Smart Meter CT',
  'cfe-meter': 'Medidor CFE',
  'offgrid-multiplus': '3x MultiPlus-II (9 kVA Trifásico)',
  'offgrid-mppt-lynx': 'MPPT 250/100 + Bus DC Lynx',
  'offgrid-bslbatt': 'Banco 4x BSLBATT LiFePO4',
  'offgrid-protections': 'Protecciones NOM DC/AC',
  'offgrid-gx-touch': 'Monitor GX Touch + VRM 24/7',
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
