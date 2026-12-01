import Link from 'next/link'
import { Mail, Phone } from 'lucide-react'
import { CopyButton } from '@/components/copy-button'
import { card, container } from '@/lib/styles'

import { kontakt } from '@/lib/content'

// Kontaktdaten stehen in lib/content.ts
const EMAIL = kontakt.email
const TELEFON_ANZEIGE = kontakt.telefonAnzeige
const TELEFON_LINK = kontakt.telefonLink

// ARCHIV: Kontaktbereich Version 2 (zwei Karten), nicht in Verwendung
export function SiteFooterV2() {
  return (
    <footer id="kontakt" className="scroll-mt-14">
      {/* Kontakt */}
      <div className={`${container} pt-20 pb-20`}>
        <div className="text-center">
          <h2 className="text-[clamp(32px,4.4vw,48px)] leading-none font-bold tracking-[-0.03em]">
            {kontakt.titel}
          </h2>
          <p className="mt-3 text-[19px] text-muted-foreground">
            {kontakt.untertitel}
          </p>
        </div>

        <div className="mx-auto mt-10 grid max-w-[880px] grid-cols-1 gap-5 md:grid-cols-2">
          {/* E-Mail */}
          <div className={`flex flex-col p-7 sm:p-8 ${card}`}>
            <span className="flex size-11 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Mail className="size-5" aria-hidden="true" />
            </span>
            <p className="mt-5 text-sm font-medium text-muted-foreground">E-Mail</p>
            <p className="mt-1 text-[22px] font-semibold tracking-tight break-all select-all">
              {EMAIL}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
              <CopyButton text={EMAIL} label="Adresse kopieren" />
              <a href={`mailto:${EMAIL}`} className="text-base text-link hover:underline">
                E-Mail schreiben ›
              </a>
            </div>
          </div>

          {/* Telefon */}
          <div className={`flex flex-col p-7 sm:p-8 ${card}`}>
            <span className="flex size-11 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Phone className="size-5" aria-hidden="true" />
            </span>
            <p className="mt-5 text-sm font-medium text-muted-foreground">Telefon</p>
            <p className="mt-1 text-[22px] font-semibold tracking-tight select-all">
              {TELEFON_ANZEIGE}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
              <CopyButton text={TELEFON_ANZEIGE} label="Nummer kopieren" />
              <a href={TELEFON_LINK} className="text-base text-link hover:underline">
                Anrufen ›
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Fußzeile */}
      <div className="border-t border-border">
        <div className="flex w-full flex-col gap-3 px-5 pt-5 pb-8 text-[13px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <p>© {new Date().getFullYear()} Hauke Werner</p>
          <div className="flex gap-6">
            <Link href="/impressum" className="text-[#424245] hover:text-foreground">
              Impressum
            </Link>
            <Link href="/datenschutz" className="text-[#424245] hover:text-foreground">
              Datenschutz
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
