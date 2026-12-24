'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

/**
 * Blendet Inhalt abhängig von der Scrollposition ein:
 * unsichtbar, bis er in den Blick scrollt, dann langsam und ruhig sichtbar.
 * Ist er einmal voll sichtbar, bleibt er stehen, auch beim Zurückscrollen.
 */
export function ScrollEinblenden({
  children,
  className = '',
  verschieben = true,
}: {
  children: ReactNode
  className?: string
  /** false: nur ein- und ausblenden, ohne nach oben zu gleiten (z. B. wenn eine Linie an der Position hängt) */
  verschieben?: boolean
}) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [stufe, setStufe] = useState(0)

  useEffect(() => {
    let frame = 0
    const berechnen = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const el = ref.current
        if (!el) return
        const h = window.innerHeight
        const r = el.getBoundingClientRect()
        // Bezugspunkt: knapp unter der Oberkante des Elements (höchstens 120 px), damit es früh sichtbar wird
        const punkt = r.top + Math.min(r.height / 2, 120)
        // Einblenden beginnt, sobald das Element unten ins Bild kommt, und ist bei 75 % Bildhöhe abgeschlossen
        const p = (h * 1.0 - punkt) / (h * 0.25)
        // nie wieder kleiner werden: was einmal sichtbar war, bleibt stehen
        setStufe((alt) => Math.max(alt, Math.max(0, Math.min(1, p))))
      })
    }
    berechnen()
    window.addEventListener('scroll', berechnen, { passive: true })
    window.addEventListener('resize', berechnen)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', berechnen)
      window.removeEventListener('resize', berechnen)
    }
  }, [])

  return (
    <div
      ref={ref}
      className={`transition-[opacity,transform] duration-[1200ms] ease-out ${className}`}
      style={{ opacity: stufe, transform: verschieben ? `translateY(${(1 - stufe) * 24}px)` : undefined }}
    >
      {children}
    </div>
  )
}
