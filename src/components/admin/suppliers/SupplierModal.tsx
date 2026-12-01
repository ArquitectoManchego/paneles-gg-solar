'use client';

import { useState } from 'react';
import { X } from 'lucide-react';
import { Supplier } from '@/types/solar';

interface SupplierModalProps {
  initial?: Supplier | null;
  onClose: () => void;
  onSave: (data: Omit<Supplier, 'id'>) => void;
}

export function SupplierModal({ initial, onClose, onSave }: SupplierModalProps) {
  const [name, setName] = useState(initial?.name ?? '');
  const [website, setWebsite] = useState(initial?.website ?? 'https://');
  const [b2bPortal, setB2bPortal] = useState(initial?.b2bPortal ?? '');
  const [email, setEmail] = useState(initial?.email ?? '');
  const [phone, setPhone] = useState(initial?.phone ?? '');
  const [city, setCity] = useState(initial?.city ?? '');
  const [coverage, setCoverage] = useState(initial?.coverage ?? 'Nacional');
  const [currency, setCurrency] = useState<'MXN' | 'USD'>(initial?.currency ?? 'USD');
  const [leadTimeDays, setLeadTimeDays] = useState(initial?.leadTimeDays ?? 3);
  const [rating, setRating] = useState(initial?.rating ?? 4);
  const [brandsText, setBrandsText] = useState(initial?.brands.join(', ') ?? '');
  const [paymentTerms, setPaymentTerms] = useState(
    initial?.paymentTerms ?? 'Contado / Transferencia'
  );
  const [notes, setNotes] = useState(initial?.notes ?? '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSave({
      name: name.trim(),
      website: website.trim(),
      b2bPortal: b2bPortal.trim() || undefined,
      email: email.trim(),
      phone: phone.trim(),
      city: city.trim(),
      coverage: coverage.trim(),
      currency,
      leadTimeDays: Number(leadTimeDays) || 2,
      rating: Number(rating) || 4,
      brands: brandsText
        .split(',')
        .map((b) => b.trim())
        .filter(Boolean),
      paymentTerms: paymentTerms.trim(),
      notes: notes.trim(),
      active: initial?.active ?? true,
    });
    onClose();
  };

  return (
    <div
      data-testid="suppliers-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h3 className="text-base font-bold text-white">
            {initial ? 'Editar Proveedor Mayorista' : 'Nuevo Proveedor Solar'}
          </h3>
          <button
            type="button"
            data-testid="suppliers-modal-close-btn"
            aria-label="Cerrar modal de proveedor"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3 text-xs">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="text-slate-400">Nombre Comercial *</label>
              <input
                required
                data-testid="suppliers-modal-name-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
              />
            </div>
            <div>
              <label className="text-slate-400">Sitio Web</label>
              <input
                data-testid="suppliers-modal-website-input"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
              />
            </div>
            <div>
              <label className="text-slate-400">Portal B2B / Tienda Online</label>
              <input
                value={b2bPortal}
                onChange={(e) => setB2bPortal(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
              />
            </div>
            <div>
              <label className="text-slate-400">Correo Ventas</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
              />
            </div>
            <div>
              <label className="text-slate-400">Teléfono</label>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
              />
            </div>
            <div>
              <label className="text-slate-400">Ciudades / Cedis</label>
              <input
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
              />
            </div>
            <div>
              <label className="text-slate-400">Moneda de Facturación</label>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value as 'MXN' | 'USD')}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
              >
                <option value="USD">USD (Dólares)</option>
                <option value="MXN">MXN (Pesos)</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-slate-400">Entrega (días)</label>
                <input
                  type="number"
                  min={1}
                  value={leadTimeDays}
                  onChange={(e) => setLeadTimeDays(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
                />
              </div>
              <div>
                <label className="text-slate-400">Calificación (1-5)</label>
                <input
                  type="number"
                  min={1}
                  max={5}
                  value={rating}
                  onChange={(e) => setRating(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="text-slate-400">Marcas que distribuye (separadas por coma)</label>
            <input
              value={brandsText}
              onChange={(e) => setBrandsText(e.target.value)}
              placeholder="Jinko Solar, Growatt, Hoymiles, Pylontech..."
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="text-slate-400">Cobertura</label>
              <input
                value={coverage}
                onChange={(e) => setCoverage(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
              />
            </div>
            <div>
              <label className="text-slate-400">Condiciones de Pago</label>
              <input
                value={paymentTerms}
                onChange={(e) => setPaymentTerms(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
              />
            </div>
          </div>

          <div>
            <label className="text-slate-400">Notas comerciales / Garantías</label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
            />
          </div>

          <div className="flex justify-end gap-2 pt-3">
            <button
              type="button"
              data-testid="suppliers-modal-cancel-btn"
              onClick={onClose}
              className="rounded-lg border border-slate-700 px-4 py-2 font-semibold text-slate-300 hover:bg-slate-800"
            >
              Cancelar
            </button>
            <button
              type="submit"
              data-testid="suppliers-modal-save-btn"
              className="rounded-lg bg-amber-400 px-4 py-2 font-bold text-slate-950 hover:bg-amber-300"
            >
              Guardar Proveedor
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
