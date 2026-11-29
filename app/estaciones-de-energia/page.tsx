import type { Metadata } from 'next'
import { BatteryCharging, ShieldCheck, Sun, Timer, Zap } from 'lucide-react'
import Link from 'next/link'
import { formatPrice, hasPrice, itemBySlug } from '@/lib/catalog'
import { PowerStationCalculator } from '@/components/calculators/power-station-calculator'
import { DatasheetDownload } from '@/components/site/datasheet-download'
import { PhotoGallery, PhotoPlaceholder, ProofBar } from '@/components/site/placeholders'
import { SiteFooter } from '@/components/site/site-footer'
import { SiteHeader } from '@/components/site/site-header'
import { CalculatorCard, FeatureGrid, LandingHero, QuoteSection, Section, SectionHeading, SituationGrid, SpecStrip, Steps } from '@/components/site/landing'
import { HouseBackupScene } from '@/components/site/scenes'
import { sectors } from '@/lib/sectors'

/** Every situation across the sectors that an EcoPower station solves. */
const stationSituations = sectors.flatMap((sector) => sector.situations.filter((situation) => situation.product === 'estaciones'))

export const metadata: Metadata = {
  title: 'EcoPower: estaciones de energía portátiles en Mérida | Firefly Volts',
  description:
    'Baterías portátiles LiFePO4 Power-All de 512 a 3,840 Wh con función UPS y carga solar. Calcula cuántas horas te aguanta en un apagón.',
  alternates: { canonical: '/estaciones-de-energia' },
}

/** From the Power-All MG+13 vs EcoFlow comparison sheets. */
const lineup = [
  {
    model: 'MG+13-800LI',
    wh: '512 Wh',
    watts: '800 W',
    solar: '200 W',
    weight: '6.5 kg',
    use: 'Internet, laptop y focos.',
  },
  {
    model: 'MG+13-1800LI',
    wh: '1,024 Wh',
    watts: '1,800 W',
    solar: '500 W',
    weight: '11.6 kg',
    use: 'Refri, tele e internet.',
  },
  {
    model: 'MG+13-2400IL',
    wh: '2,048 Wh',
    watts: '2,400 W',
    solar: '1,200 W',
    weight: '21.6 kg',
    use: 'Lo básico de la casa. IP54.',
  },
  {
    model: 'MG+13-3600IL',
    wh: '3,840 Wh',
    watts: '3,600 W',
    solar: '2,000 W',
    weight: '42 kg',
    use: 'Casa grande o negocio. Ampliable.',
  },
]

const versus = [
  { power: 'MG+13-800LI', eco: 'RIVER 2 Max', edge: '800 W contra 500 W: 60 % más potencia con la misma batería. Más de 3,500 ciclos contra 3,000.' },
  { power: 'MG+13-1800LI', eco: 'DELTA 3 Classic', edge: 'USB-C de 140 W, salidas de 12 V que EcoFlow no trae y más de 4,000 ciclos.' },
  { power: 'MG+13-2400IL', eco: 'DELTA 3 Max', edge: 'Hasta 1,200 W de entrada solar contra 500 W, dos USB-C de 140 W y protección IP54.' },
  { power: 'MG+13-3600IL', eco: 'DELTA PRO', edge: '240 Wh más de batería, 2,000 W solares contra 1,600 W y transferencia UPS menor a 10 ms contra 20 ms.' },
]

const features = [
  { icon: Timer, title: 'Función UPS', text: 'Entra sola en menos de 10 ms.' },
  { icon: Sun, title: 'Carga solar', text: 'Se recarga con paneles.' },
  { icon: ShieldCheck, title: 'LiFePO4', text: 'Más de 3,500 ciclos.' },
  { icon: Zap, title: 'Senoidal pura', text: 'Segura para refri y CPAP.' },
]

