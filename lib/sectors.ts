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

export type SectorId = 'consultorios' | 'casas' | 'comercios' | 'empresas'

/** A real-life moment the visitor recognizes, what is behind it and what fixes it. */
export type Situation = {
  problem: string
  cause: string
  solution: string
  product: ProductId
  cta: { label: string; href: string }
}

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
  metaTitle: string
  metaDescription: string
}

const upsQuiz = { label: 'Hacer el cuestionario de UPS', href: '/ups#cuestionario' }
const regulatorCalc = { label: 'Calcular mi regulador', href: '/reguladores#calculadora' }
const stationCalc = { label: '¿Cuántas horas me aguanta?', href: '/estaciones-de-energia#calculadora' }
const bessCalc = { label: 'Calcular mi ahorro', href: '/bess' }

export const sectors: Sector[] = [
  {
    id: 'consultorios',
    name: 'Consultorios y clínicas',
    short: 'Consultorios',
    href: '/consultorios',
    eyebrow: 'Consultorios · Clínicas · Laboratorios',
    title: 'Que un apagón no pare tu',
    highlight: 'consulta.',
    lead: 'UPS de doble conversión Power-All para el equipo médico que no puede apagarse. Voltaje siempre limpio, cero cortes, instalado y respaldado en Mérida.',
    tagline: 'Ultrasonido, rayos X, refris de vacunas y expediente siempre encendidos.',
    tool: upsQuiz,
    defaultProduct: 'ups',
    protects: [
      { icon: Smile, title: 'Dental', text: 'Sillón, compresor y rayos X dental.' },
      { icon: Activity, title: 'Ginecología', text: 'Ultrasonido, monitor fetal y monitores de signos vitales.' },
      { icon: FlaskConical, title: 'Laboratorio', text: 'Analizador, centrífuga y refrigerador de muestras.' },
      { icon: Snowflake, title: 'Medicamentos', text: 'Refrigeradores de vacunas que no pueden perder frío.' },
    ],
    specs: [
      { value: '0 ms', detail: 'Transferencia: el equipo no ve el corte' },
      { value: '1–10 kVA', detail: 'Del consultorio a la clínica' },
      { value: '120 / 220 V', detail: 'Monofásico y bifásico' },
      { value: '2 años', detail: 'Garantía Power-All' },
    ],
    situations: [
      {
        problem: 'Se fue la luz a media consulta.',
        cause: 'El ultrasonido se apagó con el paciente en la camilla y tardó minutos en volver a arrancar.',
        solution: 'Un UPS de doble conversión alimenta el equipo todo el tiempo desde la batería. Cuando se va la luz, el equipo ni se entera.',
        product: 'ups',
        cta: upsQuiz,
      },
      {
        problem: 'El refri de vacunas se quedó sin luz toda la tarde.',
        cause: 'Un UPS normal da minutos. Un refrigerador necesita horas para no perder la cadena de frío.',
        solution: 'UPS con gabinete de baterías externas: se configura para darte horas de respaldo, sin planta de emergencia.',
        product: 'ups',
        cta: upsQuiz,
      },
      {
        problem: 'Los aires se apagan solos en las tardes de calor.',
        cause: 'A esa hora la red se satura y el voltaje baja. Los compresores sufren y la protección del aire los apaga.',
        solution: 'Un regulador para los aires corrige el voltaje antes de que llegue al compresor.',
        product: 'reguladores',
        cta: regulatorCalc,
      },
      {
        problem: 'Tenemos un UPS, pero ya no aguanta nada.',
        cause: 'Las baterías de un UPS pierden capacidad después de 3 a 5 años, aunque el equipo se vea bien.',
        solution: 'Revisamos tu UPS sin costo y te decimos si basta con cambiar baterías o si conviene reemplazarlo.',
        product: 'ups',
        cta: { label: 'Pedir revisión sin costo', href: '#cotizar' },
      },
    ],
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
    lead: 'Reguladores Power-All para minisplits, refri y tele, y estaciones EcoPower para que el internet y el ventilador sigan cuando se va la luz.',
    tagline: 'Minisplits, refri, tele y home office protegidos de picos y apagones.',
    tool: regulatorCalc,
    defaultProduct: 'reguladores',
    protects: [
      { icon: AirVent, title: 'Minisplits', text: 'Uno o varios aires a 220 V.' },
      { icon: Refrigerator, title: 'Refrigerador', text: 'Que el compresor no sufra los picos.' },
      { icon: Tv, title: 'Tele y sonido', text: 'Pantallas, bocinas y consolas.' },
      { icon: Laptop, title: 'Home office', text: 'Compu y módem con respaldo.' },
    ],
    specs: [
      { label: 'Desde', value: '$4,499', detail: 'Regulador para aires, instalado en Mérida' },
      { label: 'Desde', value: '$2,499', detail: 'Regulador para refri y tele' },
      { label: 'Desde', value: '$3,499', detail: 'UPS para home office' },
      { label: 'Garantía', value: '2 años', detail: 'Power-All' },
    ],
    situations: [
      {
        problem: 'El minisplit se apaga solo y vuelve a prender.',
        cause: 'En las tardes el voltaje de la colonia baja. El aire se protege apagándose, y cada arranque castiga al compresor.',
        solution: 'Un regulador de 220 V le entrega al aire el voltaje correcto todo el tiempo. Lo instalamos nosotros.',
        product: 'reguladores',
        cta: regulatorCalc,
      },
      {
        problem: 'Se fue la luz y nos quedamos sin internet ni ventilador.',
        cause: 'Los apagones en Mérida pueden durar horas, sobre todo en temporada de lluvias.',
        solution: 'Una estación EcoPower entra sola en menos de 10 ms. El módem, los focos y el ventilador siguen prendidos.',
        product: 'estaciones',
        cta: stationCalc,
      },
      {
        problem: 'Después de una tormenta, la tele ya no prendió.',
        cause: 'Un rayo cerca o un regreso brusco de la luz manda un pico que quema tarjetas electrónicas.',
        solution: 'Supresor de picos en el tablero y regulador en los equipos que más cuestan.',
        product: 'reguladores',
        cta: regulatorCalc,
      },
      {
        problem: 'Trabajo desde casa y cada apagón pierdo lo que estaba haciendo.',
        cause: 'La compu se apaga de golpe y el módem tarda en volver.',
        solution: 'Un UPS chico mantiene compu y módem el tiempo suficiente para guardar o seguir en la junta.',
        product: 'ups',
        cta: upsQuiz,
      },
    ],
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
    lead: 'UPS para la caja, la terminal y el internet. Reguladores para refrigeradores y aires. Equipo Power-All instalado en Mérida.',
    tagline: 'Caja, terminal, refris, aires y cámaras sin parar por un apagón.',
    tool: upsQuiz,
    defaultProduct: 'ups',
    protects: [
      { icon: ReceiptText, title: 'Punto de venta', text: 'Caja, terminal e impresora de tickets.' },
      { icon: Refrigerator, title: 'Refrigeración', text: 'Refris y congeladores a salvo.' },
      { icon: AirVent, title: 'Aires', text: 'Minisplits del local a 220 V.' },
      { icon: Cctv, title: 'Internet y cámaras', text: 'Módem, cámaras y grabador.' },
    ],
    specs: [
      { label: 'Desde', value: '$3,499', detail: 'UPS para la caja' },
      { label: 'Desde', value: '$6,999', detail: 'UPS de doble conversión' },
      { label: 'Desde', value: '$4,499', detail: 'Regulador para aires' },
      { label: 'Diagnóstico', value: 'Sin costo', detail: 'En tu local' },
    ],
    situations: [
      {
        problem: 'Se fue la luz y no pudimos cobrar con tarjeta.',
        cause: 'Sin luz se apagan la caja, la terminal y el módem. Los clientes se van.',
        solution: 'Un UPS para el punto de venta mantiene caja, terminal e internet mientras regresa la luz.',
        product: 'ups',
        cta: upsQuiz,
      },
      {
        problem: 'El congelador se calentó en un apagón largo.',
        cause: 'Un apagón de tarde puede echar a perder el producto de un día.',
        solution: 'Una estación EcoPower grande mantiene un refrigerador varias horas. Para varios equipos, lo dimensionamos en sitio.',
        product: 'estaciones',
        cta: stationCalc,
      },
      {
        problem: 'Los aires del local truenan cada verano.',
        cause: 'El calor satura la red y el voltaje se mueve todo el día. Los compresores son lo primero que falla.',
        solution: 'Un regulador de 220 V para los aires, dimensionado por cuántos y de qué tamaño son.',
        product: 'reguladores',
        cta: regulatorCalc,
      },
      {
        problem: 'Las cámaras se apagan justo cuando se va la luz.',
        cause: 'El grabador y el módem son los primeros en caer, y es cuando más se necesitan.',
        solution: 'Un UPS chico para el grabador, el módem y las cámaras.',
        product: 'ups',
        cta: upsQuiz,
      },
    ],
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
    lead: 'Si tu recibo trae cargo por demanda, un sistema de baterías (BESS) Power-All recorta el pico que la CFE te cobra cada mes y respalda tu operación cuando se va la luz.',
    tagline: 'Baterías BESS, estabilizadores y estudios de calidad de energía.',
    tool: bessCalc,
    defaultProduct: 'bess',
    protects: [
      { icon: TrendingDown, title: 'Recorta el pico', text: 'Baja el cargo por demanda del recibo.' },
      { icon: BatteryCharging, title: 'Respaldo', text: 'Tu operación sigue sin luz.' },
      { icon: Sun, title: 'Solar', text: 'Guarda la energía de tus paneles.' },
      { icon: Waves, title: 'Energía limpia', text: 'Menos variaciones en tus equipos.' },
    ],
    specs: [
      { value: '100–160 kWh', detail: 'PowerVault todo en uno' },
      { value: 'Hasta 3.6 MVA', detail: 'BESS modular' },
      { value: 'IP54', detail: 'Gabinete para exterior' },
      { value: 'Sin costo', detail: 'Estudio con tu recibo de CFE' },
    ],
    situations: [
      {
        problem: 'El recibo trae un cargo por demanda altísimo.',
        cause: 'La CFE te cobra por el pico más alto del mes, aunque dure pocos minutos.',
        solution: 'Un BESS se carga cuando tu demanda es baja y descarga justo en ese pico. El pico que registra la CFE baja.',
        product: 'bess',
        cta: bessCalc,
      },
      {
        problem: 'La CFE no nos da más capacidad para crecer.',
        cause: 'En muchas zonas la red ya no tiene capacidad disponible para nuevas cargas.',
        solution: 'Baterías que cubren los picos de tu operación sin pedir más capacidad a la red, solas o con paneles solares.',
        product: 'bess',
        cta: bessCalc,
      },
      {
        problem: 'Tenemos paneles, pero la energía se desperdicia.',
        cause: 'Los paneles producen al mediodía y tu consumo fuerte puede ser en otro horario.',
        solution: 'Un BESS guarda la energía de tus paneles y la usa cuando tu operación la necesita.',
        product: 'bess',
        cta: bessCalc,
      },
      {
        problem: 'Un apagón o una variación nos para la operación.',
        cause: 'Armónicos, bajones o cortes dañan tarjetas de control y detienen líneas, cuartos fríos o quirófanos.',
        solution: 'Primero medimos con un estudio de calidad de energía. Luego dimensionamos estabilizador, UPS trifásico o BESS.',
        product: 'calidad',
        cta: { label: 'Ver estudio de calidad de energía', href: '/calidad-de-energia' },
      },
    ],
    metaTitle: 'Baterías BESS y peak shaving para empresas en Yucatán | Firefly Volts',
    metaDescription:
      'Baja el cargo por demanda de CFE con baterías BESS Power-All. Respaldo, integración solar y estudios de calidad de energía para industria y hoteles.',
  },
]

export const sectorById = Object.fromEntries(sectors.map((sector) => [sector.id, sector])) as Record<SectorId, Sector>
