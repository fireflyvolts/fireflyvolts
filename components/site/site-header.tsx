'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowRight, ChevronDown, Menu, MessageCircle, X } from 'lucide-react'
import { Logo } from '@/components/logo'
import { CartButton } from '@/components/store/cart'
import { WHATSAPP_DISPLAY, whatsappLink } from '@/lib/contact'
import { mainProducts, moreProducts } from '@/lib/products'
import { sectors } from '@/lib/sectors'

type MenuItem = { href: string; title: string; detail: string }

const productItems: MenuItem[] = mainProducts.map((product) => ({ href: product.href ?? '/', title: product.short, detail: product.tool }))
const sectorItems: MenuItem[] = sectors.map((sector) => ({ href: sector.href, title: sector.name, detail: sector.tagline }))
const moreItems: MenuItem[] = [
  ...moreProducts.map((product) => ({ href: product.href ?? '/', title: product.short, detail: product.tool })),
  { href: '/que-es-peak-shaving', title: 'Guía de peak shaving', detail: 'Qué es el cargo por demanda y cómo bajarlo' },
  { href: '/#como-trabajamos', title: 'Cómo trabajamos', detail: 'Del diagnóstico a la póliza de mantenimiento' },
]

function Dropdown({ label, items, active }: { label: string; items: MenuItem[]; active: boolean }) {
  return (
    <div className="group relative">
      <button
        type="button"
        className={`inline-flex items-center px-3 py-2 transition hover:text-navy ${active ? 'text-navy' : ''}`}
      >
        {label}
        <ChevronDown className="ml-1 h-4 w-4" />
      </button>
      <div className="invisible absolute left-0 top-full w-[22rem] pt-2 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
        <div className="grid rounded-[2px] border border-line bg-white p-1.5 shadow-[0_30px_60px_-30px_rgba(10,22,40,0.45)]">
          {items.map((item) => (
            <Link key={item.href} href={item.href} className="border-l-2 border-transparent px-4 py-3 transition hover:border-brand hover:bg-cloud">
              <span className="block font-display font-bold text-navy">{item.title}</span>
              <span className="block text-xs font-medium leading-5 text-steel">{item.detail}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

/** Header shared by every page. "Cotizar" jumps to the page's own #cotizar form. */
export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const isIn = (items: MenuItem[]) => items.some((item) => item.href === pathname)
  const close = () => setOpen(false)

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-navy text-mist">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-4 px-5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] md:px-8">
          <span className="truncate">Distribuidor autorizado Power-All · Mérida, Yucatán</span>
          <a href={whatsappLink('Hola, vengo de fireflyvolts.com y quiero una cotización.')} className="hidden items-center gap-1.5 text-white hover:text-brand-soft sm:inline-flex">
            <MessageCircle className="h-3.5 w-3.5" /> WhatsApp {WHATSAPP_DISPLAY}
          </a>
        </div>
      </div>

      <div className="border-b border-line bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-4 px-5 md:px-8">
          <Link href="/" aria-label="Firefly Volts inicio">
            <Logo />
          </Link>

          <nav className="hidden items-center gap-1 text-sm font-semibold text-steel lg:flex">
            <Dropdown label="Productos" items={productItems} active={isIn(productItems)} />
            <Dropdown label="Sectores" items={sectorItems} active={isIn(sectorItems)} />
            <Link href="/tienda" className={`px-3 py-2 transition hover:text-navy ${pathname.startsWith('/tienda') ? 'text-navy' : ''}`}>
              Tienda
            </Link>
            <Dropdown label="Más soluciones" items={moreItems} active={isIn(moreItems)} />
          </nav>

          <div className="flex items-center gap-2">
            <CartButton />
            <a
              href={pathname.startsWith('/tienda') ? '/#cotizar' : '#cotizar'}
              className="inline-flex h-10 items-center rounded-[2px] bg-navy px-3 font-display text-sm font-bold text-white transition hover:bg-brand-ink sm:px-4"
            >
              Cotizar
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
            <button
              type="button"
              aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-line text-navy lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <nav className="max-h-[calc(100vh-7.5rem)] overflow-y-auto border-b border-line bg-white px-5 py-4 lg:hidden">
          <Link href="/tienda" onClick={close} className="flex items-center justify-between rounded-[2px] bg-navy px-4 py-3 font-display font-bold text-white">
            Tienda: compra directo <ArrowRight className="h-4 w-4" />
          </Link>
          {[
            { label: 'Productos', items: productItems },
            { label: 'Sectores', items: sectorItems },
            { label: 'Más soluciones', items: moreItems },
          ].map((group) => (
            <div key={group.label} className="mt-5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-ink">{group.label}</p>
              <div className="mt-2 grid border-t border-line">
                {group.items.map((item) => (
                  <Link key={item.href} href={item.href} onClick={close} className="border-b border-line py-3 font-display font-bold text-navy">
                    {item.title}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </nav>
      )}
    </header>
  )
}
