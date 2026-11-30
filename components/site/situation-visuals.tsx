import type { ReactNode } from 'react'
import { Activity, BatteryLow, Gauge, ReceiptText, RefreshCw, Snowflake, Sun, Waves, Zap, ZapOff, type LucideIcon } from 'lucide-react'
import type { ProductId } from '@/lib/products'

/**
 * Small instrument-style charts for the "¿Te ha pasado?" cards. Each one shows the problem
 * (red or amber) against what the product does (Firefly blue) so the card needs almost no text.
 * They are schematic: shapes, not measurements.
 */

export type VisualKind =
  | 'outage'
  | 'save'
  | 'cold-chain'
  | 'sag'
  | 'voltage'
  | 'cycling'
  | 'surge'
  | 'battery-aging'
  | 'demand'
  | 'capacity'
  | 'solar'
  | 'quality'

export type Visual = { kind: VisualKind; on?: string; off?: string }

type Tone = 'fault' | 'brand' | 'signal'

export const visualMeta: Record<VisualKind, { tag: string; icon: LucideIcon }> = {
  outage: { tag: 'Apagón', icon: ZapOff },
  save: { tag: 'Apagón', icon: ZapOff },
  'cold-chain': { tag: 'Cadena de frío', icon: Snowflake },
  sag: { tag: 'Bajón de voltaje', icon: Waves },
  voltage: { tag: 'Voltaje', icon: Waves },
  cycling: { tag: 'Arranques', icon: RefreshCw },
  surge: { tag: 'Picos', icon: Zap },
  'battery-aging': { tag: 'Baterías', icon: BatteryLow },
  demand: { tag: 'Recibo CFE', icon: ReceiptText },
  capacity: { tag: 'Capacidad', icon: Gauge },
  solar: { tag: 'Solar', icon: Sun },
  quality: { tag: 'Calidad de energía', icon: Activity },
}

const backupName: Partial<Record<ProductId, string>> = {
  ups: 'Con UPS',
  estaciones: 'Con EcoPower',
  reguladores: 'Con regulador',
  bess: 'Con BESS',
}

function legendFor(visual: Visual, product: ProductId): { tone: Tone; label: string }[] {
  const backup = backupName[product] ?? 'Con Firefly'
  switch (visual.kind) {
    case 'outage':
      return [
        { tone: 'fault', label: 'Sin respaldo' },
        { tone: 'brand', label: backup },
      ]
    case 'save':
      return [
        { tone: 'fault', label: 'Sin UPS' },
        { tone: 'brand', label: 'Con UPS' },
      ]
    case 'cold-chain':
      return [
        { tone: 'fault', label: 'Sin respaldo' },
        { tone: 'brand', label: product === 'ups' ? 'UPS + baterías' : backup },
      ]
    case 'sag':
    case 'voltage':
      return [
        { tone: 'signal', label: 'Voltaje de la calle' },
        { tone: 'brand', label: 'Con regulador' },
      ]
    case 'cycling':
      return [
        { tone: 'fault', label: 'Sin regulador' },
        { tone: 'brand', label: 'Con regulador' },
      ]
    case 'surge':
      return [
        { tone: 'fault', label: 'Sin supresor' },
        { tone: 'brand', label: 'Con supresor' },
      ]
    case 'battery-aging':
      return [{ tone: 'brand', label: 'Capacidad de la batería' }]
    case 'demand':
      return [
        { tone: 'fault', label: 'Pico que cobra la CFE' },
        { tone: 'brand', label: 'Tope con BESS' },
      ]
    case 'capacity':
      return [
        { tone: 'fault', label: 'Lo que la red no da' },
        { tone: 'brand', label: 'Lo cubre el BESS' },
      ]
    case 'solar':
      return [
        { tone: 'signal', label: 'Tus paneles' },
        { tone: 'brand', label: 'Tu consumo' },
      ]
    case 'quality':
      return [
        { tone: 'fault', label: 'Con armónicos' },
        { tone: 'brand', label: 'Corregida' },
      ]
  }
}

const swatch: Record<Tone, string> = { fault: 'bg-fault', brand: 'bg-brand-soft', signal: 'bg-signal' }

