import Link from 'next/link'

const navLinks = [
  { href: '/#ueber-mich', label: 'Über mich' },
  { href: '/#projekte', label: 'Projekte' },
  { href: '/#kontakt', label: 'Kontakt' },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-black/[0.08] bg-[#d2d2d7]/80 text-[#1d1d1f] backdrop-blur-xl">
      <div className="flex h-14 w-full items-center justify-between gap-6 px-5 sm:px-10">
        <Link
          href="/"
          aria-label="Portfolio – zur Startseite"
          className="relative inline-flex origin-left items-center text-base font-semibold tracking-tight transition-all duration-300 hover:scale-[1.06] hover:text-[#0071e3]"
        >
          <span className="relative">
            Portfolio
            {/* Feine blaue Linie, die sich beim Laden einmal zeichnet */}
            <span
              aria-hidden="true"
              className="line-draw absolute -bottom-1 left-0 h-[2px] w-full rounded-full bg-[#0071e3]"
            />
          </span>
        </Link>

        <nav aria-label="Hauptnavigation" className="flex items-center gap-5 text-sm sm:gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group relative inline-block py-1 text-[#424245] transition-all duration-300 hover:scale-[1.06] hover:text-black"
            >
              {link.label}
              {/* Blaue Linie, die beim Hovern von links nach rechts wächst */}
              <span
                aria-hidden="true"
                className="absolute -bottom-0.5 left-0 h-[2px] w-full origin-left scale-x-0 rounded-full bg-[#0071e3] transition-transform duration-300 ease-out group-hover:scale-x-100"
              />
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
