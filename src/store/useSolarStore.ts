'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  AppSettings,
  Product,
  SavedQuote,
  Supplier,
} from '@/types/solar';
import { SUPPLIERS_SEED } from '@/data/suppliersSeed';
import { PRODUCTS_SEED } from '@/data/productsSeed';

interface SolarStoreState {
  suppliers: Supplier[];
  products: Product[];
  quotes: SavedQuote[];
  settings: AppSettings;

  // Supplier actions
  addSupplier: (supplier: Omit<Supplier, 'id'>) => void;
  updateSupplier: (id: string, patch: Partial<Supplier>) => void;
  deleteSupplier: (id: string) => void;

  // Product actions
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (id: string, patch: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  bulkAdjustMargin: (category: Product['category'] | 'all', newMarginPercent: number) => void;

  // Quotes actions
  saveQuote: (quote: SavedQuote) => void;
  deleteQuote: (id: string) => void;

  // Settings & Backup
  updateSettings: (patch: Partial<AppSettings>) => void;
  resetToSeedData: () => void;
  importBackupJson: (jsonText: string) => { ok: boolean; message: string };
}

const DEFAULT_SETTINGS: AppSettings = {
  brandName: 'GG Solar',
  whatsappNumber: '528112345678',
  companyEmail: 'proyectos@ggsolar.mx',
  defaultCityId: 'boca',
  usdToMxnRate: 20.0,
  exchangeBufferPercent: 2.0,
  ivaPercent: 16,
  adminPin: process.env.NEXT_PUBLIC_ADMIN_PIN || '2026',
};

export const useSolarStore = create<SolarStoreState>()(
  persist(
    (set) => ({
      suppliers: SUPPLIERS_SEED,
      products: PRODUCTS_SEED,
      quotes: [],
      settings: DEFAULT_SETTINGS,

      addSupplier: (supplier) =>
        set((state) => ({
          suppliers: [
            { ...supplier, id: `sup-${Date.now()}` },
            ...state.suppliers,
          ],
        })),

      updateSupplier: (id, patch) =>
        set((state) => ({
          suppliers: state.suppliers.map((s) =>
            s.id === id ? { ...s, ...patch } : s
          ),
        })),

      deleteSupplier: (id) =>
        set((state) => ({
          suppliers: state.suppliers.filter((s) => s.id !== id),
        })),

      addProduct: (product) =>
        set((state) => ({
          products: [
            { ...product, id: `prod-${Date.now()}` },
            ...state.products,
          ],
        })),

      updateProduct: (id, patch) =>
        set((state) => ({
          products: state.products.map((p) =>
            p.id === id ? { ...p, ...patch } : p
          ),
        })),

      deleteProduct: (id) =>
        set((state) => ({
          products: state.products.filter((p) => p.id !== id),
        })),

      bulkAdjustMargin: (category, newMarginPercent) =>
        set((state) => ({
          products: state.products.map((p) =>
            category === 'all' || p.category === category
              ? { ...p, marginPercent: newMarginPercent }
              : p
          ),
        })),

      saveQuote: (quote) =>
        set((state) => {
          const exists = state.quotes.some((q) => q.id === quote.id);
          return {
            quotes: exists
              ? state.quotes.map((q) => (q.id === quote.id ? quote : q))
              : [quote, ...state.quotes],
          };
        }),

      deleteQuote: (id) =>
        set((state) => ({
          quotes: state.quotes.filter((q) => q.id !== id),
        })),

      updateSettings: (patch) =>
        set((state) => ({
          settings: { ...state.settings, ...patch },
        })),

      resetToSeedData: () =>
        set({
          suppliers: SUPPLIERS_SEED,
          products: PRODUCTS_SEED,
          settings: DEFAULT_SETTINGS,
        }),

      importBackupJson: (jsonText) => {
        try {
          const parsed = JSON.parse(jsonText);
          if (!Array.isArray(parsed.suppliers) || !Array.isArray(parsed.products)) {
            return { ok: false, message: 'Formato inválido: faltan proveedores o productos.' };
          }
          set((state) => ({
            suppliers: parsed.suppliers,
            products: parsed.products,
            quotes: Array.isArray(parsed.quotes) ? parsed.quotes : state.quotes,
            settings: parsed.settings
              ? { ...state.settings, ...parsed.settings }
              : state.settings,
          }));
          return { ok: true, message: 'Respaldo restaurado correctamente.' };
        } catch {
          return { ok: false, message: 'El archivo JSON no pudo ser leído.' };
        }
      },
    }),
    {
      name: 'gg-solar-mx-storage-v1',
      version: 2,
      migrate: (persistedState: unknown, version: number) => {
        if (
          version < 2 &&
          persistedState &&
          typeof persistedState === 'object'
        ) {
          const state = persistedState as Partial<SolarStoreState>;
          if (state.settings && state.settings.defaultCityId === 'mty') {
            return {
              ...state,
              settings: {
                ...state.settings,
                defaultCityId: 'boca',
              },
            } as SolarStoreState;
          }
        }
        return persistedState as SolarStoreState;
      },
    }
  )
);
