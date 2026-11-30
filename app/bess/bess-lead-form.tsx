'use client'

import { FormEvent, useEffect, useState } from 'react'
import { ArrowRight, Loader2 } from 'lucide-react'
import { readAttribution } from '@/lib/attribution'

/**
 * Lead form of the BESS ads landing. The payload, the bill ranges and the /gracias hand-off are the same
 * the ads have always used: HubSpot properties, Meta event id, first-touch attribution and the
 * monthly_bill_range that the conversion tracker sends to Google.
 */

const monthlyBillRanges = ['Menos de $500 mil', '$500 mil a $750 mil', 'Más de $750 mil']

const initialForm = { name: '', email: '', businessName: '', whatsapp: '', monthlyBill: '' }

type Field = keyof typeof initialForm

export function BessLeadForm({ theme = 'dark' }: { theme?: 'light' | 'dark' }) {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState<'idle' | 'submitting' | 'error'>('idle')
  const [error, setError] = useState('')
  const light = theme === 'light'

  // Store first-touch attribution as soon as the visitor lands, as the landing always did.
  useEffect(() => {
    readAttribution()
  }, [])

  const update = (field: Field, value: string) => setForm((current) => ({ ...current, [field]: value }))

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
            nombre_del_negocio: form.businessName,
            company: form.businessName,
            monthly_bill_range: form.monthlyBill,
            lead_origin: 'Landing BESS - formulario superior',
            product_interest: 'BESS / Peak shaving',
            meta_event_id: metaEventId,
            ...readAttribution(),
          },
        }),
      })

      if (!response.ok) {
        const body = await response.json().catch(() => ({}))
        throw new Error(body.error || 'No pudimos enviar tus datos.')
      }

      window.sessionStorage.setItem('firefly_lead_conversion', JSON.stringify({ monthly_bill_range: form.monthlyBill, meta_event_id: metaEventId }))
      window.location.assign('/gracias')
    } catch (submitError) {
      setStatus('error')
      setError(submitError instanceof Error ? submitError.message : 'No pudimos enviar tus datos.')
    }
  }

  const label = `font-mono text-[11px] font-semibold uppercase tracking-[0.14em] ${light ? 'text-steel' : 'text-mist'}`
  const field = light
    ? 'h-12 rounded-[2px] border border-line bg-cloud px-4 text-ink outline-none transition placeholder:text-mist focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand-100'
    : 'h-12 rounded-[2px] border border-white/15 bg-white/8 px-4 text-white outline-none transition placeholder:text-slate-500 focus:border-brand-soft focus:ring-4 focus:ring-brand-soft/10'
  const select = light
    ? 'h-12 rounded-[2px] border border-line bg-cloud px-4 text-ink outline-none transition focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand-100'
    : 'h-12 rounded-[2px] border border-white/15 bg-navy-2 px-4 text-white outline-none transition focus:border-brand-soft focus:ring-4 focus:ring-brand-soft/10'

  return (
    <form className="grid gap-3" onSubmit={submit}>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="grid gap-2">
          <span className={label}>Nombre</span>
          <input required value={form.name} onChange={(e) => update('name', e.target.value)} className={field} placeholder="Tu nombre" autoComplete="name" />
        </label>
        <label className="grid gap-2">
          <span className={label}>WhatsApp</span>
          <input required value={form.whatsapp} onChange={(e) => update('whatsapp', e.target.value)} className={field} placeholder="+52 ..." type="tel" autoComplete="tel" />
        </label>
      </div>
      <label className="grid gap-2">
        <span className={label}>Correo</span>
        <input required value={form.email} onChange={(e) => update('email', e.target.value)} className={field} placeholder="ventas@empresa.com" type="email" autoComplete="email" />
      </label>
      <label className="grid gap-2">
        <span className={label}>Empresa</span>
        <input required value={form.businessName} onChange={(e) => update('businessName', e.target.value)} className={field} placeholder="Nombre del negocio" autoComplete="organization" />
      </label>
      <label className="grid gap-2">
        <span className={label}>Recibo mensual aproximado</span>
        <select required value={form.monthlyBill} onChange={(e) => update('monthlyBill', e.target.value)} className={select}>
          <option value="">Selecciona un rango</option>
          {monthlyBillRanges.map((range) => (
            <option key={range} value={range}>
              {range}
            </option>
          ))}
        </select>
      </label>

      {status === 'error' && (
        <div className={`rounded-[2px] border px-4 py-3 text-sm font-semibold ${light ? 'border-fault/30 bg-fault/10 text-fault' : 'border-red-300/30 bg-red-400/10 text-red-100'}`}>{error}</div>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className={`mt-1 inline-flex h-14 items-center justify-center rounded-[2px] font-display text-base font-bold transition disabled:opacity-70 ${light ? 'bg-navy text-white hover:bg-brand-ink' : 'bg-white text-navy hover:bg-brand-100'}`}
      >
        {status === 'submitting' ? (
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Enviando...
          </>
        ) : (
          <>
            Analizar mi recibo sin costo <ArrowRight className="ml-2 h-5 w-5" />
          </>
        )}
      </button>
      <p className={`text-center text-xs leading-5 ${light ? 'text-steel' : 'text-white/45'}`}>Sin compromiso. Primero revisamos tus números.</p>
    </form>
  )
}
