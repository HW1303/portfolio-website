import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { AnkerScroll } from '@/components/anker-scroll'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const beschreibung =
  'Portfolio von Hauke Werner: Case Studies zu Prozessanalyse, Workflow-Automatisierung und Datenaufbereitung.'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.hauke-werner.de'),
  title: {
    default: 'Hauke Werner – Prozessanalyse & Automatisierung',
    // Unterseiten: „Projekttitel – Hauke Werner“
    template: '%s – Hauke Werner',
  },
  description: beschreibung,
  alternates: { canonical: '/' },
  // Vorschau beim Teilen des Links (Bild: app/opengraph-image.png)
  openGraph: {
    title: 'Hauke Werner – Prozessanalyse & Automatisierung',
    description: beschreibung,
    url: 'https://www.hauke-werner.de',
    siteName: 'Hauke Werner',
    locale: 'de_DE',
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: 'Hauke Werner – Prozessanalyse & Automatisierung', description: beschreibung },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#1d1d1f',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="de"
      // weiches Scrollen zu Abschnitten (z. B. „Projekte ansehen“), aber nicht beim Seitenwechsel
      data-scroll-behavior="smooth"
      className={`light ${inter.variable}`}
    >
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        {children}
        <AnkerScroll />

        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}