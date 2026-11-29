'use client'

import { useState, type ReactNode } from 'react'
import Link from 'next/link'
import {
  Activity,
  AirVent,
  ArrowRight,
  Cctv,
  CreditCard,
  Droplets,
  Fan,
  HeartPulse,
  Laptop,
  Lightbulb,
  MessageCircle,
  Monitor,
  Refrigerator,
  Snowflake,
  Tv,
  Wifi,
  type LucideIcon,
} from 'lucide-react'
import { stations } from '@/components/calculators/power-station-calculator'
import { whatsappLink } from '@/lib/contact'

/**
 * "What stays on and what doesn't" examples: a building drawn in the industrial style whose
 * appliances light up or go dark as the visitor picks the equipment. Replaces long explanations.
 */

type TileState = 'on' | 'warn' | 'off' | 'idle'

const tileStyles: Record<TileState, { box: string; icon: string; status: string }> = {
  on: { box: 'border-brand-soft bg-brand-soft/15 shadow-[0_0_28px_-8px_rgba(92,184,240,0.85)]', icon: 'text-brand-soft', status: 'text-brand-soft' },
  warn: { box: 'border-signal/70 bg-signal/10', icon: 'text-signal', status: 'text-signal' },
  off: { box: 'border-fault/50 bg-fault/10', icon: 'text-fault/80', status: 'text-fault' },
  idle: { box: 'border-white/10 bg-white/[0.02]', icon: 'text-white/25', status: 'text-white/40' },
}

function Tile({ icon: Icon, label, status, state, onClick }: { icon: LucideIcon; label: string; status: string; state: TileState; onClick?: () => void }) {
  const style = tileStyles[state]
  const content = (
    <>
      <Icon className={`h-6 w-6 sm:h-7 sm:w-7 ${style.icon}`} strokeWidth={1.75} />
      <span className="mt-2 block font-display text-[13px] font-bold leading-tight text-white sm:mt-3 sm:text-[15px]">{label}</span>
      <span className={`mt-1 block font-mono text-[9px] font-semibold uppercase leading-tight tracking-[0.08em] sm:text-[10px] sm:tracking-[0.1em] ${style.status}`}>{status}</span>
    </>
  )
  const className = `rounded-[2px] border p-2.5 text-left transition sm:p-3 ${style.box}`
  return onClick ? (
    <button type="button" onClick={onClick} aria-pressed={state !== 'idle'} className={`${className} hover:border-white/40`}>
      {content}
    </button>
  ) : (
    <div className={className}>{content}</div>
  )
}

/** Outline of a house (gable roof) or a flat-roof building with the appliances inside. */
function Building({ roof, caption, display, children }: { roof: 'gable' | 'flat'; caption: string; display?: ReactNode; children: ReactNode }) {
  return (
    <div>
      {roof === 'gable' ? (
        <svg viewBox="0 0 400 64" preserveAspectRatio="none" className="block h-12 w-full md:h-16" aria-hidden>
          <path d="M2 62 L200 4 L398 62 Z" className="fill-navy-2 stroke-brand-soft/60" strokeWidth={2} vectorEffect="non-scaling-stroke" />
        </svg>
      ) : (
        <div className="mx-[3%] h-3 border-x-2 border-t-2 border-brand-soft/60 bg-navy-2" />
      )}
      <div className="mx-[3%] border-x-2 border-b-2 border-brand-soft/60 grid-dark p-2.5 md:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-mist">{caption}</p>
          {display}
        </div>
        <div className="grid grid-cols-3 gap-1.5 sm:gap-2">{children}</div>
      </div>
      <div className="h-2 bg-[repeating-linear-gradient(90deg,#a9bcd0_0_10px,transparent_10px_16px)] opacity-30" />
    </div>
  )
}

