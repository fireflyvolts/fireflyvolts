export type ProductId = 'bess' | 'ups' | 'estaciones' | 'reguladores' | 'calidad' | 'power-glass'

export type Product = {
  id: ProductId
  name: string
  /** Short name for menus. */
  short: string
  eyebrow: string
  headline: string
  description: string
  audience: string[]
  tool: string
  /** Landing route. Products without one send the visitor to the home form. */
  href?: string
  ticket: 'Proyecto' | 'Cierre rápido' | 'Diagnóstico'
  /** The four products Firefly leads with. The rest live under "Más soluciones". */
  main?: boolean
  /** Caption of the photo slot shown on previews until the real photo arrives. */
  photo: string
}

export const products: Product[] = [
  {
    id: 'ups',
    name: 'UPS · No-break',
    short: 'UPS',
    eyebrow: '01 · Respaldo',
    headline: 'Que un apagón no pare tu operación.',
    description:
      'UPS interactivos y de doble conversión de 650 VA a 10 kVA, y trifásicos para proyectos grandes. Para consultorios, negocios, oficinas y casa.',
    audience: ['Consultorios', 'Comercios', 'Oficinas'],
    tool: 'Cuestionario: ¿qué UPS necesito?',
    href: '/ups',
    ticket: 'Cierre rápido',
    main: true,
    photo: 'Foto: UPS Power-All instalado',
  },
  {
    id: 'estaciones',
    name: 'EcoPower · Estaciones de energía',
    short: 'EcoPower',
    eyebrow: '02 · Portátil',
    headline: 'Se va la luz. Tú sigues.',
    description:
      'Baterías portátiles LiFePO4 de 512 a 3,840 Wh con contactos normales. Entran solas en menos de 10 ms cuando se va la luz. Sin instalación.',
    audience: ['Casa', 'Home office', 'Negocio chico'],
    tool: '¿Cuántas horas me aguanta?',
    href: '/estaciones-de-energia',
    ticket: 'Cierre rápido',
    main: true,
    photo: 'Foto: EcoPower junto al refri',
  },
  {
    id: 'reguladores',
    name: 'Reguladores + supresores',
    short: 'Reguladores',
    eyebrow: '03 · Protección',
    headline: 'Que no se te queme el aire.',
    description:
      'Reguladores Power-All de 1 a 25 kVA y supresores de picos para minisplits, refris, motores y electrónica sensible.',
    audience: ['Casas', 'Comercios', 'Restaurantes'],
    tool: 'Calculadora por número de aires',
    href: '/reguladores',
    ticket: 'Cierre rápido',
    main: true,
    photo: 'Foto: regulador junto al tablero',
  },
  {
    id: 'bess',
    name: 'Baterías BESS · Peak shaving',
    short: 'Baterías BESS',
    eyebrow: '04 · Almacenamiento',
    headline: 'Paga menos a la CFE.',
    description:
      'Baterías que se cargan cuando tu demanda es baja y descargan en tu momento más caro. Menos cargo por demanda y respaldo para tu operación.',
    audience: ['Industria', 'Hoteles', 'Hospitales'],
    tool: 'Calculadora de recibo CFE',
    href: '/bess',
    ticket: 'Proyecto',
    main: true,
    photo: 'Foto: BESS PowerVault instalado',
  },
  {
    id: 'calidad',
    name: 'Estudio de calidad de energía',
    short: 'Calidad de energía',
    eyebrow: '05 · Diagnóstico',
    headline: 'Mide antes de comprar. Encuentra la falla real.',
    description:
      'Levantamiento eléctrico con analizador: armónicos, factor de potencia, variaciones y demanda. Sales con un plan, no con una corazonada.',
    audience: ['Hospitales', 'Plantas', 'Hoteles'],
    tool: 'Autodiagnóstico en 6 preguntas',
    href: '/calidad-de-energia',
    ticket: 'Diagnóstico',
    photo: 'Foto: analizador de redes en un tablero',
  },
  {
    id: 'power-glass',
    name: 'Power Glass',
    short: 'Power Glass',
    eyebrow: '06 · Eficiencia',
    headline: 'Menos calor por la ventana, menos aire acondicionado.',
    description:
      'Película térmica para vidrios que reduce la ganancia de calor. Pensada para fachadas que reciben el sol de Yucatán todo el día.',
    audience: ['Hoteles', 'Oficinas', 'Restaurantes'],
    tool: 'Calculadora de ahorro por m²',
    href: '/power-glass',
    ticket: 'Proyecto',
    photo: 'Foto: fachada con Power Glass',
  },
]

export const mainProducts = products.filter((product) => product.main)
export const moreProducts = products.filter((product) => !product.main)

export const productById = Object.fromEntries(products.map((product) => [product.id, product])) as Record<
  ProductId,
  Product
>
