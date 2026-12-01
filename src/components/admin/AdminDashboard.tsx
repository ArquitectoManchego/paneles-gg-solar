'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Building2,
  Calculator,
  LogOut,
  Package,
  Settings,
  Sun,
} from 'lucide-react';
import { useSolarStore } from '@/store/useSolarStore';
import { SuppliersManager } from './suppliers/SuppliersManager';
import { ProductsManager } from './products/ProductsManager';
import { QuoterManager } from './quoter/QuoterManager';
import { AdminSettingsPanel } from './AdminSettingsPanel';

type AdminTab = 'quoter' | 'products' | 'suppliers' | 'settings';

export function AdminDashboard() {
  const settings = useSolarStore((s) => s.settings);
  const suppliersCount = useSolarStore((s) => s.suppliers.length);
  const productsCount = useSolarStore((s) => s.products.length);
  const [activeTab, setActiveTab] = useState<AdminTab>('quoter');

  const handleLock = () => {
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem('gg-solar-admin-unlocked');
      window.location.reload();
    }
  };

  const tabs: { id: AdminTab; label: string; icon: React.ReactNode; badge?: number }[] = [
    { id: 'quoter', label: 'Cotizador BOM', icon: <Calculator className="h-4 w-4" /> },
    {
      id: 'products',
      label: 'Productos (PIM)',
      icon: <Package className="h-4 w-4" />,
      badge: productsCount,
    },
    {
      id: 'suppliers',
      label: 'Proveedores MX',
      icon: <Building2 className="h-4 w-4" />,
      badge: suppliersCount,
    },
    { id: 'settings', label: 'Configuración', icon: <Settings className="h-4 w-4" /> },
  ];

  return (
    <div data-testid="admin-dashboard-root" className="min-h-screen bg-slate-950 text-slate-100">
      <header className="sticky top-0 z-30 border-b border-slate-800 bg-slate-950/90 backdrop-blur-lg">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-slate-950">
              <Sun className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-sm font-extrabold text-white">
                {settings.brandName} · Portal Operativo
              </h1>
              <p className="text-[11px] text-slate-400">
                Proveedores, Catálogo de Precios y Cotizador de Ingeniería
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              data-testid="admin-back-landing-link"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:border-amber-400"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Ver Landing 3D
            </Link>
            <button
              type="button"
              data-testid="admin-lock-session-btn"
              onClick={handleLock}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-400 hover:border-red-500/50 hover:text-red-300"
            >
              <LogOut className="h-3.5 w-3.5" />
              Bloquear
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 pb-2 sm:px-6">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                data-testid={`admin-tab-${tab.id}-btn`}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  active
                    ? 'bg-amber-400 text-slate-950 shadow-md shadow-amber-500/20'
                    : 'text-slate-400 hover:bg-slate-900 hover:text-white'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
                {tab.badge !== undefined && (
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                      active ? 'bg-slate-950/20 text-slate-950' : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {activeTab === 'quoter' && <QuoterManager />}
        {activeTab === 'products' && <ProductsManager />}
        {activeTab === 'suppliers' && <SuppliersManager />}
        {activeTab === 'settings' && <AdminSettingsPanel />}
      </main>
    </div>
  );
}
