import { CfeTariffId, CityHsp } from '@/types/solar';

export const MEXICO_CITIES_HSP: CityHsp[] = [
  { id: 'boca', name: 'Boca del Río', state: 'Veracruz', hsp: 4.8, defaultTariff: '1C' },
  { id: 'ver', name: 'Veracruz', state: 'Veracruz', hsp: 4.8, defaultTariff: '1C' },
  { id: 'med', name: 'Medellín', state: 'Veracruz', hsp: 4.8, defaultTariff: '1C' },
  { id: 'xal', name: 'Xalapa', state: 'Veracruz', hsp: 4.4, defaultTariff: '1B' },
  { id: 'mty', name: 'Monterrey', state: 'Nuevo León', hsp: 5.4, defaultTariff: '1C' },
  { id: 'cdmx', name: 'Ciudad de México', state: 'CDMX', hsp: 5.1, defaultTariff: 'DAC' },
  { id: 'gdl', name: 'Guadalajara', state: 'Jalisco', hsp: 5.6, defaultTariff: 'DAC' },
  { id: 'hmo', name: 'Hermosillo', state: 'Sonora', hsp: 6.3, defaultTariff: '1F' },
  { id: 'qro', name: 'Querétaro', state: 'Querétaro', hsp: 5.7, defaultTariff: 'DAC' },
  { id: 'mer', name: 'Mérida', state: 'Yucatán', hsp: 5.5, defaultTariff: '1D' },
  { id: 'cun', name: 'Cancún', state: 'Quintana Roo', hsp: 5.4, defaultTariff: '1C' },
  { id: 'pue', name: 'Puebla', state: 'Puebla', hsp: 5.5, defaultTariff: 'DAC' },
  { id: 'cul', name: 'Culiacán', state: 'Sinaloa', hsp: 5.9, defaultTariff: '1F' },
  { id: 'chh', name: 'Chihuahua', state: 'Chihuahua', hsp: 6.1, defaultTariff: '1B' },
  { id: 'tij', name: 'Tijuana', state: 'Baja California', hsp: 5.5, defaultTariff: '1A' },
  { id: 'leon', name: 'León', state: 'Guanajuato', hsp: 5.8, defaultTariff: 'DAC' },
];

export interface CfeTariffInfo {
  id: CfeTariffId;
  label: string;
  avgPricePerKwhMxn: number;
  dacLimitKwhMonth?: number;
  description: string;
}

export const CFE_TARIFFS: Record<CfeTariffId, CfeTariffInfo> = {
  '1': {
    id: '1',
    label: 'Tarifa 1 (Doméstica Templada)',
    avgPricePerKwhMxn: 2.65,
    dacLimitKwhMonth: 250,
    description: 'Subsidio base; al superar 250 kWh/mes promedio pasa a DAC.',
  },
  '1A': {
    id: '1A',
    label: 'Tarifa 1A (Cálida 25°C)',
    avgPricePerKwhMxn: 2.55,
    dacLimitKwhMonth: 300,
    description: 'Límite DAC: 300 kWh/mes promedio anual.',
  },
  '1B': {
    id: '1B',
    label: 'Tarifa 1B (Cálida 28°C)',
    avgPricePerKwhMxn: 2.45,
    dacLimitKwhMonth: 400,
    description: 'Límite DAC: 400 kWh/mes promedio anual.',
  },
  '1C': {
    id: '1C',
    label: 'Tarifa 1C (Muy Cálida 30°C)',
    avgPricePerKwhMxn: 2.35,
    dacLimitKwhMonth: 850,
    description: 'Límite DAC: 850 kWh/mes promedio anual.',
  },
  '1D': {
    id: '1D',
    label: 'Tarifa 1D (Extrema 31°C)',
    avgPricePerKwhMxn: 2.25,
    dacLimitKwhMonth: 1000,
    description: 'Límite DAC: 1,000 kWh/mes promedio anual.',
  },
  '1E': {
    id: '1E',
    label: 'Tarifa 1E (Extrema 32°C)',
    avgPricePerKwhMxn: 2.15,
    dacLimitKwhMonth: 2000,
    description: 'Límite DAC: 2,000 kWh/mes promedio anual.',
  },
  '1F': {
    id: '1F',
    label: 'Tarifa 1F (Extrema 33°C+)',
    avgPricePerKwhMxn: 2.05,
    dacLimitKwhMonth: 2500,
    description: 'Límite DAC: 2,500 kWh/mes promedio anual.',
  },
  DAC: {
    id: 'DAC',
    label: 'Tarifa DAC (Doméstica Alto Consumo)',
    avgPricePerKwhMxn: 6.45,
    description: 'Sin subsidio federal (~$6.45/kWh + IVA). Mayor urgencia y ROI más rápido.',
  },
  PDBT: {
    id: 'PDBT',
    label: 'Tarifa PDBT (Comercial Baja Tensión)',
    avgPricePerKwhMxn: 5.2,
    description: 'Negocios <25 kW; 100% deducible de ISR (Art. 34 LISR).',
  },
};

