import type { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, Mail, MapPin, MessageCircle, ShieldCheck, type LucideIcon } from 'lucide-react'
import { QuoteForm } from '@/components/home/quote-form'
import { SALES_EMAIL, WHATSAPP_DISPLAY, whatsappLink } from '@/lib/contact'
import { productById, type ProductId } from '@/lib/products'
import type { Situation } from '@/lib/sectors'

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
}: {
  icon: LucideIcon
  eyebrow: string
  title: string
  highlight: string
  lead: string
  bullets: string[]
  aside: ReactNode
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
          <div className="mt-8 grid gap-3 text-sm font-semibold text-white/85">
            {bullets.map((item) => (
              <span key={item} className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-brand-soft" /> {item}
              </span>
            ))}
          </div>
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

export type Feature = { icon: LucideIcon; title: string; text: string; tag?: string }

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
          <p className="mt-2 leading-7 text-steel">{item.text}</p>
        </div>
      ))}
    </div>
  )
}

export function Steps({ items, tone = 'dark' }: { items: { title: string; text: string }[]; tone?: 'light' | 'dark' }) {
  const dark = tone === 'dark'
  return (
    <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {items.map((step, index) => (
        <div key={step.title} className={`rounded-[2px] border p-6 ${dark ? 'border-white/15 bg-white/[0.04]' : 'border-line bg-white'}`}>
          <span className={`font-mono text-sm font-semibold tracking-[0.14em] ${dark ? 'text-brand-soft' : 'text-brand-ink'}`}>/ 0{index + 1}</span>
          <h3 className={`mt-5 font-display text-2xl font-bold ${dark ? 'text-white' : 'text-navy'}`}>{step.title}</h3>
          <p className={`mt-2 leading-7 ${dark ? 'text-haze' : 'text-steel'}`}>{step.text}</p>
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

/** "Lo que pasa → por qué → qué hacemos" cards. Each one sends the visitor to the tool that solves it. */
export function SituationGrid({ items }: { items: Situation[] }) {
  return (
    <div className="mt-10 grid gap-4 md:grid-cols-2">
      {items.map((item, index) => (
        <article key={item.problem} className="flex flex-col rounded-[2px] border border-line bg-white">
          <div className="border-b border-line bg-cloud px-6 py-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-brand-ink">Situación {String(index + 1).padStart(2, '0')}</p>
            <h3 className="mt-2 font-display text-2xl font-bold leading-tight text-navy">“{item.problem}”</h3>
          </div>
          <div className="grid flex-1 gap-4 px-6 py-5">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-steel">Por qué pasa</p>
              <p className="mt-1 leading-7 text-steel">{item.cause}</p>
            </div>
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-steel">Qué hacemos · {productById[item.product].short}</p>
              <p className="mt-1 leading-7 text-ink">{item.solution}</p>
            </div>
          </div>
          <Link href={item.cta.href} className="group flex items-center justify-between border-t border-line px-6 py-4 font-display font-bold text-brand-ink transition hover:bg-brand-50">
            {item.cta.label}
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </Link>
        </article>
      ))}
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
