import Link from 'next/link'
import { LogoHW } from '@/components/logo-hw'

const navLinks = [
  { href: '/#projekte', label: 'Projekte' },
  { href: '/#ueber-mich', label: 'Über mich' },
  { href: '/#kontakt', label: 'Kontakt' },
]

/** Dunkler Header wie der Footer, bleibt beim Scrollen oben stehen. */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full bg-[#1d1d1f] text-white">
      <div className="flex h-14 w-full items-center justify-between gap-6 px-5 sm:px-10">
        <Link href="/" aria-label="Hauke Werner – zur Startseite" className="hw-logo-link inline-flex items-center">
          <LogoHW variante="hell" className="h-7 w-auto" />
        </Link>

        <nav aria-label="Hauptnavigation" className="flex items-center gap-5 text-sm sm:gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group relative inline-block py-1 text-[#e8e8ed] transition-all duration-300 hover:scale-[1.06] hover:text-white"
            >
              {link.label}
              {/* Blaue Linie, die beim Hovern von links nach rechts wächst */}
              <span
                aria-hidden="true"
                className="absolute -bottom-0.5 left-0 h-[2px] w-full origin-left scale-x-0 rounded-full bg-[#2997ff] transition-transform duration-300 ease-out group-hover:scale-x-100"
              />
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