export default function EstacionesPage() {
  return (
    <div className="min-h-screen bg-white text-navy">
      <SiteHeader />
      <main>
        <LandingHero
          icon={BatteryCharging}
          eyebrow="EcoPower · Estaciones de energía"
          title="Se va la luz."
          highlight="Tú sigues."
          lead="Baterías portátiles de 512 a 3,840 Wh. Tu refri, ventiladores e internet siguen prendidos, sin ruido ni instalación."
          bullets={['Entra sola en menos de 10 ms', 'Se recarga con luz o paneles', 'Batería LiFePO4']}
          photo="Foto: EcoPower Power-All junto al refri"
          aside={
            <CalculatorCard eyebrow="Calculadora" title="¿Cuántas horas me aguanta?">
              <PowerStationCalculator />
            </CalculatorCard>
          }
        />


        <section className="border-b border-line bg-white py-10">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <SpecStrip
              items={[
                { value: '<10 ms', detail: 'Entra sola cuando se va la luz' },
                { value: 'LiFePO4', detail: 'Más de 3,500 ciclos de carga' },
                { value: 'Solar', detail: 'Se recarga con panel o enchufe' },
                { value: 'Sin obra', detail: 'Contactos normales de 120 V' },
              ]}
            />
          </div>
        </section>

        <Section>
          <SectionHeading eyebrow="Ejemplo · Pruébalo" title="Tu casa cuando se va la luz." />
          <HouseBackupScene />
        </Section>

        <Section tone="muted">
          <SectionHeading eyebrow="¿Te suena?" title="Para cuando la luz tarda en volver." />
          <SituationGrid items={stationSituations} />
        </Section>

        <ProofBar testimonial={{ quote: 'Con el último apagón el refri y el internet siguieron como si nada. Los niños ni se dieron cuenta.', author: 'Nombre del cliente · Casa en Mérida' }} />

        <Section>
          <SectionHeading eyebrow="Modelos" title="Cuatro tamaños." />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {lineup.map((item) => (
              <article key={item.model} className="flex flex-col rounded-[3px] border border-line bg-white p-6 shadow-sm">
                <PhotoPlaceholder label={`Foto ${item.model}`} className="aspect-[4/3]" />
                <p className="mt-5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-steel">Power-All</p>
                <h3 className="font-display mt-1 text-xl font-extrabold">{item.model}</h3>
                <p className="mt-3 text-sm leading-6 text-steel">{item.use}</p>
                <dl className="mt-auto grid grid-cols-2 gap-x-3 gap-y-2 border-t border-line pt-5 text-sm">
                  {[
                    ['Batería', item.wh],
                    ['Potencia', item.watts],
                    ['Solar', item.solar],
                    ['Peso', item.weight],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <dt className="text-xs text-steel">{label}</dt>
                      <dd className="font-display font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <Link
                  href={`/tienda/estacion-${item.model.replace('+', '').toLowerCase()}`}
                  className="font-display mt-5 inline-flex h-11 items-center justify-between rounded-[2px] bg-navy px-4 text-sm font-extrabold text-white transition hover:bg-brand-ink"
                >
                  Comprar
                  <span>{hasPrice(itemBySlug[`estacion-${item.model.replace('+', '').toLowerCase()}`]) ? formatPrice(itemBySlug[`estacion-${item.model.replace('+', '').toLowerCase()}`].price) : 'Ver precio'}</span>
                </Link>
              </article>
            ))}
          </div>
        </Section>

        <Section tone="dark">
          <SectionHeading eyebrow="Frente a EcoFlow" title="Mismo uso, más equipo." tone="dark" />
          <div className="mt-12 overflow-x-auto rounded-[3px] border border-white/10">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-white/[0.04] font-mono text-xs uppercase tracking-[0.14em] text-white/50">
                <tr>
                  <th className="px-6 py-4">Power-All</th>
                  <th className="px-6 py-4">EcoFlow</th>
                  <th className="px-6 py-4">Ventaja Power-All</th>
                </tr>
              </thead>
              <tbody>
                {versus.map((row) => (
                  <tr key={row.power} className="border-t border-white/10">
                    <td className="font-display px-6 py-4 font-extrabold text-brand-soft">{row.power}</td>
                    <td className="px-6 py-4 text-white/60">{row.eco}</td>
                    <td className="px-6 py-4 leading-6 text-white/80">{row.edge}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        <Section>
          <SectionHeading eyebrow="Qué incluye" title="Más que una batería." />
          <FeatureGrid items={features} columns={4} />
        </Section>

        <Section tone="dark">
          <SectionHeading eyebrow="Cómo comprar" title="De la calculadora a tu casa." tone="dark" />
          <Steps
            items={[
              { title: 'Calcula', text: 'Qué y cuántas horas.' },
              { title: 'Confirmamos', text: 'Modelo y precio por WhatsApp.' },
              { title: 'Entrega', text: 'Cargada, en Mérida.' },
              { title: 'Crece', text: 'Agrega paneles o baterías.' },
            ]}
          />
        </Section>

        <PhotoGallery title="En casa, en el negocio, en la playa." photos={['Estación de energía junto al refrigerador durante un apagón', 'Estación con paneles solares portátiles', 'Estación alimentando la caja de un comercio']} />

        <DatasheetDownload
          product="estaciones"
          documents={['Ficha técnica PA MG+13-800LI', 'Ficha técnica PA MG+13-1800LI', 'Ficha técnica PA MG+13-2400IL', 'Ficha técnica PA MG+13-3600IL', 'Comparativo Power-All vs EcoFlow']}
        />

        <QuoteSection
          product="estaciones"
          origin="Landing estaciones de energía - formulario"
          title="Cotiza tu estación."
          text="Mándanos tu cálculo o lo que quieres conectar. Te respondemos con modelo y precio."
        />
      </main>
      <SiteFooter />
    </div>
  )
}
