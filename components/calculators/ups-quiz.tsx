'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Building2, Check, Home, Minus, Plus, RotateCcw, Stethoscope, Store, type LucideIcon } from 'lucide-react'
import { LeadCapture } from '@/components/site/lead-capture'
import { StoreSuggestion } from '@/components/store/store-ui'
import { itemBySlug, type StoreItem } from '@/lib/catalog'

/**
 * "¿Qué UPS necesito?" questionnaire. Five plain questions, no jargon, then a recommendation that explains
 * itself with the visitor's own numbers and a similar real case. The answers travel with the lead to HubSpot.
 *
 * Sizing: VA = watts × 1.3 (30 % headroom) ÷ 0.8 (typical power factor), +20 % if a compressor is connected.
 * Lines: MG+15 interactive (650 VA–3 kVA), KR+19 online 120 V (1–3 kVA), FRUK19 online 220 V in / 240-120 V out
 * with isolation transformer (1–10 kVA), three-phase above 10 kVA (site visit).
 */

type Place = 'consultorio' | 'negocio' | 'casa' | 'oficina'
type Criticality = 'ok' | 'pierdo' | 'nunca'
type Voltage = '120' | '220' | 'nose'

type Device = { id: string; label: string; hint: string; watts: number; compressor?: boolean; critical?: boolean }

const placeOptions: { id: Place; label: string; hint: string; icon: LucideIcon }[] = [
  { id: 'consultorio', label: 'Consultorio o clínica', hint: 'Equipo médico, refri de vacunas, recepción', icon: Stethoscope },
  { id: 'negocio', label: 'Negocio o restaurante', hint: 'Caja, terminal, refris, cámaras', icon: Store },
  { id: 'casa', label: 'Casa u home office', hint: 'Compu, módem, tele, refri', icon: Home },
  { id: 'oficina', label: 'Oficina o empresa', hint: 'Servidores, red, conmutador, compus', icon: Building2 },
]

const devicesByPlace: Record<Place, Device[]> = {
  consultorio: [
    { id: 'ultrasonido', label: 'Ultrasonido', hint: 'Ginecología, radiología, medicina general', watts: 600, critical: true },
    { id: 'monitor', label: 'Monitor de signos vitales', hint: 'O electrocardiógrafo', watts: 100, critical: true },
    { id: 'rayosx', label: 'Rayos X dental', hint: 'Equipo de pared o portátil', watts: 1200, critical: true },
    { id: 'compresor', label: 'Compresor dental', hint: 'El que alimenta el sillón', watts: 800, compressor: true },
    { id: 'vacunas', label: 'Refri de vacunas o medicamentos', hint: 'Que no puede perder la cadena de frío', watts: 350, compressor: true, critical: true },
    { id: 'pc', label: 'Compu de recepción o expediente', hint: 'Con su monitor', watts: 250 },
    { id: 'red', label: 'Módem e internet', hint: 'Router y switch', watts: 60 },
  ],
  negocio: [
    { id: 'caja', label: 'Caja o computadora', hint: 'Con su monitor', watts: 250 },
    { id: 'terminal', label: 'Terminal bancaria e impresora de tickets', hint: 'Para seguir cobrando con tarjeta', watts: 60 },
    { id: 'red', label: 'Módem e internet', hint: 'Router y switch', watts: 60 },
    { id: 'camaras', label: 'Cámaras', hint: 'Grabador con hasta 8 cámaras', watts: 120 },
    { id: 'refri', label: 'Refrigerador o vitrina', hint: 'Refrescos, alimentos, medicamento', watts: 350, compressor: true },
    { id: 'bascula', label: 'Báscula o equipo chico', hint: 'Lo que se conecta junto a la caja', watts: 50 },
  ],
  casa: [
    { id: 'red', label: 'Módem e internet', hint: 'Router y repetidores', watts: 60 },
    { id: 'pc', label: 'Compu de escritorio', hint: 'Con su monitor', watts: 250 },
    { id: 'laptop', label: 'Laptop', hint: 'Cargando mientras trabajas', watts: 80 },
    { id: 'tele', label: 'Tele o consola', hint: 'Pantalla de hasta 55"', watts: 180 },
    { id: 'refri', label: 'Refrigerador', hint: 'De 14 a 18 pies', watts: 150, compressor: true },
    { id: 'cpap', label: 'Equipo médico en casa', hint: 'CPAP, concentrador de oxígeno', watts: 120, critical: true },
  ],
  oficina: [
    { id: 'servidor', label: 'Servidor o NAS', hint: 'Donde vive la información', watts: 400, critical: true },
    { id: 'red', label: 'Módem, router y switch', hint: 'La red de la oficina', watts: 80 },
    { id: 'conmutador', label: 'Conmutador o teléfonos IP', hint: 'Central telefónica', watts: 80 },
    { id: 'pc', label: 'Computadoras', hint: 'Cada una con su monitor', watts: 250 },
    { id: 'camaras', label: 'Cámaras', hint: 'Grabador con hasta 8 cámaras', watts: 120 },
  ],
}

