import Link from 'next/link'
import { Mail, Phone } from 'lucide-react'
import { CopyButton } from '@/components/copy-button'
import { Reveal } from '@/components/entwuerfe/reveal'
import { kontakt } from '@/lib/content'

// Kontaktdaten und Texte stehen in lib/content.ts

const karte = 'rounded-[28px] border border-black/[0.04] bg-white shadow-[0_4px_24px_rgba(0,0,0,0.06)]'
const label = 'text-xs font-semibold tracking-[0.06em] text-[#6e6e73] uppercase'

export function SiteFooter() {
  return (
    <footer id="kontakt" className="raster scroll-mt-14">
      {/* Kontakt */}
      <div className="mx-auto w-full max-w-[1200px] px-5 pt-24 pb-32 sm:px-10 sm:pb-40">
        <Reveal>
          <div className={`mx-auto max-w-[920px] overflow-hidden ${karte}`}>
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
                  <a href={`mailto:${kontakt.email}`} className="text-[#0066cc] hover:underline">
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
                  <a href={kontakt.telefonLink} className="text-[#0066cc] hover:underline">
                    Anrufen ›
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Fußzeile */}
      <div className="border-t border-black/[0.08] bg-[#d2d2d7] text-[#515154]">
        <div className="flex w-full flex-col gap-3 px-5 pt-5 pb-8 text-[13px] sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <p>© {new Date().getFullYear()} Hauke Werner</p>
          <div className="flex gap-6">
            <Link href="/impressum" className="hover:underline">
              Impressum
            </Link>
            <Link href="/datenschutz" className="hover:underline">
              Datenschutz
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
