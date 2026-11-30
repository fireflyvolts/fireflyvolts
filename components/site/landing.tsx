import type { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, Mail, MapPin, MessageCircle, ShieldCheck, type LucideIcon } from 'lucide-react'
import { QuoteForm } from '@/components/home/quote-form'
import { SALES_EMAIL, WHATSAPP_DISPLAY, whatsappLink } from '@/lib/contact'
import type { ProductId } from '@/lib/products'
import type { Situation } from '@/lib/sectors'
import { PhotoPlaceholder } from './placeholders'
import { SituationVisual, visualMeta } from './situation-visuals'

/**
 * Building blocks shared by every page so the whole site keeps the industrial Firefly look:
 * navy bands with a technical grid, condensed headlines, mono labels, square corners and spec strips.
 */

export function Eyebrow({ children, tone = 'light', icon: Icon }: { children: ReactNode; tone?: 'light' | 'dark'; icon?: LucideIcon }) {
  return (
    <p className={`flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] ${tone === 'dark' ? 'text-brand-soft' : 'text-brand-ink'}`}>
      {Icon ? <Icon className="h-4 w-4" /> : <span className={`block h-2 w-2 ${tone === 'dark' ? 'bg-brand-soft' : 'bg-brand'}`} />}
      {children}
    </p>
  )
}

export function DistributorBadge({ tone = 'dark' }: { tone?: 'light' | 'dark' }) {
  return (
    <p className={`inline-flex items-center gap-2 border px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] ${tone === 'dark' ? 'border-white/20 text-mist' : 'border-line text-steel'}`}>
      <ShieldCheck className="h-3.5 w-3.5" /> Distribuidor autorizado Power-All
    </p>
  )
}

export function LandingHero({
  icon,
  eyebrow,
  title,
  highlight,
  lead,
  bullets,
  aside,
  photo,
}: {
  icon: LucideIcon
  eyebrow: string
  title: string
  highlight: string
  lead: string
  bullets: string[]
  aside: ReactNode
  /** Photo slot under the bullets, shown on previews until the real photo arrives. */
  photo?: string
}) {
  return (
    <section className="relative overflow-hidden grid-dark text-white">
      <div className="relative mx-auto grid max-w-7xl items-start gap-10 px-5 py-12 md:px-8 md:py-20 lg:grid-cols-[1fr_1fr] lg:gap-14">
        <div className="lg:pt-4">
          <DistributorBadge />
          <div className="mt-8">
            <Eyebrow tone="dark" icon={icon}>
              {eyebrow}
            </Eyebrow>
          </div>
          <h1 className="mt-5 font-display text-[2.9rem] font-black leading-[0.95] tracking-[-0.015em] font-condensed md:text-6xl lg:text-[4.5rem]">
            {title} <span className="text-brand-soft">{highlight}</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-haze md:text-lg md:leading-8">{lead}</p>
          <div className="mt-8 hidden gap-3 text-sm font-semibold text-white/85 sm:grid">
            {bullets.map((item) => (
              <span key={item} className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-brand-soft" /> {item}
              </span>
            ))}
          </div>
          {photo && <PhotoPlaceholder label={photo} className="mt-10 hidden aspect-[16/9] lg:block" />}
        </div>
        {aside}
      </div>
    </section>
  )
}

export function SectionHeading({ eyebrow, title, text, tone = 'light' }: { eyebrow: string; title: string; text?: string; tone?: 'light' | 'dark' }) {
  const dark = tone === 'dark'
  return (
    <div className="max-w-3xl">
      <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      <h2 className={`mt-4 font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.015em] font-semicondensed md:text-[3.4rem] ${dark ? 'text-white' : 'text-navy'}`}>
        {title}
      </h2>
      {text && <p className={`mt-5 text-lg leading-8 ${dark ? 'text-haze' : 'text-steel'}`}>{text}</p>}
    </div>
  )
}

export function Section({ children, tone = 'white', id }: { children: ReactNode; tone?: 'white' | 'muted' | 'dark'; id?: string }) {
  const tones = {
    white: 'bg-white',
    muted: 'border-y border-line bg-cloud',
    dark: 'relative overflow-hidden grid-dark text-white',
  }
  return (
    <section id={id} className={`scroll-mt-28 py-16 md:py-24 ${tones[tone]}`}>
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">{children}</div>
    </section>
  )
}

export type Feature = { icon: LucideIcon; title: string; text?: string; tag?: string }

