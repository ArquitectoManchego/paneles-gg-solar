import { HotspotId, SolarConfigId, SolarConfigurationSpec } from '@/types/solar';

export const SOLAR_CONFIGURATIONS: SolarConfigurationSpec[] = [
  {
    id: 'on-grid-string',
    name: 'Interconectado a CFE (Inversor Central)',
    shortName: 'Interconectado CFE',
    tagline: 'Máximo ahorro y retorno de inversión más rápido en México',
    description:
      'Los paneles solares generan energía en CD y un inversor central la sincroniza con tu casa y con la red de CFE mediante un medidor bidireccional (Medición Neta). Los excedentes se abonan a tu favor hasta por 12 meses.',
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
    activeComponents: ['panels', 'inverter', 'protections', 'cfe-meter'],
    pros: [
      'Menor inversión inicial y payback más rápido',
      'Elimina hasta el 95% de tu recibo CFE y te saca de tarifa DAC',
      'Mantenimiento mínimo sin reemplazo de baterías',
    ],
    cons: [
      'Por norma NOM-001-SEDE anti-isla, se apaga automáticamente ante un apagón de CFE',
      'Requiere contrato de interconexión y medidor bidireccional CFE',
    ],
    defaultPanelCount: 8,
    defaultBatteryCount: 0,
  },
  {
    id: 'on-grid-micro',
    name: 'Interconectado con Microinversores (MLPE)',
    shortName: 'Microinversores CFE',
    tagline: 'Panel por panel independiente, ideal con sombras y crecimiento modular',
    description:
      'Cada grupo de 2 o 4 paneles cuenta con su propio microinversor en el techo, convirtiendo a corriente alterna de inmediato. Maximiza la cosecha de energía cuando existen sombras parciales y permite crecer el sistema gradualmente.',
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
    activeComponents: ['panels', 'microinverters', 'protections', 'cfe-meter'],
    pros: [
      'Una sombra en un panel no afecta al resto del arreglo',
      'Monitoreo individual a nivel panel desde tu app (DTU)',
      'Sin alto voltaje CD en el techo (mayor seguridad eléctrica)',
    ],
    cons: [
      'Costo ligeramente mayor que un inversor string tradicional',
      'Al igual que On-Grid central, no brinda respaldo si falla CFE',
    ],
    defaultPanelCount: 8,
    defaultBatteryCount: 0,
  },
  {
    id: 'hybrid-backup',
    name: 'Híbrido con Respaldo (Paneles + Baterías + CFE)',
    shortName: 'Híbrido + Baterías',
    tagline: 'Ahorro total en recibo CFE + protección ininterrumpida ante apagones',
    description:
      'Combina la interconexión a CFE con un banco de baterías de litio LiFePO4 y un inversor híbrido inteligente. De día ahorras y cargas baterías; si hay un apagón de CFE, conmuta en milisegundos manteniendo tus cargas críticas encendidas.',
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
    activeComponents: ['panels', 'inverter', 'battery', 'protections', 'smart-meter', 'cfe-meter'],
    pros: [
      'Ahorro en recibo CFE + respaldo automático en <10 ms durante apagones',
      'Los paneles siguen recargando tus baterías incluso si CFE lleva días sin luz',
      'Baterías LiFePO4 con +6,000 ciclos y más de 10–15 años de vida útil',
    ],
    cons: [
      'Mayor inversión inicial por el banco de litio e inversor híbrido',
      'Requiere separar circuito de cargas críticas en subpanel',
    ],
    defaultPanelCount: 10,
    defaultBatteryCount: 2,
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
      'Se conecta directo a la red de CFE para mantener cargado un banco de baterías LiFePO4 de alta capacidad. Ante un apagón o variación de voltaje, respalda automáticamente tu hogar o negocio en silencio y sin gasolina. Listo para agregar paneles en el futuro.',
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
    activeComponents: ['inverter', 'battery', 'protections', 'cfe-meter'],
    pros: [
      'No requiere espacio en techo ni permisos de condominio',
      'Silencioso, sin humos ni mantenimiento de planta de gasolina',
      'Preparado ("Solar-Ready") para conectar paneles solares después',
    ],
    cons: [
      'No reduce el consumo de kWh en tu recibo CFE (salvo arbitraje tarifario)',
      'La autonomía depende estrictamente de los kWh almacenados en baterías',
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
      'Incorpora un Smart Meter con sensores de corriente (CTs) en la acometida que mide tu consumo segundo a segundo y regula la potencia del inversor para autoconsumir el 100% sin enviar energía hacia CFE.',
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
    activeComponents: ['panels', 'inverter', 'protections', 'smart-meter', 'cfe-meter'],
    pros: [
      'Enciende tu sistema de inmediato mientras CFE instala el medidor bidireccional',
      'Viable en zonas donde CFE no autoriza inyección por transformador saturado',
      'Reversible por software a Medición Neta en cuanto se libera el medidor',
    ],
    cons: [
      'Los excedentes no consumidos en tiempo real se recortan (curtailment)',
      'Requiere Smart Meter + CTs adicionales en el tablero principal',
    ],
    defaultPanelCount: 8,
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
  panels: {
    id: 'panels',
    title: 'Módulos Fotovoltaicos Tier 1',
    subtitle: 'Generación Solar en Corriente Directa (CD)',
    description:
      'Paneles monocristalinos N-Type TOPCon / PERC Half-Cell (550W–600W) montados en estructura de aluminio anodizado con tornillería inoxidable.',
    specHighlight: 'Garantía lineal de 25 a 30 años · Eficiencia >22%',
  },
  microinverters: {
    id: 'microinverters',
    title: 'Microinversores MLPE + DTU',
    subtitle: 'Conversión independiente por panel en techo',
    description:
      'Instalados directamente bajo los paneles para convertir CD a CA en el techo. Evitan pérdidas por sombras y ofrecen monitoreo panel por panel.',
    specHighlight: '4 MPPT independientes · Garantía 12–25 años',
  },
  inverter: {
    id: 'inverter',
    title: 'Inversor Solar Inteligente',
    subtitle: 'Cerebro del sistema (On-Grid / Híbrido / Off-Grid)',
    description:
      'Convierte la energía solar en electricidad CA sincronizada 120/240V. En modo Híbrido o Backup gestiona baterías y conmutación automática ante apagones.',
    specHighlight: 'Eficiencia >97.5% · Monitoreo WiFi 24/7 en App',
  },
  battery: {
    id: 'battery',
    title: 'Banco de Baterías LiFePO4',
    subtitle: 'Almacenamiento de Litio de Alta Seguridad',
    description:
      'Baterías modulares de fosfato de hierro y litio (48V / 4.8–5.1 kWh c/u) que guardan energía solar o de red para alimentar tu hogar durante la noche o apagones.',
    specHighlight: '6,000+ ciclos · 90% DoD · Vida útil 12–15 años',
  },
  protections: {
    id: 'protections',
    title: 'Tablero de Protecciones NOM-001-SEDE',
    subtitle: 'Seguridad Eléctrica CD y CA',
    description:
      'Gabinete estanco IP65 con fusibles fotovoltaicos CD 1000V, supresores de picos (SPD Tipo II), interruptores termomagnéticos y sistema de tierra física.',
    specHighlight: 'Cumplimiento estricto Art. 690 NOM-001-SEDE',
  },
  'smart-meter': {
    id: 'smart-meter',
    title: 'Smart Meter + Sensores CT',
    subtitle: 'Control Dinámico de Flujo y Cero Exportación',
    description:
      'Mide en milisegundos cuánta energía entra o sale de tu propiedad para modular la generación del inversor o priorizar la carga inteligente de baterías.',
    specHighlight: 'Respuesta <1s · Lectura en tiempo real',
  },
  'cfe-meter': {
    id: 'cfe-meter',
    title: 'Medidor Bidireccional CFE',
    subtitle: 'Interconexión y Medición Neta',
    description:
      'Registra por separado los kWh que consumes de la red CFE y los excedentes que inyectan tus paneles para compensarlos en tu recibo bimestral.',
    specHighlight: 'Trámite de contrato de interconexión incluido',
  },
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
};

export function getConfigurationById(id: SolarConfigId): SolarConfigurationSpec {
  return SOLAR_CONFIGURATIONS.find((c) => c.id === id) ?? SOLAR_CONFIGURATIONS[0];
}