function Choice({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`min-h-11 rounded-[2px] border px-3 py-2 text-sm font-bold leading-tight transition ${active ? 'border-brand bg-brand-50 text-navy ring-2 ring-brand-100' : 'border-line text-steel hover:border-brand-300'}`}
    >
      {children}
    </button>
  )
}

function Panel({ step, title, children }: { step?: string; title: string; children?: ReactNode }) {
  return (
    <div>
      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-steel">
        {step && <span className="text-brand-ink">{step} · </span>}
        {title}
      </p>
      {children && <div className="mt-2">{children}</div>}
    </div>
  )
}

function Result({ value, detail, tone = 'brand' }: { value: string; detail: ReactNode; tone?: 'brand' | 'fault' | 'signal' }) {
  const colors = { brand: 'text-white', fault: 'text-fault', signal: 'text-signal' }
  return (
    <div className="rounded-[2px] bg-navy p-5 text-white">
      <p className={`font-display text-4xl font-black leading-none font-condensed md:text-5xl ${colors[tone]}`}>{value}</p>
      <div className="mt-2 text-sm leading-6 text-haze">{detail}</div>
    </div>
  )
}

function Actions({ primary, whatsapp }: { primary: { label: string; href: string }; whatsapp: string }) {
  return (
    <div className="grid gap-2">
      <Link href={primary.href} className="inline-flex h-12 items-center justify-center gap-2 rounded-[2px] bg-navy px-4 font-display font-bold text-white transition hover:bg-brand-ink">
        {primary.label} <ArrowRight className="h-4 w-4" />
      </Link>
      <a
        href={whatsappLink(whatsapp)}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-11 items-center justify-center gap-2 rounded-[2px] border border-line text-sm font-bold text-navy transition hover:border-brand hover:bg-brand-50"
      >
        <MessageCircle className="h-4 w-4" /> Preguntar por WhatsApp
      </a>
    </div>
  )
}

