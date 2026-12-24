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
        // Bezugspunkt: Mitte des Elements, höchstens aber 300 px unter seiner Oberkante (für hohe Elemente wie das Foto)
        const punkt = r.top + Math.min(r.height / 2, 300)
        // ab 95 % Bildhöhe beginnt das Einblenden, bei 45 % ist alles voll da
        const p = (h * 0.95 - punkt) / (h * 0.5)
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
