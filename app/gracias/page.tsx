import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, BookOpen, CheckCircle2, Mail, ReceiptText } from 'lucide-react'
import { Logo } from '@/components/logo'
import { ConversionTracker } from './conversion-tracker'

export const metadata: Metadata = {
  title: 'Gracias por contactarnos | Firefly Volts',
  description: 'Recibimos tus datos. Un asesor de Firefly Volts te escribe por WhatsApp en menos de 24 horas hábiles.',
  robots: {
    index: false,
    follow: false,
  },
}

export default function ThankYouPage() {
  return (
    <div className="min-h-screen bg-cloud text-navy">
      <ConversionTracker />

      <header className="border-b border-line bg-white">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5 md:px-8">
          <Link href="/" aria-label="Ir al inicio de Firefly Volts">
            <Logo />
          </Link>
          <a
            href="mailto:ventas@fireflyvolts.com"
            className="inline-flex items-center text-sm font-bold text-steel transition hover:text-brand-ink"
          >
            <Mail className="mr-2 h-4 w-4" />
            <span className="hidden sm:inline">ventas@fireflyvolts.com</span>
            <span className="sm:hidden">Correo</span>
          </a>
        </div>
      </header>

      <main className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_12%,rgba(14,165,233,.16),transparent_32%),linear-gradient(to_right,rgba(14,165,233,.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(14,165,233,.04)_1px,transparent_1px)] bg-[size:auto,48px_48px,48px_48px]" />
        <div className="relative mx-auto max-w-4xl px-5 py-14 md:px-8 md:py-24">
          <section className="rounded-[4px] border border-line bg-white p-7 shadow-2xl shadow-slate-950/8 sm:p-10 md:p-14">
            <div className="flex h-16 w-16 items-center justify-center rounded-[3px] bg-brand-50 text-brand">
              <CheckCircle2 className="h-9 w-9" />
            </div>
            <p className="font-display mt-8 text-sm font-extrabold uppercase tracking-[0.18em] text-brand-ink">Solicitud recibida</p>
            <h1 className="font-display mt-3 text-4xl font-extrabold tracking-[-0.04em] sm:text-5xl md:text-6xl">
              Gracias. Ya tenemos tus datos.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-steel">
              Un asesor revisa lo que nos mandaste, incluido el resultado de tu calculadora o cuestionario, y te escribe por WhatsApp en menos de 24 horas hábiles.
            </p>

            <div className="mt-9 grid gap-4 rounded-[3px] border border-line bg-cloud p-6 sm:grid-cols-[auto_1fr]">
              <div className="flex h-11 w-11 items-center justify-center rounded-[2px] bg-white text-brand shadow-sm">
                <ReceiptText className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display font-extrabold">¿Qué sigue?</p>
                <p className="mt-1 leading-7 text-steel">
                  Ten a la mano la lista o fotos de tus equipos (y tu recibo de CFE si es un proyecto de baterías). Con eso te mandamos modelo, precio e instalación, o agendamos una visita sin costo.
                </p>
              </div>
            </div>

            <Link
              href="/que-es-peak-shaving"
              className="group mt-6 flex flex-col gap-5 rounded-[3px] border border-brand-200 bg-brand-50 p-6 transition hover:border-brand-300 hover:bg-brand-100/70 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[2px] bg-white text-brand shadow-sm">
                  <BookOpen className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-display font-extrabold">¿Tu empresa paga cargo por demanda?</p>
                  <p className="mt-1 text-sm leading-6 text-steel">
                    Conoce cómo funciona el peak shaving y cuándo conviene evaluar baterías BESS.
                  </p>
                </div>
              </div>
              <span className="font-display inline-flex shrink-0 items-center font-extrabold text-brand-ink group-hover:text-brand-ink">
                Aprende más
                <ArrowRight className="ml-2 h-4 w-4 transition group-hover:translate-x-1" />
              </span>
            </Link>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/"
                className="font-display inline-flex h-12 items-center justify-center rounded-[2px] bg-navy px-6 font-extrabold text-white transition hover:bg-slate-800"
              >
                Volver al inicio
              </Link>
              <a
                href="mailto:ventas@fireflyvolts.com"
                className="inline-flex h-12 items-center justify-center rounded-[2px] border border-line bg-white px-6 font-bold text-ink transition hover:border-brand-300 hover:text-brand-ink"
              >
                Escribir a ventas
              </a>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}