/** Navy "instrument screen" with a legend and the chart for one situation. */
export function SituationVisual({ visual, product }: { visual: Visual; product: ProductId }) {
  return (
    <div className="overflow-hidden rounded-[2px] bg-navy">
      <div className="grid min-h-[2.6rem] content-start gap-1 px-3 pt-3 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-mist">
        {legendFor(visual, product).map((item) => (
          <span key={item.label} className="flex items-center gap-1.5">
            <span className={`block h-[3px] w-4 ${swatch[item.tone]}`} />
            {item.label}
          </span>
        ))}
      </div>
      <Chart visual={visual} />
    </div>
  )
}

function Frame({ children, label }: { children: ReactNode; label: string }) {
  return (
    <svg viewBox="0 0 320 150" className="block h-auto w-full" role="img" aria-label={label}>
      {[49, 86, 123, 160, 197, 234, 271].map((x) => (
        <line key={`v${x}`} x1={x} x2={x} y1={10} y2={138} className="stroke-white/[0.06]" strokeWidth={1} />
      ))}
      {[18, 47, 76, 105, 134].map((y) => (
        <line key={`h${y}`} x1={12} x2={308} y1={y} y2={y} className="stroke-white/[0.06]" strokeWidth={1} />
      ))}
      {children}
    </svg>
  )
}

function Label({ x, y, children, tone = 'mist', anchor = 'start' }: { x: number; y: number; children: ReactNode; tone?: 'mist' | Tone | 'white'; anchor?: 'start' | 'middle' | 'end' }) {
  const fills = { mist: 'fill-mist', fault: 'fill-fault', brand: 'fill-brand-soft', signal: 'fill-signal', white: 'fill-white' }
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={10} letterSpacing={0.6} className={`font-mono font-semibold uppercase ${fills[tone]}`}>
      {children}
    </text>
  )
}

/** Dashed vertical marker for the moment the power goes out. */
function Cut({ x }: { x: number }) {
  return (
    <>
      <line x1={x} x2={x} y1={14} y2={136} strokeDasharray="3 3" strokeWidth={1.5} className="stroke-signal" />
      <Label x={x + 5} y={22} tone="signal">
        Se va la luz
      </Label>
    </>
  )
}

