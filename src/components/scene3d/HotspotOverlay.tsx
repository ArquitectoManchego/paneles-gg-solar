'use client';

import { Html } from '@react-three/drei';
import { HotspotId, SolarConfigurationSpec } from '@/types/solar';

interface HotspotOverlayProps {
  config: SolarConfigurationSpec;
  selectedHotspot: HotspotId | null;
  onSelectHotspot: (id: HotspotId) => void;
  showLabels: boolean;
}

// Persistently mounted to avoid React 19 / drei portal removeChild errors on preset changes
const ALL_HOTSPOTS: HotspotId[] = [
  'str-panels',
  'str-fronius',
  'str-protections',
  'str-cfe',
  'str-monitor',
  'mic-micros',
  'mic-panels',
  'mic-dtu',
  'mic-combiner',
  'mic-cfe',
  'hyb-deye',
  'hyb-batteries',
  'hyb-subpanel',
  'hyb-smart-dc',
  'hyb-cfe',
  'offgrid-multiplus',
  'offgrid-mppt-lynx',
  'offgrid-bslbatt',
  'offgrid-protections',
  'offgrid-gx-touch',
  'bkp-multiplus',
  'bkp-batteries',
  'bkp-lynx',
  'bkp-subpanel',
  'bkp-cfe-gx',
  'zex-panels',
  'zex-huawei',
  'zex-smart-ct',
  'zex-protections',
  'zex-cfe',
];

const HOTSPOT_POSITIONS: Record<HotspotId, [number, number, number]> = {
  // 1. On-Grid String
  'str-panels': [-1.5, 4.05, -0.35],
  'str-fronius': [1.75, 2.52, 2.74],
  'str-monitor': [2.42, 2.15, 2.74],
  'str-protections': [0.76, 1.65, 2.74],
  'str-cfe': [3.45, 1.45, 2.05],
  // 2. On-Grid Microinverters
  'mic-panels': [-1.4, 4.1, -0.45],
  'mic-micros': [-2.65, 2.5, 1.45],
  'mic-dtu': [2.25, 2.35, 2.72],
  'mic-combiner': [0.76, 1.7, 2.74],
  'mic-cfe': [3.45, 1.45, 2.05],
  // 3. Hybrid Backup
  'hyb-deye': [1.48, 2.6, 2.75],
  'hyb-subpanel': [2.45, 2.1, 2.74],
  'hyb-smart-dc': [0.75, 1.4, 2.75],
  'hyb-batteries': [1.48, 0.16, 3.02],
  'hyb-cfe': [3.45, 1.35, 2.05],
  // 4. Off-Grid (untouched)
  'offgrid-multiplus': [1.88, 2.56, 2.75],
  'offgrid-protections': [0.78, 2.38, 2.72],
  'offgrid-gx-touch': [0.16, 1.56, 2.74],
  'offgrid-mppt-lynx': [2.56, 1.38, 2.72],
  'offgrid-bslbatt': [1.65, 0.16, 3.05],
  // 5. Backup Only
  'bkp-multiplus': [1.85, 2.55, 2.75],
  'bkp-subpanel': [0.82, 2.32, 2.74],
  'bkp-lynx': [2.45, 1.38, 2.74],
  'bkp-batteries': [1.45, 0.16, 3.02],
  'bkp-cfe-gx': [0.16, 1.52, 2.74],
  // 6. Zero Export
  'zex-panels': [-1.5, 4.05, -0.35],
  'zex-huawei': [1.82, 2.52, 2.74],
  'zex-protections': [0.76, 1.9, 2.74],
  'zex-smart-ct': [2.35, 1.25, 2.72],
  'zex-cfe': [3.45, 1.55, 2.0],
};

const HOTSPOT_SHORT_LABEL: Record<HotspotId, string> = {
  'str-panels': '12x Paneles Tier 1 (2 Strings)',
  'str-fronius': 'Inversor Fronius Primo 5 kW',
  'str-protections': 'Protecciones NOM DC/AC + Tierra',
  'str-cfe': 'Medidor Bidireccional CFE',
  'str-monitor': 'Monitoreo Solar.web WiFi',
  'mic-micros': '3x Microinversores Hoymiles 2000W',
  'mic-panels': '12x Paneles con MPPT Individual',
  'mic-dtu': 'Gateway Hoymiles DTU-Pro-S',
  'mic-combiner': 'Caja Combinadora AC NOM',
  'mic-cfe': 'Medidor Bidireccional CFE',
  'hyb-deye': 'Inversor Híbrido Deye 8 kW (120/240V)',
  'hyb-batteries': 'Banco 3x Litio LiFePO4 (15.3 kWh)',
  'hyb-subpanel': 'Subpanel Cargas Críticas + Bypass',
  'hyb-smart-dc': 'Smart Meter CT + Protecciones DC',
  'hyb-cfe': 'Medidor Bidireccional CFE',
  'offgrid-multiplus': '3x MultiPlus-II (9 kVA Trifásico)',
  'offgrid-mppt-lynx': 'MPPT 250/100 + Bus DC Lynx',
  'offgrid-bslbatt': 'Banco 4x BSLBATT LiFePO4',
  'offgrid-protections': 'Protecciones NOM DC/AC',
  'offgrid-gx-touch': 'Monitor GX Touch + VRM 24/7',
  'bkp-multiplus': 'Inversor-Cargador 5 kVA (<10 ms)',
  'bkp-batteries': 'Banco 2x LiFePO4 (10 kWh Silencioso)',
  'bkp-lynx': 'Bus DC Lynx (Listo para Paneles)',
  'bkp-subpanel': 'Subpanel Cargas Críticas + Bypass',
  'bkp-cfe-gx': 'Acometida CFE + Monitor GX Touch',
  'zex-panels': '10x Paneles Autoconsumo Diurno',
  'zex-huawei': 'Inversor Huawei SUN2000 5 kW',
  'zex-smart-ct': 'Smart Meter + Pinzas CT (0% Vertido)',
  'zex-protections': 'Protecciones NOM DC/AC',
  'zex-cfe': 'Acometida CFE (Anti-Vertido)',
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