const defaultCounts: Record<Place, Record<string, number>> = {
  consultorio: { ultrasonido: 1, pc: 1, red: 1 },
  negocio: { caja: 1, terminal: 1, red: 1 },
  casa: { red: 1, pc: 1 },
  oficina: { servidor: 1, red: 1, pc: 3 },
}

const criticalityOptions: { id: Criticality; label: string; hint: string }[] = [
  { id: 'ok', label: 'Nada grave', hint: 'Se apaga, la vuelvo a prender y listo' },
  { id: 'pierdo', label: 'Pierdo lo que estaba haciendo', hint: 'Se reinicia, se pierde la venta o el trabajo' },
  { id: 'nunca', label: 'No se puede apagar nunca', hint: 'Equipo médico, servidores, producto que se echa a perder' },
]

const runtimeOptions: { minutes: number; label: string; hint: string }[] = [
  { minutes: 10, label: 'Unos minutos', hint: 'Solo para guardar y apagar bien' },
  { minutes: 30, label: 'Media hora', hint: 'Aguantar los cortes cortos' },
  { minutes: 60, label: 'Una hora', hint: 'Seguir trabajando mientras regresa' },
  { minutes: 180, label: 'Varias horas', hint: 'Los apagones largos de temporada' },
]

const voltageOptions: { id: Voltage; label: string; hint: string }[] = [
  { id: '120', label: 'Contacto normal (120 V)', hint: 'El de casi todos los aparatos' },
  { id: '220', label: 'Contacto de 220 V', hint: 'El de los aires o equipos grandes' },
  { id: 'nose', label: 'No sé', hint: 'Lo revisamos en la visita' },
]

const similarCase: Record<Place, string> = {
  consultorio: 'Consultorio de ginecología con ultrasonido, monitor, compu de expediente y módem: UPS de doble conversión de 2 kVA.',
  negocio: 'Farmacia con caja, terminal, módem y cámaras: UPS interactivo de 1 kVA. Si además respalda el refri, pasa a doble conversión.',
  casa: 'Home office con compu, monitor y módem: UPS interactivo de 1 kVA. Para refri, internet y ventilador por horas, una estación EcoPower.',
  oficina: 'Oficina con servidor, red y 4 compus: UPS de doble conversión de 3 kVA, con gabinete de baterías si se necesita más de media hora.',
}

const stations = [
  { slug: 'estacion-mg13-800li', wh: 512, w: 800, name: 'EcoPower 512 Wh · 800 W' },
  { slug: 'estacion-mg13-1800li', wh: 1024, w: 1800, name: 'EcoPower 1,024 Wh · 1,800 W' },
  { slug: 'estacion-mg13-2400il', wh: 2048, w: 2400, name: 'EcoPower 2,048 Wh · 2,400 W' },
  { slug: 'estacion-mg13-3600il', wh: 3840, w: 3600, name: 'EcoPower 3,840 Wh · 3,600 W' },
]

type Recommendation = {
  kind: 'interactivo' | 'online' | 'bifasico' | 'trifasico'
  title: string
  line: string
  reasons: string[]
  storeItem?: StoreItem
  station?: (typeof stations)[number]
}

const formatW = (value: number) => value.toLocaleString('es-MX')

