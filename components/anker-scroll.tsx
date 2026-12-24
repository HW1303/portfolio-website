'use client'

import { useEffect } from 'react'

/**
 * Klicks auf Links zu Abschnitten derselben Seite (z. B. „#projekte“ oder „/#kontakt“):
 * weich so scrollen, dass der Inhalt des Abschnitts mittig unter dem Header steht.
 * Ist der Inhalt höher als der Bildschirm, steht sein Anfang knapp unter dem Header.
 */
export function AnkerScroll() {
  useEffect(() => {
    const beiKlick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const link = (e.target as HTMLElement | null)?.closest('a')
      if (!link) return
      const href = link.getAttribute('href') ?? ''
      const m = href.match(/^\/?#(.+)$/)
      // nur Anker auf der aktuellen Seite (bei „/#…“ nur, wenn wir auf der Startseite sind)
      if (!m || (href.startsWith('/') && window.location.pathname !== '/')) return
      const abschnitt = document.getElementById(m[1])
      if (!abschnitt) return
      // vor Next.js abfangen, damit nicht dessen eigener Sprung greift
      e.preventDefault()
      e.stopPropagation()

      const ziel = abschnitt.querySelector<HTMLElement>('[data-scroll-ziel]') ?? (abschnitt.firstElementChild as HTMLElement | null) ?? abschnitt
      const header = document.querySelector('header')
      const kopf = header ? header.getBoundingClientRect().height : 0
      const r = ziel.getBoundingClientRect()
      const platz = window.innerHeight - kopf
      const versatz = r.height < platz ? (platz - r.height) / 2 : 16
      const top = window.scrollY + r.top - kopf - versatz

      const reduziert = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      window.scrollTo({ top: Math.max(0, top), behavior: reduziert ? 'auto' : 'smooth' })
      history.replaceState(null, '', `#${m[1]}`)
    }
    document.addEventListener('click', beiKlick, true)
    return () => document.removeEventListener('click', beiKlick, true)
  }, [])

  return null
}