export function FeatureGrid({ items, columns = 3 }: { items: Feature[]; columns?: 2 | 3 | 4 }) {
  const cols = { 2: 'md:grid-cols-2', 3: 'md:grid-cols-3', 4: 'md:grid-cols-2 lg:grid-cols-4' }
  return (
    <div className={`mt-10 grid gap-4 ${cols[columns]}`}>
      {items.map((item) => (
        <div key={item.title} className="rounded-[2px] border border-line bg-white p-6">
          <div className="flex items-center justify-between gap-3">
            <item.icon className="h-8 w-8 text-brand-ink" strokeWidth={1.75} />
            {item.tag && <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-steel">{item.tag}</span>}
          </div>
          <h3 className="mt-6 font-display text-xl font-bold leading-tight text-navy">{item.title}</h3>
          {item.text && <p className="mt-1 text-sm leading-6 text-steel">{item.text}</p>}
        </div>
      ))}
    </div>
  )
}

/** Product or line cards with a photo slot on top (photo shows on previews only), a tag, a title and one line. */
export function PhotoCards({ items, tone = 'light' }: { items: { photo: string; tag?: string; title: string; text?: string; href?: string }[]; tone?: 'light' | 'dark' }) {
  const dark = tone === 'dark'
  const cols = items.length >= 4 ? 'sm:grid-cols-2 xl:grid-cols-4' : items.length === 3 ? 'md:grid-cols-3' : 'sm:grid-cols-2 lg:max-w-4xl'
  return (
    <div className={`mt-10 grid gap-4 ${cols}`}>
      {items.map((item) => {
        const body = (
          <>
            <PhotoPlaceholder label={item.photo} className="aspect-[4/3] m-3 mb-0" />
            <div className="flex-1 p-5">
              {item.tag && <p className={`font-mono text-xs font-semibold uppercase tracking-[0.12em] ${dark ? 'text-brand-soft' : 'text-brand-ink'}`}>{item.tag}</p>}
              <h3 className={`mt-2 font-display text-2xl font-extrabold leading-tight font-semicondensed ${dark ? 'text-white' : 'text-navy'}`}>{item.title}</h3>
              {item.text && <p className={`mt-1 text-sm leading-6 ${dark ? 'text-haze' : 'text-steel'}`}>{item.text}</p>}
            </div>
          </>
        )
        const className = `flex flex-col overflow-hidden rounded-[2px] border ${dark ? 'border-white/15 bg-white/[0.04]' : 'border-line bg-white'}`
        return item.href ? (
          <Link key={item.title} href={item.href} className={`${className} transition hover:border-brand`}>
            {body}
          </Link>
        ) : (
          <div key={item.title} className={className}>
            {body}
          </div>
        )
      })}
    </div>
  )
}

/** The four steps every page uses, in three or four words each. */
export const workSteps = [
  { title: 'Diagnóstico', text: 'Sin costo, en tu lugar.' },
  { title: 'Propuesta', text: 'Equipo a tu medida.' },
  { title: 'Instalación', text: 'Probado y funcionando.' },
  { title: 'Soporte', text: 'Aquí en Mérida.' },
]

export function Steps({ items, tone = 'dark' }: { items: { title: string; text?: string }[]; tone?: 'light' | 'dark' }) {
  const dark = tone === 'dark'
  return (
    <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {items.map((step, index) => (
        <div key={step.title} className={`rounded-[2px] border p-6 ${dark ? 'border-white/15 bg-white/[0.04]' : 'border-line bg-white'}`}>
          <span className={`font-mono text-sm font-semibold tracking-[0.14em] ${dark ? 'text-brand-soft' : 'text-brand-ink'}`}>/ 0{index + 1}</span>
          <h3 className={`mt-5 font-display text-2xl font-bold ${dark ? 'text-white' : 'text-navy'}`}>{step.title}</h3>
          {step.text && <p className={`mt-1 text-sm leading-6 ${dark ? 'text-haze' : 'text-steel'}`}>{step.text}</p>}
        </div>
      ))}
    </div>
  )
}

/** Row of big technical figures with a heavy top rule, like a datasheet. */
export function SpecStrip({ items, tone = 'light' }: { items: { label?: string; value: string; detail: string }[]; tone?: 'light' | 'dark' }) {
  const dark = tone === 'dark'
  return (
    <div className={`grid grid-cols-2 gap-y-6 border-t-2 pt-5 md:grid-cols-4 ${dark ? 'border-white/60' : 'border-navy'}`}>
      {items.map((item) => (
        <div key={item.value + item.detail} className="pr-4">
          {item.label && <p className={`font-mono text-xs font-semibold uppercase tracking-[0.12em] ${dark ? 'text-brand-soft' : 'text-brand-ink'}`}>{item.label}</p>}
          <p className={`break-words font-display text-2xl font-extrabold leading-tight font-semicondensed sm:text-3xl md:text-4xl ${dark ? 'text-white' : 'text-navy'}`}>{item.value}</p>
          <p className={`mt-1 font-mono text-xs leading-5 ${dark ? 'text-mist' : 'text-steel'}`}>{item.detail}</p>
        </div>
      ))}
    </div>
  )
}

/** "¿Te ha pasado?" cards: a short headline, a chart of the problem against the fix, and what solves it. */
export function SituationGrid({ items }: { items: Situation[] }) {
  const columns = items.length >= 4 ? 'sm:grid-cols-2 xl:grid-cols-4' : items.length === 3 ? 'md:grid-cols-3' : 'sm:grid-cols-2 lg:max-w-4xl'
  return (
    <div className={`mt-10 grid gap-4 ${columns}`}>
      {items.map((item, index) => {
        const meta = visualMeta[item.visual.kind]
        return (
          <article key={item.problem} className="flex flex-col rounded-[2px] border border-line bg-white">
            <div className="flex items-center justify-between gap-3 px-5 pt-5">
              <span className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-ink">
                <meta.icon className="h-4 w-4" /> {meta.tag}
              </span>
              <span className="font-mono text-[11px] font-semibold text-mist">{String(index + 1).padStart(2, '0')}</span>
            </div>
            <h3 className="flex-1 px-5 pt-3 font-display text-[1.7rem] font-extrabold leading-[1.02] text-navy font-condensed">{item.problem}</h3>
            <div className="px-5 pt-4">
              <SituationVisual visual={item.visual} product={item.product} />
            </div>
            <Link
              href={item.cta.href}
              aria-label={item.cta.label}
              className="group mt-5 flex min-h-[4.75rem] items-center justify-between gap-3 border-t border-line px-5 py-4 transition hover:bg-brand-50"
            >
              <span>
                <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-steel">Lo resuelve</span>
                <span className="font-display font-bold leading-tight text-navy">{item.fix}</span>
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 text-brand-ink transition group-hover:translate-x-1" />
            </Link>
          </article>
        )
      })}
    </div>
  )
}

/** The white card that holds a calculator or questionnaire in a navy hero. */
export function CalculatorCard({ eyebrow, title, children, id = 'calculadora' }: { eyebrow: string; title: string; children: ReactNode; id?: string }) {
  return (
    <div id={id} className="scroll-mt-28 rounded-[3px] border border-white/10 bg-white p-5 text-ink shadow-[0_40px_90px_-40px_rgba(0,0,0,0.75)] md:p-7">
      <div className="flex items-center justify-between gap-3 border-b border-line pb-4">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-brand-ink">{eyebrow}</p>
        <span className="block h-2 w-2 bg-brand" />
      </div>
      <h2 className="mt-4 font-display text-2xl font-extrabold leading-tight text-navy md:text-3xl">{title}</h2>
      <div className="mt-5">{children}</div>
    </div>
  )
}

export function QuoteSection({ product, title, text, origin }: { product?: ProductId; title: string; text: string; origin: string }) {
  return (
    <section id="cotizar" className="relative scroll-mt-28 overflow-hidden grid-dark py-16 text-white md:py-24">
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-2 lg:items-center">
        <div>
          <Eyebrow tone="dark">Cotiza</Eyebrow>
          <h2 className="mt-4 font-display text-4xl font-black leading-[0.98] font-condensed md:text-6xl">{title}</h2>
          <p className="mt-6 max-w-xl text-lg leading-8 text-haze">{text}</p>
          <div className="mt-8 grid gap-3 text-sm font-semibold text-white/85">
            <span className="flex items-center gap-3"><ShieldCheck className="h-5 w-5 text-brand-soft" /> Distribuidor autorizado Power-All, con garantía de fábrica</span>
            <span className="flex items-center gap-3"><MapPin className="h-5 w-5 text-brand-soft" /> Visitas técnicas en Mérida y la península</span>
            <a href={whatsappLink('Hola, vengo de fireflyvolts.com y quiero una cotización.')} className="flex items-center gap-3 hover:text-white"><MessageCircle className="h-5 w-5 text-brand-soft" /> WhatsApp {WHATSAPP_DISPLAY}</a>
            <a href={`mailto:${SALES_EMAIL}`} className="flex items-center gap-3 hover:text-white"><Mail className="h-5 w-5 text-brand-soft" /> {SALES_EMAIL}</a>
          </div>
        </div>
        <div className="rounded-[3px] border border-white/15 bg-white/[0.04] p-6 md:p-8">
          <QuoteForm defaultProduct={product} origin={origin} />
        </div>
      </div>
    </section>
  )
}

/** Navy result panel used by every calculator. */
export function ResultPanel({ label, value, detail, children }: { label: string; value: string; detail?: ReactNode; children?: ReactNode }) {
  return (
    <div className="rounded-[2px] bg-navy p-5 text-white">
      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-mist">{label}</p>
      <p className="mt-2 font-display text-3xl font-black leading-tight font-semicondensed md:text-4xl">{value}</p>
      {detail && <div className="mt-2 text-sm leading-6 text-haze">{detail}</div>}
      {children}
    </div>
  )
}

/** "Send this result to WhatsApp" link that every calculator shows under its result. */
export function WhatsAppResultLink({ text }: { text: string }) {
  return (
    <a
      href={whatsappLink(text)}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-3 inline-flex h-11 w-full items-center justify-center gap-2 rounded-[2px] border border-white/25 text-sm font-bold text-white transition hover:bg-white/10"
    >
      <MessageCircle className="h-4 w-4" /> Mandar este resultado por WhatsApp
    </a>
  )
}
