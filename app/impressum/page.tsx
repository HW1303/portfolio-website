import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { cardStatisch as card, grauVerlauf } from '@/lib/styles'

export const metadata: Metadata = {
  title: 'Impressum',
  // Pflichtseite, soll nicht in den Suchergebnissen auftauchen
  robots: { index: false, follow: true },
}

export default function ImpressumPage() {
  return (
    <>
      <SiteHeader />

      <main className="min-h-[70vh] bg-white" style={grauVerlauf}>
        <div className="mx-auto w-full max-w-[920px] px-5 pt-12 pb-20 sm:px-10 sm:pt-16">
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-sm text-[#0071e3] hover:underline"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Zurück zur Startseite
          </Link>

          <h1 className="intro-up mt-10 text-[clamp(36px,5vw,56px)] leading-none font-bold tracking-[-0.04em]">
            Impressum
          </h1>

          <div className={`intro-up mt-10 p-8 text-[16px] leading-relaxed text-[#424245] sm:p-12 [&>section+section]:mt-8 [&>section+section]:border-t [&>section+section]:border-black/[0.06] [&>section+section]:pt-8 ${card}`} style={{ animationDelay: '150ms' }}>
            <section>
              <h2 className="text-[19px] font-semibold tracking-tight text-[#1d1d1f]">
                Angaben gemäß § 18 Abs. 1 MStV
              </h2>

              <p className="mt-3">
                Hauke Werner
                <br />
                Jakobstraße 39B
                <br />
                95447 Bayreuth
              </p>
            </section>

            <section>
              <h2 className="text-[19px] font-semibold tracking-tight text-[#1d1d1f]">Kontakt</h2>

              <p className="mt-3">
                E-Mail:{' '}
                <a
                  href="mailto:kontakt@hauke-werner.de"
                  className="text-[#0071e3] hover:underline"
                >
                  kontakt@hauke-werner.de
                </a>
                <br />
                Telefon:{' '}
                <a
                  href="tel:+491794178724"
                  className="text-[#0071e3] hover:underline"
                >
                  +49 179 4178724
                </a>
              </p>
            </section>
          </div>
        </div>
      </main>

      <SiteFooter />
    </>
  )
}