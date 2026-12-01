'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, KeyRound, Lock, ShieldCheck } from 'lucide-react';
import { useSolarStore } from '@/store/useSolarStore';

interface AdminGateProps {
  children: React.ReactNode;
}

const SESSION_KEY = 'gg-solar-admin-unlocked';

export function AdminGate({ children }: AdminGateProps) {
  const settings = useSolarStore((s) => s.settings);
  const [unlocked, setUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [error, setError] = useState('');
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
    if (typeof window !== 'undefined' && sessionStorage.getItem(SESSION_KEY) === '1') {
      setUnlocked(true);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === settings.adminPin) {
      sessionStorage.setItem(SESSION_KEY, '1');
      setUnlocked(true);
      setError('');
    } else {
      setError('PIN incorrecto. Verifica tu clave de administrador.');
    }
  };

  if (!hydrated) return null;
  if (unlocked) return <>{children}</>;

  return (
    <div
      data-testid="admin-gate-container"
      className="flex min-h-screen items-center justify-center bg-slate-950 px-4"
    >
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900/90 p-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            data-testid="admin-gate-back-link"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition hover:text-amber-400"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Volver a Landing 3D
          </Link>
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
            <ShieldCheck className="h-3.5 w-3.5" /> Acceso Privado
          </span>
        </div>

        <div className="mt-6 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-400">
            <Lock className="h-6 w-6" />
          </div>
          <h1 className="mt-3 text-xl font-extrabold text-white">
            Portal Interno · {settings.brandName}
          </h1>
          <p className="mt-1 text-xs text-slate-400">
            Módulos privados de Proveedores, Catálogo de Costos PIM y Cotizador BOM Pieza por Pieza.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="admin-pin-input"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
            >
              PIN de Administrador
            </label>
            <div className="relative mt-1.5">
              <KeyRound className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
              <input
                id="admin-pin-input"
                data-testid="admin-gate-pin-input"
                type="password"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="Ingresa tu PIN (predeterminado: 2026)"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 py-2.5 pl-9 pr-3 text-sm text-white focus:border-amber-400 focus:outline-none"
                autoFocus
              />
            </div>
            {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
          </div>

          <button
            type="submit"
            data-testid="admin-gate-submit-btn"
            className="w-full rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 py-2.5 text-sm font-extrabold text-slate-950 shadow-lg shadow-amber-500/20 transition hover:brightness-110"
          >
            Entrar al Panel Interno
          </button>
        </form>

        <p className="mt-5 text-center text-[11px] text-slate-500">
          PIN inicial: <code className="rounded bg-slate-800 px-1.5 py-0.5 text-amber-300">2026</code> · Puedes cambiarlo dentro de Configuración o con <code className="text-slate-400">NEXT_PUBLIC_ADMIN_PIN</code>.
        </p>
      </div>
    </div>
  );
}
