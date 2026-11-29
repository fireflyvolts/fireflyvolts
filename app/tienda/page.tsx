import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, BatteryCharging, Building2, Calculator, MessageCircle, PlugZap, ShieldCheck, Truck, Wrench } from 'lucide-react'
import { StoreGrid } from '@/components/store/store-ui'
import { SiteFooter } from '@/components/site/site-footer'
import { SiteHeader } from '@/components/site/site-header'
import { catalog, categories, type CategoryId } from '@/lib/catalog'

export const metadata: Metadata = {
  title: 'Tienda: estaciones de energía, UPS y reguladores en Mérida | Firefly Volts',
  description: 'Compra estaciones de energía, UPS, reguladores, supresores y baterías Power-All con entrega en Mérida y asesoría por WhatsApp.',
  alternates: { canonical: '/tienda' },
}

const trust = [
  { icon: ShieldCheck, title: 'Garantía de fábrica', text: 'Equipos Power-All fabricados por Grupo Precisión Control.' },
  { icon: Truck, title: 'Entrega en Mérida', text: 'Te lo llevamos y lo dejamos funcionando.' },
  { icon: MessageCircle, title: 'Asesoría por WhatsApp', text: 'Antes y después de comprar, con un técnico.' },
  { icon: Wrench, title: 'Instalación opcional', text: 'Para reguladores, supresores de tablero y UPS.' },
]

const guides = [
  { href: '/estaciones-de-energia#calculadora', icon: BatteryCharging, title: '¿Cuántas horas me aguanta?', text: 'Elige tu estación EcoPower.' },
  { href: '/ups#cuestionario', icon: PlugZap, title: '¿Qué UPS necesito?', text: 'Cuestionario de 5 preguntas.' },
  { href: '/reguladores#calculadora', icon: Calculator, title: '¿Qué regulador necesito?', text: 'Por número de aires y equipos.' },
]

export default async function TiendaPage({ searchParams }: { searchParams: Promise<{ categoria?: string }> }) {
  const { categoria } = await searchParams
  const initial = categories.some((category) => category.id === categoria) ? (categoria as CategoryId) : 'todo'

  return (
    <div className="min-h-screen bg-white text-ink">
      <SiteHeader />
      <main>
        <section className="relative overflow-hidden grid-dark text-white">
          <div className="relative mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-16">
            <p className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-brand-soft">
              <span className="block h-2 w-2 bg-brand-soft" /> Tienda · Distribuidor Power-All en Mérida
            </p>
            <h1 className="mt-5 max-w-4xl font-display text-[2.8rem] font-extrabold leading-[0.95] tracking-[-0.015em] font-condensed md:text-6xl lg:text-[4.5rem]">
              Compra directo. <span className="text-brand-soft">Te lo entregamos funcionando.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-haze">
              Estaciones EcoPower, UPS, reguladores y baterías para tu casa o negocio. Precio claro, garantía de fábrica y un técnico que te contesta.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {trust.map((item) => (
                <div key={item.title} className="flex gap-3 rounded-[2px] border border-white/15 bg-white/[0.04] p-4">
                  <item.icon className="h-6 w-6 shrink-0 text-brand-soft" strokeWidth={1.75} />
                  <div>
                    <p className="font-display text-sm font-bold text-white">{item.title}</p>
                    <p className="text-xs leading-5 text-haze">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-12 md:py-16">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <StoreGrid items={catalog} initial={initial} />
          </div>
        </section>

        <section className="border-y border-line bg-cloud py-16 md:py-20">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <p className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-brand-ink"><span className="block h-2 w-2 bg-brand" /> ¿No sabes cuál?</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight font-semicondensed text-navy md:text-5xl">Calcula y te decimos el modelo.</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {guides.map((guide) => (
                <Link key={guide.href} href={guide.href} className="group flex items-center gap-4 rounded-[3px] border border-line bg-white p-6 transition hover:border-brand-300 hover:shadow-lg">
                  <guide.icon className="h-9 w-9 shrink-0 text-brand" />
                  <div className="flex-1">
                    <p className="font-display font-extrabold">{guide.title}</p>
                    <p className="text-sm text-steel">{guide.text}</p>
                  </div>
                  <ArrowRight className="h-5 w-5 text-mist transition group-hover:translate-x-1 group-hover:text-brand" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-navy py-16 text-white md:py-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(14,165,233,.25),transparent_40%)]" />
          <div className="relative mx-auto flex max-w-7xl flex-col gap-8 px-5 md:flex-row md:items-center md:justify-between md:px-8">
            <div className="max-w-2xl">
              <Building2 className="h-10 w-10 text-brand-soft" />
              <h2 className="font-display mt-5 text-3xl font-extrabold tracking-[-0.03em] md:text-5xl">¿Es para tu empresa?</h2>
              <p className="mt-4 text-lg leading-8 text-white/65">
                UPS trifásicos, baterías BESS, estudios de calidad de energía y Power Glass se cotizan por proyecto, con visita y diagnóstico.
              </p>
            </div>
            <Link href="/#soluciones" className="font-display inline-flex h-14 shrink-0 items-center rounded-[2px] bg-brand-soft px-6 font-extrabold text-navy transition hover:bg-brand-200">
              Ver soluciones para empresas
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