export interface SolarSimulationResult {
  estimatedBimonthlyKwh: number;
  recommendedKwp: number;
  recommendedPanels: number;
  panelWatts: number;
  annualGenerationKwh: number;
  estimatedInvestmentMxn: number;
  estimatedAnnualSavingsMxn: number;
  paybackYears: number;
  savings25YearsMxn: number;
  co2AvoidedTonsPerYear: number;
  exitsDac: boolean;
  yearlyProjection: { year: number; cumulativeSavings: number; investment: number }[];
}

export function simulateCfeSolar(params: {
  bimonthlyBillMxn: number;
  tariff: CfeTariffId;
  cityId: string;
  includeBatteries: boolean;
  panelWatts?: number;
}): SolarSimulationResult {
  const { bimonthlyBillMxn, tariff, cityId, includeBatteries, panelWatts = 585 } = params;
  const city = MEXICO_CITIES_HSP.find((c) => c.id === cityId) ?? MEXICO_CITIES_HSP[0];
  const tariffInfo = CFE_TARIFFS[tariff];

  const effectiveBill = Math.max(800, bimonthlyBillMxn);
  const estimatedBimonthlyKwh = Math.round(effectiveBill / tariffInfo.avgPricePerKwhMxn);
  const dailyKwh = estimatedBimonthlyKwh / 60;

  // Performance Ratio típico México: 0.80 (pérdidas temp, cableado, polvo, inversor)
  const rawKwp = dailyKwh / (city.hsp * 0.8);
  const recommendedPanels = Math.max(4, Math.ceil((rawKwp * 1000) / panelWatts));
  const recommendedKwp = Number(((recommendedPanels * panelWatts) / 1000).toFixed(2));

  const annualGenerationKwh = Math.round(recommendedKwp * city.hsp * 365 * 0.8);

  // Costo llave en mano referencial MXN/kWp (incluye IVA)
  const costPerKwp =
    recommendedKwp <= 3 ? 22500 : recommendedKwp <= 6 ? 19500 : 17800;
  const batteryAddon = includeBatteries ? 78000 : 0;
  const estimatedInvestmentMxn = Math.round(recommendedKwp * costPerKwp + batteryAddon);

  // Cargo fijo mínimo CFE (~$120/bimestre)
  const residualAnnualBill = 120 * 6;
  const annualCurrentBill = effectiveBill * 6;
  const estimatedAnnualSavingsMxn = Math.max(
    6000,
    Math.round(annualCurrentBill - residualAnnualBill)
  );

  const paybackYears = Number(
    (estimatedInvestmentMxn / estimatedAnnualSavingsMxn).toFixed(1)
  );

  // Proyección 25 años considerando 5.5% inflación eléctrica anual y 0.5% degradación panel
  let cumulative = 0;
  const yearlyProjection: { year: number; cumulativeSavings: number; investment: number }[] = [];
  for (let year = 1; year <= 25; year++) {
    const yearSavings =
      estimatedAnnualSavingsMxn * Math.pow(1.055, year - 1) * Math.pow(0.995, year - 1);
    cumulative += yearSavings;
    if (year === 1 || year % 2 === 1 || year === 25) {
      yearlyProjection.push({
        year,
        cumulativeSavings: Math.round(cumulative),
        investment: estimatedInvestmentMxn,
      });
    }
  }

  // Factor de emisión México SEMARNAT ~0.438 kg CO2 / kWh
  const co2AvoidedTonsPerYear = Number(((annualGenerationKwh * 0.438) / 1000).toFixed(2));

  return {
    estimatedBimonthlyKwh,
    recommendedKwp,
    recommendedPanels,
    panelWatts,
    annualGenerationKwh,
    estimatedInvestmentMxn,
    estimatedAnnualSavingsMxn,
    paybackYears,
    savings25YearsMxn: Math.round(cumulative),
    co2AvoidedTonsPerYear,
    exitsDac: tariff === 'DAC',
    yearlyProjection,
  };
}