/** Phones: choose, then the building, then the result. Desktop: building on the left, choose and result on the right. */
function SceneLayout({ building, choose, result }: { building: ReactNode; choose: ReactNode; result: ReactNode }) {
  return (
    <div className="mt-10 grid items-start gap-5 lg:grid-cols-[1.4fr_1fr] lg:grid-rows-[auto_1fr] lg:gap-x-6">
      <div className="grid gap-5 rounded-[2px] border border-line bg-white p-5 lg:col-start-2 lg:row-start-1">{choose}</div>
      <div className="lg:col-start-1 lg:row-span-2 lg:row-start-1">{building}</div>
      <div className="grid gap-3 lg:col-start-2 lg:row-start-2">{result}</div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Casa + EcoPower                                                     */
/* ------------------------------------------------------------------ */

const USABLE = 0.85

/** Running watts; the fridge and the pump need twice that to start, and only draw part of the time. */
const houseLoads = [
  { id: 'modem', label: 'Internet', icon: Wifi, watts: 20, duty: 1, surge: 1 },
  { id: 'lights', label: '4 focos', icon: Lightbulb, watts: 40, duty: 1, surge: 1 },
  { id: 'fans', label: '2 ventiladores', icon: Fan, watts: 120, duty: 1, surge: 1 },
  { id: 'fridge', label: 'Refri', icon: Refrigerator, watts: 150, duty: 0.4, surge: 2 },
  { id: 'tv', label: 'Tele', icon: Tv, watts: 100, duty: 1, surge: 1 },
  { id: 'laptop', label: 'Laptop', icon: Laptop, watts: 80, duty: 1, surge: 1 },
  { id: 'pump', label: 'Bomba de agua', icon: Droplets, watts: 750, duty: 0.1, surge: 2 },
  { id: 'ac', label: 'Minisplit', icon: AirVent, watts: 1500, duty: 1, surge: 1 },
  { id: 'cpap', label: 'CPAP', icon: Activity, watts: 60, duty: 1, surge: 1 },
] as const

type HouseLoad = (typeof houseLoads)[number]['id']

function formatHours(hours: number) {
  if (hours >= 24) return '+24 h'
  if (hours < 1) return `${Math.max(5, Math.round((hours * 60) / 5) * 5)} min`
  return `${hours.toLocaleString('es-MX', { maximumFractionDigits: 1 })} h`
}

function stationSlug(model: string) {
  return `estacion-${model.replace('PA ', '').replace('+', '').toLowerCase()}`
}

export function HouseBackupScene() {
  const [stationIndex, setStationIndex] = useState<number | null>(1)
  const [selected, setSelected] = useState<Set<HouseLoad>>(new Set(['modem', 'lights', 'fans', 'fridge', 'tv']))
  const station = stationIndex === null ? null : stations[stationIndex]

  const toggle = (id: HouseLoad) =>
    setSelected((current) => {
      const next = new Set(current)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })

  // Small loads first: the big ones are the ones that "no alcanzan".
  let peak = 0
  let average = 0
  const states = {} as Record<HouseLoad, { state: TileState; status: string }>
  for (const load of houseLoads) {
    if (!selected.has(load.id)) {
      states[load.id] = { state: 'idle', status: 'Apagado' }
    } else if (!station) {
      states[load.id] = { state: 'off', status: 'Sin luz' }
    } else if (peak + load.watts * load.surge <= station.watts) {
      peak += load.watts * load.surge
      average += load.watts * load.duty
      states[load.id] = { state: 'on', status: `${load.watts.toLocaleString('es-MX')} W` }
    } else {
      states[load.id] = { state: 'warn', status: 'No alcanza' }
    }
  }
  const tooBigNames = houseLoads.filter((load) => states[load.id].state === 'warn').map((load) => load.label.toLowerCase())
  const tooBig = tooBigNames.length ? [tooBigNames[0].charAt(0).toUpperCase() + tooBigNames[0].slice(1), ...tooBigNames.slice(1)] : []
  const hours = station && average > 0 ? (station.wh * USABLE) / average : 0
  const whLabel = station ? `${station.wh.toLocaleString('es-MX')} Wh` : ''

  return (
    <SceneLayout
      building={
        <Building roof="gable" caption="Tu casa · 8:30 pm · se fue la luz">
          {houseLoads.map((load) => (
            <Tile key={load.id} icon={load.icon} label={load.label} {...states[load.id]} onClick={() => toggle(load.id)} />
          ))}
        </Building>
      }
      choose={
        <>
          <Panel step="1" title="Elige tu EcoPower">
            <div className="grid grid-cols-3 gap-2 lg:grid-cols-2">
              <Choice active={stationIndex === null} onClick={() => setStationIndex(null)}>
                Sin respaldo
              </Choice>
              {stations.map((item, index) => (
                <Choice key={item.model} active={stationIndex === index} onClick={() => setStationIndex(index)}>
                  {item.wh.toLocaleString('es-MX')} Wh
                </Choice>
              ))}
            </div>
          </Panel>
          <Panel step="2" title="Toca en la casa lo que quieres prender" />
        </>
      }
      result={
        <>
          {!station ? (
            <Result value="Todo se apaga." tone="fault" detail="Sin respaldo, la casa se queda a oscuras hasta que regrese la luz." />
          ) : average === 0 ? (
            <Result value="0 h" detail="Toca los equipos de la casa que quieres mantener prendidos." />
          ) : (
            <Result
              value={`Te aguanta ${formatHours(hours)}`}
              detail={
                <>
                  Con {Math.round(average).toLocaleString('es-MX')} W prendidos en promedio.
                  {tooBig.length > 0 && <span className="mt-1 block font-semibold text-signal">{`${tooBig.join(' y ')}: pide más de lo que da esta EcoPower.`}</span>}
                </>
              }
            />
          )}
          <Actions
            primary={station ? { label: `Ver EcoPower ${whLabel}`, href: `/tienda/${stationSlug(station.model)}` } : { label: 'Calcular con mis equipos', href: '/estaciones-de-energia#calculadora' }}
            whatsapp={`Hola, vi el ejemplo de la casa en fireflyvolts.com. ${station ? `Me interesa la EcoPower ${whLabel}` : 'Quiero respaldo para cuando se va la luz'}.`}
          />
        </>
      }
    />
  )
}

/* ------------------------------------------------------------------ */
/* Consultorio + UPS                                                   */
/* ------------------------------------------------------------------ */

type UpsMode = 'none' | 'interactive' | 'online'

const upsModes: { id: UpsMode; label: string }[] = [
  { id: 'none', label: 'Sin UPS' },
  { id: 'interactive', label: 'UPS interactivo' },
  { id: 'online', label: 'UPS doble conversión' },
]

const clinicLoads: { label: string; icon: LucideIcon; states: Record<UpsMode, [TileState, string]> }[] = [
  { label: 'Ultrasonido', icon: Activity, states: { none: ['off', 'Se apaga'], interactive: ['warn', 'Puede reiniciarse'], online: ['on', 'Ni se entera'] } },
  { label: 'Monitor de signos', icon: HeartPulse, states: { none: ['off', 'Se apaga'], interactive: ['warn', 'Puede reiniciarse'], online: ['on', 'Ni se entera'] } },
  { label: 'Expediente', icon: Monitor, states: { none: ['off', 'Se apaga'], interactive: ['on', 'Da tiempo de guardar'], online: ['on', 'Sigue'] } },
  { label: 'Internet', icon: Wifi, states: { none: ['off', 'Se cae'], interactive: ['on', 'Sigue'], online: ['on', 'Sigue'] } },
  { label: 'Refri de vacunas', icon: Snowflake, states: { none: ['off', 'Pierde el frío'], interactive: ['warn', 'Pocos minutos'], online: ['on', 'Horas con baterías extra'] } },
  { label: 'Minisplit', icon: AirVent, states: { none: ['off', 'Se apaga'], interactive: ['idle', 'Va con regulador'], online: ['idle', 'Va con regulador'] } },
]

const clinicResults: Record<UpsMode, { value: string; detail: string; tone: 'brand' | 'fault' | 'signal' }> = {
  none: { value: 'Todo se apaga.', detail: 'Y el ultrasonido tarda minutos en volver a arrancar.', tone: 'fault' },
  interactive: { value: 'Alcanza para la compu.', detail: 'Para equipo médico se queda corto: el cambio a batería lo puede reiniciar.', tone: 'signal' },
  online: { value: 'Ni se entera.', detail: 'El equipo trabaja siempre desde la batería: 0 ms de corte.', tone: 'brand' },
}

export function ClinicBackupScene() {
  const [mode, setMode] = useState<UpsMode>('online')
  const result = clinicResults[mode]
  return (
    <SceneLayout
      building={
        <Building roof="flat" caption="Tu consultorio · 11:00 am · se fue la luz">
          {clinicLoads.map((load) => (
            <Tile key={load.label} icon={load.icon} label={load.label} state={load.states[mode][0]} status={load.states[mode][1]} />
          ))}
        </Building>
      }
      choose={
        <Panel title="¿Con qué lo proteges?">
          <div className="grid grid-cols-3 gap-2 lg:grid-cols-1">
            {upsModes.map((item) => (
              <Choice key={item.id} active={mode === item.id} onClick={() => setMode(item.id)}>
                {item.label}
              </Choice>
            ))}
          </div>
        </Panel>
      }
      result={
        <>
          <Result value={result.value} detail={result.detail} tone={result.tone} />
          <Actions primary={{ label: '¿Qué UPS necesito?', href: '/ups#cuestionario' }} whatsapp="Hola, vi el ejemplo del consultorio en fireflyvolts.com y quiero un UPS." />
        </>
      }
    />
  )
}

/* ------------------------------------------------------------------ */
/* Voltaje: local o casa + regulador                                   */
/* ------------------------------------------------------------------ */

type Moment = 'normal' | 'sag' | 'surge'

const moments: { id: Moment; label: string; volts: number }[] = [
  { id: 'normal', label: '10 am', volts: 127 },
  { id: 'sag', label: '4 pm · bajón', volts: 104 },
  { id: 'surge', label: 'Regresa la luz', volts: 180 },
]

type VoltageLoad = { label: string; icon: LucideIcon; sag: [TileState, string]; surge: [TileState, string] }

const voltageLoads: Record<'shop' | 'home', VoltageLoad[]> = {
  shop: [
    { label: 'Aires', icon: AirVent, sag: ['off', 'Se apagan'], surge: ['off', 'Puede quemarse'] },
    { label: 'Refri y vitrina', icon: Refrigerator, sag: ['warn', 'Compresor forzado'], surge: ['off', 'Puede quemarse'] },
    { label: 'Caja y terminal', icon: CreditCard, sag: ['on', 'Sigue'], surge: ['warn', 'Se reinicia'] },
    { label: 'Cámaras', icon: Cctv, sag: ['on', 'Siguen'], surge: ['warn', 'Se reinician'] },
    { label: 'Internet', icon: Wifi, sag: ['on', 'Sigue'], surge: ['warn', 'Se reinicia'] },
    { label: 'Bomba de agua', icon: Droplets, sag: ['warn', 'Se calienta'], surge: ['off', 'Puede quemarse'] },
  ],
  home: [
    { label: 'Minisplit recámara', icon: AirVent, sag: ['off', 'Se apaga'], surge: ['off', 'Puede quemarse'] },
    { label: 'Minisplit sala', icon: AirVent, sag: ['off', 'Se apaga'], surge: ['off', 'Puede quemarse'] },
    { label: 'Refri', icon: Refrigerator, sag: ['warn', 'Compresor forzado'], surge: ['off', 'Puede quemarse'] },
    { label: 'Tele', icon: Tv, sag: ['on', 'Sigue'], surge: ['off', 'Puede quemarse'] },
    { label: 'Internet', icon: Wifi, sag: ['on', 'Sigue'], surge: ['warn', 'Se reinicia'] },
    { label: 'Bomba de agua', icon: Droplets, sag: ['warn', 'Se calienta'], surge: ['off', 'Puede quemarse'] },
  ],
}

const voltageResults: Record<Moment, { without: string; with: string }> = {
  normal: { without: 'A esta hora todo va bien.', with: 'A esta hora todo va bien.' },
  sag: { without: 'El voltaje baja y los aires se apagan para protegerse.', with: 'El regulador sube el voltaje a 127 V. Nada se apaga.' },
  surge: { without: 'El pico llega directo a las tarjetas de tus equipos.', with: 'El supresor absorbe el pico y el regulador entrega 127 V.' },
}

function Readout({ label, volts, tone }: { label: string; volts: number; tone: 'brand' | 'signal' | 'fault' }) {
  const colors = { brand: 'text-brand-soft', signal: 'text-signal', fault: 'text-fault' }
  return (
    <span className="flex items-baseline gap-2 border border-white/15 bg-black/30 px-2.5 py-1">
      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-mist">{label}</span>
      <span className={`font-mono text-lg font-bold tabular-nums ${colors[tone]}`}>{volts} V</span>
    </span>
  )
}

export function VoltageScene({ place = 'shop' }: { place?: 'shop' | 'home' }) {
  const [moment, setMoment] = useState<Moment>('sag')
  const [regulated, setRegulated] = useState(false)
  const current = moments.find((item) => item.id === moment)!
  const streetTone = moment === 'normal' ? 'brand' : moment === 'sag' ? 'signal' : 'fault'
  const loads = voltageLoads[place]

  const stateFor = (load: VoltageLoad): [TileState, string] => {
    if (moment === 'normal') return ['on', 'Bien']
    if (regulated) return ['on', moment === 'sag' ? '127 V estable' : 'Protegido']
    return load[moment]
  }

  const tone = moment === 'normal' || regulated ? 'brand' : moment === 'sag' ? 'signal' : 'fault'

  return (
    <SceneLayout
      building={
        <Building
          roof={place === 'home' ? 'gable' : 'flat'}
          caption={place === 'home' ? 'Tu casa' : 'Tu local'}
          display={
            <span className="flex flex-wrap items-center gap-2">
              <Readout label="Calle" volts={current.volts} tone={streetTone} />
              <ArrowRight className="h-4 w-4 text-mist" />
              <Readout label="Equipos" volts={regulated ? 127 : current.volts} tone={regulated || moment === 'normal' ? 'brand' : streetTone} />
            </span>
          }
        >
          {loads.map((load) => {
            const [state, status] = stateFor(load)
            return <Tile key={load.label} icon={load.icon} label={load.label} state={state} status={status} />
          })}
        </Building>
      }
      choose={
        <>
          <Panel step="1" title="¿Qué hora es?">
            <div className="grid grid-cols-3 gap-2">
              {moments.map((item) => (
                <Choice key={item.id} active={moment === item.id} onClick={() => setMoment(item.id)}>
                  {item.label}
                </Choice>
              ))}
            </div>
          </Panel>
          <Panel step="2" title="¿Tienes regulador?">
            <div className="grid grid-cols-2 gap-2">
              <Choice active={!regulated} onClick={() => setRegulated(false)}>
                No
              </Choice>
              <Choice active={regulated} onClick={() => setRegulated(true)}>
                Regulador + supresor
              </Choice>
            </div>
          </Panel>
        </>
      }
      result={
        <>
          <Result
            value={regulated || moment === 'normal' ? '127 V parejos' : `${current.volts} V en tus equipos`}
            tone={tone}
            detail={regulated ? voltageResults[moment].with : voltageResults[moment].without}
          />
          <Actions
            primary={{ label: 'Calcular mi regulador', href: '/reguladores#calculadora' }}
            whatsapp={`Hola, vi el ejemplo del voltaje en fireflyvolts.com y quiero un regulador para mi ${place === 'home' ? 'casa' : 'negocio'}.`}
          />
        </>
      }
    />
  )
}

/* ------------------------------------------------------------------ */
/* Empresa + BESS (peak shaving)                                       */
/* ------------------------------------------------------------------ */

/** One illustrative day of a hotel or plant, kW per hour, with a sharp afternoon peak. */
const dayDemand = [300, 290, 280, 280, 300, 350, 420, 480, 520, 540, 560, 600, 700, 820, 780, 640, 560, 520, 560, 600, 520, 440, 360, 320]
const PEAK = Math.max(...dayDemand)
const NIGHT_HOURS = 6
const ROUND_TRIP = 0.9

const bessOptions: { id: string; label: string; cap: number }[] = [
  { id: 'none', label: 'Sin BESS', cap: PEAK },
  { id: 'small', label: 'BESS chico', cap: 700 },
  { id: 'large', label: 'BESS grande', cap: 620 },
]

export function PeakShavingScene() {
  const [optionId, setOptionId] = useState('small')
  const option = bessOptions.find((item) => item.id === optionId)!
  const withBess = option.id !== 'none'
  const discharged = dayDemand.reduce((sum, value) => sum + Math.max(0, value - option.cap), 0)
  const rechargePerHour = withBess ? discharged / ROUND_TRIP / NIGHT_HOURS : 0
  const cut = Math.round(((PEAK - option.cap) / PEAK) * 100)

  const x0 = 40
  const step = 24.5
  const y = (kw: number) => 268 - kw * 0.2667
  const capY = y(option.cap)

  return (
    <SceneLayout
      building={
        <div className="overflow-hidden rounded-[2px] border-2 border-brand-soft/40 bg-navy">
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 pt-4">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-mist">Tu demanda en un día · kW · ejemplo</p>
            <span className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-mist">
              <span className="flex items-center gap-1.5">
                <span className="block h-2.5 w-2.5 bg-brand-soft/35" /> De la red
              </span>
              {withBess && (
                <>
                  <span className="flex items-center gap-1.5">
                    <span className="block h-2.5 w-2.5 bg-brand-soft" /> Lo da la batería
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="block h-2.5 w-2.5 bg-signal" /> Recarga de noche
                  </span>
                </>
              )}
            </span>
          </div>
          <svg viewBox="0 0 640 300" className="block h-auto w-full" role="img" aria-label="Demanda de un día con y sin BESS: la batería recorta el pico de la tarde y se recarga de noche.">
            {[28, 88, 148, 208, 268].map((lineY) => (
              <line key={lineY} x1={x0} x2={628} y1={lineY} y2={lineY} className="stroke-white/[0.07]" strokeWidth={1} />
            ))}
            {dayDemand.map((value, hour) => {
              const x = x0 + hour * step + 3.5
              const grid = Math.min(value, option.cap)
              const isPeak = !withBess && value === PEAK
              const recharge = hour < NIGHT_HOURS ? rechargePerHour : 0
              return (
                <g key={hour}>
                  <rect x={x} y={y(grid)} width={17.5} height={268 - y(grid)} className={isPeak ? 'fill-fault' : 'fill-brand-soft/35'} />
                  {value > option.cap && <rect x={x} y={y(value)} width={17.5} height={y(option.cap) - y(value)} className="fill-brand-soft" />}
                  {recharge > 0 && <rect x={x} y={y(value + recharge)} width={17.5} height={y(value) - y(value + recharge)} className="fill-signal" />}
                </g>
              )
            })}
            <path d={`M${x0} ${capY} H628`} strokeDasharray="6 4" strokeWidth={2} className={withBess ? 'stroke-white' : 'stroke-fault'} />
            <text x={x0 + 4} y={capY - 8} fontSize={12} letterSpacing={0.6} className={`font-mono font-semibold uppercase ${withBess ? 'fill-white' : 'fill-fault'}`}>
              {withBess ? `Lo que ve la CFE · ${option.cap} kW` : `Pico que te cobran · ${PEAK} kW`}
            </text>
            {[
              [0, '12 am'],
              [6, '6 am'],
              [12, '12 pm'],
              [18, '6 pm'],
            ].map(([hour, text]) => (
              <text key={text} x={x0 + Number(hour) * step + 3.5} y={290} fontSize={11} className="fill-mist font-mono uppercase">
                {text}
              </text>
            ))}
          </svg>
        </div>
      }
      choose={
        <Panel title="¿Con qué batería?">
          <div className="grid grid-cols-3 gap-2 lg:grid-cols-1">
            {bessOptions.map((item) => (
              <Choice key={item.id} active={optionId === item.id} onClick={() => setOptionId(item.id)}>
                {item.label}
              </Choice>
            ))}
          </div>
        </Panel>
      }
      result={
        <>
          {withBess ? (
            <Result
              value={`−${cut} % de pico`}
              detail={`La CFE registra ${option.cap} kW en vez de ${PEAK} kW. La batería entrega ${discharged.toLocaleString('es-MX')} kWh en la tarde y se recarga de noche.`}
            />
          ) : (
            <Result value={`${PEAK} kW`} tone="fault" detail="Tu momento más alto. Con ese pico se calcula tu cargo por demanda del mes." />
          )}
          <Actions primary={{ label: 'Analizar mi recibo', href: '#diagnostico' }} whatsapp="Hola, vi el ejemplo de peak shaving en fireflyvolts.com y quiero que revisen mi recibo." />
        </>
      }
    />
  )
}
