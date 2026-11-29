import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, MessageCircle, ShoppingCart } from 'lucide-react'
import { ProblemPicker } from '@/components/home/problem-picker'
import { DistributorBadge, Eyebrow, QuoteSection, Section, SectionHeading, SituationGrid, SpecStrip, Steps } from '@/components/site/landing'
import { SiteFooter } from '@/components/site/site-footer'
import { SiteHeader } from '@/components/site/site-header'
import { whatsappLink } from '@/lib/contact'
import { mainProducts, moreProducts } from '@/lib/products'
import { sectors } from '@/lib/sectors'

export const metadata: Metadata = {
  title: 'Firefly Volts | Respaldo y protección eléctrica en Mérida',
  description:
    'UPS, reguladores, estaciones de energía EcoPower y baterías BESS de Power-All, instalados en Mérida. Encuentra tu solución en 1 minuto y cotiza.',
  alternates: { canonical: '/' },
}

/** One recognizable situation per sector, as a teaser of the sector pages. */
const featuredSituations = sectors.map((sector) => sector.situations[0])

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-ink">
      <SiteHeader />
      <main>
        <section className="relative overflow-hidden grid-dark text-white">
          <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 md:px-8 md:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            <div>
              <DistributorBadge />
              <div className="mt-8">
                <Eyebrow tone="dark">Mérida · Yucatán · Península</Eyebrow>
              </div>
              <h1 className="mt-5 font-display text-[3.2rem] font-black leading-[0.92] tracking-[-0.015em] font-condensed md:text-7xl lg:text-[5.6rem]">
                Energía que <span className="text-brand-soft">no se cae.</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-haze md:text-lg md:leading-8">
                Respaldo, protección y ahorro eléctrico con equipo Power-All para consultorios, casas, comercios e industria. Te decimos qué necesitas en un minuto,
                con ejemplos de tu día a día.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="#que-te-pasa" className="inline-flex h-12 items-center justify-center gap-2 rounded-[2px] bg-white px-6 font-display font-bold text-navy transition hover:bg-brand-100">
                  Encontrar mi solución <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={whatsappLink('Hola, vengo de fireflyvolts.com y quiero una cotización.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-[2px] border border-white/25 px-6 font-display font-bold text-white transition hover:bg-white/10"
                >
                  <MessageCircle className="h-4 w-4" /> Hablar por WhatsApp
                </a>
              </div>
            </div>
            <ProblemPicker />
          </div>
        </section>

        <section className="border-b border-line bg-white py-10">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <SpecStrip
              items={[
                { value: 'Power-All', detail: 'Distribuidor autorizado en la península' },
                { value: '0 ms', detail: 'UPS de doble conversión para equipo crítico' },
                { value: '1–25 kVA', detail: 'Reguladores para minisplits y tableros' },
                { value: 'Sin costo', detail: 'Diagnóstico en tu casa, negocio o planta' },
              ]}
            />
          </div>
        </section>

        <Section id="soluciones">
          <SectionHeading
            eyebrow="Productos"
            title="Cuatro soluciones. Una sola llamada."
            text="Cada una con su herramienta para que sepas qué necesitas y cuánto cuesta antes de hablar con un vendedor."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {mainProducts.map((product) => (
              <article key={product.id} className="flex flex-col rounded-[2px] border border-line bg-white">
                <div className="flex items-center justify-between border-b border-line px-6 py-4">
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-brand-ink">{product.eyebrow}</p>
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-steel">{product.audience.join(' · ')}</p>
                </div>
                <div className="flex-1 px-6 py-6">
                  <h3 className="font-display text-3xl font-extrabold leading-tight text-navy font-semicondensed">{product.short}</h3>
                  <p className="mt-1 font-display text-xl font-bold text-brand-ink">{product.headline}</p>
                  <p className="mt-3 leading-7 text-steel">{product.description}</p>
                </div>
                <div className="grid border-t border-line sm:grid-cols-2">
                  <Link href={product.href ?? '/'} className="group flex items-center justify-between gap-2 px-6 py-4 font-display font-bold text-navy transition hover:bg-cloud">
                    Ver solución <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </Link>
                  <Link
                    href={`${product.href ?? '/'}${product.id === 'ups' ? '#cuestionario' : product.id === 'bess' ? '' : '#calculadora'}`}
                    className="group flex items-center justify-between gap-2 border-t border-line bg-navy px-6 py-4 font-display font-bold text-white transition hover:bg-brand-ink sm:border-l sm:border-t-0"
                  >
                    {product.tool} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3 text-sm">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-steel">Más soluciones:</span>
            {moreProducts.map((product) => (
              <Link key={product.id} href={product.href ?? '/'} className="rounded-[2px] border border-line px-3 py-2 font-semibold text-navy transition hover:border-brand hover:bg-brand-50">
                {product.short}
              </Link>
            ))}
          </div>
        </Section>

        <Section tone="muted" id="sectores">
          <SectionHeading eyebrow="Sectores" title="Hecho para tu tipo de lugar." text="Lo que se protege en un consultorio no es lo mismo que en una casa o en una planta. Elige el tuyo." />
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {sectors.map((sector) => (
              <Link key={sector.id} href={sector.href} className="group flex flex-col rounded-[2px] border border-line bg-white transition hover:border-brand">
                <div className="grid-dark px-5 py-6 text-white">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-soft">{sector.short}</p>
                  <p className="mt-3 font-display text-2xl font-black leading-[1] font-condensed">
                    {sector.title} <span className="text-brand-soft">{sector.highlight}</span>
                  </p>
                </div>
                <p className="flex-1 px-5 py-4 text-sm leading-6 text-steel">{sector.tagline}</p>
                <span className="flex items-center justify-between border-t border-line px-5 py-3 font-display font-bold text-brand-ink">
                  Ver {sector.short.toLowerCase()} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </Section>

        <Section id="situaciones">
          <SectionHeading eyebrow="¿Te suena?" title="Lo que nos cuentan cada semana." text="Situaciones reales de Mérida, por qué pasan y qué las resuelve." />
          <SituationGrid items={featuredSituations} />
        </Section>

        <Section tone="dark" id="como-trabajamos">
          <SectionHeading eyebrow="Cómo trabajamos" title="Del diagnóstico a la póliza." tone="dark" text="Somos distribuidor autorizado de Power-All en la península: equipo de fábrica, instalación local y soporte cuando lo necesitas." />
          <Steps
            items={[
              { title: 'Diagnóstico', text: 'Revisamos qué equipos proteges, cuánto consumen y cómo está tu instalación. Sin costo.' },
              { title: 'Propuesta', text: 'Equipo Power-All dimensionado a tu carga, con el tiempo de respaldo y la protección que necesitas.' },
              { title: 'Instalación', text: 'Instalamos, probamos la transferencia y le enseñamos a tu equipo cómo funciona.' },
              { title: 'Soporte local', text: 'Garantía de fábrica, mantenimiento y revisión de baterías aquí en Mérida.' },
            ]}
          />
        </Section>

        <section className="border-b border-line bg-cloud py-12">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 md:flex-row md:items-center md:px-8">
            <div>
              <Eyebrow>Tienda</Eyebrow>
              <p className="mt-3 font-display text-3xl font-extrabold leading-tight text-navy font-semicondensed md:text-4xl">¿Ya sabes qué quieres? Compra directo.</p>
              <p className="mt-2 text-steel">UPS, reguladores, estaciones EcoPower, supresores y baterías de reemplazo.</p>
            </div>
            <Link href="/tienda" className="inline-flex h-12 shrink-0 items-center gap-2 rounded-[2px] bg-navy px-6 font-display font-bold text-white transition hover:bg-brand-ink">
              <ShoppingCart className="h-4 w-4" /> Ir a la tienda
            </Link>
          </div>
        </section>

        <QuoteSection
          origin="Home - formulario de cotización"
          title="Cuéntanos qué necesitas."
          text="Déjanos tus datos y te contactamos por WhatsApp en menos de 24 horas hábiles con una propuesta clara."
        />
      </main>
      <SiteFooter />
    </div>
  )
}
