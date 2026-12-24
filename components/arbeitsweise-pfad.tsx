'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { ScrollEinblenden } from '@/components/scroll-einblenden'

type Schritt = { nummer: string; titel: string; text: string; tags: string[] }

/** Abstand vom letzten Schritt bis zum Abschnittsende (entspricht py-20 des Abschnitts) */
const AUSLAUF_DESKTOP = 80
const AUSLAUF_MOBIL = 40

/**
 * Verhältnis zwischen sichtbarer Größe und Layout-Größe.
 * Auf großen Bildschirmen ist die Seite per CSS-Zoom vergrößert; Messwerte (getBoundingClientRect)
 * sind dann vergrößert, die Linie wird aber in normalen Seiten-Einheiten gezeichnet.
 */
function zoomFaktor(el: HTMLElement, r: DOMRect) {
  return el.offsetWidth > 0 ? r.width / el.offsetWidth : 1
}

/**
 * Ein Wegstück von (x1, y1) nach (x2, y2): senkrecht runter, waagrecht rüber, senkrecht runter,
 * mit abgerundeten Ecken – wie in einem Prozessdiagramm.
 */
function stufe(x1: number, y1: number, x2: number, y2: number, ym: number) {
  const dx = x2 - x1
  if (Math.abs(dx) < 12) return `L ${x1} ${y2}`
  const sx = Math.sign(dx)
  const r = Math.max(0, Math.min(28, Math.abs(dx) / 2, ym - y1, y2 - ym))
  return [
    `L ${x1} ${ym - r}`,
    `Q ${x1} ${ym}, ${x1 + sx * r} ${ym}`,
    `L ${x2 - sx * r} ${ym}`,
    `Q ${x2} ${ym}, ${x2} ${ym + r}`,
    `L ${x2} ${y2}`,
  ].join(' ')
}

/**
 * „Wie ich arbeite“ als Prozessweg: Die Karten stehen versetzt, eine geschwungene Linie
 * verbindet sie von Karte zu Karte und füllt sich beim Scrollen blau.
 * Nach dem letzten Schritt läuft die Linie zur Mitte und weiter bis zur Kontaktkarte.
 */
