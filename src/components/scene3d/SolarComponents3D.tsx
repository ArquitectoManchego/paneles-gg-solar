'use client';

import { HotspotId, SolarConfigurationSpec } from '@/types/solar';
import { OnGridStringSystem3D } from './ongrid-string/OnGridStringSystem3D';
import { OnGridMicroSystem3D } from './ongrid-micro/OnGridMicroSystem3D';
import { HybridDeyeSystem3D } from './hybrid/HybridDeyeSystem3D';
import { OffGridVictronSystem3D } from './offgrid/OffGridVictronSystem3D';
import { BackupUpsSystem3D } from './backup/BackupUpsSystem3D';
import { ZeroExportSystem3D } from './zero-export/ZeroExportSystem3D';

interface SolarComponents3DProps {
  config: SolarConfigurationSpec;
  isNight: boolean;
  isBlackout: boolean;
  selectedHotspot: HotspotId | null;
  onSelectHotspot: (id: HotspotId) => void;
}

/** Clean dispatcher mounting only the active preset 3D arrangement with zero cross-preset residue */
export function SolarComponents3D({
  config,
  isNight,
  isBlackout,
  selectedHotspot,
  onSelectHotspot,
}: SolarComponents3DProps) {
  return (
    <group name="solar-equipment">
      {config.id === 'on-grid-string' && (
        <OnGridStringSystem3D
          isNight={isNight}
          isBlackout={isBlackout}
          selectedHotspot={selectedHotspot}
          onSelectHotspot={onSelectHotspot}
        />
      )}
      {config.id === 'on-grid-micro' && (
        <OnGridMicroSystem3D
          isNight={isNight}
          isBlackout={isBlackout}
          selectedHotspot={selectedHotspot}
          onSelectHotspot={onSelectHotspot}
        />
      )}
      {config.id === 'hybrid-backup' && (
        <HybridDeyeSystem3D
          isNight={isNight}
          isBlackout={isBlackout}
          selectedHotspot={selectedHotspot}
          onSelectHotspot={onSelectHotspot}
        />
      )}
      {config.id === 'off-grid' && (
        <OffGridVictronSystem3D
          isNight={isNight}
          selectedHotspot={selectedHotspot}
          onSelectHotspot={onSelectHotspot}
        />
      )}
      {config.id === 'backup-only' && (
        <BackupUpsSystem3D
          isNight={isNight}
          isBlackout={isBlackout}
          selectedHotspot={selectedHotspot}
          onSelectHotspot={onSelectHotspot}
        />
      )}
      {config.id === 'zero-export' && (
        <ZeroExportSystem3D
          isNight={isNight}
          isBlackout={isBlackout}
          selectedHotspot={selectedHotspot}
          onSelectHotspot={onSelectHotspot}
        />
      )}
    </group>
  );
}
