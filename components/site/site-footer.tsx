import Link from 'next/link'
import { Logo } from '@/components/logo'
import { SALES_EMAIL, WHATSAPP_DISPLAY, whatsappLink } from '@/lib/contact'
import { mainProducts, moreProducts } from '@/lib/products'
import { sectors } from '@/lib/sectors'
import { WhatsAppButton } from './whatsapp-button'

const heading = 'font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-soft'

export function SiteFooter() {
  return (
    <footer className="grid-dark text-haze">
      <WhatsAppButton />
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 text-sm md:grid-cols-[1.3fr_1fr_1fr_1fr] md:px-8">
        <div>
          <Logo variant="light" />
          <p className="mt-5 max-w-xs leading-6">Respaldo, protección y ahorro eléctrico para casas, negocios e industria en Mérida y la península.</p>
          <p className="mt-5 inline-flex border border-white/20 px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-mist">
            Distribuidor autorizado Power-All
          </p>
        </div>
        <div>
          <p className={heading}>Productos</p>
          <nav className="mt-4 grid gap-2 font-semibold">
            {[...mainProducts, ...moreProducts].map((product) => (
              <Link key={product.id} href={product.href ?? '/'} className="hover:text-white">
                {product.short}
              </Link>
            ))}
          </nav>
        </div>
        <div>
          <p className={heading}>Sectores</p>
          <nav className="mt-4 grid gap-2 font-semibold">
            {sectors.map((sector) => (
              <Link key={sector.id} href={sector.href} className="hover:text-white">
                {sector.name}
              </Link>
            ))}
          </nav>
        </div>
        <div>
          <p className={heading}>Contacto</p>
          <div className="mt-4 grid gap-2 font-semibold">
            <a href={whatsappLink('Hola, vengo de fireflyvolts.com y quiero una cotización.')} className="hover:text-white">WhatsApp {WHATSAPP_DISPLAY}</a>
            <a href={`mailto:${SALES_EMAIL}`} className="hover:text-white">{SALES_EMAIL}</a>
            <Link href="/tienda" className="hover:text-white">Tienda</Link>
            <Link href="/que-es-peak-shaving" className="hover:text-white">Guía de peak shaving</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-5 py-5 font-mono text-[11px] uppercase tracking-[0.12em] text-mist md:px-8">
          © {new Date().getFullYear()} Firefly Volts · Mérida, Yucatán · Equipos Power-All con certificación NOM · CE · ISO 9001
        </p>
      </div>
    </footer>
  )
}
