import { HotspotId, SolarConfigId, SolarConfigurationSpec } from '@/types/solar';

export const SOLAR_CONFIGURATIONS: SolarConfigurationSpec[] = [
  {
    id: 'on-grid-string',
    name: 'Interconectado a CFE (Inversor Central)',
    shortName: 'Interconectado CFE',
    tagline: 'Máximo ahorro y retorno de inversión más rápido en México',
    description:
      'Arquitectura On-Grid con 12 módulos Tier 1 en 2 strings independientes hacia un inversor central Fronius Primo 5 kW (220V), protecciones NOM-001-SEDE con tierra física y Medidor Bidireccional CFE bajo Medición Neta.',
    usesCFE: true,
    usesPanels: true,
    usesBatteries: false,
    usesMicroinverters: false,
    usesSmartMeter: false,
    hasBlackoutBackup: false,
    idealFor: 'Casas en tarifa DAC o excedentes altos y negocios PDBT sin problemas de apagones.',
    typicalRoiYears: '2.0 – 3.2 años',
    accentColor: '#f59e0b',
    badge: 'Más Popular',
    detailBadge: 'ROI 2.0 – 3.2 años · 5 kW 220V',
    customPills: [
      { icon: 'sun', label: 'Paneles: 12x Tier 1 (2 Strings)' },
      { icon: 'zap', label: 'Inversor: Fronius Primo 5 kW' },
      { icon: 'battery', label: 'Baterías: No' },
      { icon: 'shield', label: 'CFE: Medición Neta' },
      { icon: 'monitor', label: 'Monitoreo: Solar.web WiFi' },
    ],
    activeComponents: ['str-panels', 'str-fronius', 'str-protections', 'str-cfe', 'str-monitor'],
    pros: [
      'Menor inversión inicial y payback más rápido (2.0 – 3.2 años)',
      'Elimina hasta el 95% de tu recibo CFE y te saca de tarifa DAC',
      'Alta confiabilidad austriaca con monitoreo Solar.web WiFi integrado',
    ],
    cons: [
      'Por norma NOM-001-SEDE anti-isla, se apaga automáticamente ante un apagón de CFE',
      'Requiere contrato de interconexión y medidor bidireccional CFE',
    ],
    defaultPanelCount: 12,
    defaultBatteryCount: 0,
  },
  {
    id: 'on-grid-micro',
    name: 'Interconectado con Microinversores (MLPE)',
    shortName: 'Microinversores CFE',
    tagline: 'Panel por panel independiente, ideal con sombras y crecimiento modular',
    description:
      'Sistema modular MLPE con 3 microinversores Hoymiles HMS-2000-4T montados bajo los 12 paneles en el techo, bus troncal AC blindado sin alto voltaje DC en fachada, caja combinadora AC y gateway DTU-Pro-S.',
    usesCFE: true,
    usesPanels: true,
    usesBatteries: false,
    usesMicroinverters: true,
    usesSmartMeter: false,
    hasBlackoutBackup: false,
    idealFor: 'Techos con sombras parciales, tinacos/chimeneas, o clientes que quieren crecer poco a poco.',
    typicalRoiYears: '2.4 – 3.6 años',
    accentColor: '#38bdf8',
    badge: 'Modular',
    detailBadge: 'MLPE Modular · 12 MPPT Independientes',
    customPills: [
      { icon: 'sun', label: 'Paneles: 12x MPPT Individual' },
      { icon: 'zap', label: 'Micros: 3x Hoymiles 2000W' },
      { icon: 'battery', label: 'Techo: Bus AC (Sin Alto VDC)' },
      { icon: 'shield', label: 'CFE: Medición Neta' },
      { icon: 'monitor', label: 'Monitoreo: DTU-Pro-S' },
    ],
    activeComponents: ['mic-micros', 'mic-panels', 'mic-dtu', 'mic-combiner', 'mic-cfe'],
    pros: [
      'Una sombra en un panel no afecta al resto del arreglo (12 MPPT independientes)',
      'Sin alto voltaje DC bajando por fachada y apagado rápido automático',
      'Monitoreo individual panel por panel vía DTU-Pro-S y crecimiento modular',
    ],
    cons: [
      'Costo ligeramente mayor que un inversor string tradicional',
      'Al igual que On-Grid central, no brinda respaldo si falla CFE',
    ],
    defaultPanelCount: 12,
    defaultBatteryCount: 0,
  },
  {
    id: 'hybrid-backup',
    name: 'Híbrido con Respaldo (Paneles + Baterías + CFE)',
    shortName: 'Híbrido + Baterías',
    tagline: 'Ahorro total en recibo CFE + protección ininterrumpida ante apagones',
    description:
      'Sistema integral con inversor híbrido Deye 8 kW Split-Phase 120/240V, banco modular de 3 baterías LiFePO4 (15.3 kWh), Subpanel de Cargas Críticas con Bypass manual, Smart Meter CT y Medidor Bidireccional CFE.',
    usesCFE: true,
    usesPanels: true,
    usesBatteries: true,
    usesMicroinverters: false,
    usesSmartMeter: true,
    hasBlackoutBackup: true,
    idealFor: 'Hogares con home office, zonas con cortes frecuentes de luz, clínicas y comercios críticos.',
    typicalRoiYears: '3.8 – 5.5 años',
    accentColor: '#10b981',
    badge: 'Recomendado',
    detailBadge: 'Respaldo <4 ms · 8 kW + 15.3 kWh',
    customPills: [
      { icon: 'sun', label: 'Paneles: 12x Tier 1' },
      { icon: 'zap', label: 'Inversor: Deye 8 kW 120/240V' },
      { icon: 'battery', label: 'Baterías: 3x LiFePO4 (15.3 kWh)' },
      { icon: 'shield', label: 'Respaldo: Automático <4 ms' },
      { icon: 'monitor', label: 'CFE: Bidireccional + CT' },
    ],
    activeComponents: ['hyb-deye', 'hyb-batteries', 'hyb-subpanel', 'hyb-smart-dc', 'hyb-cfe'],
    pros: [
      'Ahorro en recibo CFE + respaldo automático en <4 ms durante apagones',
      'Los paneles siguen recargando tus 15.3 kWh de litio aunque CFE falle días',
      'Subpanel dedicado de cargas críticas + switch bypass de mantenimiento',
    ],
    cons: [
      'Mayor inversión inicial por el banco de litio e inversor híbrido',
      'Requiere separar circuito de cargas críticas en subpanel',
    ],
    defaultPanelCount: 12,
    defaultBatteryCount: 3,
  },
  {
    id: 'off-grid',
    name: 'Sistema Aislado Trifásico (Off-Grid, Sin CFE)',
    shortName: 'Aislado Off-Grid',
    tagline: 'Independencia energética total donde no llega la red de CFE',
    description:
      'Arquitectura profesional DC-Coupled a 48V con 3 inversores Victron MultiPlus-II (L1, L2, L3), controlador SmartSolar MPPT, bus de distribución Lynx y banco de 4 baterías BSLBATT LiFePO4 para operar aires acondicionados y cargas pesadas 24/7 sin conexión a CFE.',
    usesCFE: false,
    usesPanels: true,
    usesBatteries: true,
    usesMicroinverters: false,
    usesSmartMeter: false,
    hasBlackoutBackup: true,
    idealFor: 'Ranchos, cabañas, desarrollos ecoturísticos, fincas y zonas rurales sin postes de CFE.',
    typicalRoiYears: 'Menor costo vs. tender red CFE',
    accentColor: '#a855f7',
    badge: '100% Autónomo',
    detailBadge: '100% Independiente · 9 kVA Trifásico',
    customPills: [
      { icon: 'sun', label: 'Paneles: Sí' },
      { icon: 'battery', label: 'Baterías: 4x LiFePO4 51.2V' },
      { icon: 'zap', label: 'Salida: Trifásica 120/208V' },
      { icon: 'shield', label: 'CFE: Sin Red' },
      { icon: 'monitor', label: 'Monitoreo: VRM 24/7' },
    ],
    activeComponents: [
      'offgrid-multiplus',
      'offgrid-mppt-lynx',
      'offgrid-bslbatt',
      'offgrid-protections',
      'offgrid-gx-touch',
    ],
    pros: [
      'Cero dependencia de CFE, apagones o variaciones de voltaje.',
      'Soporta cargas trifásicas y equipos exigentes (aires acondicionados y bombas).',
      'Arquitectura modular con bus DC Lynx y monitoreo remoto 24/7.',
    ],
    cons: [
      'Requiere espacio técnico ventilado para el arreglo de 3 inversores y 4 baterías.',
      'El dimensionamiento solar y de litio debe cubrir días nublados consecutivos.',
    ],
    defaultPanelCount: 10,
    defaultBatteryCount: 4,
  },
  {
    id: 'backup-only',
    name: 'Solo Respaldo de Baterías (Backup / UPS)',
    shortName: 'Solo Baterías',
    tagline: 'Energía silenciosa anti-apagones sin necesidad de paneles en techo',
    description:
      'Sistema UPS silencioso "Solar-Ready" con inversor-cargador Victron MultiPlus-II 48/5000, bus DC Lynx Distributor con puerto libre para futuros paneles, 2 baterías murales LiFePO4 (10 kWh), subpanel de cargas críticas y pantalla GX Touch.',
    usesCFE: true,
    usesPanels: false,
    usesBatteries: true,
    usesMicroinverters: false,
    usesSmartMeter: false,
    hasBlackoutBackup: true,
    idealFor: 'Departamentos sin azotea propia, servidores, refrigeración médica o casas con muchos apagones.',
    typicalRoiYears: 'Protección patrimonial / continuidad',
    accentColor: '#06b6d4',
    badge: 'Solar-Ready',
    detailBadge: 'Sin Paneles · UPS 10 kWh Solar-Ready',
    customPills: [
      { icon: 'sun', label: 'Paneles: No (Solar-Ready)' },
      { icon: 'zap', label: 'Equipo: Victron 5 kVA UPS' },
      { icon: 'battery', label: 'Baterías: 2x LiFePO4 (10 kWh)' },
      { icon: 'shield', label: 'Respaldo: Silencioso <10 ms' },
      { icon: 'monitor', label: 'Monitoreo: GX Touch + VRM' },
    ],
    activeComponents: ['bkp-multiplus', 'bkp-batteries', 'bkp-lynx', 'bkp-subpanel', 'bkp-cfe-gx'],
    pros: [
      'No requiere espacio en techo ni permisos de condominio',
      'Silencioso, sin humos ni mantenimiento de planta de gasolina (<10 ms)',
      'Bus DC Lynx listo para conectar MPPT y paneles solares en el futuro',
    ],
    cons: [
      'No reduce el consumo de kWh en tu recibo CFE (salvo arbitraje tarifario)',
      'La autonomía depende estrictamente de los 10 kWh almacenados en baterías',
    ],
    defaultPanelCount: 0,
    defaultBatteryCount: 2,
  },
  {
    id: 'zero-export',
    name: 'Cero Exportación (Zero Export / Anti-Vertido)',
    shortName: 'Cero Exportación',
    tagline: 'Ahorra desde el día 1 sin inyectar excedentes a la red de CFE',
    description:
      'Mesa compacta de 10 paneles solares hacia inversor inteligente Huawei SUN2000 5 kW regulado segundo a segundo por un Smart Power Sensor DDSU666-H y pinzas amperimétricas (CTs) para garantizar 0.00 kW de inyección a la red CFE.',
    usesCFE: true,
    usesPanels: true,
    usesBatteries: false,
    usesMicroinverters: false,
    usesSmartMeter: true,
    hasBlackoutBackup: false,
    idealFor: 'Comercios diurnos con retrasos en trámite de medidor bidireccional o circuitos CFE saturados.',
    typicalRoiYears: '2.5 – 3.8 años',
    accentColor: '#f97316',
    badge: 'Sin Inyección',
    detailBadge: '0% Inyección · Opera desde Día 1',
    customPills: [
      { icon: 'sun', label: 'Paneles: 10x Autoconsumo' },
      { icon: 'zap', label: 'Inversor: Huawei SUN2000 5 kW' },
      { icon: 'shield', label: 'Control: Smart Meter + CTs' },
      { icon: 'battery', label: 'Exportación: 0% Anti-Vertido' },
      { icon: 'monitor', label: 'Monitoreo: FusionSolar' },
    ],
    activeComponents: ['zex-panels', 'zex-huawei', 'zex-smart-ct', 'zex-protections', 'zex-cfe'],
    pros: [
      'Enciende tu sistema de inmediato mientras CFE instala el medidor bidireccional',
      'Viable en zonas donde CFE no autoriza inyección por transformador saturado',
      'Reversible por software a Medición Neta en cuanto se libera el medidor',
    ],
    cons: [
      'Los excedentes no consumidos en tiempo real se recortan (curtailment)',
      'Requiere Smart Meter DDSU666 + CTs en la acometida principal',
    ],
    defaultPanelCount: 10,
    defaultBatteryCount: 0,
  },
];

