'use client';

import { Check, Minus } from 'lucide-react';
import { SOLAR_CONFIGURATIONS } from '@/data/configurations';
import { SolarConfigId } from '@/types/solar';

interface ComparisonMatrixProps {
  selectedId: SolarConfigId;
  onSelect: (id: SolarConfigId) => void;
}

export function ComparisonMatrix({ selectedId, onSelect }: ComparisonMatrixProps) {
  return (
    <section
      id="comparativa"
      data-testid="landing-comparison-section"
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6"
    >
      <div className="mb-6">
        <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
          Comparativa de las 6 Configuraciones en México
        </h2>
        <p className="mt-1 text-sm text-slate-400">
          Haz clic en cualquier fila para visualizar instantáneamente sus componentes y flujos en la Casa Muestra 3D.
        </p>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/70">
        <table className="w-full min-w-[720px] text-left text-xs sm:text-sm">
          <thead className="border-b border-slate-800 bg-slate-950/70 text-[11px] uppercase tracking-wider text-slate-400">
            <tr>
              <th className="px-4 py-3.5">Configuración</th>
              <th className="px-3 py-3.5 text-center">Paneles</th>
              <th className="px-3 py-3.5 text-center">Baterías</th>
              <th className="px-3 py-3.5 text-center">Red CFE</th>
              <th className="px-3 py-3.5 text-center">Respaldo Apagón</th>
              <th className="px-4 py-3.5">Ideal Para</th>
              <th className="px-4 py-3.5 text-right">ROI Estimado</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/80">
            {SOLAR_CONFIGURATIONS.map((cfg) => {
              const active = cfg.id === selectedId;
              return (
                <tr
                  key={cfg.id}
                  data-testid={`landing-compare-row-${cfg.id}`}
                  onClick={() => {
                    onSelect(cfg.id);
                    document
                      .getElementById('configurador-3d')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`cursor-pointer transition ${
                    active
                      ? 'bg-amber-500/10 text-white'
                      : 'text-slate-300 hover:bg-slate-800/50'
                  }`}
                >
                  <td className="px-4 py-3.5 font-bold">
                    <div className="flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: cfg.accentColor }}
                      />
                      <span>{cfg.shortName}</span>
                    </div>
                  </td>
                  <td className="px-3 py-3.5 text-center">
                    {cfg.usesPanels ? (
                      <Check className="mx-auto h-4 w-4 text-emerald-400" />
                    ) : (
                      <Minus className="mx-auto h-4 w-4 text-slate-600" />
                    )}
                  </td>
                  <td className="px-3 py-3.5 text-center">
                    {cfg.usesBatteries ? (
                      <Check className="mx-auto h-4 w-4 text-emerald-400" />
                    ) : (
                      <Minus className="mx-auto h-4 w-4 text-slate-600" />
                    )}
                  </td>
                  <td className="px-3 py-3.5 text-center">
                    {cfg.usesCFE ? (
                      <Check className="mx-auto h-4 w-4 text-sky-400" />
                    ) : (
                      <Minus className="mx-auto h-4 w-4 text-slate-600" />
                    )}
                  </td>
                  <td className="px-3 py-3.5 text-center">
                    {cfg.hasBlackoutBackup ? (
                      <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-300">
                        Sí
                      </span>
                    ) : (
                      <span className="rounded-full bg-slate-800 px-2.5 py-0.5 text-xs text-slate-400">
                        No
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3.5 text-xs text-slate-400">{cfg.idealFor}</td>
                  <td className="px-4 py-3.5 text-right text-xs font-semibold text-amber-300">
                    {cfg.typicalRoiYears}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
