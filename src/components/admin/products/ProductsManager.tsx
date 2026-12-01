'use client';

import { useMemo, useState } from 'react';
import {
  DollarSign,
  Download,
  Pencil,
  Plus,
  Search,
  Trash2,
} from 'lucide-react';
import { useSolarStore } from '@/store/useSolarStore';
import { Product, ProductCategory } from '@/types/solar';
import {
  formatMxn,
  formatUsd,
  getEffectiveUsdRate,
  getProductCostMxn,
  getProductSalePriceMxn,
} from '@/lib/pricing';
import { CATEGORY_LABELS, ProductModal } from './ProductModal';

export function ProductsManager() {
  const products = useSolarStore((s) => s.products);
  const suppliers = useSolarStore((s) => s.suppliers);
  const settings = useSolarStore((s) => s.settings);
  const addProduct = useSolarStore((s) => s.addProduct);
  const updateProduct = useSolarStore((s) => s.updateProduct);
  const deleteProduct = useSolarStore((s) => s.deleteProduct);
  const updateSettings = useSolarStore((s) => s.updateSettings);

  const [query, setQuery] = useState('');
  const [catFilter, setCatFilter] = useState<'all' | ProductCategory>('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);

  const effectiveRate = getEffectiveUsdRate(settings);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (catFilter !== 'all' && p.category !== catFilter) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.model.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q)
      );
    });
  }, [products, query, catFilter]);

  const handleExportCsv = () => {
    const headers = [
      'SKU',
      'Nombre',
      'Marca',
      'Modelo',
      'Categoria',
      'Calidad',
      'Proveedor',
      'CostoOrigen',
      'Moneda',
      'CostoMXN',
      'Margen%',
      'PrecioVentaMXN',
      'GarantiaAnos',
      'VidaUtilAnos',
    ];
    const rows = products.map((p) => {
      const sup = suppliers.find((s) => s.id === p.supplierId)?.name ?? '';
      return [
        p.sku,
        `"${p.name}"`,
        p.brand,
        `"${p.model}"`,
        p.category,
        p.qualityTier,
        `"${sup}"`,
        p.costPrice,
        p.currency,
        getProductCostMxn(p, settings),
        p.marginPercent,
        getProductSalePriceMxn(p, settings),
        p.warrantyProductYears,
        p.lifespanYears,
      ].join(',');
    });
    const blob = new Blob([[headers.join(','), ...rows].join('\n')], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `catalogo-gg-solar-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div data-testid="products-manager-container" className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-extrabold text-white">
            Catálogo PIM de Equipos y Precios Reales (México)
          </h2>
          <p className="text-xs text-slate-400">
            {products.length} productos con costos en USD/MXN, márgenes, calidad Tier 1, garantías y vida útil.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            data-testid="products-export-csv-btn"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-200 hover:border-amber-400"
          >
            <Download className="h-3.5 w-3.5" />
            Exportar CSV
          </button>
          <button
            type="button"
            data-testid="products-add-new-btn"
            onClick={() => {
              setEditing(null);
              setModalOpen(true);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2 text-xs font-extrabold text-slate-950 hover:bg-amber-300"
          >
            <Plus className="h-4 w-4" />
            Nuevo Producto
          </button>
        </div>
      </div>

      {/* Global FX Rate Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/5 px-4 py-3 text-xs">
        <div className="flex items-center gap-2 text-amber-200">
          <DollarSign className="h-4 w-4 text-amber-400" />
          <span className="font-bold">Tipo de Cambio Global USD → MXN:</span>
          <span>
            Efectivo:{' '}
            <strong className="text-amber-300">${effectiveRate.toFixed(2)} MXN</strong>
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-1.5 text-slate-300">
            TC Base:
            <input
              type="number"
              step="0.1"
              data-testid="products-fx-rate-input"
              value={settings.usdToMxnRate}
              onChange={(e) =>
                updateSettings({ usdToMxnRate: Math.max(10, Number(e.target.value)) })
              }
              className="w-20 rounded-lg border border-slate-700 bg-slate-950 px-2 py-1 text-right text-white"
            />
          </label>
          <label className="flex items-center gap-1.5 text-slate-300">
            Buffer %:
            <input
              type="number"
              step="0.5"
              data-testid="products-fx-buffer-input"
              value={settings.exchangeBufferPercent}
              onChange={(e) =>
                updateSettings({
                  exchangeBufferPercent: Math.max(0, Number(e.target.value)),
                })
              }
              className="w-16 rounded-lg border border-slate-700 bg-slate-950 px-2 py-1 text-right text-white"
            />
          </label>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
          <input
            data-testid="products-search-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar SKU, modelo, marca..."
            className="w-full rounded-xl border border-slate-800 bg-slate-900 py-2 pl-9 pr-3 text-xs text-white focus:border-amber-400 focus:outline-none"
          />
        </div>
        <select
          data-testid="products-category-filter-select"
          value={catFilter}
          onChange={(e) => setCatFilter(e.target.value as 'all' | ProductCategory)}
          className="rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-xs text-white focus:border-amber-400 focus:outline-none"
        >
          <option value="all">Todas las categorías ({products.length})</option>
          {Object.entries(CATEGORY_LABELS).map(([k, v]) => (
            <option key={k} value={k}>
              {v}
            </option>
          ))}
        </select>
      </div>

      {/* Products Table */}
      <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/70">
        <table className="w-full min-w-[920px] text-left text-xs">
          <thead className="border-b border-slate-800 bg-slate-950/70 text-[11px] uppercase tracking-wider text-slate-400">
            <tr>
              <th className="px-4 py-3">Producto / Especificación</th>
              <th className="px-3 py-3">Categoría / Calidad</th>
              <th className="px-3 py-3">Proveedor</th>
              <th className="px-3 py-3">Potencia / Vida</th>
              <th className="px-3 py-3 text-right">Costo Origen</th>
              <th className="px-3 py-3 text-right">Costo MXN</th>
              <th className="px-3 py-3 text-right">Precio Venta</th>
              <th className="px-3 py-3 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/80">
            {filtered.map((p) => {
              const sup = suppliers.find((s) => s.id === p.supplierId);
              const costMxn = getProductCostMxn(p, settings);
              const saleMxn = getProductSalePriceMxn(p, settings);
              return (
                <tr key={p.id} className="hover:bg-slate-800/40">
                  <td className="px-4 py-3">
                    <p className="font-bold text-white">{p.name}</p>
                    <p className="text-[11px] text-slate-400">
                      {p.brand} · {p.model} · <span className="text-slate-500">{p.sku}</span>
                    </p>
                  </td>
                  <td className="px-3 py-3">
                    <span className="block text-slate-200">
                      {CATEGORY_LABELS[p.category]}
                    </span>
                    <span className="mt-0.5 inline-block rounded bg-slate-800 px-1.5 py-0.5 text-[10px] font-semibold text-amber-300">
                      {p.qualityTier}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-slate-300">{sup?.name ?? '—'}</td>
                  <td className="px-3 py-3 text-slate-300">
                    {p.powerWatts ? `${p.powerWatts}W` : p.capacityKwh ? `${p.capacityKwh} kWh` : '—'}
                    <span className="block text-[10px] text-slate-500">
                      Gar: {p.warrantyProductYears}a · Vida: {p.lifespanYears}a
                    </span>
                  </td>
                  <td className="px-3 py-3 text-right font-mono text-slate-300">
                    {p.currency === 'USD' ? formatUsd(p.costPrice) : formatMxn(p.costPrice)}
                  </td>
                  <td className="px-3 py-3 text-right font-mono text-slate-200">
                    {formatMxn(costMxn)}
                  </td>
                  <td className="px-3 py-3 text-right">
                    <span className="font-mono font-bold text-emerald-400">
                      {formatMxn(saleMxn)}
                    </span>
                    <span className="block text-[10px] text-slate-500">
                      +{p.marginPercent}% / {p.unit}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        data-testid={`products-edit-${p.id}-btn`}
                        aria-label={`Editar ${p.name}`}
                        onClick={() => {
                          setEditing(p);
                          setModalOpen(true);
                        }}
                        className="rounded-lg border border-slate-700 p-1.5 text-slate-300 hover:border-amber-400 hover:text-white"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        data-testid={`products-delete-${p.id}-btn`}
                        aria-label={`Eliminar ${p.name}`}
                        onClick={() => deleteProduct(p.id)}
                        className="rounded-lg border border-slate-700 p-1.5 text-slate-400 hover:border-red-500 hover:text-red-400"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {modalOpen && (
        <ProductModal
          initial={editing}
          suppliers={suppliers}
          onClose={() => setModalOpen(false)}
          onSave={(data) => {
            if (editing) updateProduct(editing.id, data);
            else addProduct(data);
          }}
        />
      )}
    </div>
  );
}