export interface HotspotInfo {
  id: HotspotId;
  title: string;
  subtitle: string;
  description: string;
  specHighlight: string;
}

export const HOTSPOT_DETAILS: Record<HotspotId, HotspotInfo> = {
  // 1. On-Grid String (Fronius)
  'str-panels': {
    id: 'str-panels',
    title: '12x Paneles Tier 1 (2 Strings)',
    subtitle: 'Generación Fotovoltaica en Techo',
    description:
      'Doce módulos monocristalinos N-Type TOPCon organizados en 2 strings independientes hacia los 2 MPPT del inversor para maximizar cosecha diaria.',
    specHighlight: '~7.0 kWp · Garantía lineal 25–30 años · Eficiencia >22%',
  },
  'str-fronius': {
    id: 'str-fronius',
    title: 'Inversor Fronius Primo 5 kW',
    subtitle: 'Conversión Central 220V · Ingeniería Austriaca',
    description:
      'Inversor interactivo con 2 rastreadores MPPT, gestión dinámica de sombras (Dynamic Peak Manager) y apagado automático anti-isla ante cortes de CFE.',
    specHighlight: '5,000 W 220V · 2 MPPT · Protección anti-isla UL 1741',
  },
  'str-protections': {
    id: 'str-protections',
    title: 'Protecciones NOM DC/AC + Tierra',
    subtitle: 'Seguridad Eléctrica Art. 690 NOM-001-SEDE',
    description:
      'Caja FV DC Suntree con seccionador rotativo, fusibles gPV 1000V, supresor de picos SPD Tipo II, tablero AC Square D y varilla de tierra física de cobre.',
    specHighlight: 'Canalización galvanizada · Supresores DC/AC · Tierra física',
  },
  'str-cfe': {
    id: 'str-cfe',
    title: 'Medidor Bidireccional CFE',
    subtitle: 'Interconexión y Medición Neta (Net Metering)',
    description:
      'Registra en canales separados la energía importada de CFE y los excedentes inyectados durante el día para abonarlos en tu recibo bimestral.',
    specHighlight: 'Trámite completo de interconexión CFE incluido',
  },
  'str-monitor': {
    id: 'str-monitor',
    title: 'Monitoreo Solar.web WiFi',
    subtitle: 'Telemetría en la Nube y App Móvil',
    description:
      'Módulo WiFi/Ethernet integrado de fábrica en el Fronius Primo para visualizar producción solar, históricos y alertas desde celular o web.',
    specHighlight: 'App Solar.web iOS/Android · Datos cada 5 min',
  },

  // 2. On-Grid Microinverters (Hoymiles)
  'mic-micros': {
    id: 'mic-micros',
    title: '3x Microinversores Hoymiles 2000W',
    subtitle: 'Conversión MLPE 4-en-1 en Techo (IP67)',
    description:
      'Tres microinversores Hoymiles HMS-2000-4T montados bajo los paneles: cada módulo opera en su propio MPPT sin que una sombra afecte a los demás.',
    specHighlight: '4 MPPT por unidad · IP67 intemperie · Garantía 12–25 años',
  },
  'mic-panels': {
    id: 'mic-panels',
    title: '12x Paneles con MPPT Individual',
    subtitle: 'Arreglo Modular Sin Alto Voltaje DC',
    description:
      'La energía se convierte a 220V AC directamente en el techo mediante cable troncal blindado, eliminando líneas de alto voltaje DC en fachada.',
    specHighlight: 'Bus troncal AC · Rapid Shutdown automático ante apagón',
  },
  'mic-dtu': {
    id: 'mic-dtu',
    title: 'Gateway Hoymiles DTU-Pro-S',
    subtitle: 'Unidad de Telemetría Sub-1G / WiFi',
    description:
      'Enlace inalámbrico con doble antena que recopila datos de generación, voltaje y temperatura de cada panel individual en tiempo real.',
    specHighlight: 'Monitoreo panel por panel en app S-Miles Cloud',
  },
  'mic-combiner': {
    id: 'mic-combiner',
    title: 'Caja Combinadora AC NOM',
    subtitle: 'Agrupación de Ramales y Protecciones CA',
    description:
      'Gabinete IP65 que reúne las ramas de microinversores con interruptores termomagnéticos dedicados y supresor de sobretensiones AC.',
    specHighlight: '3 circuitos dedicados + SPD AC + Tablero Square D',
  },
  'mic-cfe': {
    id: 'mic-cfe',
    title: 'Medidor Bidireccional CFE',
    subtitle: 'Compensación de Excedentes en Red',
    description:
      'Inyecta los excedentes generados por tus microinversores a la red de CFE para compensar tu consumo nocturno en tarifa doméstica o PDBT.',
    specHighlight: 'Contrato de interconexión y medidor bidireccional',
  },

  // 3. Hybrid Backup (Deye 8 kW)
  'hyb-deye': {
    id: 'hyb-deye',
    title: 'Inversor Híbrido Deye 8 kW (120/240V)',
    subtitle: 'Split-Phase Nativo + Transferencia <4 ms',
    description:
      'Inversor híbrido inteligente con pantalla táctil a color, doble MPPT solar y conmutación automática en menos de 4 milisegundos al ocurrir un apagón.',
    specHighlight: '8,000 W 120/240V nativo · IP65 · Conmutación <4 ms',
  },
  'hyb-batteries': {
    id: 'hyb-batteries',
    title: 'Banco 3x Litio LiFePO4 (15.3 kWh)',
    subtitle: 'Almacenamiento Modular de Alta Descarga',
    description:
      'Tres módulos LiFePO4 de 5.12 kWh en rack ventilado con comunicación BMS directa al inversor Deye para autoconsumo nocturno y respaldo prolongado.',
    specHighlight: '15.3 kWh totales · +6,000 ciclos · Garantía 10 años',
  },
  'hyb-subpanel': {
    id: 'hyb-subpanel',
    title: 'Subpanel Cargas Críticas + Bypass',
    subtitle: 'Respaldo Selectivo y Continuidad Total',
    description:
      'Tablero Square D QO que separa refrigeradores, módem, iluminación, climas inverter y contactos clave, con switch bypass manual para mantenimiento.',
    specHighlight: '8 circuitos respaldados + Transferencia manual bypass',
  },
  'hyb-smart-dc': {
    id: 'hyb-smart-dc',
    title: 'Smart Meter CT + Protecciones DC',
    subtitle: 'Control de Flujos y Breaker Batería 250A',
    description:
      'Integra caja FV DC Suntree, breaker de potencia 250A para banco de litio y Smart Meter con pinzas CT en acometida para balancear CFE y baterías.',
    specHighlight: 'Protección CD/Batería 250A + Lectura CT en tiempo real',
  },
  'hyb-cfe': {
    id: 'hyb-cfe',
    title: 'Medidor Bidireccional CFE',
    subtitle: 'Interconexión + Modo Isla Automático',
    description:
      'Con red activa opera en medición neta; durante un apagón se aisla de CFE automáticamente para proteger a cuadrillas y mantener tu casa energizada.',
    specHighlight: 'Ahorro CFE + Respaldo ininterrumpido',
  },

  // 4. Off-Grid (Untouched!)
  'offgrid-multiplus': {
    id: 'offgrid-multiplus',
    title: '3x MultiPlus-II (9 kVA Trifásico)',
    subtitle: 'Inversores / Cargadores Victron · L1, L2, L3',
    description:
      'Tres inversores/cargadores Victron operando uno por fase (L1, L2, L3) para alimentar aires acondicionados, bombas y electrodomésticos sin CFE.',
    specHighlight: '9 kVA Trifásico 120/208V · Bus 48V · Operación continua',
  },
  'offgrid-mppt-lynx': {
    id: 'offgrid-mppt-lynx',
    title: 'MPPT 250/100 + Bus DC Lynx',
    subtitle: 'Regulación Solar + Distribución Bus 48V',
    description:
      'Controlador SmartSolar MPPT acoplado a dos distribuidores Lynx 1000 en canaleta ranurada para centralizar y proteger el bus de 48V.',
    specHighlight: 'SmartSolar 250/100 + 2x Lynx 1000 · Canaleta industrial',
  },
  'offgrid-bslbatt': {
    id: 'offgrid-bslbatt',
    title: 'Banco 4x BSLBATT LiFePO4',
    subtitle: 'Almacenamiento Mural de Litio 51.2V',
    description:
      'Cuatro baterías murales de litio ferrofosfato (51.2V) en paralelo para respaldo nocturno y autonomía en días nublados.',
    specHighlight: '4x BSLBATT LiFePO4 51.2V · +6,000 ciclos',
  },
  'offgrid-protections': {
    id: 'offgrid-protections',
    title: 'Protecciones NOM DC/AC',
    subtitle: 'Seguridad Eléctrica Fotovoltaica',
    description:
      'Caja de protecciones fotovoltaicas DC y tablero de distribución AC conforme a NOM-001-SEDE.',
    specHighlight: 'Caja FV DC Suntree + Tablero AC Trifásico NOM-001-SEDE',
  },
  'offgrid-gx-touch': {
    id: 'offgrid-gx-touch',
    title: 'Monitor GX Touch + VRM 24/7',
    subtitle: 'Supervisión Local y Remota Victron',
    description:
      'Pantalla local con monitoreo remoto 24/7 por fase, estado de carga (SOC) y salud de baterías.',
    specHighlight: 'Pantalla táctil GX Touch · Portal VRM 24/7',
  },

  // 5. Backup Only (Victron UPS Solar-Ready)
  'bkp-multiplus': {
    id: 'bkp-multiplus',
    title: 'Inversor-Cargador 5 kVA (<10 ms)',
    subtitle: 'Victron MultiPlus-II 48/5000 Silencioso',
    description:
      'Mantiene cargadas las baterías desde CFE y respalda instantáneamente tus equipos críticos sin ruido, gasolina ni humos ante cualquier apagón.',
    specHighlight: 'Transferencia <10 ms · Pico arranque 9,000 VA',
  },
  'bkp-batteries': {
    id: 'bkp-batteries',
    title: 'Banco 2x LiFePO4 (10 kWh Silencioso)',
    subtitle: 'Baterías Murales de Litio de Larga Vida',
    description:
      'Dos baterías murales de 5 kWh en paralelo con BMS inteligente que ofrecen horas de autonomía continua para internet, refrigeración, cómputo e iluminación.',
    specHighlight: '10 kWh LiFePO4 · +6,000 ciclos · Cero mantenimiento',
  },
  'bkp-lynx': {
    id: 'bkp-lynx',
    title: 'Bus DC Lynx (Listo para Paneles)',
    subtitle: 'Arquitectura Modular Solar-Ready 48V',
    description:
      'Distribuidor Victron Lynx 1000 con fusibles MEGA y puerto disponible para acoplar un controlador solar MPPT y paneles en el futuro sin cambiar el sistema.',
    specHighlight: 'Expansible con SmartSolar MPPT sin obras mayores',
  },
  'bkp-subpanel': {
    id: 'bkp-subpanel',
    title: 'Subpanel Cargas Críticas + Bypass',
    subtitle: 'Protección Eléctrica y Switch Mantenimiento',
    description:
      'Tablero dedicado con puerta ahumada que aísla los circuitos esenciales durante apagones y permite paso directo manual cuando se requiera.',
    specHighlight: 'Circuitos esenciales + Switch Bypass integrado',
  },
  'bkp-cfe-gx': {
    id: 'bkp-cfe-gx',
    title: 'Acometida CFE + Monitor GX Touch',
    subtitle: 'Recarga Automática + Control VRM',
    description:
      'Se alimenta desde el medidor estándar de CFE sin requerir paneles ni trámites en azotea, mostrando el estado de carga SOC en la pantalla GX Touch.',
    specHighlight: 'Sin paneles en techo · Monitoreo local y app VRM',
  },

  // 6. Zero Export (Huawei SUN2000 + CT)
  'zex-panels': {
    id: 'zex-panels',
    title: '10x Paneles Autoconsumo Diurno',
    subtitle: 'Arreglo Compacto 5.85 kWp en Techo',
    description:
      'Mesa compacta de 10 módulos Tier 1 dimensionada para cubrir el pico de consumo diurno de comercios, oficinas o residencias desde el primer día.',
    specHighlight: '10x 585W (5.85 kWp) · Autoconsumo inmediato',
  },
  'zex-huawei': {
    id: 'zex-huawei',
    title: 'Inversor Huawei SUN2000 5 kW',
    subtitle: 'Regulación Dinámica de Potencia + IA AFCI',
    description:
      'Inversor inteligente sin ventiladores externos (IP65) que ajusta su salida en tiempo real según la lectura de consumo para no inyectar excedentes a CFE.',
    specHighlight: 'Eficiencia 98.4% · Protección arco eléctrico IA · FusionSolar',
  },
  'zex-smart-ct': {
    id: 'zex-smart-ct',
    title: 'Smart Meter + Pinzas CT (0% Vertido)',
    subtitle: 'Sensor DDSU666-H + Enlace RS485 <1 s',
    description:
      'Transformadores de corriente (CTs) abrazando la acometida miden el flujo hacia CFE segundo a segundo y ordenan al inversor limitar excedentes a 0.00 kW.',
    specHighlight: 'Display digital 0.00 kW EXP · Reversible a Net Metering',
  },
  'zex-protections': {
    id: 'zex-protections',
    title: 'Protecciones NOM DC/AC',
    subtitle: 'Gabinete FV CD + Tablero CA Certificado',
    description:
      'Protección completa contra sobretensiones en CD y CA, fusibles gPV y seccionador de aislamiento bajo norma mexicana NOM-001-SEDE.',
    specHighlight: 'Cumplimiento NOM-001-SEDE Art. 690',
  },
  'zex-cfe': {
    id: 'zex-cfe',
    title: 'Acometida CFE (Anti-Vertido)',
    subtitle: 'Opera Sin Esperar Medidor Bidireccional',
    description:
      'Permite encender la planta solar legalmente desde el día 1 mientras concluye el trámite de medidor bidireccional o en transformadores saturados.',
    specHighlight: 'Bloqueo físico-lógico de exportación hacia red CFE',
  },
};

export function getConfigurationById(id: SolarConfigId): SolarConfigurationSpec {
  return SOLAR_CONFIGURATIONS.find((c) => c.id === id) ?? SOLAR_CONFIGURATIONS[0];
}
