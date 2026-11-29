import type { Metadata } from 'next'
import { BatteryCharging, Hospital, PlugZap, ServerCog, ShieldCheck, Smartphone, Store, Zap } from 'lucide-react'
import { UpsQuiz } from '@/components/calculators/ups-quiz'
import { DatasheetDownload } from '@/components/site/datasheet-download'
import { PhotoGallery, ProofBar } from '@/components/site/placeholders'
import { SiteFooter } from '@/components/site/site-footer'
import { SiteHeader } from '@/components/site/site-header'
import { CalculatorCard, FeatureGrid, LandingHero, QuoteSection, Section, SectionHeading, SituationGrid, SpecStrip, Steps } from '@/components/site/landing'
import { sectors } from '@/lib/sectors'

export const metadata: Metadata = {
  title: 'UPS y No-break en Mérida: ¿cuál necesito? | Firefly Volts',
  description:
    'Responde 5 preguntas y te decimos qué UPS necesitas: interactivo o de doble conversión, de qué tamaño y con cuánto respaldo. Equipos Power-All instalados en Mérida.',
  alternates: { canonical: '/ups' },
}

const types = [
  {
    icon: Zap,
    tag: '650 VA – 3 kVA',
    title: 'Interactivo',
    text: 'Para la caja, las compus y el módem. Regula el voltaje y, cuando se va la luz, entra en milisegundos. Te da minutos para guardar y apagar. El más económico.',
  },
  {
    icon: ShieldCheck,
    tag: '1 – 10 kVA',
    title: 'Doble conversión',
    text: 'Para equipo médico, servidores y refrigeradores. El equipo trabaja siempre desde la batería, así que el corte no existe para él (0 ms). La máxima protección.',
  },
  {
    icon: BatteryCharging,
    tag: 'Horas de respaldo',
    title: 'Con gabinete de baterías',
    text: 'Cuando necesitas aguantar una hora o más: al UPS de doble conversión se le suman bancos de baterías externos. Sin planta de emergencia.',
  },
]

const applications = [
  { icon: Hospital, title: 'Consultorios y clínicas', text: 'Ultrasonidos, monitores, rayos X dental, refris de vacunas y expediente electrónico.' },
  { icon: Store, title: 'Comercios y restaurantes', text: 'Caja, terminal, impresora de tickets, cámaras y red para no dejar de cobrar.' },
  { icon: ServerCog, title: 'Oficinas y sites', text: 'Servidores, conmutador y red con apagado ordenado y monitoreo remoto.' },
  { icon: Smartphone, title: 'Aviso al celular', text: 'Tarjeta de monitoreo opcional que te avisa cuando el UPS está trabajando con baterías.' },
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
          lead="¿No sabes qué UPS necesitas? Casi nadie lo sabe. Contesta 5 preguntas con palabras normales y te decimos el tipo, el tamaño y cuánto respaldo te da, con un caso parecido al tuyo."
          bullets={['Sin tecnicismos: preguntas de tu día a día', 'Te decimos por qué ese UPS y no otro', 'Instalación, puesta en marcha y garantía Power-All']}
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
                { value: '650 VA–10 kVA', detail: 'Del módem al consultorio completo' },
                { value: '120 / 220 V', detail: 'Monofásico y bifásico' },
                { value: '2 años', detail: 'Garantía Power-All' },
              ]}
            />
          </div>
        </section>

        <Section tone="muted">
          <SectionHeading eyebrow="En palabras simples" title="No todos los UPS protegen igual." text="La diferencia está en qué tanto aguantan tus equipos un parpadeo de luz y cuánto tiempo necesitas seguir trabajando." />
          <FeatureGrid items={types} />
        </Section>

        <Section>
          <SectionHeading eyebrow="Situaciones" title="¿Te ha pasado algo de esto?" text="Situaciones que vemos cada semana en Mérida y el UPS que las resuelve." />
          <SituationGrid items={upsSituations} />
        </Section>

        <ProofBar testimonial={{ quote: 'La planta podía caerse, pero el refrigerador de vacunas no. Desde que tenemos el UPS ni nos enteramos de los apagones.', author: 'Nombre del cliente · Clínica en Mérida' }} />

        <Section tone="dark">
          <SectionHeading eyebrow="Cómo trabajamos" title="Del levantamiento a la póliza." tone="dark" />
          <Steps
            items={[
              { title: 'Levantamiento', text: 'Revisamos qué equipos proteges, su consumo y el voltaje de tu instalación.' },
              { title: 'Propuesta', text: 'UPS, baterías y supresor dimensionados, con el tiempo de respaldo que necesitas.' },
              { title: 'Instalación', text: 'Puesta en marcha, pruebas de transferencia y capacitación a tu personal.' },
              { title: 'Mantenimiento', text: 'Visitas preventivas y revisión de baterías para que el respaldo esté ahí cuando lo necesites.' },
            ]}
          />
        </Section>

        <Section>
          <SectionHeading eyebrow="Aplicaciones" title="Donde un segundo sin luz cuesta." />
          <FeatureGrid items={applications} columns={4} />
        </Section>

        <PhotoGallery title="UPS instalados, no en catálogo." photos={['UPS en línea instalado en el site de una clínica', 'Gabinete de baterías para respaldo extendido', 'Técnico haciendo la puesta en marcha']} />

        <DatasheetDownload product="ups" documents={['Ficha técnica UPS interactivo serie MG+15 (650 VA–3 kVA)', 'Ficha técnica UPS en línea serie KR+19 (1–10 kVA)', 'Ficha técnica UPS bifásico serie FRUK19 (1–10 kVA)']} />

        <QuoteSection
          product="ups"
          origin="Landing UPS - formulario de cotización"
          title="Cotiza tu UPS."
          text="Mándanos tu resultado del cuestionario o la lista de equipos. Te respondemos con modelo, tiempo de respaldo, instalación y garantía."
        />
      </main>
      <SiteFooter />
    </div>
  )
}
