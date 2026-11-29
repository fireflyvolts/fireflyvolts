import type { Metadata } from 'next'
import { Gauge, ShieldAlert, ShieldCheck, Timer } from 'lucide-react'
import { RegulatorCalculator } from '@/components/calculators/regulator-calculator'
import { DatasheetDownload } from '@/components/site/datasheet-download'
import { PhotoGallery, ProofBar } from '@/components/site/placeholders'
import { SiteFooter } from '@/components/site/site-footer'
import { SiteHeader } from '@/components/site/site-header'
import { CalculatorCard, FeatureGrid, LandingHero, PhotoCards, QuoteSection, Section, SectionHeading, SituationGrid, SpecStrip, Steps } from '@/components/site/landing'
import { VoltageScene } from '@/components/site/scenes'
import { sectors } from '@/lib/sectors'

/** Every situation across the sectors that a regulator solves. */
const regulatorSituations = sectors.flatMap((sector) => sector.situations.filter((situation) => situation.product === 'reguladores')).slice(0, 4)

export const metadata: Metadata = {
  title: 'Reguladores de voltaje y supresores de picos en Mérida | Firefly Volts',
  description:
    'Protege tus minisplits, bombas y equipos de las variaciones de voltaje. Calcula el regulador que necesitas según tus aires y recibe tu cotización.',
  alternates: { canonical: '/reguladores' },
}

const lines = [
  { photo: 'Foto: regulador servo SMS', tag: '1–15 kVA', title: 'Residencial', text: 'Casas con uno o varios aires.' },
  { photo: 'Foto: regulador comercial CMS', tag: '10–30 kVA', title: 'Comercial', text: 'Restaurantes, consultorios y tiendas.' },
  { photo: 'Foto: estabilizador industrial ISC', tag: '30–350 kVA', title: 'Industrial', text: 'Toda una planta o un hotel.' },
]

const protection = [
  { icon: Gauge, title: 'Regulador', text: 'Corrige bajones y altos.' },
  { icon: ShieldAlert, title: 'Supresor de picos', text: 'Frena rayos y golpes de luz.' },
  { icon: Timer, title: 'Retardo de arranque', text: 'Cuida el compresor al volver la luz.' },
  { icon: ShieldCheck, title: 'Póliza', text: 'Visitas preventivas.' },
]

export default function ReguladoresPage() {
  return (
    <div className="min-h-screen bg-white text-navy">
      <SiteHeader />
      <main>
        <LandingHero
          icon={Gauge}
          eyebrow="Protección · Reguladores y supresores"
          title="Que no se te queme el"
          highlight="aire."
          lead="Dinos cuántos aires tienes y te decimos qué regulador necesitas. Lo instalamos nosotros."
          bullets={['A la medida de tus aires', 'Casa, comercio e industria', 'Instalación y póliza']}
          photo="Foto: regulador Power-All instalado junto al tablero"
          aside={
            <CalculatorCard eyebrow="Calculadora · por número de aires" title="¿Qué regulador necesito?">
              <RegulatorCalculator />
            </CalculatorCard>
          }
        />

        <section className="border-b border-line bg-white py-10">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <SpecStrip
              items={[
                { label: 'Desde', value: '$4,499', detail: 'Regulador para aires, instalado' },
                { label: 'Desde', value: '$2,499', detail: 'Regulador para refri y tele' },
                { value: '1–25 kVA', detail: 'De un aire a toda la casa' },
                { value: '2 años', detail: 'Garantía Power-All' },
              ]}
            />
          </div>
        </section>

        <Section>
          <SectionHeading eyebrow="Ejemplo · Pruébalo" title="Tu casa cuando baja el voltaje." />
          <VoltageScene place="home" />
        </Section>

        <Section tone="muted">
          <SectionHeading eyebrow="¿Te suena?" title="¿Te ha pasado algo de esto?" />
          <SituationGrid items={regulatorSituations} />
        </Section>

        <ProofBar testimonial={{ quote: 'Antes cambiábamos una tarjeta de minisplit cada verano. Con el regulador llevamos dos temporadas sin una sola falla.', author: 'Nombre del cliente · Residencia en Mérida' }} />

        <Section>
          <SectionHeading eyebrow="Protección completa" title="Regulador + supresor." />
          <FeatureGrid items={protection} columns={4} />
        </Section>

        <Section tone="dark">
          <SectionHeading eyebrow="Líneas" title="Del departamento a la planta." tone="dark" />
          <PhotoCards items={lines} tone="dark" />
        </Section>

        <Section>
          <SectionHeading eyebrow="Cómo trabajamos" title="Medimos, proponemos, instalamos." />
          <Steps
            tone="light"
            items={[
              { title: 'Revisión', text: 'Aires, equipos y voltaje.' },
              { title: 'Propuesta', text: 'Regulador + supresor.' },
              { title: 'Instalación', text: 'En tu tablero, con bypass.' },
              { title: 'Póliza', text: 'Visitas preventivas.' },
            ]}
          />
        </Section>

        <PhotoGallery title="Reguladores trabajando en Mérida." photos={['Regulador servo instalado junto al tablero de una casa', 'Minisplits protegidos en azotea', 'Regulador trifásico comercial con display']} />

        <DatasheetDownload product="reguladores" documents={['Ficha técnica reguladores servo SMS (1–15 kVA)', 'Ficha técnica reguladores comerciales CMS (10–30 kVA)', 'Ficha técnica supresores de picos']} />

        <QuoteSection
          product="reguladores"
          origin="Landing reguladores - formulario de cotización"
          title="Protege tus equipos hoy."
          text="Mándanos tu cálculo o cuántos aires tienes. Te respondemos con modelo y precio."
        />
      </main>
      <SiteFooter />
    </div>
  )
}
