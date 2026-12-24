'use client'

import { useEffect, useState, type ReactNode } from 'react'

/**
 * Kontaktkarte: wächst beim Hovern leicht.
 * Mit `hervorheben` (Startseite) wächst und leuchtet sie, sobald die Linie aus „Wie ich arbeite“ ankommt –
 * als Endpunkt des Prozesswegs aus „Wie ich arbeite“.
 */
export function KontaktKarte({ children, hervorheben = false }: { children: ReactNode; hervorheben?: boolean }) {
  const [aktiv, setAktiv] = useState(false)

  useEffect(() => {
    if (!hervorheben) return
    // Der Prozessweg meldet, wenn seine Linie an der Karte angekommen ist
    const beiEnde = (e: Event) => setAktiv((e as CustomEvent<boolean>).detail)
    window.addEventListener('prozess-ende', beiEnde)
    return () => window.removeEventListener('prozess-ende', beiEnde)
  }, [hervorheben])

  return (
    <div
      id={hervorheben ? 'kontakt-karte' : undefined}
      data-scroll-ziel
      className={`group relative mx-auto max-w-[920px] overflow-hidden rounded-[28px] border bg-white transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
        aktiv
          ? 'scale-[1.03] border-[#0071e3]/25 shadow-[0_28px_70px_-14px_rgba(0,113,227,0.34)] hover:scale-[1.05]'
          : 'border-black/[0.04] shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:scale-[1.015] hover:shadow-[0_28px_70px_-14px_rgba(0,113,227,0.32)]'
      }`}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(0,113,227,0.12),transparent_60%)] transition-opacity duration-700 group-hover:opacity-100 ${
          aktiv ? 'opacity-80' : 'opacity-0'
        }`}
      />
      <div className="relative">{children}</div>
    </div>
  )
}
