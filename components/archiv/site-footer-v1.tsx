import Link from 'next/link'
import { Mail, Phone } from 'lucide-react'
import { container } from '@/lib/styles'

/** Kontaktadresse – hier zentral anpassen */
const EMAIL = 'kontakt@hauke-werner.de'

// ARCHIV: Kontakt-Kachel Version 1 (nicht in Verwendung)
export function SiteFooterV1() {
  return (
    <footer id="kontakt" className="scroll-mt-14">
      {/* Kontakt */}
      <div className={`${container} pt-10 pb-16`}>
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 rounded-[18px] bg-card p-7 shadow-card sm:px-10 sm:py-8">
          <div className="min-w-0 flex-[999_1_460px]">
            <h2 className="text-[clamp(28px,3.4vw,40px)] leading-none font-bold tracking-[-0.025em]">
              Kontakt.
            </h2>
            <p className="mt-1 text-[clamp(19px,2vw,24px)] leading-tight font-semibold tracking-[-0.015em] text-heading-muted">
              Ich freue mich auf Ihre Nachricht.
            </p>
            <p className="mt-1 text-[17px] leading-tight font-medium select-all">
              {EMAIL}
            </p>
          </div>

          <div className="flex flex-[1_1_240px] flex-wrap gap-3">
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-[22px] py-3 text-base font-medium text-primary-foreground transition-colors hover:bg-[#0077ed]"
            >
              <Mail className="size-4" aria-hidden="true" />
              E-Mail
            </a>
            <a
              href="https://wa.me/491794178724"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-primary px-[22px] py-3 text-base font-medium text-link transition-colors hover:bg-primary/5"
            >
              <Phone className="size-4" aria-hidden="true" />
              WhatsApp
            </a>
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
