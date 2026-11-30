'use client'

import { FormEvent, useEffect, useState } from 'react'
import { ArrowRight, Loader2 } from 'lucide-react'
import { readAttribution } from '@/lib/attribution'
import { products, productById, type ProductId } from '@/lib/products'
import { SELECT_PRODUCT_EVENT, type SelectProductDetail } from './select-product'

const fieldClass =
  'h-12 rounded-[2px] border border-white/15 bg-white/8 px-4 text-white outline-none transition placeholder:text-slate-500 focus:border-brand-soft focus:ring-4 focus:ring-brand-soft/10'

const initialForm = { name: '', whatsapp: '', email: '', businessName: '', product: '' as ProductId | '' }

type QuoteFormProps = {
  /** Product preselected on a product landing. */
  defaultProduct?: ProductId
  /** Where the lead came from, as sales sees it in HubSpot. */
  origin?: string
  submitLabel?: string
}

export function QuoteForm({ defaultProduct, origin = 'Home - formulario de cotización', submitLabel = 'Quiero mi propuesta' }: QuoteFormProps) {
  const [form, setForm] = useState<typeof initialForm>({ ...initialForm, product: defaultProduct ?? '' })
  const [summary, setSummary] = useState('')
  const [status, setStatus] = useState<'idle' | 'submitting' | 'error'>('idle')
  const [error, setError] = useState('')

  useEffect(() => {
    const onSelect = (event: Event) => {
      const { id, summary: calculated } = (event as CustomEvent<SelectProductDetail>).detail
      setForm((current) => ({ ...current, product: id }))
      setSummary(calculated ?? '')
    }
    window.addEventListener(SELECT_PRODUCT_EVENT, onSelect)
    return () => window.removeEventListener(SELECT_PRODUCT_EVENT, onSelect)
  }, [])

  const update = (field: keyof typeof initialForm, value: string) =>
    setForm((current) => ({ ...current, [field]: value }) as typeof initialForm)

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setStatus('submitting')
    setError('')

    const metaEventId =
      typeof window.crypto?.randomUUID === 'function'
        ? window.crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2)}`
    const productName = form.product ? productById[form.product].name : 'Sin definir'

    try {
      const response = await fetch('/api/hubspot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          properties: {
            firstname: form.name,
            email: form.email,
            phone: form.whatsapp,
            nombre_del_negocio: form.businessName,
            company: form.businessName,
            lead_origin: origin,
            product_interest: summary ? `${productName} | Calculadora: ${summary}` : productName,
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
    <form className="grid gap-4" onSubmit={submit}>
      <label className="grid gap-2">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-mist">¿Qué te interesa?</span>
        <select
          required
          value={form.product}
          onChange={(event) => update('product', event.target.value)}
          className="h-12 rounded-[2px] border border-white/15 bg-navy-2 px-4 text-white outline-none transition focus:border-brand-soft focus:ring-4 focus:ring-brand-soft/10"
        >
          <option value="">Elige una solución</option>
          {products.map((product) => (
            <option key={product.id} value={product.id}>
              {product.name}
            </option>
          ))}
        </select>
      </label>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="grid gap-2">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-mist">Nombre</span>
          <input required value={form.name} onChange={(e) => update('name', e.target.value)} className={fieldClass} placeholder="Tu nombre" autoComplete="name" />
        </label>
        <label className="grid gap-2">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-mist">WhatsApp</span>
          <input required value={form.whatsapp} onChange={(e) => update('whatsapp', e.target.value)} className={fieldClass} placeholder="+52 ..." type="tel" autoComplete="tel" />
        </label>
      </div>
      <label className="grid gap-2">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-mist">Correo</span>
        <input required value={form.email} onChange={(e) => update('email', e.target.value)} className={fieldClass} placeholder="tu@empresa.com" type="email" autoComplete="email" />
      </label>
      <label className="grid gap-2">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-mist">Empresa o negocio (opcional)</span>
        <input value={form.businessName} onChange={(e) => update('businessName', e.target.value)} className={fieldClass} placeholder="Nombre del negocio" autoComplete="organization" />
      </label>

      {summary && (
        <div className="rounded-[2px] border border-brand-soft/30 bg-brand-soft/10 px-4 py-3 text-sm text-brand-100">
          <span className="font-bold">Tu cálculo:</span> {summary}
        </div>
      )}

      {status === 'error' && (
        <div className="rounded-[2px] border border-red-300/30 bg-red-400/10 px-4 py-3 text-sm font-semibold text-red-100">{error}</div>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="mt-1 inline-flex h-14 items-center justify-center rounded-[2px] bg-white font-display text-base font-bold text-navy transition hover:bg-brand-100 disabled:opacity-70"
      >
        {status === 'submitting' ? (
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Enviando...
          </>
        ) : (
          <>
            {submitLabel} <ArrowRight className="ml-2 h-5 w-5" />
          </>
        )}
      </button>
      <p className="text-center text-xs leading-5 text-white/45">Te contactamos por WhatsApp en menos de 24 horas hábiles.</p>
    </form>
  )
}
