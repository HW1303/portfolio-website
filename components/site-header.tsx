'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { LogoHW } from '@/components/logo-hw'

const navLinks = [
  { href: '/#projekte', label: 'Projekte' },
  { href: '/#ueber-mich', label: 'Über mich' },
  { href: '/#kontakt', label: 'Kontakt' },
]

/**
 * Dunkler Header wie der Footer, bleibt beim Scrollen oben stehen.
 * Auf dem Handy: drei Striche, die ein Dropdown mit den Menüpunkten öffnen.
 */
export function SiteHeader() {
  const [offen, setOffen] = useState(false)

  // Menü schließen, sobald gescrollt wird
  useEffect(() => {
    if (!offen) return
    const zu = () => setOffen(false)
    window.addEventListener('scroll', zu, { passive: true })
    return () => window.removeEventListener('scroll', zu)
  }, [offen])

  return (
    <header className="sticky top-0 z-50 w-full bg-[#1d1d1f] text-white">
      <div className="flex h-14 w-full items-center justify-between gap-6 px-5 sm:px-10">
        <Link
          href="/"
          aria-label="Hauke Werner – zur Startseite"
          className="hw-logo-link inline-flex items-center"
          onClick={() => setOffen(false)}
        >
          <LogoHW variante="hell" className="h-7 w-auto" />
        </Link>

        {/* Laptop: Menüpunkte nebeneinander */}
        <nav aria-label="Hauptnavigation" className="hidden items-center gap-8 text-sm md:flex">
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

        {/* Handy: drei Striche */}
        <button
          type="button"
          onClick={() => setOffen((o) => !o)}
          aria-expanded={offen}
          aria-controls="mobil-menue"
          aria-label={offen ? 'Menü schließen' : 'Menü öffnen'}
          className="-mr-2 flex size-10 items-center justify-center rounded-full text-[#e8e8ed] transition-colors hover:text-white md:hidden"
        >
          {offen ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
        </button>
      </div>

      {/* Handy: Dropdown */}
      <div
        id="mobil-menue"
        className={`absolute inset-x-0 top-14 grid overflow-hidden border-white/10 bg-[#1d1d1f] shadow-[0_16px_30px_-12px_rgba(0,0,0,0.4)] transition-[grid-template-rows,border-color] duration-300 ease-out md:hidden ${
          offen ? 'grid-rows-[1fr] border-t' : 'grid-rows-[0fr] border-transparent'
        }`}
      >
        <nav aria-label="Hauptnavigation mobil" className="min-h-0">
          <ul className="flex flex-col px-5 py-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOffen(false)}
                  className="block py-3 text-[17px] font-medium text-[#e8e8ed] transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
