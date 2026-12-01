'use client';

import { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, History, Sparkles, Trash2 } from 'lucide-react';
import { useSolarStore } from '@/store/useSolarStore';
import { SOLAR_CONFIGURATIONS, getConfigurationById } from '@/data/configurations';
import { CFE_TARIFFS, MEXICO_CITIES_HSP } from '@/data/cfeTariffs';
import {
  CfeTariffId,
  QuoteLineItem,
  SavedQuote,
  SolarConfigId,
} from '@/types/solar';
import {
  calculateQuoteTotals,
  formatMxn,
  generateAutoBom,
  getProductCostMxn,
  validateQuoteCompatibility,
} from '@/lib/pricing';
import { exportQuoteToPdf, PdfExportMode } from '@/lib/pdfGenerator';
import { BomTable } from './BomTable';
import { QuoteSummaryBar } from './QuoteSummaryBar';

function mapCategoryToSection(category: string): QuoteLineItem['section'] {
  if (category === 'battery') return 'Almacenamiento';
  if (category === 'mounting') return 'Estructura y Montaje';
  if (category === 'wiring' || category === 'protections' || category === 'monitoring')
    return 'Cableado y Protecciones NOM-001-SEDE';
  if (category === 'labor') return 'Mano de Obra e Ingeniería';
  return 'Generación Solar';
}