function recommend(place: Place, devices: Device[], counts: Record<string, number>, criticality: Criticality, minutes: number, voltage: Voltage): Recommendation {
  const connected = devices.filter((device) => (counts[device.id] ?? 0) > 0)
  const watts = connected.reduce((sum, device) => sum + device.watts * counts[device.id], 0)
  const hasCompressor = connected.some((device) => device.compressor)
  const hasCritical = connected.some((device) => device.critical)
  const va = Math.ceil(((watts * 1.3) / 0.8) * (hasCompressor ? 1.2 : 1))
  const needsOnline = criticality === 'nunca' || hasCritical || hasCompressor || minutes >= 60
  const reasons: string[] = [`Conectas unos ${formatW(watts)} W. Con el margen de seguridad necesitas un equipo de al menos ${formatW(va)} VA.`]

  if (hasCompressor) reasons.push('Los refrigeradores y compresores arrancan con más fuerza, por eso dejamos margen extra y usamos doble conversión.')
  if (voltage === 'nose') reasons.push('Lo calculamos con contacto normal de 120 V. Si algún equipo usa 220 V, lo ajustamos en la visita.')

  if (va > 10000) {
    return {
      kind: 'trifasico',
      title: 'Proyecto de UPS trifásico',
      line: 'Series Power-All DSPW / DSPK · de 10 a 60 kVA',
      reasons: [...reasons, 'Pasas de 10 kVA. Para esta carga se usa un UPS trifásico o modular, y lo dimensionamos en sitio con una visita sin costo.'],
    }
  }

  const station =
    place === 'casa' && minutes >= 60
      ? stations.find((option) => option.w >= watts * 1.1 && option.wh >= (watts * (minutes / 60)) / 0.85)
      : undefined

  if (needsOnline) {
    const runtimeNote =
      minutes >= 30
        ? `Para ${minutes >= 180 ? 'varias horas' : minutes >= 60 ? 'una hora' : 'media hora'} de respaldo se le agrega un gabinete de baterías externo. Con bancos de baterías se llega a más de 2 horas.`
        : 'Con sus baterías internas te da los minutos para cerrar todo con calma.'
    const why =
      criticality === 'nunca' || hasCritical
        ? 'Tu equipo no puede apagarse. En doble conversión trabaja siempre desde la batería, así que cuando se va la luz ni se entera (0 ms).'
        : 'La doble conversión entrega voltaje limpio todo el tiempo y no deja que tus equipos noten el corte (0 ms).'

    if (voltage === '220' || va > 3000) {
      const size = [1000, 3000, 6000, 10000].find((option) => option >= va) ?? 10000
      return {
        kind: 'bifasico',
        title: `UPS de doble conversión de ${size / 1000} kVA`,
        line: 'Serie Power-All FRUK19 · entra 220 V, sale 240 y 120 V, con transformador de aislamiento',
        reasons: [why, ...reasons, 'Te da los dos voltajes a la vez y aísla tus equipos de la red: la protección más completa para equipo médico y comercial.', runtimeNote],
      }
    }
    const size = [1000, 2000, 3000].find((option) => option >= va) ?? 3000
    return {
      kind: 'online',
      title: `UPS de doble conversión de ${size / 1000} kVA`,
      line: 'Serie Power-All KR+19 · 120 V · certificado para equipo médico',
      reasons: [why, ...reasons, runtimeNote],
      storeItem: place === 'consultorio' ? undefined : itemBySlug[`ups-kr19-${size / 1000}kva`],
      station,
    }
  }

  const sizes = [650, 1000, 2200, 3000]
  const minimum = minutes >= 30 ? va * 1.5 : va
  const size = sizes.find((option) => option >= minimum) ?? 3000
  return {
    kind: 'interactivo',
    title: `UPS interactivo de ${size >= 1000 ? `${size / 1000} kVA` : `${size} VA`}`,
    line: 'Serie Power-All MG+15 · con regulador integrado',
    reasons: [
      'Tus equipos aguantan un parpadeo de milisegundos, así que no necesitas doble conversión: el interactivo regula el voltaje y entra en cuanto se va la luz.',
      ...reasons,
      minutes >= 30 ? 'Para media hora subimos un tamaño, así sus baterías internas te alcanzan.' : 'Te da los minutos para guardar y apagar con calma.',
    ],
    storeItem: size === 1000 ? itemBySlug['ups-interactivo-1kva'] : undefined,
  }
}

function OptionButton({ selected, onClick, label, hint, icon: Icon }: { selected: boolean; onClick: () => void; label: string; hint: string; icon?: LucideIcon }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`flex items-start gap-3 rounded-[2px] border px-4 py-3 text-left transition ${selected ? 'border-brand bg-brand-50 ring-2 ring-brand-100' : 'border-line hover:border-brand-300'}`}
    >
      {Icon && <Icon className="mt-0.5 h-5 w-5 shrink-0 text-brand-ink" strokeWidth={1.75} />}
      <span className="flex-1">
        <span className="block font-display font-bold leading-snug text-navy">{label}</span>
        <span className="block text-xs leading-5 text-steel">{hint}</span>
      </span>
      {selected && <Check className="h-5 w-5 shrink-0 text-brand-ink" />}
    </button>
  )
}

