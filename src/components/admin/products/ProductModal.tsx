'use client';

import { useState } from 'react';
import { X } from 'lucide-react';
import { Product, ProductCategory, ProductQualityTier, Supplier } from '@/types/solar';

interface ProductModalProps {
  initial?: Product | null;
  suppliers: Supplier[];
  onClose: () => void;
  onSave: (data: Omit<Product, 'id'>) => void;
}

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  panel: 'Panel Solar',
  'inverter-string': 'Inversor String (On-Grid)',
  microinverter: 'Microinversor (MLPE)',
  'inverter-hybrid': 'Inversor Híbrido',
  'inverter-offgrid': 'Inversor Off-Grid / Backup',
  battery: 'Batería LiFePO4',
  mounting: 'Estructura y Montaje',
  wiring: 'Cableado y Conectores',
  protections: 'Protecciones NOM-001',
  monitoring: 'Monitoreo / Cero Exportación',
  labor: 'Mano de Obra / Trámites',
};

export function ProductModal({
  initial,
  suppliers,
  onClose,
  onSave,
}: ProductModalProps) {
  const [sku, setSku] = useState(initial?.sku ?? '');
  const [name, setName] = useState(initial?.name ?? '');
  const [brand, setBrand] = useState(initial?.brand ?? '');
  const [model, setModel] = useState(initial?.model ?? '');
  const [category, setCategory] = useState<ProductCategory>(initial?.category ?? 'panel');
  const [qualityTier, setQualityTier] = useState<ProductQualityTier>(
    initial?.qualityTier ?? 'Tier 1'
  );
  const [supplierId, setSupplierId] = useState(
    initial?.supplierId ?? suppliers[0]?.id ?? ''
  );
  const [unit, setUnit] = useState<Product['unit']>(initial?.unit ?? 'pza');
  const [costPrice, setCostPrice] = useState(initial?.costPrice ?? 0);
  const [currency, setCurrency] = useState<'MXN' | 'USD'>(initial?.currency ?? 'USD');
  const [marginPercent, setMarginPercent] = useState(initial?.marginPercent ?? 30);
  const [powerWatts, setPowerWatts] = useState(initial?.powerWatts ?? 0);
  const [capacityKwh, setCapacityKwh] = useState(initial?.capacityKwh ?? 0);
  const [efficiencyPercent, setEfficiencyPercent] = useState(
    initial?.efficiencyPercent ?? 0
  );
  const [warrantyProductYears, setWarrantyProductYears] = useState(
    initial?.warrantyProductYears ?? 10
  );
  const [lifespanYears, setLifespanYears] = useState(initial?.lifespanYears ?? 25);
  const [cycles, setCycles] = useState(initial?.cycles ?? 0);
  const [voltageSpec, setVoltageSpec] = useState(initial?.voltageSpec ?? '');
  const [description, setDescription] = useState(initial?.description ?? '');
  const [specsText, setSpecsText] = useState(initial?.specs.join('\n') ?? '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSave({
      sku: sku.trim() || `SKU-${Date.now().toString().slice(-5)}`,
      name: name.trim(),
      brand: brand.trim(),
      model: model.trim(),
      category,
      qualityTier,
      supplierId,
      unit,
      costPrice: Number(costPrice) || 0,
      currency,
      marginPercent: Number(marginPercent) || 0,
      powerWatts: Number(powerWatts) || undefined,
      capacityKwh: Number(capacityKwh) || undefined,
      efficiencyPercent: Number(efficiencyPercent) || undefined,
      warrantyProductYears: Number(warrantyProductYears) || 1,
      lifespanYears: Number(lifespanYears) || 10,
      cycles: Number(cycles) || undefined,
      voltageSpec: voltageSpec.trim() || undefined,
      description: description.trim(),
      specs: specsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      active: initial?.active ?? true,
    });
    onClose();
  };

  return (
    <div
      data-testid="products-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
    >
      <div className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h3 className="text-base font-bold text-white">
            {initial ? 'Editar Producto PIM' : 'Nuevo Producto al Catálogo'}
          </h3>
          <button
            type="button"
            data-testid="products-modal-close-btn"
            aria-label="Cerrar modal de producto"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3 text-xs">
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label className="text-slate-400">Nombre del Producto *</label>
              <input
                required
                data-testid="products-modal-name-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
              />
            </div>
            <div>
              <label className="text-slate-400">SKU / Clave</label>
              <input
                value={sku}
                onChange={(e) => setSku(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
              />
            </div>
            <div>
              <label className="text-slate-400">Marca</label>
              <input
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
              />
            </div>
            <div>
              <label className="text-slate-400">Modelo</label>
              <input
                value={model}
                onChange={(e) => setModel(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
              />
            </div>
            <div>
              <label className="text-slate-400">Categoría</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ProductCategory)}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
              >
                {Object.entries(CATEGORY_LABELS).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-slate-400">Calidad / Tier</label>
              <select
                value={qualityTier}
                onChange={(e) => setQualityTier(e.target.value as ProductQualityTier)}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
              >
                <option value="Tier 1">Tier 1</option>
                <option value="Premium">Premium</option>
                <option value="Estándar">Estándar</option>
                <option value="Servicio">Servicio</option>
              </select>
            </div>
            <div>
              <label className="text-slate-400">Proveedor</label>
              <select
                value={supplierId}
                onChange={(e) => setSupplierId(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
              >
                {suppliers.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-slate-400">Unidad</label>
              <select
                value={unit}
                onChange={(e) => setUnit(e.target.value as Product['unit'])}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
              >
                <option value="pza">Pieza (pza)</option>
                <option value="kit">Kit</option>
                <option value="m">Metro (m)</option>
                <option value="par">Par</option>
                <option value="servicio">Servicio</option>
              </select>
            </div>
          </div>

          <div className="grid gap-3 rounded-xl border border-slate-800 bg-slate-950/60 p-3 sm:grid-cols-4">
            <div>
              <label className="text-slate-400">Costo Proveedor *</label>
              <input
                type="number"
                step="0.01"
                data-testid="products-modal-cost-input"
                value={costPrice}
                onChange={(e) => setCostPrice(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-white"
              />
            </div>
            <div>
              <label className="text-slate-400">Moneda Costo</label>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value as 'MXN' | 'USD')}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-white"
              >
                <option value="USD">USD</option>
                <option value="MXN">MXN</option>
              </select>
            </div>
            <div>
              <label className="text-slate-400">Margen / Markup (%)</label>
              <input
                type="number"
                value={marginPercent}
                onChange={(e) => setMarginPercent(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-white"
              />
            </div>
            <div>
              <label className="text-slate-400">Potencia (W) / Cap. (kWh)</label>
              <div className="mt-1 flex gap-1.5">
                <input
                  type="number"
                  placeholder="W"
                  value={powerWatts || ''}
                  onChange={(e) => setPowerWatts(Number(e.target.value))}
                  className="w-1/2 rounded-lg border border-slate-700 bg-slate-900 px-2 py-1.5 text-white"
                />
                <input
                  type="number"
                  step="0.1"
                  placeholder="kWh"
                  value={capacityKwh || ''}
                  onChange={(e) => setCapacityKwh(Number(e.target.value))}
                  className="w-1/2 rounded-lg border border-slate-700 bg-slate-900 px-2 py-1.5 text-white"
                />
              </div>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-4">
            <div>
              <label className="text-slate-400">Eficiencia (%)</label>
              <input
                type="number"
                step="0.1"
                value={efficiencyPercent || ''}
                onChange={(e) => setEfficiencyPercent(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
              />
            </div>
            <div>
              <label className="text-slate-400">Garantía (años)</label>
              <input
                type="number"
                value={warrantyProductYears}
                onChange={(e) => setWarrantyProductYears(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
              />
            </div>
            <div>
              <label className="text-slate-400">Vida Útil (años)</label>
              <input
                type="number"
                value={lifespanYears}
                onChange={(e) => setLifespanYears(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
              />
            </div>
            <div>
              <label className="text-slate-400">Ciclos (Baterías)</label>
              <input
                type="number"
                value={cycles || ''}
                onChange={(e) => setCycles(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
              />
            </div>
          </div>

          <div>
            <label className="text-slate-400">Especificación Eléctrica / Voltaje</label>
            <input
              value={voltageSpec}
              onChange={(e) => setVoltageSpec(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
            />
          </div>

          <div>
            <label className="text-slate-400">Descripción Comercial</label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
            />
          </div>

          <div>
            <label className="text-slate-400">Especificaciones Técnicas (1 por línea)</label>
            <textarea
              rows={3}
              value={specsText}
              onChange={(e) => setSpecsText(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
            />
          </div>

          <div className="flex justify-end gap-2 pt-3">
            <button
              type="button"
              data-testid="products-modal-cancel-btn"
              onClick={onClose}
              className="rounded-lg border border-slate-700 px-4 py-2 font-semibold text-slate-300 hover:bg-slate-800"
            >
              Cancelar
            </button>
            <button
              type="submit"
              data-testid="products-modal-save-btn"
              className="rounded-lg bg-amber-400 px-4 py-2 font-bold text-slate-950 hover:bg-amber-300"
            >
              Guardar Producto
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