export function QuoterManager() {
  const products = useSolarStore((s) => s.products);
  const suppliers = useSolarStore((s) => s.suppliers);
  const settings = useSolarStore((s) => s.settings);
  const quotes = useSolarStore((s) => s.quotes);
  const saveQuote = useSolarStore((s) => s.saveQuote);
  const deleteQuote = useSolarStore((s) => s.deleteQuote);

  const [folio, setFolio] = useState(
    () => `GGS-${new Date().getFullYear()}-${String(Math.floor(100 + Math.random() * 900))}`
  );
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [cityId, setCityId] = useState(settings.defaultCityId || 'boca');
  const [tariff, setTariff] = useState<CfeTariffId>('DAC');

  useEffect(() => {
    if (settings.defaultCityId) {
      setCityId(settings.defaultCityId);
    }
  }, [settings.defaultCityId]);
  const [bimonthlyBill, setBimonthlyBill] = useState(6000);
  const [configId, setConfigId] = useState<SolarConfigId>('on-grid-string');
  const [panelCount, setPanelCount] = useState(8);
  const [batteryCount, setBatteryCount] = useState(2);
  const [includeIva, setIncludeIva] = useState(true);
  const [showInternalCosts, setShowInternalCosts] = useState(true);
  const [notes, setNotes] = useState('');
  const [savedNotice, setSavedNotice] = useState('');
  const [showHistory, setShowHistory] = useState(false);

  const [items, setItems] = useState<QuoteLineItem[]>(() =>
    generateAutoBom({
      configId: 'on-grid-string',
      panelCount: 8,
      batteryCount: 0,
      products,
      suppliers,
      settings,
    })
  );

  const handleAutoGenerate = (
    nextConfig = configId,
    nextPanels = panelCount,
    nextBats = batteryCount
  ) => {
    const generated = generateAutoBom({
      configId: nextConfig,
      panelCount: nextPanels,
      batteryCount: nextBats,
      products,
      suppliers,
      settings,
    });
    setItems(generated);
  };

  const totals = useMemo(
    () => calculateQuoteTotals(items, products, settings.ivaPercent, includeIva),
    [items, products, settings.ivaPercent, includeIva]
  );

  const alerts = useMemo(
    () => validateQuoteCompatibility(configId, items, products),
    [configId, items, products]
  );

  const buildCurrentQuote = (): SavedQuote => ({
    id: `quote-${folio}`,
    folio,
    createdAt: new Date().toISOString(),
    clientName,
    clientPhone,
    clientEmail,
    cityId,
    tariff,
    bimonthlyBillMxn: bimonthlyBill,
    configId,
    items,
    notes,
    validityDays: 15,
    includeIva,
  });

  const handleSave = () => {
    saveQuote(buildCurrentQuote());
    setSavedNotice(`Cotización ${folio} guardada.`);
    setTimeout(() => setSavedNotice(''), 3000);
  };

  const handleExportPdf = (mode: PdfExportMode) => {
    exportQuoteToPdf({
      quote: buildCurrentQuote(),
      products,
      settings,
      mode,
    });
  };

  const activeConfig = getConfigurationById(configId);
  const waText = encodeURIComponent(
    `Hola ${clientName || 'cliente'}, te comparto tu cotización ${folio} de *${
      settings.brandName
    }*:\n` +
      `• Sistema: ${activeConfig.name}\n` +
      `• Potencia Solar: ${(totals.totalSolarWatts / 1000).toFixed(2)} kWp\n` +
      (totals.totalBatteryKwh > 0
        ? `• Almacenamiento: ${totals.totalBatteryKwh} kWh LiFePO4\n`
        : '') +
      `• Inversión Llave en Mano: *${formatMxn(totals.grandTotalMxn)}* ${
        includeIva ? '(IVA incluido)' : '(+ IVA)'
      }\n` +
      `Incluye equipos Tier 1, protecciones NOM-001-SEDE e instalación certificada.`
  );
  const targetPhone = clientPhone.replace(/\D/g, '') || settings.whatsappNumber;
  const whatsappUrl = `https://wa.me/${targetPhone}?text=${waText}`;

  return (
    <div data-testid="quoter-manager-container" className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-white">
            Cotizador de Ingeniería BOM (Pieza por Pieza)
          </h2>
          <p className="text-xs text-slate-400">
            Desglosa materiales, protecciones NOM-001-SEDE, mano de obra y especificaciones detalladas con control de márgenes.
          </p>
        </div>
        <button
          type="button"
          data-testid="quoter-history-toggle-btn"
          onClick={() => setShowHistory((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-amber-400"
        >
          <History className="h-3.5 w-3.5 text-amber-400" />
          Historial ({quotes.length})
        </button>
      </div>

      {/* Saved Quotes Drawer */}
      {showHistory && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-amber-300">
            Cotizaciones Guardadas
          </h3>
          {quotes.length === 0 ? (
            <p className="mt-2 text-xs text-slate-500">
              Aún no has guardado cotizaciones. Haz clic en &quot;Guardar Cotización&quot; abajo.
            </p>
          ) : (
            <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {quotes.map((q) => (
                <div
                  key={q.id}
                  className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950 p-3 text-xs"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setFolio(q.folio);
                      setClientName(q.clientName);
                      setClientPhone(q.clientPhone);
                      setClientEmail(q.clientEmail);
                      setCityId(q.cityId);
                      setTariff(q.tariff);
                      setBimonthlyBill(q.bimonthlyBillMxn);
                      setConfigId(q.configId);
                      setItems(q.items);
                      setNotes(q.notes);
                      setIncludeIva(q.includeIva);
                      setShowHistory(false);
                    }}
                    className="text-left"
                  >
                    <p className="font-bold text-white">{q.folio}</p>
                    <p className="text-slate-400">{q.clientName || 'Sin nombre'}</p>
                  </button>
                  <button
                    type="button"
                    aria-label={`Eliminar ${q.folio}`}
                    onClick={() => deleteQuote(q.id)}
                    className="rounded p-1.5 text-slate-500 hover:text-red-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Client & Engineering Generator Panel */}
      <div className="grid gap-4 rounded-2xl border border-slate-800 bg-slate-900/80 p-4 text-xs lg:grid-cols-12">
        <div className="grid gap-3 sm:grid-cols-2 lg:col-span-5">
          <div>
            <label className="text-slate-400">Folio</label>
            <input
              data-testid="quoter-folio-input"
              value={folio}
              onChange={(e) => setFolio(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-amber-300"
            />
          </div>
          <div>
            <label className="text-slate-400">Nombre del Cliente</label>
            <input
              data-testid="quoter-client-name-input"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              placeholder="Ej. Familia Garza / Empresa SA"
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
            />
          </div>
          <div>
            <label className="text-slate-400">WhatsApp / Teléfono</label>
            <input
              value={clientPhone}
              onChange={(e) => setClientPhone(e.target.value)}
              placeholder="5281..."
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
            />
          </div>
          <div>
            <label className="text-slate-400">Ciudad / Tarifa CFE</label>
            <div className="mt-1 flex gap-1.5">
              <select
                data-testid="quoter-city-select"
                aria-label="Ciudad del proyecto"
                value={cityId}
                onChange={(e) => setCityId(e.target.value)}
                className="w-3/5 rounded-lg border border-slate-700 bg-slate-950 px-2 py-2 text-white"
              >
                {MEXICO_CITIES_HSP.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
              <select
                value={tariff}
                onChange={(e) => setTariff(e.target.value as CfeTariffId)}
                className="w-2/5 rounded-lg border border-slate-700 bg-slate-950 px-2 py-2 text-white"
              >
                {Object.keys(CFE_TARIFFS).map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="grid gap-3 border-t border-slate-800 pt-3 sm:grid-cols-3 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-4 lg:pt-0">
          <div className="sm:col-span-2">
            <label className="text-slate-400">Configuración Solar</label>
            <select
              data-testid="quoter-config-select"
              value={configId}
              onChange={(e) => {
                const next = e.target.value as SolarConfigId;
                const cfg = getConfigurationById(next);
                setConfigId(next);
                setPanelCount(cfg.defaultPanelCount);
                setBatteryCount(cfg.defaultBatteryCount);
                handleAutoGenerate(next, cfg.defaultPanelCount, cfg.defaultBatteryCount);
              }}
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
            >
              {SOLAR_CONFIGURATIONS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-slate-400">Recibo Bim. (MXN)</label>
            <input
              type="number"
              value={bimonthlyBill}
              onChange={(e) => setBimonthlyBill(Number(e.target.value))}
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
            />
          </div>
          <div>
            <label className="text-slate-400">Cantidad Paneles</label>
            <input
              type="number"
              min={0}
              max={100}
              data-testid="quoter-panel-count-input"
              disabled={configId === 'backup-only'}
              value={panelCount}
              onChange={(e) => setPanelCount(Number(e.target.value))}
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white disabled:opacity-40"
            />
          </div>
          <div>
            <label className="text-slate-400">Baterías LiFePO4</label>
            <input
              type="number"
              min={0}
              max={16}
              data-testid="quoter-battery-count-input"
              disabled={!activeConfig.usesBatteries}
              value={batteryCount}
              onChange={(e) => setBatteryCount(Number(e.target.value))}
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white disabled:opacity-40"
            />
          </div>
          <div className="flex items-end">
            <button
              type="button"
              data-testid="quoter-autobom-generate-btn"
              onClick={() => handleAutoGenerate(configId, panelCount, batteryCount)}
              className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-amber-400 to-orange-500 px-3 py-2 font-extrabold text-slate-950 transition hover:brightness-110"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Auto-Generar BOM
            </button>
          </div>
        </div>
      </div>

      {/* Engineering Compatibility Alerts */}
      {alerts.length > 0 ? (
        <div className="space-y-2">
          {alerts.map((al, i) => (
            <div
              key={i}
              className={`flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium ${
                al.level === 'error'
                  ? 'border-red-500/40 bg-red-500/10 text-red-200'
                  : al.level === 'warning'
                  ? 'border-amber-500/40 bg-amber-500/10 text-amber-200'
                  : 'border-sky-500/40 bg-sky-500/10 text-sky-200'
              }`}
            >
              <AlertTriangle className="h-4 w-4 shrink-0" />
              <span>{al.message}</span>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/5 px-3.5 py-2 text-xs font-medium text-emerald-300">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          Validación de ingeniería aprobada: compatibilidad eléctrica, protecciones y dimensionamiento DC/AC óptimos.
        </div>
      )}

      {/* Piece-by-Piece BOM Table */}
      <BomTable
        items={items}
        products={products}
        showInternalCosts={showInternalCosts}
        onToggleInternalCosts={() => setShowInternalCosts((v) => !v)}
        onUpdateItem={(id, patch) =>
          setItems((prev) => prev.map((it) => (it.id === id ? { ...it, ...patch } : it)))
        }
        onRemoveItem={(id) => setItems((prev) => prev.filter((it) => it.id !== id))}
        onAddProductLine={(productId) => {
          const prod = products.find((p) => p.id === productId);
          if (!prod) return;
          const sup = suppliers.find((s) => s.id === prod.supplierId);
          setItems((prev) => [
            ...prev,
            {
              id: `line-${prod.id}-${Date.now()}`,
              productId: prod.id,
              section: mapCategoryToSection(prod.category),
              name: prod.name,
              brandModel: `${prod.brand} · ${prod.model}`,
              description: prod.description,
              specs: prod.specs,
              unit: prod.unit,
              quantity: 1,
              unitCostMxn: getProductCostMxn(prod, settings),
              marginPercent: prod.marginPercent,
              supplierName: sup?.name,
            },
          ]);
        }}
      />

      {/* Quote Notes */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
        <label className="text-xs font-semibold text-slate-300">
          Notas adicionales para la propuesta PDF (opcional)
        </label>
        <input
          data-testid="quoter-notes-input"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Ej. Incluye estructura especial para lámina KR-18 o visita técnica previa sin costo."
          className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white focus:border-amber-400 focus:outline-none"
        />
      </div>

      {/* Summary & Export Bar */}
      <QuoteSummaryBar
        totals={totals}
        showInternalCosts={showInternalCosts}
        includeIva={includeIva}
        ivaPercent={settings.ivaPercent}
        onToggleIva={setIncludeIva}
        onSaveQuote={handleSave}
        onExportPdf={handleExportPdf}
        whatsappUrl={whatsappUrl}
        savedNotice={savedNotice}
      />
    </div>
  );
}
