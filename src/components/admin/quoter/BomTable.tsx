'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp, Eye, EyeOff, Plus, Trash2 } from 'lucide-react';
import { Product, QuoteLineItem } from '@/types/solar';
import { formatMxn, getLineSaleUnitMxn } from '@/lib/pricing';

interface BomTableProps {
  items: QuoteLineItem[];
  products: Product[];
  showInternalCosts: boolean;
  onToggleInternalCosts: () => void;
  onUpdateItem: (id: string, patch: Partial<QuoteLineItem>) => void;
  onRemoveItem: (id: string) => void;
  onAddProductLine: (productId: string) => void;
}

const SECTION_ORDER: QuoteLineItem['section'][] = [
  'Generación Solar',
  'Almacenamiento',
  'Estructura y Montaje',
  'Cableado y Protecciones NOM-001-SEDE',
  'Mano de Obra e Ingeniería',
];

export function BomTable({
  items,
  products,
  showInternalCosts,
  onToggleInternalCosts,
  onUpdateItem,
  onRemoveItem,
  onAddProductLine,
}: BomTableProps) {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [selectedAddProductId, setSelectedAddProductId] = useState(
    products[0]?.id ?? ''
  );

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div data-testid="quoter-bom-table-container" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <select
            data-testid="quoter-add-product-select"
            value={selectedAddProductId}
            onChange={(e) => setSelectedAddProductId(e.target.value)}
            className="max-w-xs rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white focus:border-amber-400 focus:outline-none sm:max-w-md"
          >
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                [{p.brand}] {p.name} ({p.unit})
              </option>
            ))}
          </select>
          <button
            type="button"
            data-testid="quoter-add-product-btn"
            onClick={() => selectedAddProductId && onAddProductLine(selectedAddProductId)}
            className="inline-flex items-center gap-1 rounded-xl border border-amber-400/50 bg-amber-500/15 px-3 py-2 text-xs font-bold text-amber-300 transition hover:bg-amber-500/25"
          >
            <Plus className="h-3.5 w-3.5" />
            Agregar Pieza
          </button>
        </div>

        <button
          type="button"
          data-testid="quoter-toggle-internal-costs-btn"
          onClick={onToggleInternalCosts}
          className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
            showInternalCosts
              ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
              : 'border-slate-700 bg-slate-900 text-slate-300'
          }`}
        >
          {showInternalCosts ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
          {showInternalCosts ? 'Vista Interna (Costos & Margen)' : 'Vista Cliente (Solo Venta)'}
        </button>
      </div>

      {SECTION_ORDER.map((section) => {
        const sectionItems = items.filter((i) => i.section === section);
        if (sectionItems.length === 0) return null;
        const sectionSaleTotal = sectionItems.reduce(
          (sum, i) => sum + getLineSaleUnitMxn(i) * i.quantity,
          0
        );

        return (
          <div
            key={section}
            className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/75"
          >
            <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950/70 px-4 py-2.5">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                {section}
              </h4>
              <span className="text-xs font-bold text-slate-200">
                Subtotal sección: {formatMxn(sectionSaleTotal)}
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left text-xs">
                <thead className="border-b border-slate-800/80 text-[10px] uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-4 py-2">Equipo / Material y Especificaciones</th>
                    <th className="px-2 py-2 text-center">Cant.</th>
                    {showInternalCosts && (
                      <>
                        <th className="px-2 py-2 text-right">Costo Unit.</th>
                        <th className="px-2 py-2 text-center">Margen %</th>
                      </>
                    )}
                    <th className="px-3 py-2 text-right">P. Unit. Venta</th>
                    <th className="px-4 py-2 text-right">Importe</th>
                    <th className="px-2 py-2 text-center">Quitar</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {sectionItems.map((item) => {
                    const expanded = !!expandedIds[item.id];
                    const unitSale = getLineSaleUnitMxn(item);
                    return (
                      <tr key={item.id} className="align-top hover:bg-slate-800/30">
                        <td className="px-4 py-2.5">
                          <button
                            type="button"
                            data-testid={`quoter-expand-specs-${item.id}-btn`}
                            onClick={() => toggleExpand(item.id)}
                            className="flex items-start gap-1.5 text-left"
                          >
                            {expanded ? (
                              <ChevronUp className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
                            ) : (
                              <ChevronDown className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-500" />
                            )}
                            <div>
                              <p className="font-bold text-white">{item.name}</p>
                              <p className="text-[11px] text-slate-400">
                                {item.brandModel}
                                {showInternalCosts && item.supplierName
                                  ? ` · Prov: ${item.supplierName}`
                                  : ''}
                              </p>
                            </div>
                          </button>
                          {expanded && (
                            <div className="mt-2 ml-5 rounded-lg border border-slate-800 bg-slate-950/90 p-2.5 text-[11px] text-slate-300">
                              <p className="mb-1.5 text-slate-400">{item.description}</p>
                              <ul className="list-disc space-y-0.5 pl-4 text-emerald-300/90">
                                {item.specs.map((sp, idx) => (
                                  <li key={idx}>{sp}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </td>
                        <td className="px-2 py-2.5 text-center">
                          <div className="inline-flex items-center gap-1">
                            <input
                              type="number"
                              min={1}
                              data-testid={`quoter-qty-${item.id}-input`}
                              value={item.quantity}
                              onChange={(e) =>
                                onUpdateItem(item.id, {
                                  quantity: Math.max(1, Number(e.target.value)),
                                })
                              }
                              className="w-16 rounded-lg border border-slate-700 bg-slate-950 px-2 py-1 text-center font-mono text-white"
                            />
                            <span className="text-[10px] text-slate-500">{item.unit}</span>
                          </div>
                        </td>
                        {showInternalCosts && (
                          <>
                            <td className="px-2 py-2.5 text-right">
                              <input
                                type="number"
                                min={0}
                                value={item.unitCostMxn}
                                onChange={(e) =>
                                  onUpdateItem(item.id, {
                                    unitCostMxn: Math.max(0, Number(e.target.value)),
                                  })
                                }
                                className="w-24 rounded-lg border border-slate-700 bg-slate-950 px-2 py-1 text-right font-mono text-slate-200"
                              />
                            </td>
                            <td className="px-2 py-2.5 text-center">
                              <input
                                type="number"
                                min={0}
                                max={200}
                                value={item.marginPercent}
                                onChange={(e) =>
                                  onUpdateItem(item.id, {
                                    marginPercent: Math.max(0, Number(e.target.value)),
                                  })
                                }
                                className="w-16 rounded-lg border border-slate-700 bg-slate-950 px-2 py-1 text-center font-mono text-amber-300"
                              />
                            </td>
                          </>
                        )}
                        <td className="px-3 py-2.5 text-right font-mono text-slate-200">
                          {formatMxn(unitSale)}
                        </td>
                        <td className="px-4 py-2.5 text-right font-mono font-bold text-emerald-400">
                          {formatMxn(unitSale * item.quantity)}
                        </td>
                        <td className="px-2 py-2.5 text-center">
                          <button
                            type="button"
                            data-testid={`quoter-remove-${item.id}-btn`}
                            aria-label={`Eliminar ${item.name}`}
                            onClick={() => onRemoveItem(item.id)}
                            className="rounded-lg p-1.5 text-slate-500 hover:bg-red-500/10 hover:text-red-400"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        );
      })}
    </div>
  );
}