export function ArbeitsweisePfad({ schritte }: { schritte: Schritt[] }) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const kartenRefs = useRef<(HTMLDivElement | null)[]>([])
  const pfadRef = useRef<SVGPathElement | null>(null)
  const angekommenRef = useRef(false)

  const [pfad, setPfad] = useState('')
  const [box, setBox] = useState({ breite: 0, hoehe: 0 })
  const [ende, setEnde] = useState({ x: 0, y: 0 })
  const [fortschritt, setFortschritt] = useState(0)
  const [erreicht, setErreicht] = useState<boolean[]>([])

  // Linie aus den Positionen der Karten berechnen
  const vermessen = useCallback(() => {
    const c = containerRef.current
    if (!c) return
    const cr = c.getBoundingClientRect()
    const z = zoomFaktor(c, cr)
    const desktop = window.matchMedia('(min-width: 768px)').matches
    const karten = kartenRefs.current
      .filter((k): k is HTMLDivElement => !!k)
      .map((k) => {
        const r = k.getBoundingClientRect()
        return { x: (r.left - cr.left + r.width / 2) / z, oben: (r.top - cr.top) / z, unten: (r.bottom - cr.top) / z }
      })
    if (!karten.length) return

    let d = `M ${karten[0].x} ${karten[0].unten}`
    for (let i = 0; i < karten.length - 1; i++) {
      const a = karten[i]
      const b = karten[i + 1]
      d += ' ' + stufe(a.x, a.unten, b.x, b.oben, (a.unten + b.oben) / 2)
    }

    // Auslauf: zur Mitte und bis an die Oberkante der Kontaktkarte (falls vorhanden)
    const letzte = karten[karten.length - 1]
    const kontakt = document.getElementById('kontakt-karte')
    const kr = kontakt?.getBoundingClientRect()
    const ende = kr ? (kr.top - cr.top) / z : c.offsetHeight + (desktop ? AUSLAUF_DESKTOP : AUSLAUF_MOBIL)
    const zielX = kr ? (kr.left - cr.left + kr.width / 2) / z : c.offsetWidth / 2
    // liegt das Ziel fast genau unter der letzten Karte, gerade durchziehen (kein kleiner Knick)
    const endX = Math.abs(zielX - letzte.x) < 12 ? letzte.x : zielX
    d += ' ' + stufe(letzte.x, letzte.unten, endX, ende, letzte.unten + (ende - letzte.unten) * 0.35)

    setPfad(d)
    setEnde({ x: endX, y: ende })
    setBox({ breite: c.offsetWidth, hoehe: ende })
  }, [])

  // Fortschritt der blauen Linie aus der Scrollposition bestimmen
  const scrollen = useCallback(() => {
    const c = containerRef.current
    const p = pfadRef.current
    if (!c || !p) return
    const cr = c.getBoundingClientRect()
    const z = zoomFaktor(c, cr)
    const zielY = (window.innerHeight * 0.65 - cr.top) / z // Stelle, bis zu der gefüllt wird (in Seiten-Einheiten)
    const laenge = p.getTotalLength()
    if (!laenge) return
    // Punkt auf der Linie mit dieser Höhe suchen (Linie läuft nur nach unten)
    let lo = 0
    let hi = laenge
    for (let i = 0; i < 18; i++) {
      const m = (lo + hi) / 2
      if (p.getPointAtLength(m).y < zielY) lo = m
      else hi = m
    }
    const f = zielY <= 0 ? 0 : lo / laenge
    setFortschritt(f)
    setErreicht(kartenRefs.current.map((k) => (k ? (k.getBoundingClientRect().top - cr.top) / z <= zielY : false)))
    // Kontaktkarte informieren, ob die Linie bei ihr angekommen ist
    const angekommen = f > 0.995
    if (angekommen !== angekommenRef.current) {
      angekommenRef.current = angekommen
      window.dispatchEvent(new CustomEvent('prozess-ende', { detail: angekommen }))
    }
  }, [])

  useEffect(() => {
    let frame = 0
    // bei jedem Scrollschritt neu vermessen, weil die Karten beim Einblenden noch leicht wandern
    const tick = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        vermessen()
        scrollen()
      })
    }
    const groesse = () => {
      vermessen()
      tick()
    }
    groesse()
    const ro = new ResizeObserver(groesse)
    if (containerRef.current) ro.observe(containerRef.current)
    window.addEventListener('scroll', tick, { passive: true })
    window.addEventListener('resize', groesse)
    return () => {
      cancelAnimationFrame(frame)
      ro.disconnect()
      window.removeEventListener('scroll', tick)
      window.removeEventListener('resize', groesse)
    }
  }, [vermessen, scrollen])

  // nach dem Vermessen einmal den Fortschritt aktualisieren
  useEffect(() => {
    scrollen()
  }, [pfad, scrollen])

  return (
    <div ref={containerRef} className="relative mx-auto mt-12 max-w-[1000px]">
      {/* Geschwungene Linie zwischen den Karten */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 overflow-visible"
        width={box.breite}
        height={box.hoehe}
      >
        <path d={pfad} fill="none" stroke="#1d1d1f" strokeOpacity="0.08" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path
          ref={pfadRef}
          d={pfad}
          fill="none"
          stroke="#0071e3"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          strokeDasharray="1 1"
          opacity={fortschritt > 0 ? 1 : 0}
          strokeDashoffset={1 - fortschritt}
        />
        {/* Endpunkt an der Kontaktkarte */}
        <circle
          cx={ende.x}
          cy={ende.y}
          r="6"
          fill="#0071e3"
          className="transition-opacity duration-500"
          opacity={fortschritt > 0.995 ? 1 : 0}
        />
      </svg>

      <ol className="relative flex flex-col gap-20 md:gap-24">
        {schritte.map((s, i) => {
          const ok = erreicht[i]
          return (
            <li key={s.nummer} className={`w-full md:w-[56%] ${i % 2 === 0 ? 'md:mr-auto' : 'md:ml-auto'}`}>
              {/* Kachel selbst ist sofort deckend (die Linie scheint nicht durch), nur der Inhalt blendet ein */}
              <div>
                <div
                  ref={(el) => {
                    kartenRefs.current[i] = el
                  }}
                  className={`prozess-karte group relative overflow-hidden rounded-[28px] border bg-white p-7 text-left transition-all duration-500 duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] sm:p-8 ${
                    ok
                      ? 'scale-[1.04] border-[#0071e3]/25 shadow-[0_24px_60px_-14px_rgba(0,113,227,0.32)] hover:scale-[1.07] hover:shadow-[0_30px_70px_-12px_rgba(0,113,227,0.4)]'
                      : 'border-black/[0.04] shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:scale-[1.025]'
                  }`}
                >
                  {/* blauer Schimmer im Hintergrund: leicht, sobald erreicht, stärker beim Hovern */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_0%_0%,rgba(0,113,227,0.14),transparent_65%)] transition-opacity duration-500 group-hover:opacity-100 ${
                      ok ? 'opacity-80' : 'opacity-0'
                    }`}
                  />
                  <ScrollEinblenden verschieben={false} className="relative flex gap-5 sm:gap-6">
                  <span
                    className={`relative text-[40px] leading-none sm:text-[48px] font-bold tracking-[-0.05em] transition-colors duration-500 ${
                      ok ? 'text-[#0071e3]' : 'text-[#1d1d1f]/15'
                    }`}
                  >
                    {s.nummer}
                  </span>
                  <div className="relative min-w-0">
                    <h3 className="text-[21px] leading-snug font-bold tracking-tight">{s.titel}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-[#424245]">{s.text}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {s.tags.map((t) => (
                        <span key={t} className="rounded-full bg-[#e8e8ed] px-3 py-1 text-[12px] font-medium">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  </ScrollEinblenden>
                </div>
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
