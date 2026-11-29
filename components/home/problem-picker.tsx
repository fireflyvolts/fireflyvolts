'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, BatteryCharging, Flame, PlugZap, ReceiptText, RotateCcw, type LucideIcon } from 'lucide-react'

type Recommendation = {
  product: string
  why: string
  primary: { label: string; href: string }
  secondary?: { label: string; href: string }
}

type Place = 'consultorio' | 'negocio' | 'casa' | 'oficina'

const places: { id: Place; label: string }[] = [
  { id: 'consultorio', label: 'Consultorio o clínica' },
  { id: 'negocio', label: 'Negocio o restaurante' },
  { id: 'casa', label: 'Casa' },
  { id: 'oficina', label: 'Oficina o empresa' },
]

const outageByPlace: Record<Place, Recommendation> = {
  consultorio: {
    product: 'UPS de doble conversión',
    why: 'Tu equipo médico sigue encendido sin notar el corte. El cuestionario te dice qué tamaño necesitas según lo que conectas.',
    primary: { label: 'Hacer el cuestionario de UPS', href: '/ups#cuestionario' },
    secondary: { label: 'Ver soluciones para consultorios', href: '/consultorios' },
  },
  negocio: {
    product: 'UPS para el punto de venta',
    why: 'Caja, terminal e internet siguen funcionando para que no dejes de cobrar.',
    primary: { label: 'Hacer el cuestionario de UPS', href: '/ups#cuestionario' },
    secondary: { label: 'Ver soluciones para comercios', href: '/comercios' },
  },
  casa: {
    product: 'Estación de energía EcoPower',
    why: 'Entra sola cuando se va la luz: internet, refri, focos y ventilador siguen prendidos. Sin instalar nada.',
    primary: { label: '¿Cuántas horas me aguanta?', href: '/estaciones-de-energia#calculadora' },
    secondary: { label: 'Ver soluciones para casa', href: '/casas' },
  },
  oficina: {
    product: 'UPS para servidores y red',
    why: 'Servidores, conmutador e internet con respaldo y apagado ordenado. Para toda la instalación, lo vemos en sitio.',
    primary: { label: 'Hacer el cuestionario de UPS', href: '/ups#cuestionario' },
    secondary: { label: 'Ver soluciones para empresas', href: '/empresas' },
  },
}

const problems: { id: string; icon: LucideIcon; label: string; result?: Recommendation }[] = [
  { id: 'luz', icon: PlugZap, label: 'Se va la luz y se me apaga todo' },
  {
    id: 'quema',
    icon: Flame,
    label: 'Se me queman los aires o los equipos',
    result: {
      product: 'Regulador de voltaje + supresor de picos',
      why: 'Corrige las subidas y bajadas de voltaje antes de que lleguen al compresor del aire o a la electrónica.',
      primary: { label: 'Calcular mi regulador', href: '/reguladores#calculadora' },
      secondary: { label: 'Ver soluciones para casa', href: '/casas' },
    },
  },
  {
    id: 'recibo',
    icon: ReceiptText,
    label: 'Mi recibo de CFE está carísimo',
    result: {
      product: 'Baterías BESS (peak shaving)',
      why: 'Si tu recibo trae cargo por demanda, las baterías recortan el pico que la CFE te cobra. Calcula tu ahorro con tu recibo.',
      primary: { label: 'Analizar mi recibo', href: '/bess#diagnostico' },
      secondary: { label: 'Ver soluciones para empresas', href: '/empresas' },
    },
  },
  {
    id: 'casa',
    icon: BatteryCharging,
    label: 'Quiero respaldo en casa sin instalar nada',
    result: outageByPlace.casa,
  },
]

/** Hero widget: the visitor picks what is happening and gets the product and the tool that solves it. */
export function ProblemPicker() {
  const [problem, setProblem] = useState<string | null>(null)
  const [place, setPlace] = useState<Place | null>(null)

  const selected = problems.find((item) => item.id === problem)
  const result = selected?.id === 'luz' ? (place ? outageByPlace[place] : undefined) : selected?.result
  const reset = () => {
    setProblem(null)
    setPlace(null)
  }

  return (
    <div id="que-te-pasa" className="scroll-mt-28 rounded-[3px] border border-white/10 bg-white p-5 text-ink shadow-[0_40px_90px_-40px_rgba(0,0,0,0.75)] md:p-7">
      <div className="flex items-center justify-between gap-3 border-b border-line pb-4">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-brand-ink">Encuentra tu solución</p>
        {problem ? (
          <button type="button" onClick={reset} className="inline-flex items-center gap-1 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-steel hover:text-navy">
            <RotateCcw className="h-3.5 w-3.5" /> Empezar de nuevo
          </button>
        ) : (
          <span className="block h-2 w-2 bg-brand" />
        )}
      </div>
      <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-navy">¿Qué te está pasando?</h2>

      {!problem && (
        <div className="mt-5 grid gap-2" role="list">
          {problems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setProblem(item.id)}
              className="group flex items-center gap-4 rounded-[2px] border border-line px-4 py-4 text-left transition hover:border-brand hover:bg-brand-50"
            >
              <item.icon className="h-6 w-6 shrink-0 text-brand-ink" strokeWidth={1.75} />
              <span className="flex-1 font-display text-lg font-bold leading-snug text-navy">{item.label}</span>
              <ArrowRight className="h-4 w-4 text-steel transition group-hover:translate-x-1 group-hover:text-brand-ink" />
            </button>
          ))}
        </div>
      )}

      {selected && (
        <div className="mt-5 grid gap-4">
          <p className="flex items-center gap-3 rounded-[2px] bg-cloud px-4 py-3 font-semibold text-navy">
            <selected.icon className="h-5 w-5 shrink-0 text-brand-ink" /> {selected.label}
          </p>

          {selected.id === 'luz' && (
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-steel">¿Dónde pasa?</p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {places.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={place === item.id}
                    onClick={() => setPlace(item.id)}
                    className={`rounded-[2px] border px-3 py-3 text-sm font-bold transition ${place === item.id ? 'border-brand bg-brand-50 text-navy ring-2 ring-brand-100' : 'border-line text-steel hover:border-brand-300'}`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {result && (
            <div className="rounded-[2px] bg-navy p-5 text-white">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-mist">Te recomendamos</p>
              <p className="mt-2 font-display text-2xl font-black leading-tight font-semicondensed md:text-3xl">{result.product}</p>
              <p className="mt-2 text-sm leading-6 text-haze">{result.why}</p>
              <Link href={result.primary.href} className="mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-[2px] bg-white font-display font-bold text-navy transition hover:bg-brand-100">
                {result.primary.label} <ArrowRight className="h-4 w-4" />
              </Link>
              {result.secondary && (
                <Link href={result.secondary.href} className="mt-2 inline-flex h-11 w-full items-center justify-center rounded-[2px] border border-white/25 text-sm font-bold text-white transition hover:bg-white/10">
                  {result.secondary.label}
                </Link>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
