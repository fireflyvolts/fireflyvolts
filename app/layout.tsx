import React from "react"
import type { Metadata } from 'next'
import { Archivo, Geist, IBM_Plex_Mono, IBM_Plex_Sans } from 'next/font/google'
import Script from 'next/script'
import { Analytics } from '@vercel/analytics/next'
import { MetaPixel } from '@/components/meta-pixel'
import { CartProvider } from '@/components/store/cart'
import './globals.css'

/** Industrial type system: condensed Archivo for headlines, IBM Plex for text and technical labels. */
const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-archivo' })
const plexSans = IBM_Plex_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-plex-sans' })
const plexMono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['500', '600'], variable: '--font-plex-mono' })
/** Kept only for the BESS ads landing, which keeps its original look. */
const geist = Geist({ subsets: ['latin'], variable: '--font-geist' })

export const metadata: Metadata = {
  metadataBase: new URL('https://www.fireflyvolts.com'),
  title: 'Firefly Volts | Respaldo y protección eléctrica en Mérida',
  description:
    'UPS, reguladores, estaciones de energía EcoPower y baterías BESS de Power-All, instalados en Mérida. Calcula qué necesitas y recibe tu cotización.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'es_MX',
    siteName: 'Firefly Volts',
    title: 'Respaldo y protección eléctrica en Mérida | Firefly Volts',
    description: 'UPS, reguladores, estaciones de energía y baterías BESS de Power-All, instalados en Mérida.',
    url: '/',
    images: [
      {
        url: '/firefly-volts-og.png',
        width: 1200,
        height: 630,
        alt: 'Firefly Volts',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Respaldo y protección eléctrica en Mérida | Firefly Volts',
    description: 'UPS, reguladores, estaciones de energía y baterías BESS de Power-All, instalados en Mérida.',
    images: ['/firefly-volts-og.png'],
  },
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/favicon-firefly-96.png',
        type: 'image/png',
        sizes: '96x96',
      },
      {
        url: '/LOGO_FV-17.png',
        type: 'image/png',
        sizes: '32x32',
      },
    ],
    shortcut: '/favicon-firefly-96.png',
    apple: '/apple-icon.jpg',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${archivo.variable} ${plexSans.variable} ${plexMono.variable} ${geist.variable}`}>
      <head>
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-340JFFWW76"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-340JFFWW76');
gtag('config', 'AW-18325533736');`}
        </Script>
      </head>
      <body className="font-sans antialiased">
        <MetaPixel />
        <CartProvider>{children}</CartProvider>
        <Analytics />
      </body>
    </html>
  )
}
