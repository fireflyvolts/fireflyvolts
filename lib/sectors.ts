import {
  Activity,
  AirVent,
  BatteryCharging,
  Cctv,
  FlaskConical,
  Laptop,
  ReceiptText,
  Refrigerator,
  Smile,
  Snowflake,
  Sun,
  TrendingDown,
  Tv,
  Waves,
  type LucideIcon,
} from 'lucide-react'
import type { ProductId } from './products'
import type { Visual } from '@/components/site/situation-visuals'

export type SectorId = 'consultorios' | 'casas' | 'comercios' | 'empresas'

/** A real-life moment the visitor recognizes, drawn as a small chart, and what fixes it. */
export type Situation = {
  problem: string
  visual: Visual
  /** Short name of what solves it, shown in the card's bottom bar. */
  fix: string
  product: ProductId
  cta: { label: string; href: string }
}

/** Interactive example shown on the sector page: what stays on and what doesn't. */
export type SceneId = 'house' | 'clinic' | 'shop'

export type Sector = {
  id: SectorId
  name: string
  short: string
  href: string
  eyebrow: string
  title: string
  highlight: string
  lead: string
  /** One line for the home and the menus. */
  tagline: string
  tool: { label: string; href: string }
  defaultProduct: ProductId
  protects: { icon: LucideIcon; title: string; text: string }[]
  specs: { label?: string; value: string; detail: string }[]
  situations: Situation[]
  scene?: SceneId
  /** Photo slots shown on previews until the real photos arrive. */
  photos: [string, string, string]
  metaTitle: string
  metaDescription: string
}

const upsQuiz = { label: 'Hacer el cuestionario de UPS', href: '/ups#cuestionario' }
const regulatorCalc = { label: 'Calcular mi regulador', href: '/reguladores#calculadora' }
const stationCalc = { label: '¿Cuántas horas me aguanta?', href: '/estaciones-de-energia#calculadora' }
const bessCalc = { label: 'Analizar mi recibo', href: '/bess#diagnostico' }

