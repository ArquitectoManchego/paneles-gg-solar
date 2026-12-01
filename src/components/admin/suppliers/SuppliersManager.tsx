'use client';

import { useMemo, useState } from 'react';
import {
  Building2,
  ExternalLink,
  Pencil,
  Plus,
  Search,
  Star,
  Trash2,
  Truck,
} from 'lucide-react';
import { useSolarStore } from '@/store/useSolarStore';
import { Supplier } from '@/types/solar';
import { SupplierModal } from './SupplierModal';

export function SuppliersManager() {
  const suppliers = useSolarStore((s) => s.suppliers);
  const products = useSolarStore((s) => s.products);
  const addSupplier = useSolarStore((s) => s.addSupplier);
  const updateSupplier = useSolarStore((s) => s.updateSupplier);
  const deleteSupplier = useSolarStore((s) => s.deleteSupplier);

  const [query, setQuery] = useState('');
  const [currencyFilter, setCurrencyFilter] = useState<'ALL' | 'USD' | 'MXN'>('ALL');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Supplier | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return suppliers.filter((s) => {
      if (currencyFilter !== 'ALL' && s.currency !== currencyFilter) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.city.toLowerCase().includes(q) ||
        s.brands.some((b) => b.toLowerCase().includes(q))
      );
    });
  }, [suppliers, query, currencyFilter]);

  return (
    <div data-testid="suppliers-manager-container" className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-extrabold text-white">
            Directorio de Proveedores Mayoristas (México)
          </h2>
          <p className="text-xs text-slate-400">
            {suppliers.length} distribuidores fotovoltaicos registrados con acceso directo a portales B2B, marcas y tiempos de entrega.
          </p>
        </div>
        <button
          type="button"
          data-testid="suppliers-add-new-btn"
          onClick={() => {
            setEditing(null);
            setModalOpen(true);
          }}
          className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2 text-xs font-extrabold text-slate-950 transition hover:bg-amber-300"
        >
          <Plus className="h-4 w-4" />
          Agregar Proveedor
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative min-w-[240px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
          <input
            data-testid="suppliers-search-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por nombre, ciudad o marca (ej. Jinko, Growatt, Deye)..."
            className="w-full rounded-xl border border-slate-800 bg-slate-900 py-2 pl-9 pr-3 text-xs text-white focus:border-amber-400 focus:outline-none"
          />
        </div>
        <div className="flex gap-1.5">
          {(['ALL', 'USD', 'MXN'] as const).map((cur) => (
            <button
              key={cur}
              type="button"
              data-testid={`suppliers-filter-${cur.toLowerCase()}-btn`}
              onClick={() => setCurrencyFilter(cur)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                currencyFilter === cur
                  ? 'border-amber-400 bg-amber-500/15 text-amber-300'
                  : 'border-slate-800 bg-slate-900 text-slate-400 hover:text-white'
              }`}
            >
              {cur === 'ALL' ? 'Todos' : cur}
            </button>
          ))}
        </div>
      </div>

      {/* Supplier Cards Grid */}
      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((sup) => {
          const linkedCount = products.filter((p) => p.supplierId === sup.id).length;
          return (
            <div
              key={sup.id}
              data-testid={`suppliers-card-${sup.id}`}
              className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/80 p-4 transition hover:border-slate-700"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <Building2 className="h-4 w-4 text-amber-400" />
                      <h3 className="text-sm font-bold text-white">{sup.name}</h3>
                      <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] font-bold text-sky-300">
                        {sup.currency}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-slate-400">{sup.city}</p>
                  </div>

                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3.5 w-3.5 ${
                          i < sup.rating
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-slate-700'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  {sup.notes}
                </p>

                <div className="mt-3 flex flex-wrap gap-1">
                  {sup.brands.map((brand) => (
                    <span
                      key={brand}
                      className="rounded-md border border-slate-800 bg-slate-950 px-2 py-0.5 text-[10px] font-medium text-slate-300"
                    >
                      {brand}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 pt-3 text-[11px]">
                <div className="flex flex-wrap items-center gap-3 text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <Truck className="h-3.5 w-3.5 text-emerald-400" />
                    {sup.leadTimeDays} días
                  </span>
                  <span>{linkedCount} productos</span>
                  <a
                    href={sup.b2bPortal || sup.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid={`suppliers-portal-${sup.id}-link`}
                    className="inline-flex items-center gap-1 font-semibold text-amber-400 hover:underline"
                  >
                    Portal / Web <ExternalLink className="h-3 w-3" />
                  </a>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    data-testid={`suppliers-edit-${sup.id}-btn`}
                    aria-label={`Editar ${sup.name}`}
                    onClick={() => {
                      setEditing(sup);
                      setModalOpen(true);
                    }}
                    className="rounded-lg border border-slate-700 p-1.5 text-slate-300 hover:border-amber-400 hover:text-white"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    data-testid={`suppliers-delete-${sup.id}-btn`}
                    aria-label={`Eliminar ${sup.name}`}
                    onClick={() => deleteSupplier(sup.id)}
                    className="rounded-lg border border-slate-700 p-1.5 text-slate-400 hover:border-red-500 hover:text-red-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {modalOpen && (
        <SupplierModal
          initial={editing}
          onClose={() => setModalOpen(false)}
          onSave={(data) => {
            if (editing) updateSupplier(editing.id, data);
            else addSupplier(data);
          }}
        />
      )}
    </div>
  );
}