const stepTitles = ['¿Dónde lo vas a usar?', '¿Qué vas a conectar?', 'Si se apaga un segundo, ¿qué pasa?', '¿Cuánto tiempo sin luz necesitas aguantar?', '¿En qué contacto se conecta?']

export function UpsQuiz() {
  const [step, setStep] = useState(0)
  const [place, setPlace] = useState<Place | null>(null)
  const [counts, setCounts] = useState<Record<string, number>>({})
  const [criticality, setCriticality] = useState<Criticality | null>(null)
  const [minutes, setMinutes] = useState<number | null>(null)
  const [voltage, setVoltage] = useState<Voltage | null>(null)

  const devices = place ? devicesByPlace[place] : []
  const watts = devices.reduce((sum, device) => sum + device.watts * (counts[device.id] ?? 0), 0)
  const result = useMemo(
    () =>
      step === 5 && place && criticality && minutes !== null && voltage
        ? recommend(place, devicesByPlace[place], counts, criticality, minutes, voltage)
        : null,
    [step, place, counts, criticality, minutes, voltage],
  )

  const choosePlace = (value: Place) => {
    setPlace(value)
    setCounts(defaultCounts[value])
    setStep(1)
  }
  const change = (id: string, delta: number) => setCounts((current) => ({ ...current, [id]: Math.max(0, Math.min(20, (current[id] ?? 0) + delta)) }))
  const restart = () => {
    setStep(0)
    setPlace(null)
    setCounts({})
    setCriticality(null)
    setMinutes(null)
    setVoltage(null)
  }

  const canContinue = [Boolean(place), watts > 0, Boolean(criticality), minutes !== null, Boolean(voltage)][step]

  const placeLabel = placeOptions.find((option) => option.id === place)?.label ?? ''
  const deviceList = devices
    .filter((device) => (counts[device.id] ?? 0) > 0)
    .map((device) => `${device.label} x${counts[device.id]}`)
    .join(', ')
  const summary = result
    ? `Cuestionario UPS: ${result.title} (${result.line}) · ${placeLabel} · ${deviceList} · ${formatW(watts)} W · ${criticalityOptions.find((o) => o.id === criticality)?.label} · Respaldo: ${runtimeOptions.find((o) => o.minutes === minutes)?.label} · Voltaje: ${voltageOptions.find((o) => o.id === voltage)?.label}`
    : ''

  if (result) {
    return (
      <div className="grid gap-4">
        <div className="rounded-[2px] bg-navy p-5 text-white">
          <div className="flex items-center justify-between gap-3">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-mist">Tu recomendación</p>
            <button type="button" onClick={restart} className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-mist hover:text-white">
              <RotateCcw className="h-3.5 w-3.5" /> Volver a empezar
            </button>
          </div>
          <p className="mt-2 font-display text-3xl font-black leading-tight font-semicondensed md:text-4xl">{result.title}</p>
          <p className="mt-1 font-mono text-xs leading-5 text-brand-soft">{result.line}</p>
          <ul className="mt-4 grid gap-2 text-sm leading-6 text-haze">
            {result.reasons.map((reason) => (
              <li key={reason} className="flex gap-2">
                <Check className="mt-1 h-4 w-4 shrink-0 text-brand-soft" /> {reason}
              </li>
            ))}
          </ul>
          {result.station && (
            <div className="mt-4 rounded-[2px] border border-white/15 bg-white/[0.04] p-4 text-sm leading-6 text-haze">
              <p className="font-display font-bold text-white">Para varias horas en casa: {result.station.name}</p>
              Sin instalación, entra sola en menos de 10 ms y se recarga en un enchufe normal.{' '}
              <Link href="/estaciones-de-energia#calculadora" className="font-bold text-brand-soft underline-offset-4 hover:underline">
                Ver cuántas horas te aguanta
              </Link>
            </div>
          )}
          <StoreSuggestion item={result.storeItem} />
          <LeadCapture
            product="ups"
            origin="Cuestionario UPS"
            summary={summary}
            whatsappText={`Hola, hice el cuestionario de UPS en fireflyvolts.com. Me salió: ${result.title}. Uso: ${placeLabel}. Conecto: ${deviceList}.`}
          />
        </div>
        <div className="rounded-[2px] border border-line bg-cloud px-4 py-3 text-sm leading-6 text-steel">
          <span className="font-display font-bold text-navy">Caso parecido:</span> {place ? similarCase[place] : ''}
        </div>
        <p className="text-center text-xs text-steel">Estimación con consumos típicos. Confirmamos con una visita antes de cotizar.</p>
      </div>
    )
  }

  return (
    <div className="grid gap-5">
      <div>
        <div className="flex items-center justify-between font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-steel">
          <span>Pregunta {step + 1} de 5</span>
          {place && step > 0 && <span className="text-brand-ink">{placeLabel}</span>}
        </div>
        <div className="mt-2 grid grid-cols-5 gap-1" aria-hidden="true">
          {stepTitles.map((title, index) => (
            <span key={title} className={`h-1 ${index <= step ? 'bg-brand' : 'bg-line'}`} />
          ))}
        </div>
        <p className="mt-4 font-display text-xl font-bold text-navy">{stepTitles[step]}</p>
      </div>

      {step === 0 && (
        <div className="grid gap-2">
          {placeOptions.map((option) => (
            <OptionButton key={option.id} selected={place === option.id} onClick={() => choosePlace(option.id)} label={option.label} hint={option.hint} icon={option.icon} />
          ))}
        </div>
      )}

      {step === 1 && (
        <div className="grid gap-2">
          <p className="text-sm leading-6 text-steel">Suma o quita equipos. Ya pusimos lo más común; el consumo de cada uno ya está calculado.</p>
          {devices.map((device) => (
            <div key={device.id} className="flex items-center justify-between gap-3 rounded-[2px] border border-line px-4 py-2.5">
              <div>
                <p className="text-sm font-bold text-navy">{device.label}</p>
                <p className="text-xs leading-5 text-steel">
                  {device.hint} · ~{formatW(device.watts)} W
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button type="button" aria-label={`Quitar ${device.label}`} onClick={() => change(device.id, -1)} className="flex h-9 w-9 items-center justify-center rounded-[2px] border border-line text-steel hover:border-brand hover:text-brand-ink">
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-6 text-center font-mono font-semibold text-navy">{counts[device.id] ?? 0}</span>
                <button type="button" aria-label={`Agregar ${device.label}`} onClick={() => change(device.id, 1)} className="flex h-9 w-9 items-center justify-center rounded-[2px] border border-line text-steel hover:border-brand hover:text-brand-ink">
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
          <p className="text-right font-mono text-xs font-semibold text-steel">Total aproximado: {formatW(watts)} W</p>
        </div>
      )}

      {step === 2 && (
        <div className="grid gap-2">
          {criticalityOptions.map((option) => (
            <OptionButton key={option.id} selected={criticality === option.id} onClick={() => setCriticality(option.id)} label={option.label} hint={option.hint} />
          ))}
        </div>
      )}

      {step === 3 && (
        <div className="grid gap-2 sm:grid-cols-2">
          {runtimeOptions.map((option) => (
            <OptionButton key={option.minutes} selected={minutes === option.minutes} onClick={() => setMinutes(option.minutes)} label={option.label} hint={option.hint} />
          ))}
        </div>
      )}

      {step === 4 && (
        <div className="grid gap-2">
          {voltageOptions.map((option) => (
            <OptionButton key={option.id} selected={voltage === option.id} onClick={() => setVoltage(option.id)} label={option.label} hint={option.hint} />
          ))}
        </div>
      )}

      <div className="flex gap-2">
        {step > 0 && (
          <button type="button" onClick={() => setStep((value) => value - 1)} className="inline-flex h-12 items-center justify-center gap-2 rounded-[2px] border border-line px-4 font-display font-bold text-navy transition hover:bg-cloud">
            <ArrowLeft className="h-4 w-4" /> Atrás
          </button>
        )}
        {step > 0 && (
          <button
            type="button"
            disabled={!canContinue}
            onClick={() => setStep((value) => value + 1)}
            className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-[2px] bg-navy font-display font-bold text-white transition hover:bg-brand-ink disabled:opacity-40"
          >
            {step === 4 ? 'Ver mi recomendación' : 'Siguiente'} <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  )
}
