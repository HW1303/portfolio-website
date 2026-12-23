import Link from 'next/link'

const navLinks = [
  { href: '/#ueber-mich', label: 'Über mich' },
  { href: '/#projekte', label: 'Projekte' },
  { href: '/#kontakt', label: 'Kontakt' },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-black/5 bg-[#e8e8ed]/75 text-[#1d1d1f] backdrop-blur-xl">
      <div className="flex h-14 w-full items-center justify-between gap-6 px-5 sm:px-10">
        <Link href="/" className="relative inline-block text-base font-semibold tracking-tight">
          Portfolio
          {/* Feine blaue Linie, die sich beim Laden einmal zeichnet */}
          <span
            aria-hidden="true"
            className="line-draw absolute -bottom-1 left-0 h-[2px] w-full rounded-full bg-[#0071e3]"
          />
        </Link>

        <nav aria-label="Hauptnavigation" className="flex items-center gap-5 text-sm sm:gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[#424245] transition-colors hover:text-black"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
