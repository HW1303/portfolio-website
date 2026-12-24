'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

const GRAU = [134, 134, 139] // #86868b
const BLAU = [0, 113, 227] // #0071e3

/**
 * Text, der nur dann voll blau ist, wenn man mittig auf seinem Abschnitt steht.
 * Davor und danach geht er fließend ins Grau über.
 */
export function FarbwechselText({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement | null>(null)
  const [t, setT] = useState(0) // 0 = grau, 1 = blau

  useEffect(() => {
    let frame = 0
    const berechnen = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const el = ref.current
        const abschnitt = el?.closest('section')
        if (!el || !abschnitt) return
        const r = abschnitt.getBoundingClientRect()
        const h = window.innerHeight
        const mitte = h / 2
        const rand = h * 0.4 // Übergangszone, in der die Farbe wechselt
        // Bereich, in dem die Bildmitte liegen muss, damit der Text voll blau ist
        let von = r.top + rand
        let bis = r.bottom - rand
        if (von > bis) von = bis = (r.top + r.bottom) / 2
        const abstand = mitte < von ? von - mitte : mitte > bis ? mitte - bis : 0
        setT(Math.max(0, Math.min(1, 1 - abstand / rand)))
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

  const farbe = GRAU.map((g, i) => Math.round(g + (BLAU[i] - g) * t)).join(', ')

  return (
    <span ref={ref} className="transition-colors duration-300 ease-out" style={{ color: `rgb(${farbe})` }}>
      {children}
    </span>
  )
}
