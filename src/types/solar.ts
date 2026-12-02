export type SolarConfigId =
  | 'on-grid-string'
  | 'on-grid-micro'
  | 'hybrid-backup'
  | 'off-grid'
  | 'backup-only'
  | 'zero-export';

export type HotspotId =
  | 'str-panels'
  | 'str-fronius'
  | 'str-protections'
  | 'str-cfe'
  | 'str-monitor'
  | 'mic-micros'
  | 'mic-panels'
  | 'mic-dtu'
  | 'mic-combiner'
  | 'mic-cfe'
  | 'hyb-deye'
  | 'hyb-batteries'
  | 'hyb-subpanel'
  | 'hyb-smart-dc'
  | 'hyb-cfe'
  | 'offgrid-multiplus'
  | 'offgrid-mppt-lynx'
  | 'offgrid-bslbatt'
  | 'offgrid-protections'
  | 'offgrid-gx-touch'
  | 'bkp-multiplus'
  | 'bkp-batteries'
  | 'bkp-lynx'
  | 'bkp-subpanel'
  | 'bkp-cfe-gx'
  | 'zex-panels'
  | 'zex-huawei'
  | 'zex-smart-ct'
  | 'zex-protections'
  | 'zex-cfe';

export interface SolarConfigurationSpec {
  id: SolarConfigId;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  usesCFE: boolean;
  usesPanels: boolean;
  usesBatteries: boolean;
  usesMicroinverters: boolean;
  usesSmartMeter: boolean;
  hasBlackoutBackup: boolean;
  idealFor: string;
  typicalRoiYears: string;
  accentColor: string;
  badge: string;
  detailBadge?: string;
  customPills?: { icon: 'sun' | 'battery' | 'zap' | 'shield' | 'monitor'; label: string }[];
  activeComponents: HotspotId[];
  pros: string[];
  cons: string[];
  defaultPanelCount: number;
  defaultBatteryCount: number;
}

export interface Supplier {
  id: string;
  name: string;
  legalName?: string;
  website: string;
  b2bPortal?: string;
  email: string;
  phone: string;
  city: string;
  coverage: string;
  currency: 'MXN' | 'USD';
  leadTimeDays: number;
  rating: number; // 1-5
  brands: string[];
  paymentTerms: string;
  notes: string;
  active: boolean;
}

export type ProductCategory =
  | 'panel'
  | 'inverter-string'
  | 'microinverter'
  | 'inverter-hybrid'
  | 'inverter-offgrid'
  | 'battery'
  | 'mounting'
  | 'wiring'
  | 'protections'
  | 'monitoring'
  | 'labor';

export type ProductQualityTier = 'Tier 1' | 'Premium' | 'Estándar' | 'Servicio';

export interface Product {
  id: string;
  sku: string;
  name: string;
  brand: string;
  model: string;
  category: ProductCategory;
  qualityTier: ProductQualityTier;
  supplierId: string;
  unit: 'pza' | 'kit' | 'm' | 'par' | 'servicio';
  costPrice: number;
  currency: 'MXN' | 'USD';
  marginPercent: number; // Markup / margin target
  powerWatts?: number; // W for panels/inverters
  capacityKwh?: number; // kWh for batteries
  efficiencyPercent?: number;
  warrantyProductYears: number;
  warrantyPerformanceYears?: number;
  lifespanYears: number;
  cycles?: number; // For batteries
  voltageSpec?: string;
  certifications?: string;
  description: string;
  specs: string[];
  datasheetUrl?: string;
  active: boolean;
}

export interface QuoteLineItem {
  id: string;
  productId?: string;
  section:
    | 'Generación Solar'
    | 'Almacenamiento'
    | 'Estructura y Montaje'
    | 'Cableado y Protecciones NOM-001-SEDE'
    | 'Mano de Obra e Ingeniería';
  name: string;
  brandModel: string;
  description: string;
  specs: string[];
  unit: string;
  quantity: number;
  unitCostMxn: number;
  marginPercent: number;
  supplierName?: string;
}

export type CfeTariffId = '1' | '1A' | '1B' | '1C' | '1D' | '1E' | '1F' | 'DAC' | 'PDBT';

export interface CityHsp {
  id: string;
  name: string;
  state: string;
  hsp: number; // Horas Sol Pico promedio diario
  defaultTariff: CfeTariffId;
}

export interface SavedQuote {
  id: string;
  folio: string;
  createdAt: string;
  clientName: string;
  clientPhone: string;
  clientEmail: string;
  cityId: string;
  tariff: CfeTariffId;
  bimonthlyBillMxn: number;
  configId: SolarConfigId;
  items: QuoteLineItem[];
  notes: string;
  validityDays: number;
  includeIva: boolean;
}

export interface AppSettings {
  brandName: string;
  whatsappNumber: string;
  companyEmail: string;
  defaultCityId: string;
  usdToMxnRate: number;
  exchangeBufferPercent: number;
  ivaPercent: number;
  adminPin: string;
}
