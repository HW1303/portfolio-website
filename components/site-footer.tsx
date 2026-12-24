import Link from 'next/link'
import { Mail, Phone } from 'lucide-react'
import { CopyButton } from '@/components/copy-button'
import { ScrollEinblenden } from '@/components/scroll-einblenden'
import { kontakt } from '@/lib/content'
import { LogoHW } from '@/components/logo-hw'
import { KontaktKarte } from '@/components/kontakt-karte'

// Kontaktdaten und Texte stehen in lib/content.ts

const karte = 'rounded-[28px] border border-black/[0.04] bg-white shadow-[0_4px_24px_rgba(0,0,0,0.06)]'
const spaltenTitel = 'mb-1 text-[12px] font-semibold tracking-[0.06em] text-[#6e6e73] uppercase'
const label = 'text-xs font-semibold tracking-[0.06em] text-[#6e6e73] uppercase'

/** prozessEnde: Auf der Startseite läuft die Linie aus „Wie ich arbeite“ bis zur Kontaktkarte weiter. */
export function SiteFooter({ prozessEnde = false }: { prozessEnde?: boolean }) {
  return (
    <footer id="kontakt" className="raster scroll-mt-14">
      {/* Kontakt */}
      <div className="relative mx-auto w-full max-w-[1200px] px-5 pt-24 pb-32 sm:px-10 sm:pb-40">
        {/* Karte selbst sofort deckend (die Linie scheint nicht durch), nur der Inhalt blendet ein */}
        <KontaktKarte hervorheben={prozessEnde}>
          <ScrollEinblenden verschieben={false}>
            <div className="px-8 pt-10 pb-8 text-center sm:px-12">
              <h2 className="text-[clamp(36px,5vw,56px)] leading-none font-bold tracking-[-0.04em]">
                {kontakt.titel}
              </h2>
              <p className="mt-3 text-[19px] text-[#6e6e73]">{kontakt.untertitel}</p>
            </div>
            <div className="grid border-t border-black/[0.06] md:grid-cols-2 md:divide-x md:divide-black/[0.06]">
              <div className="p-8 sm:p-10">
                <p className={`flex items-center gap-2 ${label}`}>
                  <Mail className="size-4 text-[#0071e3]" aria-hidden="true" /> E-Mail
                </p>
                <p className="mt-3 text-[21px] font-semibold tracking-tight break-all select-all">
                  {kontakt.email}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <CopyButton text={kontakt.email} label="Adresse kopieren" />
                  <a href={`mailto:${kontakt.email}`} className="text-[#0071e3] hover:underline">
                    E-Mail schreiben ›
                  </a>
                </div>
              </div>
              <div className="border-t border-black/[0.06] p-8 sm:p-10 md:border-t-0">
                <p className={`flex items-center gap-2 ${label}`}>
                  <Phone className="size-4 text-[#0071e3]" aria-hidden="true" /> Telefon
                </p>
                <p className="mt-3 text-[21px] font-semibold tracking-tight select-all">
                  {kontakt.telefonAnzeige}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <CopyButton text={kontakt.telefonAnzeige} label="Nummer kopieren" />
                  <a href={kontakt.telefonLink} className="text-[#0071e3] hover:underline">
                    Anrufen ›
                  </a>
                </div>
              </div>
            </div>
          </ScrollEinblenden>
        </KontaktKarte>
      </div>

      {/* Dunkle Fußzeile */}
      <div className="bg-[#1d1d1f] text-[#a1a1a6]">
        <div className="w-full px-5 pt-10 pb-6 sm:px-10">
          {/* Vier gleich breite Spalten, damit die Breite gleichmäßig gefüllt ist */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-8 text-[14px] md:grid-cols-4">
            <div className="order-1 col-span-2 md:order-none md:col-span-1">
              <Link href="/" aria-label="Hauke Werner – zur Startseite" className="hw-logo-link inline-flex">
                <LogoHW variante="hell" className="h-10 w-auto" />
              </Link>
              <p className="mt-3 text-[17px] font-semibold tracking-tight text-white">Hauke Werner</p>
              <p className="mt-1">Prozessanalyse &amp; Automatisierung · Bayreuth</p>
            </div>
            {/* Handy: Kontakt in voller Breite zuerst, darunter Seite und Rechtliches nebeneinander */}
            <div className="order-3 flex flex-col gap-2 md:order-none md:items-center">
              <div className="flex flex-col gap-2">
                <p className={spaltenTitel}>Seite</p>
                <Link href="/#projekte" className="transition-colors hover:text-white">
                  Projekte
                </Link>
                <Link href="/#ueber-mich" className="transition-colors hover:text-white">
                  Über mich
                </Link>
                <Link href="/#kontakt" className="transition-colors hover:text-white">
                  Kontakt
                </Link>
              </div>
            </div>
            <div className="order-2 col-span-2 flex flex-col gap-2 md:order-none md:col-span-1 md:items-center">
              <div className="flex flex-col gap-2">
                <p className={spaltenTitel}>Kontakt</p>
                <a href={`mailto:${kontakt.email}`} className="transition-colors hover:text-white">
                  {kontakt.email}
                </a>
                <a href={kontakt.telefonLink} className="transition-colors hover:text-white">
                  {kontakt.telefonAnzeige}
                </a>
              </div>
            </div>
            <div className="order-4 flex flex-col gap-2 md:order-none md:items-end">
              <div className="flex flex-col gap-2">
                <p className={spaltenTitel}>Rechtliches</p>
                <Link href="/impressum" className="transition-colors hover:text-white">
                  Impressum
                </Link>
                <Link href="/datenschutz" className="transition-colors hover:text-white">
                  Datenschutz
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between gap-3 border-t border-white/10 pt-5 text-[13px]">
            <p>© {new Date().getFullYear()} Hauke Werner</p>
            <a href="#top" className="transition-colors hover:text-white">
              Nach oben ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
