import type { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { DistributorBadge, Eyebrow, PhotoCards, QuoteSection, Section, SectionHeading, SituationGrid, SpecStrip, Steps, workSteps } from '@/components/site/landing'
import { PhotoGallery, PhotoPlaceholder } from '@/components/site/placeholders'
import { ClinicBackupScene, HouseBackupScene, VoltageScene } from '@/components/site/scenes'
import { SiteFooter } from '@/components/site/site-footer'
import { SiteHeader } from '@/components/site/site-header'
import { whatsappLink } from '@/lib/contact'
import { productById } from '@/lib/products'
import type { Sector, SceneId } from '@/lib/sectors'

const scenes: Record<SceneId, { title: string; node: ReactNode }> = {
  house: { title: 'Tu casa cuando se va la luz.', node: <HouseBackupScene /> },
  clinic: { title: 'Tu consultorio cuando se va la luz.', node: <ClinicBackupScene /> },
  shop: { title: 'Tu local cuando baja el voltaje.', node: <VoltageScene place="shop" /> },
}

/** One page per sector: headline, what we protect, an interactive example, situations as charts and the products. */
export function SectorPage({ sector }: { sector: Sector }) {
  const productIds = [...new Set(sector.situations.map((situation) => situation.product))]
  const scene = sector.scene ? scenes[sector.scene] : null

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
                  <MessageCircle className="h-4 w-4" /> WhatsApp
                </a>
              </div>
            </div>

            <div className="rounded-[3px] border border-white/10 bg-white p-5 text-ink shadow-[0_40px_90px_-40px_rgba(0,0,0,0.75)] md:p-7">
              <PhotoPlaceholder label={sector.photos[0]} className="mb-5 aspect-[16/9]" />
              <div className="flex items-center justify-between gap-3 border-b border-line pb-4">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-brand-ink">Qué protegemos</p>
                <span className="block h-2 w-2 bg-brand" />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {sector.protects.map((item) => (
                  <div key={item.title} className="rounded-[2px] border border-line bg-cloud p-4">
                    <item.icon className="h-7 w-7 text-brand-ink" strokeWidth={1.75} />
                    <p className="mt-3 font-display text-lg font-bold leading-tight text-navy">{item.title}</p>
                    <p className="mt-1 text-sm leading-5 text-steel">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-line bg-white py-10">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <SpecStrip items={sector.specs} />
            {sector.specs.some((spec) => spec.label === 'Desde') && <p className="mt-4 font-mono text-[11px] text-steel">Precios de referencia en pesos. Te confirmamos el final.</p>}
          </div>
        </section>

        {scene && (
          <Section>
            <SectionHeading eyebrow="Ejemplo · Pruébalo" title={scene.title} />
            {scene.node}
          </Section>
        )}

        <Section tone="muted">
          <SectionHeading eyebrow="¿Te suena?" title="¿Te ha pasado algo de esto?" />
          <SituationGrid items={sector.situations} />
        </Section>

        <Section>
          <SectionHeading eyebrow="Soluciones" title={`Lo que usamos en ${sector.short.toLowerCase()}.`} />
          <PhotoCards
            items={productIds.map((id) => {
              const product = productById[id]
              return { photo: product.photo, tag: product.eyebrow, title: product.short, text: product.headline, href: product.href }
            })}
          />
        </Section>

        <Section tone="dark">
          <SectionHeading eyebrow="Cómo trabajamos" title="Del diagnóstico a la póliza." tone="dark" />
          <Steps items={workSteps} />
        </Section>

        <PhotoGallery title="En campo." photos={sector.photos} />

        <QuoteSection
          product={sector.defaultProduct}
          origin={`Sector ${sector.short} - formulario de cotización`}
          title="Cuéntanos qué necesitas."
          text="Te contestamos por WhatsApp en menos de 24 horas hábiles."
        />
      </main>
      <SiteFooter />
    </div>
  )
}
