import type { Metadata } from 'next'
import { PlugZap } from 'lucide-react'
import { UpsQuiz } from '@/components/calculators/ups-quiz'
import { DatasheetDownload } from '@/components/site/datasheet-download'
import { PhotoGallery, ProofBar } from '@/components/site/placeholders'
import { SiteFooter } from '@/components/site/site-footer'
import { SiteHeader } from '@/components/site/site-header'
import { CalculatorCard, LandingHero, PhotoCards, QuoteSection, Section, SectionHeading, SituationGrid, SpecStrip, Steps } from '@/components/site/landing'
import { ClinicBackupScene } from '@/components/site/scenes'
import { sectors } from '@/lib/sectors'

export const metadata: Metadata = {
  title: 'UPS y No-break en Mérida: ¿cuál necesito? | Firefly Volts',
  description:
    'Responde 5 preguntas y te decimos qué UPS necesitas: interactivo o de doble conversión, de qué tamaño y con cuánto respaldo. Equipos Power-All instalados en Mérida.',
  alternates: { canonical: '/ups' },
}

const types = [
  { photo: 'Foto: UPS interactivo MG+15', tag: '650 VA – 3 kVA', title: 'Interactivo', text: 'Caja, compus y módem. El más económico.' },
  { photo: 'Foto: UPS en línea KR+19', tag: '1 – 10 kVA', title: 'Doble conversión', text: 'Equipo médico y servidores. 0 ms de corte.' },
  { photo: 'Foto: gabinete de baterías externas', tag: 'Horas de respaldo', title: 'Con gabinete de baterías', text: 'Para aguantar una hora o más.' },
]

/** Every situation across the sectors that a UPS solves. */
const upsSituations = sectors.flatMap((sector) => sector.situations.filter((situation) => situation.product === 'ups')).slice(0, 4)

export default function UpsPage() {
  return (
    <div className="min-h-screen bg-white text-ink">
      <SiteHeader />
      <main>
        <LandingHero
          icon={PlugZap}
          eyebrow="Respaldo · UPS / No-break"
          title="Que un apagón no pare tu"
          highlight="operación."
          lead="Contesta 5 preguntas y te decimos qué UPS necesitas, de qué tamaño y cuánto te aguanta."
          bullets={['Sin tecnicismos', 'Te decimos por qué ese y no otro', 'Instalación y garantía Power-All']}
          photo="Foto: UPS Power-All instalado"
          aside={
            <CalculatorCard id="cuestionario" eyebrow="Cuestionario · 1 minuto" title="¿Qué UPS necesito?">
              <UpsQuiz />
            </CalculatorCard>
          }
        />

        <section className="border-b border-line bg-white py-10">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <SpecStrip
              items={[
                { value: '0 ms', detail: 'Transferencia en doble conversión' },
                { value: '650 VA–10 kVA', detail: 'Del módem al consultorio' },
                { value: '120 / 220 V', detail: 'Monofásico y bifásico' },
                { value: '2 años', detail: 'Garantía Power-All' },
              ]}
            />
          </div>
        </section>

        <Section>
          <SectionHeading eyebrow="Ejemplo · Pruébalo" title="Tu consultorio cuando se va la luz." />
          <ClinicBackupScene />
        </Section>

        <Section tone="muted">
          <SectionHeading eyebrow="Tipos de UPS" title="No todos protegen igual." />
          <PhotoCards items={types} />
        </Section>

        <Section>
          <SectionHeading eyebrow="¿Te suena?" title="¿Te ha pasado algo de esto?" />
          <SituationGrid items={upsSituations} />
        </Section>

        <ProofBar testimonial={{ quote: 'La planta podía caerse, pero el refrigerador de vacunas no. Desde que tenemos el UPS ni nos enteramos de los apagones.', author: 'Nombre del cliente · Clínica en Mérida' }} />

        <Section tone="dark">
          <SectionHeading eyebrow="Cómo trabajamos" title="Del levantamiento a la póliza." tone="dark" />
          <Steps
            items={[
              { title: 'Levantamiento', text: 'Equipos y voltaje.' },
              { title: 'Propuesta', text: 'UPS, baterías y supresor.' },
              { title: 'Instalación', text: 'Pruebas y capacitación.' },
              { title: 'Mantenimiento', text: 'Revisión de baterías.' },
            ]}
          />
        </Section>

        <PhotoGallery title="UPS instalados, no en catálogo." photos={['UPS en línea instalado en el site de una clínica', 'Gabinete de baterías para respaldo extendido', 'Técnico haciendo la puesta en marcha']} />

        <DatasheetDownload product="ups" documents={['Ficha técnica UPS interactivo serie MG+15 (650 VA–3 kVA)', 'Ficha técnica UPS en línea serie KR+19 (1–10 kVA)', 'Ficha técnica UPS bifásico serie FRUK19 (1–10 kVA)']} />

        <QuoteSection
          product="ups"
          origin="Landing UPS - formulario de cotización"
          title="Cotiza tu UPS."
          text="Mándanos tu resultado o tu lista de equipos. Te respondemos con modelo y precio."
        />
      </main>
      <SiteFooter />
    </div>
  )
}
