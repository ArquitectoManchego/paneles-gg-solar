import {
  AppSettings,
  Product,
  QuoteLineItem,
  SolarConfigId,
  Supplier,
} from '@/types/solar';

export function getEffectiveUsdRate(settings: AppSettings): number {
  return settings.usdToMxnRate * (1 + settings.exchangeBufferPercent / 100);
}

export function getProductCostMxn(product: Product, settings: AppSettings): number {
  if (product.currency === 'MXN') return product.costPrice;
  return Math.round(product.costPrice * getEffectiveUsdRate(settings));
}

export function getProductSalePriceMxn(product: Product, settings: AppSettings): number {
  const cost = getProductCostMxn(product, settings);
  return Math.round(cost * (1 + product.marginPercent / 100));
}

export function getLineSaleUnitMxn(item: QuoteLineItem): number {
  return Math.round(item.unitCostMxn * (1 + item.marginPercent / 100));
}

export function formatMxn(amount: number): string {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatUsd(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export interface QuoteTotals {
  totalCostMxn: number;
  subtotalMxn: number;
  ivaMxn: number;
  grandTotalMxn: number;
  grossProfitMxn: number;
  grossMarginPercent: number;
  totalSolarWatts: number;
  totalBatteryKwh: number;
  mxnPerWatt: number;
}

export function calculateQuoteTotals(
  items: QuoteLineItem[],
  products: Product[],
  ivaPercent: number,
  includeIva: boolean
): QuoteTotals {
  let totalCostMxn = 0;
  let subtotalMxn = 0;
  let totalSolarWatts = 0;
  let totalBatteryKwh = 0;

  for (const item of items) {
    const lineCost = item.unitCostMxn * item.quantity;
    const lineSale = getLineSaleUnitMxn(item) * item.quantity;
    totalCostMxn += lineCost;
    subtotalMxn += lineSale;

    const prod = products.find((p) => p.id === item.productId);
    if (prod?.category === 'panel' && prod.powerWatts) {
      totalSolarWatts += prod.powerWatts * item.quantity;
    }
    if (prod?.category === 'battery' && prod.capacityKwh) {
      totalBatteryKwh += prod.capacityKwh * item.quantity;
    }
  }

  const ivaMxn = includeIva ? Math.round(subtotalMxn * (ivaPercent / 100)) : 0;
  const grandTotalMxn = subtotalMxn + ivaMxn;
  const grossProfitMxn = subtotalMxn - totalCostMxn;
  const grossMarginPercent =
    subtotalMxn > 0 ? Number(((grossProfitMxn / subtotalMxn) * 100).toFixed(1)) : 0;
  const mxnPerWatt =
    totalSolarWatts > 0 ? Number((grandTotalMxn / totalSolarWatts).toFixed(2)) : 0;

  return {
    totalCostMxn,
    subtotalMxn,
    ivaMxn,
    grandTotalMxn,
    grossProfitMxn,
    grossMarginPercent,
    totalSolarWatts,
    totalBatteryKwh: Number(totalBatteryKwh.toFixed(2)),
    mxnPerWatt,
  };
}

export interface CompatibilityAlert {
  level: 'warning' | 'error' | 'info';
  message: string;
}

export function validateQuoteCompatibility(
  configId: SolarConfigId,
  items: QuoteLineItem[],
  products: Product[]
): CompatibilityAlert[] {
  const alerts: CompatibilityAlert[] = [];
  const resolved = items
    .map((item) => ({ item, product: products.find((p) => p.id === item.productId) }))
    .filter((x) => x.item.quantity > 0);

  const panels = resolved.filter((x) => x.product?.category === 'panel');
  const stringInv = resolved.filter((x) => x.product?.category === 'inverter-string');
  const microInv = resolved.filter((x) => x.product?.category === 'microinverter');
  const hybridInv = resolved.filter((x) => x.product?.category === 'inverter-hybrid');
  const offgridInv = resolved.filter((x) => x.product?.category === 'inverter-offgrid');
  const batteries = resolved.filter((x) => x.product?.category === 'battery');
  const monitoring = resolved.filter((x) => x.product?.category === 'monitoring');

  const panelCount = panels.reduce((s, x) => s + x.item.quantity, 0);
  const totalDcWatts = panels.reduce(
    (s, x) => s + (x.product?.powerWatts ?? 0) * x.item.quantity,
    0
  );
  const allInv = [...stringInv, ...microInv, ...hybridInv, ...offgridInv];
  const totalAcWatts = allInv.reduce(
    (s, x) => s + (x.product?.powerWatts ?? 0) * x.item.quantity,
    0
  );

  if (configId !== 'backup-only' && panelCount === 0) {
    alerts.push({
      level: 'error',
      message: 'Esta configuración requiere módulos fotovoltaicos (paneles solares).',
    });
  }

  if (
    (configId === 'hybrid-backup' || configId === 'off-grid' || configId === 'backup-only') &&
    batteries.length === 0
  ) {
    alerts.push({
      level: 'error',
      message: 'El sistema seleccionado requiere al menos una batería LiFePO4 en el BOM.',
    });
  }

  if (batteries.length > 0 && hybridInv.length === 0 && offgridInv.length === 0) {
    alerts.push({
      level: 'error',
      message:
        'Incompatibilidad eléctrica: incluiste baterías pero no hay un Inversor Híbrido ni Off-Grid/Cargador.',
    });
  }

  if (configId === 'on-grid-micro') {
    if (microInv.length === 0) {
      alerts.push({
        level: 'warning',
        message: 'La configuración MLPE requiere microinversores en el listado.',
      });
    }
    const hasDtu = monitoring.some((m) =>
      m.item.name.toLowerCase().includes('dtu')
    );
    if (!hasDtu) {
      alerts.push({
        level: 'warning',
        message: 'Agrega una unidad DTU de monitoreo para supervisar los microinversores.',
      });
    }
  }

  if (configId === 'zero-export') {
    const hasSmartMeter = monitoring.some((m) =>
      m.item.name.toLowerCase().includes('smart meter')
    );
    if (!hasSmartMeter) {
      alerts.push({
        level: 'warning',
        message:
          'Cero Exportación requiere un Smart Meter con sensores CT en la acometida de CFE.',
      });
    }
  }

  if (totalDcWatts > 0 && totalAcWatts > 0) {
    const ratio = totalDcWatts / totalAcWatts;
    if (ratio > 1.38) {
      alerts.push({
        level: 'warning',
        message: `Relación DC/AC alta (${ratio.toFixed(2)}x). Se recomienda ≤1.35x para evitar recorte excesivo (clipping).`,
      });
    } else if (ratio < 0.75) {
      alerts.push({
        level: 'info',
        message: `Inversor sobredimensionado (DC/AC ${ratio.toFixed(2)}x). Queda margen para crecimiento futuro de paneles.`,
      });
    }
  }

  return alerts;
}

export function generateAutoBom(params: {
  configId: SolarConfigId;
  panelCount: number;
  batteryCount: number;
  panelProductId?: string;
  batteryProductId?: string;
  products: Product[];
  suppliers: Supplier[];
  settings: AppSettings;
}): QuoteLineItem[] {
  const {
    configId,
    panelCount,
    batteryCount,
    panelProductId,
    batteryProductId,
    products,
    suppliers,
    settings,
  } = params;

  const findProd = (id: string) => products.find((p) => p.id === id);
  const findFirstByCat = (cat: Product['category']) =>
    products.find((p) => p.category === cat && p.active);

  const toLine = (
    product: Product | undefined,
    section: QuoteLineItem['section'],
    quantity: number
  ): QuoteLineItem | null => {
    if (!product || quantity <= 0) return null;
    const supplier = suppliers.find((s) => s.id === product.supplierId);
    return {
      id: `line-${product.id}-${Math.random().toString(36).slice(2, 7)}`,
      productId: product.id,
      section,
      name: product.name,
      brandModel: `${product.brand} · ${product.model}`,
      description: product.description,
      specs: product.specs,
      unit: product.unit,
      quantity,
      unitCostMxn: getProductCostMxn(product, settings),
      marginPercent: product.marginPercent,
      supplierName: supplier?.name ?? 'Proveedor local',
    };
  };

  const lines: QuoteLineItem[] = [];
  const push = (l: QuoteLineItem | null) => {
    if (l) lines.push(l);
  };

  const effectivePanels = configId === 'backup-only' ? 0 : Math.max(2, panelCount);
  const effectiveBatteries =
    configId === 'hybrid-backup' || configId === 'off-grid' || configId === 'backup-only'
      ? Math.max(1, batteryCount)
      : 0;

  const panelProd =
    (panelProductId ? findProd(panelProductId) : undefined) ??
    findProd('prod-jinko-585') ??
    findFirstByCat('panel');

  if (effectivePanels > 0) {
    push(toLine(panelProd, 'Generación Solar', effectivePanels));
  }

  const totalDcWatts = effectivePanels * (panelProd?.powerWatts ?? 585);

  // Selector inteligente de Inversor según configuración y potencia DC
  if (configId === 'on-grid-string' || configId === 'zero-export') {
    const inv =
      totalDcWatts > 6400
        ? findProd('prod-solis-8k') ?? findFirstByCat('inverter-string')
        : findProd('prod-growatt-min5000') ?? findFirstByCat('inverter-string');
    push(toLine(inv, 'Generación Solar', 1));
  } else if (configId === 'on-grid-micro') {
    const micro = findProd('prod-hoymiles-2000') ?? findFirstByCat('microinverter');
    const qtyMicro = Math.max(1, Math.ceil(effectivePanels / 4));
    push(toLine(micro, 'Generación Solar', qtyMicro));
    push(toLine(findProd('prod-hoymiles-dtu'), 'Generación Solar', 1));
  } else if (configId === 'hybrid-backup') {
    const hybrid =
      totalDcWatts > 5800
        ? findProd('prod-deye-8k-hybrid')
        : findProd('prod-deye-5k-hybrid');
    push(toLine(hybrid ?? findFirstByCat('inverter-hybrid'), 'Generación Solar', 1));
  } else if (configId === 'off-grid') {
    push(
      toLine(
        findProd('prod-growatt-spf5000') ?? findFirstByCat('inverter-offgrid'),
        'Generación Solar',
        totalDcWatts > 5500 ? 2 : 1
      )
    );
  } else if (configId === 'backup-only') {
    push(
      toLine(
        findProd('prod-victron-mp2') ?? findFirstByCat('inverter-offgrid'),
        'Generación Solar',
        1
      )
    );
  }

  // Baterías y Rack
  if (effectiveBatteries > 0) {
    const batProd =
      (batteryProductId ? findProd(batteryProductId) : undefined) ??
      findProd('prod-pylontech-us5000') ??
      findFirstByCat('battery');
    push(toLine(batProd, 'Almacenamiento', effectiveBatteries));
    push(toLine(findProd('prod-rack-bateria'), 'Almacenamiento', 1));
  }

  // Estructura de montaje
  if (effectivePanels > 0) {
    push(toLine(findProd('prod-struct-losa'), 'Estructura y Montaje', effectivePanels));
  }

  // Cableado, Conectores y Protecciones NOM-001-SEDE
  if (effectivePanels > 0) {
    const cableMeters = Math.max(25, effectivePanels * 7);
    const mc4Pairs = Math.max(4, Math.ceil(effectivePanels / 2) + 2);
    push(
      toLine(
        findProd('prod-cable-pv10'),
        'Cableado y Protecciones NOM-001-SEDE',
        cableMeters
      )
    );
    push(
      toLine(
        findProd('prod-mc4-par'),
        'Cableado y Protecciones NOM-001-SEDE',
        mc4Pairs
      )
    );
  }

  push(toLine(findProd('prod-conduit-kit'), 'Cableado y Protecciones NOM-001-SEDE', 1));
  push(toLine(findProd('prod-prot-kit-dcac'), 'Cableado y Protecciones NOM-001-SEDE', 1));

  if (configId === 'hybrid-backup' || configId === 'backup-only') {
    push(
      toLine(
        findProd('prod-subpanel-criticas'),
        'Cableado y Protecciones NOM-001-SEDE',
        1
      )
    );
  }

  if (configId === 'zero-export' || configId === 'hybrid-backup') {
    push(
      toLine(findProd('prod-smart-meter'), 'Cableado y Protecciones NOM-001-SEDE', 1)
    );
  }

  // Mano de Obra e Ingeniería
  if (effectivePanels > 0) {
    push(
      toLine(findProd('prod-labor-panel'), 'Mano de Obra e Ingeniería', effectivePanels)
    );
  }
  push(toLine(findProd('prod-labor-inverter'), 'Mano de Obra e Ingeniería', 1));

  if (configId !== 'off-grid' && configId !== 'backup-only') {
    push(toLine(findProd('prod-tramite-cfe'), 'Mano de Obra e Ingeniería', 1));
  }

  return lines;
}
