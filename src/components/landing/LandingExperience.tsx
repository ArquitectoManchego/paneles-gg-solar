'use client';

import dynamic from 'next/dynamic';
import { useState } from 'react';
import { ShieldCheck, Sparkles, Wrench } from 'lucide-react';
import { getConfigurationById } from '@/data/configurations';
import { SolarConfigId } from '@/types/solar';
import { Navbar } from '@/components/layout/Navbar';
import { ConfigSelector } from './ConfigSelector';
import { ComparisonMatrix } from './ComparisonMatrix';
import { CfeSimulator } from './CfeSimulator';
import { useSolarStore } from '@/store/useSolarStore';

const SolarHouseCanvas = dynamic(
  () => import('@/components/scene3d/SolarHouseCanvas').then((m) => m.SolarHouseCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[460px] w-full items-center justify-center rounded-2xl border border-slate-800 bg-slate-900 sm:h-[540px]">
        <div className="text-center">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-amber-400 border-t-transparent" />
          <p className="mt-3 text-xs text-slate-400">Cargando Casa Muestra 3D Interactiva...</p>
        </div>
      </div>
    ),
  }
);

export function LandingExperience() {
  const settings = useSolarStore((s) => s.settings);
  const [selectedConfigId, setSelectedConfigId] =
    useState<SolarConfigId>('on-grid-string');
  const [isNight, setIsNight] = useState(false);
  const [isBlackout, setIsBlackout] = useState(false);

  const activeConfig = getConfigurationById(selectedConfigId);

  const handleSelectConfig = (id: SolarConfigId) => {
    setSelectedConfigId(id);
    if (id === 'off-grid') setIsBlackout(false);
  };

  return (
    <div data-testid="landing-page-root" className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />

      {/* Hero + Interactive 3D Show-House */}
      <section
        id="configurador-3d"
        className="mx-auto max-w-7xl px-4 pb-12 pt-8 sm:px-6"
      >
        <div className="mb-6 max-w-3xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-300">
            <Sparkles className="h-3.5 w-3.5" />
            Experiencia Interactiva 3D · Ingeniería NOM-001-SEDE
          </span>
          <h1 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-5xl">
            Explora tu sistema solar en{' '}
            <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-emerald-400 bg-clip-text text-transparent">
              3D en tiempo real
            </span>
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            Cambia entre las 6 configuraciones solares de México y observa cómo se transforman los equipos en la casa muestra, el flujo de energía día/noche y qué ocurre ante un apagón de CFE.
          </p>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SolarHouseCanvas
              config={activeConfig}
              isNight={isNight}
              onToggleNight={() => setIsNight((v) => !v)}
              isBlackout={isBlackout}
              onToggleBlackout={() => setIsBlackout((v) => !v)}
            />
          </div>
          <div className="lg:col-span-5">
            <ConfigSelector
              selectedId={selectedConfigId}
              onSelect={handleSelectConfig}
              activeConfig={activeConfig}
            />
          </div>
        </div>

        {/* Trust Pillars */}
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
            <ShieldCheck className="h-6 w-6 text-amber-400" />
            <h3 className="mt-2 text-sm font-bold text-white">Equipos Tier 1 con Garantía Real</h3>
            <p className="mt-1 text-xs text-slate-400">
              Trabajamos exclusivamente con distribuidores mayoristas certificados en México y paneles con 25–30 años de garantía lineal.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
            <Wrench className="h-6 w-6 text-emerald-400" />
            <h3 className="mt-2 text-sm font-bold text-white">Instalación NOM-001-SEDE Art. 690</h3>
            <p className="mt-1 text-xs text-slate-400">
              Protecciones CD/CA completas, supresores de picos SPD, cable solar certificado UV, tierra física y 5 años de garantía en mano de obra.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
            <Sparkles className="h-6 w-6 text-sky-400" />
            <h3 className="mt-2 text-sm font-bold text-white">Trámite Integral ante CFE</h3>
            <p className="mt-1 text-xs text-slate-400">
              Nos encargamos del diagrama unifilar, expediente técnico, contrato de interconexión y seguimiento hasta tu medidor bidireccional.
            </p>
          </div>
        </div>
      </section>

      <ComparisonMatrix
        selectedId={selectedConfigId}
        onSelect={handleSelectConfig}
      />

      <CfeSimulator />

      <footer className="border-t border-slate-800/80 bg-slate-950 py-8 text-center text-xs text-slate-500">
        <p className="font-semibold text-slate-300">
          © {new Date().getFullYear()} {settings.brandName} · Ingeniería Fotovoltaica y Almacenamiento en México
        </p>
        <p className="mt-1">
          {settings.companyEmail} · Todos los proyectos diseñados conforme a NOM-001-SEDE-2012
        </p>
      </footer>
    </div>
  );
}
