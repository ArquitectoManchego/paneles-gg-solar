'use client';

import { useEffect, useState } from 'react';
import { Download, RotateCcw, Save, Upload } from 'lucide-react';
import { useSolarStore } from '@/store/useSolarStore';
import { MEXICO_CITIES_HSP } from '@/data/cfeTariffs';

export function AdminSettingsPanel() {
  const settings = useSolarStore((s) => s.settings);
  const suppliers = useSolarStore((s) => s.suppliers);
  const products = useSolarStore((s) => s.products);
  const quotes = useSolarStore((s) => s.quotes);
  const updateSettings = useSolarStore((s) => s.updateSettings);
  const resetToSeedData = useSolarStore((s) => s.resetToSeedData);
  const importBackupJson = useSolarStore((s) => s.importBackupJson);

  const [form, setForm] = useState(settings);
  const [statusMsg, setStatusMsg] = useState('');

  useEffect(() => {
    setForm(settings);
  }, [settings]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(form);
    setStatusMsg('Configuración guardada correctamente.');
    setTimeout(() => setStatusMsg(''), 3000);
  };

  const handleExportBackup = () => {
    const payload = JSON.stringify(
      { exportedAt: new Date().toISOString(), settings, suppliers, products, quotes },
      null,
      2
    );
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `respaldo-gg-solar-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const res = importBackupJson(String(reader.result ?? ''));
      setStatusMsg(res.message);
    };
    reader.readAsText(file);
  };

  return (
    <div data-testid="admin-settings-container" className="max-w-3xl space-y-6">
      <div>
        <h2 className="text-xl font-extrabold text-white">Configuración del Negocio</h2>
        <p className="text-xs text-slate-400">
          Personaliza datos comerciales, WhatsApp, tipo de cambio USD/MXN, PIN de acceso y respaldos de tu base de datos.
        </p>
      </div>

      <form
        onSubmit={handleSave}
        className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/80 p-5 text-xs"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-slate-400">Nombre Comercial</label>
            <input
              data-testid="settings-brand-input"
              value={form.brandName}
              onChange={(e) => setForm({ ...form, brandName: e.target.value })}
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
            />
          </div>
          <div>
            <label className="text-slate-400">WhatsApp (con código país 52...)</label>
            <input
              data-testid="settings-whatsapp-input"
              value={form.whatsappNumber}
              onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })}
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
            />
          </div>
          <div>
            <label className="text-slate-400">Correo Empresarial</label>
            <input
              type="email"
              value={form.companyEmail}
              onChange={(e) => setForm({ ...form, companyEmail: e.target.value })}
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
            />
          </div>
          <div>
            <label htmlFor="settings-default-city" className="text-slate-400">
              Ciudad Base por Defecto
            </label>
            <select
              id="settings-default-city"
              data-testid="settings-default-city-select"
              value={form.defaultCityId}
              onChange={(e) => setForm({ ...form, defaultCityId: e.target.value })}
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
            >
              {MEXICO_CITIES_HSP.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}, {c.state}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-slate-400">Tipo de Cambio USD → MXN</label>
            <input
              type="number"
              step="0.1"
              value={form.usdToMxnRate}
              onChange={(e) => setForm({ ...form, usdToMxnRate: Number(e.target.value) })}
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
            />
          </div>
          <div>
            <label className="text-slate-400">Cobertura Cambiaria / Buffer (%)</label>
            <input
              type="number"
              step="0.5"
              value={form.exchangeBufferPercent}
              onChange={(e) =>
                setForm({ ...form, exchangeBufferPercent: Number(e.target.value) })
              }
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
            />
          </div>
          <div>
            <label className="text-slate-400">IVA México (%)</label>
            <input
              type="number"
              value={form.ivaPercent}
              onChange={(e) => setForm({ ...form, ivaPercent: Number(e.target.value) })}
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
            />
          </div>
          <div>
            <label className="text-slate-400">PIN de Acceso al Portal Admin</label>
            <input
              data-testid="settings-pin-input"
              value={form.adminPin}
              onChange={(e) => setForm({ ...form, adminPin: e.target.value })}
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-amber-300"
            />
          </div>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <button
            type="submit"
            data-testid="settings-save-btn"
            className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2 font-extrabold text-slate-950 hover:bg-amber-300"
          >
            <Save className="h-3.5 w-3.5" />
            Guardar Cambios
          </button>
          {statusMsg && <span className="font-semibold text-emerald-400">{statusMsg}</span>}
        </div>
      </form>

      {/* Data Backup & Restore */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 text-xs">
        <h3 className="text-sm font-bold text-white">Respaldo de Base de Datos (JSON)</h3>
        <p className="mt-1 text-slate-400">
          Exporta o restaura tus proveedores, productos actualizados y cotizaciones guardadas entre dispositivos.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            data-testid="settings-export-json-btn"
            onClick={handleExportBackup}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 font-semibold text-white hover:border-amber-400"
          >
            <Download className="h-3.5 w-3.5 text-amber-400" />
            Descargar Respaldo JSON
          </button>
          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 font-semibold text-white hover:border-emerald-400">
            <Upload className="h-3.5 w-3.5 text-emerald-400" />
            Importar Respaldo JSON
            <input
              type="file"
              accept="application/json"
              data-testid="settings-import-json-input"
              onChange={handleImportBackup}
              className="hidden"
            />
          </label>
          <button
            type="button"
            data-testid="settings-reset-seed-btn"
            onClick={() => {
              resetToSeedData();
              setStatusMsg('Base de datos restablecida a los datos reales iniciales de México.');
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2 font-semibold text-red-300 hover:bg-red-500/20"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Restablecer Semilla México
          </button>
        </div>
      </div>
    </div>
  );
}
