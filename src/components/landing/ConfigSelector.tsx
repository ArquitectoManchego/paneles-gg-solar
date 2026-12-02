'use client';

import {
  BatteryCharging,
  CheckCircle2,
  Cpu,
  Monitor,
  ShieldAlert,
  ShieldOff,
  Sun,
  Zap,
} from 'lucide-react';
import { SOLAR_CONFIGURATIONS } from '@/data/configurations';
import { SolarConfigId, SolarConfigurationSpec } from '@/types/solar';

interface ConfigSelectorProps {
  selectedId: SolarConfigId;
  onSelect: (id: SolarConfigId) => void;
  activeConfig: SolarConfigurationSpec;
}

export function ConfigSelector({
  selectedId,
  onSelect,
  activeConfig,
}: ConfigSelectorProps) {
  return (
    <div data-testid="landing-config-selector" className="space-y-4">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-2">
        {SOLAR_CONFIGURATIONS.map((cfg) => {
          const isSelected = cfg.id === selectedId;
          return (
            <button
              key={cfg.id}
              type="button"
              data-testid={`landing-config-${cfg.id}-btn`}
              onClick={() => onSelect(cfg.id)}
              className={`group flex flex-col items-start rounded-xl border p-3 text-left transition-all ${
                isSelected
                  ? 'border-amber-400 bg-amber-500/15 shadow-lg shadow-amber-500/10'
                  : 'border-slate-800 bg-slate-900/70 hover:border-slate-600 hover:bg-slate-900'
              }`}
            >
              <div className="flex w-full items-center justify-between gap-1">
                <span
                  className="inline-block h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: cfg.accentColor }}
                />
                <span className="rounded-full bg-slate-800 px-2 py-0.5 text-[10px] font-semibold text-slate-300">
                  {cfg.badge}
                </span>
              </div>
              <span className="mt-2 text-xs font-bold text-white sm:text-sm">
                {cfg.shortName}
              </span>
              <span className="mt-1 line-clamp-2 text-[11px] leading-snug text-slate-400">
                {cfg.tagline}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Configuration Technical Card */}
      <div
        data-testid="landing-config-details-card"
        className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4"
      >
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-base font-bold text-white">{activeConfig.name}</h3>
          <span className="shrink-0 rounded-lg bg-amber-500/15 px-2.5 py-1 text-[11px] font-bold text-amber-300">
            {activeConfig.detailBadge ?? `ROI: ${activeConfig.typicalRoiYears}`}
          </span>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-slate-300">
          {activeConfig.description}
        </p>

        {/* Feature Pills */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {activeConfig.customPills ? (
            activeConfig.customPills.map((pill, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-1 rounded-md bg-slate-800 px-2 py-1 text-[11px] text-slate-200"
              >
                {pill.icon === 'sun' && <Sun className="h-3 w-3 text-amber-400" />}
                {pill.icon === 'battery' && (
                  <BatteryCharging className="h-3 w-3 text-emerald-400" />
                )}
                {pill.icon === 'zap' && <Zap className="h-3 w-3 text-sky-400" />}
                {pill.icon === 'shield' && (
                  <ShieldOff className="h-3 w-3 text-purple-400" />
                )}
                {pill.icon === 'monitor' && (
                  <Monitor className="h-3 w-3 text-cyan-400" />
                )}
                {pill.label}
              </span>
            ))
          ) : (
            <>
              <span className="inline-flex items-center gap-1 rounded-md bg-slate-800 px-2 py-1 text-[11px] text-slate-200">
                <Sun className="h-3 w-3 text-amber-400" />
                Paneles: {activeConfig.usesPanels ? 'Sí' : 'No'}
              </span>
              <span className="inline-flex items-center gap-1 rounded-md bg-slate-800 px-2 py-1 text-[11px] text-slate-200">
                <BatteryCharging className="h-3 w-3 text-emerald-400" />
                Baterías: {activeConfig.usesBatteries ? 'Sí (LiFePO4)' : 'No'}
              </span>
              <span className="inline-flex items-center gap-1 rounded-md bg-slate-800 px-2 py-1 text-[11px] text-slate-200">
                <Zap className="h-3 w-3 text-sky-400" />
                CFE: {activeConfig.usesCFE ? 'Conectado' : 'Sin Red'}
              </span>
              <span className="inline-flex items-center gap-1 rounded-md bg-slate-800 px-2 py-1 text-[11px] text-slate-200">
                <Cpu className="h-3 w-3 text-purple-400" />
                Respaldo Apagón: {activeConfig.hasBlackoutBackup ? 'Sí' : 'No'}
              </span>
            </>
          )}
        </div>

        {/* Pros & Considerations */}
        <div className="mt-4 grid gap-3 border-t border-slate-800 pt-3 sm:grid-cols-2">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
              Ventajas Clave
            </p>
            <ul className="mt-1.5 space-y-1">
              {activeConfig.pros.map((pro, i) => (
                <li key={i} className="flex items-start gap-1.5 text-[11px] text-slate-300">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                  <span>{pro}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-amber-400">
              Consideraciones
            </p>
            <ul className="mt-1.5 space-y-1">
              {activeConfig.cons.map((con, i) => (
                <li key={i} className="flex items-start gap-1.5 text-[11px] text-slate-400">
                  <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
                  <span>{con}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