const line = { fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' } as const

/** Clean and distorted sine waves for the power-quality card. */
function wave(distorted: boolean) {
  const points: string[] = []
  for (let x = 12; x <= 308; x += 2) {
    const t = ((x - 12) / 100) * 2 * Math.PI
    let y = Math.sin(t) * 40
    if (distorted) y += Math.sin(3 * t) * 12 + Math.sin(5 * t) * 7
    points.push(`${x},${(76 - y).toFixed(1)}`)
  }
  return points.join(' ')
}

const demandBars = [32, 30, 28, 34, 46, 60, 68, 86, 98, 74, 64, 90, 100, 82, 56, 40]

function Chart({ visual }: { visual: Visual }) {
  switch (visual.kind) {
    case 'outage':
      return (
        <Frame label="Con respaldo el equipo sigue encendido cuando se va la luz; sin respaldo se apaga.">
          <Cut x={118} />
          <path d="M12 58 H118 L126 122 H308" {...line} strokeWidth={2.5} className="stroke-fault" />
          <path d="M12 44 H308" {...line} strokeWidth={2.5} className="stroke-brand-soft" />
          <Label x={304} y={38} tone="brand" anchor="end">
            {visual.on ?? 'Encendido'}
          </Label>
          <Label x={304} y={116} tone="fault" anchor="end">
            {visual.off ?? 'Apagado'}
          </Label>
        </Frame>
      )
    case 'save':
      return (
        <Frame label="Con UPS tienes minutos para guardar y apagar; sin UPS la computadora se apaga de golpe.">
          <Cut x={100} />
          <path d="M12 62 H100 L108 122 H308" {...line} strokeWidth={2.5} className="stroke-fault" />
          <path d="M12 50 H214 L222 122" {...line} strokeWidth={2.5} className="stroke-brand-soft" />
          <path d="M104 80 H214 M104 76 V84 M214 76 V84" {...line} strokeWidth={1.5} className="stroke-brand-soft" />
          <Label x={159} y={96} tone="brand" anchor="middle">
            Minutos para guardar
          </Label>
          <Label x={114} y={136} tone="fault">
            Se apaga de golpe
          </Label>
        </Frame>
      )
    case 'cold-chain':
      return (
        <Frame label="Sin respaldo la temperatura sube y se pierde el frío; con respaldo se queda en la zona segura.">
          <rect x={12} y={64} width={296} height={38} className="fill-brand-soft/10" />
          <path d="M12 64 H308 M12 102 H308" strokeDasharray="2 4" strokeWidth={1} className="stroke-brand-soft/50" />
          <Label x={304} y={97} tone="brand" anchor="end">
            Zona segura
          </Label>
          <Cut x={110} />
          <path d="M12 86 C40 80 80 92 110 84 C150 74 190 46 230 34 S290 22 308 20" {...line} strokeWidth={2.5} className="stroke-fault" />
          <path d="M12 84 C40 78 70 90 110 82 S170 76 200 84 S270 90 308 82" {...line} strokeWidth={2.5} className="stroke-brand-soft" />
          <Label x={238} y={52} tone="fault">
            Se calienta
          </Label>
        </Frame>
      )
    case 'sag':
      return (
        <Frame label="En la tarde el voltaje de la calle baja hasta que los aires se apagan; con regulador se queda en 127 V.">
          <rect x={12} y={104} width={296} height={30} className="fill-fault/10" />
          <path d="M12 66 C60 64 100 70 140 80 C170 98 190 118 210 116 C235 112 250 86 280 74 S300 68 308 68" {...line} strokeWidth={2.5} className="stroke-signal" />
          <path d="M12 54 H308" {...line} strokeWidth={2.5} className="stroke-brand-soft" />
          <Label x={304} y={48} tone="brand" anchor="end">
            127 V
          </Label>
          <Label x={210} y={130} tone="fault" anchor="middle">
            Los aires se apagan
          </Label>
          <Label x={12} y={147}>8 am</Label>
          <Label x={205} y={147} anchor="middle">
            4 pm
          </Label>
          <Label x={308} y={147} anchor="end">
            9 pm
          </Label>
        </Frame>
      )
    case 'voltage':
      return (
        <Frame label="El voltaje de la calle sube y baja todo el día; con regulador se queda en 127 V.">
          <rect x={12} y={14} width={296} height={20} className="fill-fault/10" />
          <rect x={12} y={110} width={296} height={24} className="fill-fault/10" />
          <Label x={16} y={27} tone="fault">
            Alto
          </Label>
          <Label x={16} y={127} tone="fault">
            Bajo
          </Label>
          <polyline
            points="12,74 34,60 52,88 72,52 92,104 112,62 132,116 152,70 172,40 192,100 212,58 232,112 252,66 272,30 290,96 308,80"
            {...line}
            strokeWidth={2}
            className="stroke-signal"
          />
          <path d="M12 74 H308" {...line} strokeWidth={2.5} className="stroke-brand-soft" />
          <Label x={304} y={68} tone="brand" anchor="end">
            127 V
          </Label>
        </Frame>
      )
    case 'cycling':
      return (
        <Frame label="Sin regulador el aire se apaga y vuelve a prender muchas veces; con regulador sigue encendido.">
          <path d="M12 58 H60 V112 H84 V58 H130 V112 H150 V58 H200 V112 H222 V58 H268 V112 H288 V58 H308" {...line} strokeWidth={2.5} className="stroke-fault" />
          <path d="M12 40 H308" {...line} strokeWidth={2.5} className="stroke-brand-soft" />
          <Label x={304} y={33} tone="brand" anchor="end">
            Siempre encendido
          </Label>
          <Label x={72} y={128} tone="fault" anchor="middle">
            Se apaga
          </Label>
          <Label x={211} y={128} tone="fault" anchor="middle">
            Otra vez
          </Label>
        </Frame>
      )
    case 'surge':
      return (
        <Frame label="Un rayo o el regreso de la luz manda un pico de voltaje; el supresor lo recorta.">
          <path d="M12 86 H146 L152 16 L158 120 L164 66 L170 94 L176 86 H308" {...line} strokeWidth={2} className="stroke-fault" />
          <path d="M12 86 H146 L152 72 L158 94 L164 86 H308" {...line} strokeWidth={2.5} className="stroke-brand-soft" />
          <Label x={162} y={24} tone="fault">
            Pico: quema tarjetas
          </Label>
          <Label x={304} y={80} tone="brand" anchor="end">
            127 V
          </Label>
        </Frame>
      )
    case 'battery-aging': {
      const bars = [
        { h: 100, tone: 'fill-brand-soft' },
        { h: 82, tone: 'fill-brand-soft' },
        { h: 55, tone: 'fill-signal' },
        { h: 28, tone: 'fill-fault' },
      ]
      return (
        <Frame label="La batería de un UPS pierde capacidad cada año hasta quedar por debajo de lo necesario.">
          {bars.map((bar, index) => (
            <rect key={index} x={36 + index * 68} y={124 - bar.h} width={48} height={bar.h} className={bar.tone} />
          ))}
          <path d="M12 79 H308" strokeDasharray="4 3" strokeWidth={1.5} className="stroke-white/60" />
          <Label x={304} y={73} tone="white" anchor="end">
            Mínimo
          </Label>
          {[1, 2, 3, 4].map((year, index) => (
            <Label key={year} x={60 + index * 68} y={140} anchor="middle">
              {`Año ${year}`}
            </Label>
          ))}
        </Frame>
      )
    }
    case 'demand':
    case 'capacity': {
      const top = 66
      const lineY = 128 - top
      return (
        <Frame
          label={
            visual.kind === 'demand'
              ? 'La CFE cobra el pico más alto del mes; el BESS descarga en ese momento y lo recorta.'
              : 'Tus picos pasan de lo que la red te puede dar; el BESS cubre la diferencia.'
          }
        >
          {demandBars.map((value, index) => {
            const x = 14 + index * 18.5
            const barTop = 128 - value
            return (
              <g key={index}>
                <rect x={x} y={Math.max(barTop, lineY)} width={14} height={128 - Math.max(barTop, lineY)} className="fill-brand-soft/40" />
                {value > top && <rect x={x} y={barTop} width={14} height={lineY - barTop} className="fill-fault" />}
              </g>
            )
          })}
          <path d={`M12 ${lineY} H308`} strokeDasharray="5 3" strokeWidth={2} className="stroke-brand-soft" />
          <Label x={16} y={lineY - 6} tone="brand">
            {visual.kind === 'demand' ? 'Tope con BESS' : 'Límite de la red'}
          </Label>
          <Label x={304} y={20} tone="fault" anchor="end">
            {visual.kind === 'demand' ? 'Esto te cobran' : 'Lo que falta'}
          </Label>
        </Frame>
      )
    }
    case 'solar':
      return (
        <Frame label="Tus paneles producen al mediodía y tu consumo fuerte es en la noche; el BESS guarda la energía para cuando la usas.">
          <path d="M86 128 C120 128 130 30 166 30 C202 30 212 128 246 128 Z" strokeWidth={2} className="fill-signal/25 stroke-signal" />
          <path d="M12 104 C60 100 80 96 110 100 S170 108 200 100 C230 90 250 50 272 48 C290 46 300 80 308 92" {...line} strokeWidth={2.5} className="stroke-brand-soft" />
          <path d="M182 46 C210 18 244 18 264 40" {...line} strokeDasharray="4 3" strokeWidth={1.5} className="stroke-white/80" />
          <path d="M266 43 L257 40 L263 33 Z" className="fill-white/80" />
          <Label x={222} y={16} tone="white" anchor="middle">
            El BESS lo guarda
          </Label>
          <Label x={166} y={92} tone="signal" anchor="middle">
            Sobra
          </Label>
          <Label x={86} y={147} anchor="middle">
            6 am
          </Label>
          <Label x={166} y={147} anchor="middle">
            12 pm
          </Label>
          <Label x={246} y={147} anchor="middle">
            6 pm
          </Label>
        </Frame>
      )
    case 'quality':
      return (
        <Frame label="Los armónicos deforman la onda de voltaje; corregida vuelve a ser una onda limpia.">
          <polyline points={wave(true)} {...line} strokeWidth={2} className="stroke-fault" />
          <polyline points={wave(false)} {...line} strokeWidth={2.5} className="stroke-brand-soft" />
        </Frame>
      )
  }
}
