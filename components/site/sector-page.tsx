import Link from 'next/link'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { DistributorBadge, Eyebrow, QuoteSection, Section, SectionHeading, SituationGrid, SpecStrip, Steps } from '@/components/site/landing'
import { SiteFooter } from '@/components/site/site-footer'
import { SiteHeader } from '@/components/site/site-header'
import { whatsappLink } from '@/lib/contact'
import { productById } from '@/lib/products'
import type { Sector } from '@/lib/sectors'

/** One page per sector, same structure as the flyers: headline, what we protect, real situations, the products and the tool. */
export function SectorPage({ sector }: { sector: Sector }) {
  const productIds = [...new Set(sector.situations.map((situation) => situation.product))]

  return (
    <div className="min-h-screen bg-white text-ink">
      <SiteHeader />
      <main>
        <section className="relative overflow-hidden grid-dark text-white">
          <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 md:px-8 md:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
            <div>
              <DistributorBadge />
              <div className="mt-8">
                <Eyebrow tone="dark">{sector.eyebrow}</Eyebrow>
              </div>
              <h1 className="mt-5 font-display text-[3rem] font-black leading-[0.94] tracking-[-0.015em] font-condensed md:text-7xl lg:text-[5rem]">
                {sector.title} <span className="text-brand-soft">{sector.highlight}</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-haze md:text-lg md:leading-8">{sector.lead}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href={sector.tool.href} className="inline-flex h-12 items-center justify-center gap-2 rounded-[2px] bg-white px-6 font-display font-bold text-navy transition hover:bg-brand-100">
                  {sector.tool.label} <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={whatsappLink(`Hola, vi las soluciones para ${sector.name.toLowerCase()} en fireflyvolts.com y quiero una cotización.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-[2px] border border-white/25 px-6 font-display font-bold text-white transition hover:bg-white/10"
                >
                  <MessageCircle className="h-4 w-4" /> Hablar por WhatsApp
                </a>
              </div>
            </div>

            <div className="rounded-[3px] border border-white/10 bg-white p-5 text-ink shadow-[0_40px_90px_-40px_rgba(0,0,0,0.75)] md:p-7">
              <div className="flex items-center justify-between gap-3 border-b border-line pb-4">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-brand-ink">Qué protegemos</p>
                <span className="block h-2 w-2 bg-brand" />
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {sector.protects.map((item) => (
                  <div key={item.title} className="rounded-[2px] border border-line bg-cloud p-4">
                    <item.icon className="h-7 w-7 text-brand-ink" strokeWidth={1.75} />
                    <p className="mt-3 font-display text-lg font-bold text-navy">{item.title}</p>
                    <p className="mt-1 text-sm leading-6 text-steel">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-line bg-white py-10">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <SpecStrip items={sector.specs} />
            {sector.specs.some((spec) => spec.label === 'Desde') && (
              <p className="mt-4 font-mono text-[11px] text-steel">Precios de referencia en pesos, sujetos a cambio. Te confirmamos el precio final con tu cotización.</p>
            )}
          </div>
        </section>

        <Section tone="muted">
          <SectionHeading eyebrow="Situaciones" title="¿Te ha pasado algo de esto?" text="Situaciones reales de Mérida, por qué pasan y qué las resuelve." />
          <SituationGrid items={sector.situations} />
        </Section>

        <Section>
          <SectionHeading eyebrow="Soluciones" title={`Lo que usamos en ${sector.short.toLowerCase()}.`} />
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {productIds.map((id) => {
              const product = productById[id]
              return (
                <Link key={id} href={product.href ?? '/'} className="group flex flex-col rounded-[2px] border border-line bg-white transition hover:border-brand">
                  <div className="flex-1 px-6 py-6">
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-brand-ink">{product.eyebrow}</p>
                    <h3 className="mt-3 font-display text-2xl font-extrabold leading-tight text-navy">{product.short}</h3>
                    <p className="mt-2 leading-7 text-steel">{product.description}</p>
                  </div>
                  <span className="flex items-center justify-between border-t border-line px-6 py-4 font-display font-bold text-brand-ink">
                    {product.tool} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                </Link>
              )
            })}
          </div>
        </Section>

        <Section tone="dark">
          <SectionHeading eyebrow="Cómo trabajamos" title="Del diagnóstico a la póliza." tone="dark" />
          <Steps
            items={[
              { title: 'Diagnóstico', text: 'Revisamos qué equipos proteges, cuánto consumen y cómo está tu instalación. Sin costo.' },
              { title: 'Propuesta', text: 'Equipo Power-All dimensionado a tu carga, con el respaldo y la protección que necesitas.' },
              { title: 'Instalación', text: 'Instalamos, probamos y te enseñamos cómo funciona.' },
              { title: 'Soporte local', text: 'Garantía de fábrica, mantenimiento y revisión de baterías aquí en Mérida.' },
            ]}
          />
        </Section>

        <QuoteSection
          product={sector.defaultProduct}
          origin={`Sector ${sector.short} - formulario de cotización`}
          title="Cuéntanos qué necesitas."
          text="Déjanos tus datos y te contactamos por WhatsApp en menos de 24 horas hábiles con una propuesta clara."
        />
      </main>
      <SiteFooter />
    </div>
  )
}