export const sectors: Sector[] = [
  {
    id: 'consultorios',
    name: 'Consultorios y clínicas',
    short: 'Consultorios',
    href: '/consultorios',
    eyebrow: 'Consultorios · Clínicas · Laboratorios',
    title: 'Que un apagón no pare tu',
    highlight: 'consulta.',
    lead: 'UPS de doble conversión para el equipo médico que no puede apagarse. Instalado en Mérida.',
    tagline: 'Ultrasonido, rayos X, refris de vacunas y expediente siempre encendidos.',
    tool: upsQuiz,
    defaultProduct: 'ups',
    protects: [
      { icon: Smile, title: 'Dental', text: 'Sillón y rayos X.' },
      { icon: Activity, title: 'Ginecología', text: 'Ultrasonido y monitores.' },
      { icon: FlaskConical, title: 'Laboratorio', text: 'Analizador y centrífuga.' },
      { icon: Snowflake, title: 'Vacunas', text: 'Refris que no pierden frío.' },
    ],
    specs: [
      { value: '0 ms', detail: 'Transferencia: el equipo no ve el corte' },
      { value: '1–10 kVA', detail: 'Del consultorio a la clínica' },
      { value: '120 / 220 V', detail: 'Monofásico y bifásico' },
      { value: '2 años', detail: 'Garantía Power-All' },
    ],
    situations: [
      { problem: 'Se fue la luz a media consulta.', visual: { kind: 'outage', on: 'En consulta' }, fix: 'UPS de doble conversión', product: 'ups', cta: upsQuiz },
      { problem: 'El refri de vacunas perdió el frío.', visual: { kind: 'cold-chain' }, fix: 'UPS con baterías externas', product: 'ups', cta: upsQuiz },
      { problem: 'Los aires se apagan solos en la tarde.', visual: { kind: 'sag' }, fix: 'Regulador para los aires', product: 'reguladores', cta: regulatorCalc },
      { problem: 'El UPS ya no aguanta nada.', visual: { kind: 'battery-aging' }, fix: 'Revisión sin costo', product: 'ups', cta: { label: 'Pedir revisión sin costo', href: '#cotizar' } },
    ],
    scene: 'clinic',
    photos: ['Foto: UPS Power-All instalado en un consultorio', 'Foto: ultrasonido conectado al UPS', 'Foto: técnico en la puesta en marcha'],
    metaTitle: 'UPS para consultorios y clínicas en Mérida | Firefly Volts',
    metaDescription:
      'Protege ultrasonidos, rayos X, laboratorio y refrigeradores de vacunas con UPS de doble conversión Power-All. Diagnóstico sin costo en Mérida.',
  },
  {
    id: 'casas',
    name: 'Casas y departamentos',
    short: 'Casas',
    href: '/casas',
    eyebrow: 'Casas y departamentos · Mérida',
    title: 'Que no se te queme el',
    highlight: 'aire.',
    lead: 'Reguladores para tus aires y estaciones EcoPower para cuando se va la luz.',
    tagline: 'Minisplits, refri, tele y home office protegidos de picos y apagones.',
    tool: regulatorCalc,
    defaultProduct: 'reguladores',
    protects: [
      { icon: AirVent, title: 'Minisplits', text: 'Uno o varios aires.' },
      { icon: Refrigerator, title: 'Refri', text: 'Compresor sin picos.' },
      { icon: Tv, title: 'Tele', text: 'Pantallas y consolas.' },
      { icon: Laptop, title: 'Home office', text: 'Compu y módem.' },
    ],
    specs: [
      { label: 'Desde', value: '$4,499', detail: 'Regulador para aires, instalado en Mérida' },
      { label: 'Desde', value: '$2,499', detail: 'Regulador para refri y tele' },
      { label: 'Desde', value: '$3,499', detail: 'UPS para home office' },
      { label: 'Garantía', value: '2 años', detail: 'Power-All' },
    ],
    situations: [
      { problem: 'El minisplit se apaga solo y vuelve a prender.', visual: { kind: 'cycling' }, fix: 'Regulador de 220 V', product: 'reguladores', cta: regulatorCalc },
      { problem: 'Se fue la luz y nos quedamos sin internet.', visual: { kind: 'outage', on: 'Con internet', off: 'Sin internet' }, fix: 'Estación EcoPower', product: 'estaciones', cta: stationCalc },
      { problem: 'Después de la tormenta, la tele ya no prendió.', visual: { kind: 'surge' }, fix: 'Supresor + regulador', product: 'reguladores', cta: regulatorCalc },
      { problem: 'Cada apagón pierdo lo que estaba haciendo.', visual: { kind: 'save' }, fix: 'UPS para home office', product: 'ups', cta: upsQuiz },
    ],
    scene: 'house',
    photos: ['Foto: regulador instalado junto al tablero', 'Foto: EcoPower junto al refri', 'Foto: minisplits protegidos en azotea'],
    metaTitle: 'Reguladores y respaldo para casa en Mérida | Firefly Volts',
    metaDescription:
      'Reguladores para minisplits, refri y tele, y estaciones de energía EcoPower para apagones. Instalación incluida en Mérida.',
  },
  {
    id: 'comercios',
    name: 'Comercios y restaurantes',
    short: 'Comercios',
    href: '/comercios',
    eyebrow: 'Restaurantes · Farmacias · Tiendas',
    title: 'Sin luz, tu negocio',
    highlight: 'sigue cobrando.',
    lead: 'UPS para la caja y el internet. Reguladores para refris y aires. Instalado en Mérida.',
    tagline: 'Caja, terminal, refris, aires y cámaras sin parar por un apagón.',
    tool: upsQuiz,
    defaultProduct: 'ups',
    protects: [
      { icon: ReceiptText, title: 'Caja', text: 'Terminal e impresora.' },
      { icon: Refrigerator, title: 'Refrigeración', text: 'Refris y congeladores.' },
      { icon: AirVent, title: 'Aires', text: 'Minisplits del local.' },
      { icon: Cctv, title: 'Cámaras', text: 'Grabador y módem.' },
    ],
    specs: [
      { label: 'Desde', value: '$3,499', detail: 'UPS para la caja' },
      { label: 'Desde', value: '$6,999', detail: 'UPS de doble conversión' },
      { label: 'Desde', value: '$4,499', detail: 'Regulador para aires' },
      { label: 'Diagnóstico', value: 'Sin costo', detail: 'En tu local' },
    ],
    situations: [
      { problem: 'Se fue la luz y no pudimos cobrar.', visual: { kind: 'outage', on: 'Cobrando', off: 'Sin cobrar' }, fix: 'UPS para la caja', product: 'ups', cta: upsQuiz },
      { problem: 'El congelador se calentó en el apagón.', visual: { kind: 'cold-chain' }, fix: 'Estación EcoPower', product: 'estaciones', cta: stationCalc },
      { problem: 'Los aires del local truenan cada verano.', visual: { kind: 'voltage' }, fix: 'Regulador de 220 V', product: 'reguladores', cta: regulatorCalc },
      { problem: 'Las cámaras se apagan justo con el apagón.', visual: { kind: 'outage', on: 'Grabando', off: 'Sin grabar' }, fix: 'UPS chico', product: 'ups', cta: upsQuiz },
    ],
    scene: 'shop',
    photos: ['Foto: UPS bajo la caja de un comercio', 'Foto: regulador para los aires del local', 'Foto: congelador con respaldo'],
    metaTitle: 'Respaldo eléctrico para comercios en Mérida | Firefly Volts',
    metaDescription:
      'UPS para punto de venta, reguladores para refrigeración y aires, y respaldo para cámaras. Diagnóstico sin costo en tu local en Mérida.',
  },
  {
    id: 'empresas',
    name: 'Empresas, hoteles e industria',
    short: 'Empresas',
    href: '/empresas',
    eyebrow: 'Industria · Hoteles · Hospitales',
    title: 'Paga menos',
    highlight: 'a la CFE.',
    lead: 'Baterías BESS que recortan el pico que te cobra la CFE y respaldan tu operación.',
    tagline: 'Baterías BESS, estabilizadores y estudios de calidad de energía.',
    tool: bessCalc,
    defaultProduct: 'bess',
    protects: [
      { icon: TrendingDown, title: 'Recorta el pico', text: 'Menos cargo por demanda.' },
      { icon: BatteryCharging, title: 'Respaldo', text: 'Tu operación sigue sin luz.' },
      { icon: Sun, title: 'Solar', text: 'Guarda la energía de tus paneles.' },
      { icon: Waves, title: 'Energía limpia', text: 'Menos variaciones.' },
    ],
    specs: [
      { value: '100–160 kWh', detail: 'PowerVault todo en uno' },
      { value: 'Hasta 3.6 MVA', detail: 'BESS modular' },
      { value: 'IP54', detail: 'Gabinete para exterior' },
      { value: 'Sin costo', detail: 'Estudio con tu recibo de CFE' },
    ],
    situations: [
      { problem: 'El recibo trae un cargo por demanda altísimo.', visual: { kind: 'demand' }, fix: 'Baterías BESS', product: 'bess', cta: bessCalc },
      { problem: 'La CFE no nos da más capacidad para crecer.', visual: { kind: 'capacity' }, fix: 'Baterías BESS', product: 'bess', cta: bessCalc },
      { problem: 'Tenemos paneles, pero la energía se desperdicia.', visual: { kind: 'solar' }, fix: 'BESS + paneles solares', product: 'bess', cta: bessCalc },
      {
        problem: 'Una variación nos para la operación.',
        visual: { kind: 'quality' },
        fix: 'Estudio de calidad',
        product: 'calidad',
        cta: { label: 'Ver estudio de calidad de energía', href: '/calidad-de-energia' },
      },
    ],
    photos: ['Foto: BESS PowerVault instalado en planta', 'Foto: gabinete BESS en exterior', 'Foto: estudio de calidad de energía en tablero'],
    metaTitle: 'Baterías BESS y peak shaving para empresas en Yucatán | Firefly Volts',
    metaDescription:
      'Baja el cargo por demanda de CFE con baterías BESS Power-All. Respaldo, integración solar y estudios de calidad de energía para industria y hoteles.',
  },
]

export const sectorById = Object.fromEntries(sectors.map((sector) => [sector.id, sector])) as Record<SectorId, Sector>
