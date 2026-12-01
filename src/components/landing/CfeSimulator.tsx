'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Calculator, Leaf, MessageCircle, Sparkles, TrendingUp } from 'lucide-react';
import {
  CFE_TARIFFS,
  MEXICO_CITIES_HSP,
  simulateCfeSolar,
} from '@/data/cfeTariffs';
import { CfeTariffId } from '@/types/solar';
import { formatMxn } from '@/lib/pricing';
import { useSolarStore } from '@/store/useSolarStore';

export function CfeSimulator() {
  const settings = useSolarStore((s) => s.settings);
  const [bimonthlyBill, setBimonthlyBill] = useState(5500);
  const [tariff, setTariff] = useState<CfeTariffId>('DAC');
  const [cityId, setCityId] = useState(settings.defaultCityId || 'boca');
  const [includeBatteries, setIncludeBatteries] = useState(false);

  useEffect(() => {
    if (settings.defaultCityId) {
      setCityId(settings.defaultCityId);
    }
  }, [settings.defaultCityId]);

  const result = useMemo(
    () =>
      simulateCfeSolar({
        bimonthlyBillMxn: bimonthlyBill,
        tariff,
        cityId,
        includeBatteries,
      }),
    [bimonthlyBill, tariff, cityId, includeBatteries]
  );

  const selectedCity =
    MEXICO_CITIES_HSP.find((c) => c.id === cityId) ?? MEXICO_CITIES_HSP[0];

  const waMessage = encodeURIComponent(
    `Hola ${settings.brandName}, simulé mi recibo CFE en su web:\n` +
      `• Ciudad: ${selectedCity.name} (Tarifa ${tariff})\n` +
      `• Recibo bimestral: ${formatMxn(bimonthlyBill)}\n` +
      `• Sistema sugerido: ${result.recommendedPanels} paneles (${result.recommendedKwp} kWp)${
        includeBatteries ? ' + Respaldo Baterías LiFePO4' : ''
      }\n` +
      `Me gustaría recibir una propuesta formal.`
  );

  return (
    <section
      id="simulador-cfe"
      data-testid="landing-simulator-section"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6"
    >
      <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
            <Calculator className="h-3.5 w-3.5" />
            Simulador de Recibo CFE México
          </span>
          <h2 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
            Calcula tu ahorro real y retorno de inversión
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Basado en radiación solar (HSP) de tu ciudad y tarifas vigentes de CFE.
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Controls Column */}
        <div className="space-y-5 rounded-2xl border border-slate-800 bg-slate-900/80 p-5 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between">
              <label
                htmlFor="sim-bill"
                className="text-xs font-semibold uppercase tracking-wider text-slate-300"
              >
                Pago Bimestral CFE (MXN)
              </label>
              <span className="text-lg font-extrabold text-amber-400">
                {formatMxn(bimonthlyBill)}
              </span>
            </div>
            <input
              id="sim-bill"
              data-testid="simulator-bill-range-input"
              type="range"
              min={1500}
              max={25000}
              step={250}
              value={bimonthlyBill}
              onChange={(e) => setBimonthlyBill(Number(e.target.value))}
              className="mt-2 w-full accent-amber-400"
            />
            <div className="mt-1 flex justify-between text-[11px] text-slate-500">
              <span>$1,500</span>
              <span>$12,000</span>
              <span>$25,000+</span>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="sim-city"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
              >
                Ciudad (Irradiación HSP)
              </label>
              <select
                id="sim-city"
                data-testid="simulator-city-select"
                value={cityId}
                onChange={(e) => setCityId(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-amber-400 focus:outline-none"
              >
                {MEXICO_CITIES_HSP.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}, {c.state} ({c.hsp} HSP)
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="sim-tariff"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
              >
                Tarifa de tu Recibo CFE
              </label>
              <select
                id="sim-tariff"
                data-testid="simulator-tariff-select"
                value={tariff}
                onChange={(e) => setTariff(e.target.value as CfeTariffId)}
                className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-amber-400 focus:outline-none"
              >
                {Object.values(CFE_TARIFFS).map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <p className="rounded-xl border border-slate-800 bg-slate-950/70 p-3 text-xs text-slate-400">
            {CFE_TARIFFS[tariff].description}
          </p>

          <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-700 bg-slate-950/80 p-3.5 transition hover:border-emerald-500/60">
            <div>
              <span className="block text-sm font-bold text-white">
                Agregar Respaldo de Baterías LiFePO4
              </span>
              <span className="block text-xs text-slate-400">
                Sistema Híbrido con respaldo automático ante apagones
              </span>
            </div>
            <input
              type="checkbox"
              data-testid="simulator-batteries-checkbox"
              checked={includeBatteries}
              onChange={(e) => setIncludeBatteries(e.target.checked)}
              className="h-5 w-5 rounded accent-emerald-500"
            />
          </label>

          <a
            href={`https://wa.me/${settings.whatsappNumber}?text=${waMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="simulator-whatsapp-quote-link"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 px-5 py-3 text-sm font-extrabold text-slate-950 shadow-lg shadow-amber-500/20 transition hover:brightness-110"
          >
            <MessageCircle className="h-4 w-4" />
            Solicitar Propuesta Personalizada por WhatsApp
          </a>
        </div>

        {/* Results & Chart Column */}
        <div className="space-y-4 lg:col-span-7">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3.5">
              <p className="text-[11px] text-slate-400">Sistema Sugerido</p>
              <p className="mt-1 text-lg font-extrabold text-white">
                {result.recommendedPanels} paneles
              </p>
              <p className="text-[11px] font-medium text-amber-400">
                {result.recommendedKwp} kWp ({result.panelWatts}W)
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3.5">
              <p className="text-[11px] text-slate-400">Ahorro Anual Est.</p>
              <p className="mt-1 text-lg font-extrabold text-emerald-400">
                {formatMxn(result.estimatedAnnualSavingsMxn)}
              </p>
              <p className="text-[11px] text-slate-400">
                ~{result.annualGenerationKwh.toLocaleString('es-MX')} kWh/año
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3.5">
              <p className="text-[11px] text-slate-400">Retorno (Payback)</p>
              <p className="mt-1 text-lg font-extrabold text-amber-400">
                {result.paybackYears} años
              </p>
              <p className="text-[11px] text-slate-400">
                Inv. est. {formatMxn(result.estimatedInvestmentMxn)}
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3.5">
              <p className="text-[11px] text-slate-400">Ahorro a 25 Años</p>
              <p className="mt-1 text-lg font-extrabold text-sky-400">
                {formatMxn(result.savings25YearsMxn)}
              </p>
              <p className="flex items-center gap-1 text-[11px] text-emerald-400">
                <Leaf className="h-3 w-3" /> {result.co2AvoidedTonsPerYear} t CO₂/año
              </p>
            </div>
          </div>

          {result.exitsDac && (
            <div className="flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 text-xs font-medium text-emerald-200">
              <Sparkles className="h-4 w-4 shrink-0 text-emerald-400" />
              ¡Excelente noticia! Con este sistema saldrás de Tarifa DAC y recuperarás el subsidio doméstico CFE.
            </div>
          )}

          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-sm font-bold text-white">
                <TrendingUp className="h-4 w-4 text-emerald-400" />
                Proyección de Ahorro Acumulado vs. Inversión (25 años)
              </h3>
              <span className="text-[11px] text-slate-400">
                Inflación eléctrica est. 5.5%/año
              </span>
            </div>
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={result.yearlyProjection}>
                  <defs>
                    <linearGradient id="savingsGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.5} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis
                    dataKey="year"
                    stroke="#94a3b8"
                    fontSize={11}
                    tickFormatter={(v) => `Año ${v}`}
                  />
                  <YAxis
                    stroke="#94a3b8"
                    fontSize={11}
                    tickFormatter={(v) => `$${Math.round(v / 1000)}k`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      borderColor: '#334155',
                      borderRadius: 10,
                      fontSize: 12,
                    }}
                    formatter={(val: number, name: string) => [
                      formatMxn(val),
                      name === 'cumulativeSavings' ? 'Ahorro Acumulado' : 'Inversión Inicial',
                    ]}
                    labelFormatter={(l) => `Año ${l}`}
                  />
                  <Area
                    type="monotone"
                    dataKey="cumulativeSavings"
                    stroke="#10b981"
                    strokeWidth={2.5}
                    fill="url(#savingsGrad)"
                  />
                  <Area
                    type="monotone"
                    dataKey="investment"
                    stroke="#f59e0b"
                    strokeDasharray="5 5"
                    strokeWidth={2}
                    fill="none"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
