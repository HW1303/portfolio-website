import Link from 'next/link'

/** Kopfzeile für die Entwürfe – Links springen innerhalb der Seite. */
export function DraftHeader({
  dark = false,
  brand = 'Hauke Werner',
  brandLine = false,
}: {
  dark?: boolean
  brand?: string
  /** Feine blaue Linie, die sich beim Laden einmal unter dem Namen zeichnet */
  brandLine?: boolean
}) {
  const links = [
    { href: '#ueber-mich', label: 'Über mich' },
    { href: '#projekte', label: 'Projekte' },
    { href: '#kontakt', label: 'Kontakt' },
  ]
  return (
    <header
      className={`sticky top-0 z-50 w-full border-b backdrop-blur-xl ${
        dark
          ? 'border-white/10 bg-black/60 text-white'
          : 'border-black/5 bg-[#f5f5f7]/75 text-[#1d1d1f]'
      }`}
    >
      <div className="flex h-14 w-full items-center justify-between gap-6 px-5 sm:px-10">
        <a href="#top" className="relative inline-block text-base font-semibold tracking-tight">
          {brand}
          {brandLine && (
            <span
              aria-hidden="true"
              className="line-draw absolute -bottom-1 left-0 h-[2px] w-full rounded-full bg-[#0071e3]"
            />
          )}
        </a>
        <nav aria-label="Hauptnavigation" className="flex items-center gap-5 text-sm sm:gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`transition-colors ${
                dark ? 'text-white/70 hover:text-white' : 'text-[#424245] hover:text-black'
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}

/** Fußzeile mit Impressum und Datenschutz. */
export function DraftBottomBar({ dark = false }: { dark?: boolean }) {
  return (
    <div className={`border-t ${dark ? 'border-white/10 text-white/60' : 'border-black/10 text-[#6e6e73]'}`}>
      <div className="flex w-full flex-col gap-3 px-5 pt-5 pb-8 text-[13px] sm:flex-row sm:items-center sm:justify-between sm:px-10">
        <p>© {new Date().getFullYear()} Hauke Werner</p>
        <div className="flex gap-6">
          <Link href="/impressum" className="hover:underline">Impressum</Link>
          <Link href="/datenschutz" className="hover:underline">Datenschutz</Link>
        </div>
      </div>
    </div>
  )
}

/** Kleine Leiste unten links zum Wechseln zwischen den Entwürfen. */
export function DraftSwitcher({ current }: { current: 1 | 2 | 3 | 4 | 5 | 6 | 7 }) {
  return (
    <div className="fixed right-4 bottom-4 z-[60] flex items-center gap-1 rounded-full bg-black/80 p-1 text-[12px] font-medium text-white shadow-lg backdrop-blur">
      <Link href="/" className="rounded-full px-3 py-1.5 text-white/70 hover:text-white">
        Aktuell
      </Link>
      {([1, 2, 3, 4, 5, 6, 7] as const).map((n) => (
        <Link
          key={n}
          href={`/entwurf-${n}`}
          className={`rounded-full px-3 py-1.5 ${
            n === current ? 'bg-white text-black' : 'text-white/70 hover:text-white'
          }`}
        >
          Entwurf {n}
        </Link>
      ))}
    </div>
  )
}
