import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import {
  AppSettings,
  Product,
  SavedQuote,
} from '@/types/solar';
import { getConfigurationById } from '@/data/configurations';
import { MEXICO_CITIES_HSP } from '@/data/cfeTariffs';
import {
  calculateQuoteTotals,
  formatMxn,
  getLineSaleUnitMxn,
} from '@/lib/pricing';

export type PdfExportMode = 'client-detailed' | 'client-grouped' | 'internal-bom';

export function exportQuoteToPdf(params: {
  quote: SavedQuote;
  products: Product[];
  settings: AppSettings;
  mode: PdfExportMode;
}) {
  const { quote, products, settings, mode } = params;
  const doc = new jsPDF({ unit: 'pt', format: 'letter' });
  const config = getConfigurationById(quote.configId);
  const city = MEXICO_CITIES_HSP.find((c) => c.id === quote.cityId);
  const totals = calculateQuoteTotals(
    quote.items,
    products,
    settings.ivaPercent,
    quote.includeIva
  );

  // Header Banner
  doc.setFillColor(15, 23, 42);
  doc.rect(0, 0, 612, 92, 'F');
  doc.setFillColor(245, 158, 11);
  doc.rect(0, 88, 612, 4, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.text(settings.brandName.toUpperCase(), 36, 40);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(203, 213, 225);
  const subtitle =
    mode === 'internal-bom'
      ? 'HOJA DE INGENIERÍA & LISTA DE COMPRAS INTERNA (CONFIDENCIAL)'
      : 'PROPUESTA TÉCNICO-COMERCIAL DE ENERGÍA SOLAR FOTOVOLTAICA';
  doc.text(subtitle, 36, 58);
  doc.text(`${settings.companyEmail} · WhatsApp: +${settings.whatsappNumber}`, 36, 73);

  doc.setTextColor(251, 191, 36);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text(`FOLIO: ${quote.folio}`, 576, 40, { align: 'right' });
  doc.setTextColor(226, 232, 240);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text(`Fecha: ${new Date(quote.createdAt).toLocaleDateString('es-MX')}`, 576, 56, {
    align: 'right',
  });
  doc.text(`Vigencia: ${quote.validityDays} días`, 576, 70, { align: 'right' });

  // Client & System Box
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(36, 108, 540, 74, 6, 6, 'FD');

  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('DATOS DEL CLIENTE', 48, 126);
  doc.text('RESUMEN DEL SISTEMA', 310, 126);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(51, 65, 85);
  doc.text(`Cliente: ${quote.clientName || 'Cliente Prospecto'}`, 48, 142);
  doc.text(`Teléfono: ${quote.clientPhone || 'N/A'}  ·  Email: ${quote.clientEmail || 'N/A'}`, 48, 156);
  doc.text(`Ciudad: ${city ? `${city.name}, ${city.state}` : 'México'} · Tarifa CFE: ${quote.tariff}`, 48, 170);

  doc.text(`Configuración: ${config.shortName}`, 310, 142);
  doc.text(
    `Potencia Solar: ${(totals.totalSolarWatts / 1000).toFixed(2)} kWp · Almacenamiento: ${totals.totalBatteryKwh} kWh`,
    310,
    156
  );
  doc.text(
    `Respaldo en apagones: ${config.hasBlackoutBackup ? 'Sí (Automático)' : 'No (Interconectado CFE)'}`,
    310,
    170
  );

  let currentY = 198;

  if (mode === 'internal-bom') {
    autoTable(doc, {
      startY: currentY,
      head: [['Sección / Concepto', 'Proveedor', 'Cant.', 'Costo Unit.', 'Margen', 'P. Venta', 'Total Venta']],
      body: quote.items.map((item) => {
        const unitSale = getLineSaleUnitMxn(item);
        return [
          `${item.name}\n(${item.brandModel})`,
          item.supplierName || 'N/A',
          `${item.quantity} ${item.unit}`,
          formatMxn(item.unitCostMxn),
          `${item.marginPercent}%`,
          formatMxn(unitSale),
          formatMxn(unitSale * item.quantity),
        ];
      }),
      theme: 'grid',
      headStyles: { fillColor: [15, 23, 42], fontSize: 8.5 },
      bodyStyles: { fontSize: 8, textColor: [30, 41, 59] },
      margin: { left: 36, right: 36 },
    });
  } else if (mode === 'client-grouped') {
    const sections = Array.from(new Set(quote.items.map((i) => i.section)));
    const rows = sections.map((sec) => {
      const secItems = quote.items.filter((i) => i.section === sec);
      const secTotal = secItems.reduce(
        (sum, i) => sum + getLineSaleUnitMxn(i) * i.quantity,
        0
      );
      const detail = secItems
        .map((i) => `• ${i.quantity} ${i.unit} — ${i.name} (${i.brandModel})`)
        .join('\n');
      return [sec, detail, formatMxn(secTotal)];
    });

    autoTable(doc, {
      startY: currentY,
      head: [['Partida', 'Equipos y Alcance Incluido', 'Importe (MXN)']],
      body: rows,
      theme: 'striped',
      headStyles: { fillColor: [15, 23, 42], fontSize: 9 },
      bodyStyles: { fontSize: 8.5, textColor: [30, 41, 59] },
      columnStyles: { 2: { halign: 'right', fontStyle: 'bold' } },
      margin: { left: 36, right: 36 },
    });
  } else {
    // client-detailed: pieza por pieza con especificaciones, SIN costos internos ni proveedor
    autoTable(doc, {
      startY: currentY,
      head: [['Partida / Equipo y Especificaciones', 'Cant.', 'P. Unitario', 'Importe']],
      body: quote.items.map((item) => {
        const unitSale = getLineSaleUnitMxn(item);
        const specsText =
          item.specs.length > 0 ? `\n${item.specs.slice(0, 2).join(' · ')}` : '';
        return [
          `${item.name} — ${item.brandModel}${specsText}`,
          `${item.quantity} ${item.unit}`,
          formatMxn(unitSale),
          formatMxn(unitSale * item.quantity),
        ];
      }),
      theme: 'grid',
      headStyles: { fillColor: [15, 23, 42], fontSize: 8.5 },
      bodyStyles: { fontSize: 8, textColor: [30, 41, 59] },
      columnStyles: {
        1: { halign: 'center' },
        2: { halign: 'right' },
        3: { halign: 'right', fontStyle: 'bold' },
      },
      margin: { left: 36, right: 36 },
    });
  }

  const finalY = (doc as unknown as { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY ?? 480;
  const summaryY = Math.min(finalY + 18, 650);

  // Totals Box
  doc.setFillColor(15, 23, 42);
  doc.roundedRect(350, summaryY, 226, mode === 'internal-bom' ? 105 : 78, 6, 6, 'F');
  doc.setTextColor(226, 232, 240);
  doc.setFontSize(9);

  let rowY = summaryY + 20;
  if (mode === 'internal-bom') {
    doc.text('Costo Directo Total:', 364, rowY);
    doc.text(formatMxn(totals.totalCostMxn), 564, rowY, { align: 'right' });
    rowY += 16;
    doc.setTextColor(52, 211, 153);
    doc.text(`Utilidad Bruta (${totals.grossMarginPercent}%):`, 364, rowY);
    doc.text(formatMxn(totals.grossProfitMxn), 564, rowY, { align: 'right' });
    rowY += 16;
    doc.setTextColor(226, 232, 240);
  }

  doc.text('Subtotal:', 364, rowY);
  doc.text(formatMxn(totals.subtotalMxn), 564, rowY, { align: 'right' });
  rowY += 16;

  doc.text(quote.includeIva ? `IVA (${settings.ivaPercent}%):` : 'IVA (No incluido):', 364, rowY);
  doc.text(formatMxn(totals.ivaMxn), 564, rowY, { align: 'right' });
  rowY += 20;

  doc.setTextColor(251, 191, 36);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('TOTAL MXN:', 364, rowY);
  doc.text(formatMxn(totals.grandTotalMxn), 564, rowY, { align: 'right' });

  // Notes & Guarantees on left side
  doc.setTextColor(30, 41, 59);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.text('CONDICIONES COMERCIALES Y GARANTÍAS', 36, summaryY + 14);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(71, 85, 105);
  const notesLines = [
    '• Instalación conforme a norma mexicana NOM-001-SEDE-2012 Art. 690.',
    '• Condiciones de pago: 60% anticipo, 30% al arribo de equipos, 10% puesta en marcha.',
    '• Garantía de instalación e impermeabilización: 5 años por escrito.',
    quote.notes ? `• Notas: ${quote.notes}` : '• Precios sujetos a variación de tipo de cambio USD/MXN al confirmar anticipo.',
  ];
  doc.text(notesLines, 36, summaryY + 28, { maxWidth: 300 });

  const suffix =
    mode === 'internal-bom'
      ? 'BOM-INTERNO'
      : mode === 'client-grouped'
      ? 'PROPUESTA-EJECUTIVA'
      : 'PROPUESTA-DETALLADA';
  doc.save(`${quote.folio}-${suffix}.pdf`);
}
