'use client';

import { SolarConfigurationSpec } from '@/types/solar';
import { OnGridStringFlows } from './ongrid-string/OnGridStringFlows';
import { OnGridMicroFlows } from './ongrid-micro/OnGridMicroFlows';
import { HybridDeyeFlows } from './hybrid/HybridDeyeFlows';
import { OffGridEnergyFlows } from './offgrid/OffGridEnergyFlows';
import { BackupUpsFlows } from './backup/BackupUpsFlows';
import { ZeroExportFlows } from './zero-export/ZeroExportFlows';

interface EnergyFlowParticlesProps {
  config: SolarConfigurationSpec;
  isNight: boolean;
  isBlackout: boolean;
}

/** Clean dispatcher rendering animated DC/AC/Battery energy flows exclusively for the active preset */
export function EnergyFlowParticles({
  config,
  isNight,
  isBlackout,
}: EnergyFlowParticlesProps) {
  switch (config.id) {
    case 'on-grid-string':
      return <OnGridStringFlows isNight={isNight} isBlackout={isBlackout} />;
    case 'on-grid-micro':
      return <OnGridMicroFlows isNight={isNight} isBlackout={isBlackout} />;
    case 'hybrid-backup':
      return <HybridDeyeFlows isNight={isNight} isBlackout={isBlackout} />;
    case 'off-grid':
      return <OffGridEnergyFlows isNight={isNight} />;
    case 'backup-only':
      return <BackupUpsFlows isBlackout={isBlackout} />;
    case 'zero-export':
      return <ZeroExportFlows isNight={isNight} isBlackout={isBlackout} />;
    default:
      return null;
  }
}
