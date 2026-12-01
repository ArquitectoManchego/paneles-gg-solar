'use client';

import Link from 'next/link';
import { Lock, MessageCircle, Sun } from 'lucide-react';
import { useSolarStore } from '@/store/useSolarStore';

export function Navbar() {
  const settings = useSolarStore((s) => s.settings);
  const waUrl = `https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(
    `Hola ${settings.brandName}, me interesa cotizar un sistema de paneles solares.`
  )}`;

  return (
    <header
      data-testid="landing-navbar-header"
      className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-lg"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link
          href="/"
          data-testid="landing-brand-link"
          className="flex items-center gap-2.5"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-slate-950 shadow-lg shadow-amber-500/20">
            <Sun className="h-5 w-5" />
          </div>
          <div>
            <span className="block text-base font-extrabold tracking-tight text-white">
              {settings.brandName}
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-widest text-amber-400">
              Ingeniería Solar México
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-300 md:flex">
          <a
            href="#configurador-3d"
            data-testid="landing-nav-3d-link"
            className="transition hover:text-amber-400"
          >
            Casa Muestra 3D
          </a>
          <a
            href="#comparativa"
            data-testid="landing-nav-comparativa-link"
            className="transition hover:text-amber-400"
          >
            Configuraciones
          </a>
          <a
            href="#simulador-cfe"
            data-testid="landing-nav-simulador-link"
            className="transition hover:text-amber-400"
          >
            Simulador CFE
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href="/admin"
            data-testid="landing-admin-portal-link"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-amber-400 hover:text-white"
          >
            <Lock className="h-3.5 w-3.5 text-amber-400" />
            Portal Admin
          </Link>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="landing-whatsapp-cta-link"
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-1.5 text-xs font-bold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            Cotizar WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}
