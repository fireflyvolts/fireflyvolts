import { Award, Camera, Quote } from 'lucide-react'
import type { ReactNode } from 'react'
import { showPlaceholders } from '@/lib/site-mode'

/**
 * Placeholders for content we don't have yet (real photos, client logos, testimonials, confirmed figures).
 * Every one carries a visible "Placeholder" tag and a dashed lime border so they're easy to spot and replace.
 */

export function PlaceholderTag({ className = '' }: { className?: string }) {
  if (!showPlaceholders) return null
  return (
    <span className={`inline-flex items-center rounded-full bg-brand-soft px-2 py-0.5 font-mono text-[10px] font-black uppercase tracking-[0.12em] text-slate-950 ${className}`}>
      Placeholder
    </span>
  )
}

export function PhotoPlaceholder({ label, className = 'aspect-[4/3]' }: { label: string; className?: string }) {
  if (!showPlaceholders) return null
  return (
    <figure className={`relative overflow-hidden rounded-[3px] border-2 border-dashed border-brand-soft bg-[linear-gradient(135deg,#12203a,#0a1628)] ${className}`}>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.05)_1px,transparent_1px)] bg-[size:32px_32px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(14,165,233,.35),transparent_45%)]" />
      <PlaceholderTag className="absolute left-4 top-4" />
      <div className="relative flex h-full flex-col items-center justify-center gap-3 p-6 text-center">
        <Camera className="h-9 w-9 text-brand-300" />
        <figcaption className="max-w-[16rem] text-sm font-semibold leading-5 text-white/75">{label}</figcaption>
      </div>
    </figure>
  )
}

/** Three photos under a heading: installs, equipment, team on site. */
export function PhotoGallery({ eyebrow = 'En campo', title, photos }: { eyebrow?: string; title: string; photos: [string, string, string] }) {
  if (!showPlaceholders) return null
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-ink">{eyebrow}</p>
        <h2 className="font-display mt-4 max-w-3xl text-4xl font-extrabold tracking-[-0.035em] md:text-5xl">{title}</h2>
        <div className="mt-12 grid gap-5 md:grid-cols-[1.4fr_1fr]">
          <PhotoPlaceholder label={photos[0]} className="aspect-[4/3] md:row-span-2 md:aspect-auto md:min-h-[440px]" />
          <PhotoPlaceholder label={photos[1]} className="aspect-[16/9]" />
          <PhotoPlaceholder label={photos[2]} className="aspect-[16/9]" />
        </div>
      </div>
    </section>
  )
}

const defaultStats = [
  { value: '+20', label: 'años del fabricante' },
  { value: '+500', label: 'proyectos instalados' },
  { value: 'ISO 9001', label: 'equipos certificados' },
  { value: '24/7', label: 'soporte técnico' },
]

/** Figures, client logos and a testimonial. All placeholder until confirmed. */
export function ProofBar({ testimonial }: { testimonial?: { quote: string; author: string } }) {
  if (!showPlaceholders) return null
  return (
    <section className="border-y border-line bg-white py-14">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex items-center gap-3">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-steel">Respaldo</p>
          <PlaceholderTag />
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-4">
          {defaultStats.map((stat) => (
            <div key={stat.label} className="rounded-[3px] border-2 border-dashed border-brand-soft/70 px-5 py-4">
              <p className="font-display text-3xl font-extrabold tracking-[-0.03em] text-navy md:text-4xl">{stat.value}</p>
              <p className="mt-1 text-sm font-semibold text-steel">{stat.label}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {['Hotel', 'Hospital', 'Clínica', 'Plaza', 'Industria', 'Restaurante'].map((name) => (
            <div key={name} className="font-display flex h-16 items-center justify-center gap-2 rounded-[2px] border-2 border-dashed border-line text-sm font-extrabold text-mist">
              <Award className="h-4 w-4" />
              Logo {name}
            </div>
          ))}
        </div>
        {testimonial && (
          <figure className="mt-8 rounded-[3px] border-2 border-dashed border-brand-soft/70 bg-cloud p-7 md:p-9">
            <div className="flex items-center justify-between gap-3">
              <Quote className="h-8 w-8 text-brand-soft" />
              <PlaceholderTag />
            </div>
            <blockquote className="font-display mt-4 max-w-3xl text-xl font-extrabold leading-snug text-navy md:text-2xl">“{testimonial.quote}”</blockquote>
            <figcaption className="mt-4 text-sm font-semibold text-steel">{testimonial.author}</figcaption>
          </figure>
        )}
      </div>
    </section>
  )
}

export function PlaceholderNote({ children }: { children: ReactNode }) {
  return <p className="mt-3 text-xs font-semibold text-steel">{children}</p>
}
