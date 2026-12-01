'use client';

import { FileSpreadsheet, FileText, MessageCircle, Save } from 'lucide-react';
import { formatMxn, QuoteTotals } from '@/lib/pricing';
import { PdfExportMode } from '@/lib/pdfGenerator';

interface QuoteSummaryBarProps {
  totals: QuoteTotals;
  showInternalCosts: boolean;
  includeIva: boolean;
  ivaPercent: number;
  onToggleIva: (val: boolean) => void;
  onSaveQuote: () => void;
  onExportPdf: (mode: PdfExportMode) => void;
  whatsappUrl: string;
  savedNotice: string;
}

export function QuoteSummaryBar({
  totals,
  showInternalCosts,
  includeIva,
  ivaPercent,
  onToggleIva,
  onSaveQuote,
  onExportPdf,
  whatsappUrl,
  savedNotice,
}: QuoteSummaryBarProps) {
  return (
    <div
      data-testid="quoter-summary-bar"
      className="rounded-2xl border border-slate-800 bg-slate-900/90 p-5 shadow-xl"
    >
      <div className="grid gap-4 lg:grid-cols-12">
        {/* Technical & Internal KPIs */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-7">
          <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
            <p className="text-[11px] text-slate-400">Potencia Solar</p>
            <p className="mt-1 text-base font-extrabold text-white">
              {(totals.totalSolarWatts / 1000).toFixed(2)} kWp
            </p>
            <p className="text-[10px] text-amber-400">
              {totals.mxnPerWatt > 0 ? `$${totals.mxnPerWatt}/Wp` : 'Sin paneles'}
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
            <p className="text-[11px] text-slate-400">Banco Baterías</p>
            <p className="mt-1 text-base font-extrabold text-sky-400">
              {totals.totalBatteryKwh} kWh
            </p>
            <p className="text-[10px] text-slate-500">Almacenamiento LiFePO4</p>
          </div>

          {showInternalCosts && (
            <>
              <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
                <p className="text-[11px] text-slate-400">Costo Directo</p>
                <p className="mt-1 text-base font-extrabold text-slate-200">
                  {formatMxn(totals.totalCostMxn)}
                </p>
                <p className="text-[10px] text-slate-500">Equipos + BOS + MO</p>
              </div>
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-3">
                <p className="text-[11px] text-emerald-300">Utilidad Bruta</p>
                <p className="mt-1 text-base font-extrabold text-emerald-400">
                  {formatMxn(totals.grossProfitMxn)}
                </p>
                <p className="text-[10px] text-emerald-300/80">
                  Margen: {totals.grossMarginPercent}%
                </p>
              </div>
            </>
          )}
        </div>

        {/* Totals Right Box */}
        <div className="flex flex-col justify-between rounded-xl border border-amber-500/30 bg-slate-950 p-4 lg:col-span-5">
          <div className="space-y-1.5 text-xs">
            <div className="flex justify-between text-slate-300">
              <span>Subtotal Venta:</span>
              <span className="font-mono font-semibold">{formatMxn(totals.subtotalMxn)}</span>
            </div>
            <div className="flex items-center justify-between text-slate-300">
              <label className="flex cursor-pointer items-center gap-1.5">
                <input
                  type="checkbox"
                  data-testid="quoter-include-iva-checkbox"
                  checked={includeIva}
                  onChange={(e) => onToggleIva(e.target.checked)}
                  className="accent-amber-400"
                />
                <span>IVA ({ivaPercent}%):</span>
              </label>
              <span className="font-mono font-semibold">{formatMxn(totals.ivaMxn)}</span>
            </div>
            <div className="flex items-baseline justify-between border-t border-slate-800 pt-2">
              <span className="text-sm font-bold text-white">TOTAL LLAVE EN MANO:</span>
              <span
                data-testid="quoter-grand-total-value"
                className="font-mono text-xl font-black text-amber-400"
              >
                {formatMxn(totals.grandTotalMxn)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 pt-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            data-testid="quoter-save-btn"
            onClick={onSaveQuote}
            className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2 text-xs font-extrabold text-slate-950 transition hover:bg-amber-300"
          >
            <Save className="h-3.5 w-3.5" />
            Guardar Cotización
          </button>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="quoter-whatsapp-send-link"
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-3.5 py-2 text-xs font-bold text-slate-950 transition hover:bg-emerald-400"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            Enviar Resumen WhatsApp
          </a>
          {savedNotice && (
            <span className="text-xs font-semibold text-emerald-400">{savedNotice}</span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            data-testid="quoter-pdf-client-detailed-btn"
            onClick={() => onExportPdf('client-detailed')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-xs font-semibold text-white transition hover:border-amber-400"
          >
            <FileText className="h-3.5 w-3.5 text-amber-400" />
            PDF Cliente (Pieza x Pieza)
          </button>
          <button
            type="button"
            data-testid="quoter-pdf-client-grouped-btn"
            onClick={() => onExportPdf('client-grouped')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-xs font-semibold text-white transition hover:border-sky-400"
          >
            <FileText className="h-3.5 w-3.5 text-sky-400" />
            PDF Cliente (Ejecutivo)
          </button>
          <button
            type="button"
            data-testid="quoter-pdf-internal-bom-btn"
            onClick={() => onExportPdf('internal-bom')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-300 transition hover:bg-emerald-500/20"
          >
            <FileSpreadsheet className="h-3.5 w-3.5" />
            PDF BOM Interno (Costos)
          </button>
        </div>
      </div>
    </div>
  );
}
