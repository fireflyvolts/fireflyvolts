import type { Metadata } from 'next'
import { SectorPage } from '@/components/site/sector-page'
import { sectorById } from '@/lib/sectors'

const sector = sectorById['consultorios']

export const metadata: Metadata = {
  title: sector.metaTitle,
  description: sector.metaDescription,
  alternates: { canonical: sector.href },
}

export default function Page() {
  return <SectorPage sector={sector} />
}
