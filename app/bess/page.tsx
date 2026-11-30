import Link from 'next/link'
import { ArrowRight, BatteryCharging, BookOpen, Building2, Factory, Hospital, Hotel, Store, Snowflake } from 'lucide-react'
import { DatasheetDownload } from '@/components/site/datasheet-download'
import { CalculatorCard, Eyebrow, FeatureGrid, LandingHero, Section, SectionHeading, SituationGrid, SpecStrip, Steps } from '@/components/site/landing'
import { PhotoGallery, ProofBar } from '@/components/site/placeholders'
import { PeakShavingScene } from '@/components/site/scenes'
import { SiteFooter } from '@/components/site/site-footer'
import { SiteHeader } from '@/components/site/site-header'
import { sectorById } from '@/lib/sectors'
import { BessLeadForm } from './bess-lead-form'

/**
 * Landing the paid ads point at (and where ad clicks on the home page are redirected).
 * The two forms keep the exact HubSpot payload and conversion hand-off the ads were built on.
 */

const segments = [
  { icon: Hotel, title: 'Hoteles' },
  { icon: Hospital, title: 'Hospitales y clínicas' },
  { icon: Building2, title: 'Plazas comerciales' },
  { icon: Factory, title: 'Industria ligera' },
  { icon: Snowflake, title: 'Bodegas y refrigeración' },
  { icon: Store, title: 'Comercios con alta demanda' },
]

const exampleCase = [
  { label: 'Recibo mensual', value: '$585,890', tone: 'text-navy' },
  { label: 'Cargo por capacidad', value: '$116,434', tone: 'text-fault' },
  { label: 'Ahorro modelado al mes', value: '$74,980', tone: 'text-brand-ink' },
]

export default function BessPage() {
  return (
    <div className="min-h-screen bg-white text-ink">
      <SiteHeader />
      <main>
        <LandingHero
          icon={BatteryCharging}
          eyebrow="Almacenamiento · BESS · Peak shaving"
          title="Recorta tus picos de"
          highlight="demanda."
          lead="Un BESS guarda energía y la usa en tu pico. La CFE registra menos demanda y tu recibo baja."
          bullets={['Dimensionado con tu recibo', 'Compra o arrendamiento', 'Atención local en Yucatán']}
          photo="Foto: BESS PowerVault instalado"
          aside={
            <CalculatorCard id="diagnostico" eyebrow="Primer diagnóstico · sin costo" title="¿Cuánto podrías recortar?">
              <BessLeadForm theme="light" />
            </CalculatorCard>
          }
        />

        <section className="border-b border-line bg-white py-10">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <SpecStrip
              items={[
                { value: '100–160 kWh', detail: 'PowerVault todo en uno' },
                { value: 'Hasta 3.6 MVA', detail: 'BESS modular' },
                { value: 'IP54', detail: 'Gabinete para exterior' },
                { value: 'Sin costo', detail: 'Diagnóstico con tu recibo' },
              ]}
            />
          </div>
        </section>

        <Section id="peak-shaving">
          <SectionHeading eyebrow="Ejemplo · Pruébalo" title="Recortamos el pico que te cobra la CFE." />
          <PeakShavingScene />
          <Link
            href="/que-es-peak-shaving"
            className="group mt-6 flex items-center justify-between gap-4 rounded-[2px] border border-line bg-cloud px-5 py-4 transition hover:border-brand"
          >
            <span className="flex items-center gap-3 font-display font-bold text-navy">
              <BookOpen className="h-5 w-5 text-brand-ink" /> ¿Qué es el peak shaving?
            </span>
            <span className="flex items-center gap-2 font-display font-bold text-brand-ink">
              Aprende más <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </span>
          </Link>
        </Section>

        <Section tone="muted">
          <SectionHeading eyebrow="¿Te suena?" title="¿Te ha pasado algo de esto?" />
          <SituationGrid items={sectorById.empresas.situations} />
        </Section>

        <ProofBar testimonial={{ quote: 'El análisis del recibo nos mostró cuánto pagábamos solo por el pico. El BESS se está pagando con ese ahorro.', author: 'Nombre del cliente · Hotel en la Riviera Maya' }} />

        <Section id="caso">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHeading eyebrow="Del recibo al ahorro" title="El ahorro está en el cargo por capacidad." />
            <span className="w-fit border border-line px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-steel">Ejemplo ilustrativo · GDMTH</span>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {exampleCase.map((item) => (
              <div key={item.label} className="border-t-2 border-navy pt-4">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-steel">{item.label}</p>
                <p className={`mt-1 font-display text-5xl font-black leading-none font-condensed md:text-6xl ${item.tone}`}>{item.value}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-4 rounded-[2px] bg-navy p-6 text-white md:flex-row md:items-center md:justify-between">
            <p className="font-display text-xl font-bold leading-snug md:text-2xl">Sale de tu tarifa y tu curva real, no de una promesa.</p>
            <a href="#diagnostico" className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-[2px] bg-white px-6 font-display font-bold text-navy transition hover:bg-brand-100">
              Quiero revisar mi caso <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <p className="mt-3 text-xs leading-5 text-steel">Cifras de ejemplo. El ahorro, la inversión y el plazo dependen de cada operación y se validan antes de contratar.</p>
        </Section>

        <Section tone="dark" id="modelo">
          <SectionHeading eyebrow="Nuestro modelo" title="No vendemos una caja." tone="dark" text="Si los números no dan, te lo decimos." />
          <Steps
            items={[
              { title: 'Leemos tu recibo', text: 'Tarifa y demanda máxima.' },
              { title: 'Dimensionamos', text: 'Para tu curva real.' },
              { title: 'Estructuramos', text: 'Compra o arrendamiento.' },
              { title: 'Medimos', text: 'Contra tu consumo real.' },
            ]}
          />
        </Section>

        <Section>
          <SectionHeading eyebrow="Para quién es" title="Negocios que no pueden parar." />
          <FeatureGrid items={segments} columns={3} />
        </Section>

        <PhotoGallery title="BESS en operación." photos={['Gabinete BESS All-in-One instalado en exterior', 'Pantalla de monitoreo con el pico recortado', 'Conexión del BESS al tablero general']} />

        <DatasheetDownload product="bess" documents={['Ficha técnica BESS All-in-One (100–160 kWh)', 'Ficha técnica BESS industrial modular (100 kVA–3.6 MVA)', 'Guía: cómo leer tu recibo de CFE']} />

        <section id="cotizar" className="relative scroll-mt-28 overflow-hidden grid-dark py-16 text-white md:py-24">
          <div className="relative mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-2 lg:items-center">
            <div>
              <Eyebrow tone="dark">El primer paso no cuesta</Eyebrow>
              <h2 className="mt-4 font-display text-4xl font-black leading-[0.98] font-condensed md:text-6xl">Agenda tu diagnóstico.</h2>
              <p className="mt-6 max-w-xl text-lg leading-8 text-haze">Con tu recibo te decimos si un BESS te conviene.</p>
            </div>
            <div className="rounded-[3px] border border-white/15 bg-white/[0.04] p-6 md:p-8">
              <BessLeadForm />
            </div>
          </div>
        </section>
      </main>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 p-3 backdrop-blur lg:hidden">
        <a href="#diagnostico" className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[2px] bg-navy font-display font-bold text-white">
          Analizar mi recibo sin costo <ArrowRight className="h-4 w-4" />
        </a>
      </div>

      <div className="pb-20 lg:pb-0">
        <SiteFooter />
      </div>
    </div>
  )
}
