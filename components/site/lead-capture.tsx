'use client'

import { FormEvent, useState } from 'react'
import { ArrowRight, Loader2, MessageCircle } from 'lucide-react'
import { readAttribution } from '@/lib/attribution'
import { whatsappLink } from '@/lib/contact'
import { productById, type ProductId } from '@/lib/products'

const fieldClass =
  'h-11 w-full rounded-[2px] border border-white/20 bg-white/[0.06] px-3 text-sm text-white outline-none transition placeholder:text-white/40 focus:border-brand-soft focus:ring-2 focus:ring-brand-soft/20'

/**
 * Short form shown under a calculator or questionnaire result. The lead reaches HubSpot with the full result,
 * so sales calls back already knowing what the visitor needs. WhatsApp is offered as the no-form alternative.
 */
export function LeadCapture({
  product,
  origin,
  summary,
  whatsappText,
  submitLabel = 'Mándenme mi recomendación',
}: {
  product: ProductId
  origin: string
  /** Everything the visitor answered and the recommendation, as one line for sales. */
  summary: string
  whatsappText: string
  submitLabel?: string
}) {
  const [form, setForm] = useState({ name: '', whatsapp: '', email: '' })
  const [status, setStatus] = useState<'idle' | 'submitting' | 'error'>('idle')
  const [error, setError] = useState('')

  const update = (field: keyof typeof form, value: string) => setForm((current) => ({ ...current, [field]: value }))

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setStatus('submitting')
    setError('')
    const metaEventId =
      typeof window.crypto?.randomUUID === 'function' ? window.crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`

    try {
      const response = await fetch('/api/hubspot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          properties: {
            firstname: form.name,
            email: form.email,
            phone: form.whatsapp,
            lead_origin: origin,
            product_interest: `${productById[product].name} | ${summary}`.slice(0, 900),
            meta_event_id: metaEventId,
            ...readAttribution(),
          },
        }),
      })
      if (!response.ok) {
        const body = await response.json().catch(() => ({}))
        throw new Error(body.error || 'No pudimos enviar tus datos.')
      }
      window.sessionStorage.setItem('firefly_lead_conversion', JSON.stringify({ meta_event_id: metaEventId }))
      window.location.assign('/gracias')
    } catch (submitError) {
      setStatus('error')
      setError(submitError instanceof Error ? submitError.message : 'No pudimos enviar tus datos.')
    }
  }

  return (
    <div className="mt-5 border-t border-white/15 pt-5">
      <p className="font-display text-lg font-bold text-white">¿Te la mandamos con precio e instalación?</p>
      <p className="mt-1 text-sm leading-6 text-haze">Un asesor revisa tu resultado y te escribe por WhatsApp en menos de 24 horas hábiles.</p>
      <form onSubmit={submit} className="mt-4 grid gap-2">
        <label className="sr-only" htmlFor={`${origin}-name`}>Nombre</label>
        <input id={`${origin}-name`} required value={form.name} onChange={(event) => update('name', event.target.value)} placeholder="Tu nombre" autoComplete="name" className={fieldClass} />
        <div className="grid gap-2 sm:grid-cols-2">
          <label className="sr-only" htmlFor={`${origin}-whatsapp`}>WhatsApp</label>
          <input id={`${origin}-whatsapp`} required value={form.whatsapp} onChange={(event) => update('whatsapp', event.target.value)} placeholder="WhatsApp" type="tel" autoComplete="tel" className={fieldClass} />
          <label className="sr-only" htmlFor={`${origin}-email`}>Correo</label>
          <input id={`${origin}-email`} required value={form.email} onChange={(event) => update('email', event.target.value)} placeholder="Correo" type="email" autoComplete="email" className={fieldClass} />
        </div>
        {status === 'error' && <p className="rounded-[2px] border border-red-300/30 bg-red-400/10 px-3 py-2 text-sm font-semibold text-red-100">{error}</p>}
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="mt-1 inline-flex h-12 items-center justify-center gap-2 rounded-[2px] bg-white font-display font-bold text-navy transition hover:bg-brand-100 disabled:opacity-70"
        >
          {status === 'submitting' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Enviando...
            </>
          ) : (
            <>
              {submitLabel} <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>
      <a
        href={whatsappLink(whatsappText)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 inline-flex h-11 w-full items-center justify-center gap-2 rounded-[2px] border border-white/25 text-sm font-bold text-white transition hover:bg-white/10"
      >
        <MessageCircle className="h-4 w-4" /> Prefiero mandarlo por WhatsApp
      </a>
    </div>
  )
}
