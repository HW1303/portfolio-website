'use client'

import Image from 'next/image'
import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { ChevronDown, ImageIcon } from 'lucide-react'
import { card, cardLabel } from '@/lib/styles'

// Interaktive Kacheln „Annahmen für das Modellszenario“ (Monatsreporting & Nachkalkulation).
// Klick auf eine Kachel klappt einen Detailbereich auf; immer nur einer ist offen.
// Handy: direkt unter der angeklickten Kachel. Laptop: unter der Kachelreihe.

/** Bild der Stempeluhr-Daten: Datei nach public/projekte/ legen und Pfad eintragen, sonst Platzhalter */
const STEMPELUHR_BILD: string | null = '/stempeluhr.png'

const datenquellen = [
  {
    quelle: 'Rechnungen',
    format: 'CSV, monatlicher Export aus der Handwerkersoftware',
    inhalt: 'Rechnungsnummer, Datum, Auftrag, Leistungsart, Betrag',
  },
  { quelle: 'Stempeluhr', format: 'Excel', inhalt: 'Mitarbeiter, Datum, Kommen, Gehen – kein Auftragsbezug' },
  { quelle: 'Einsatzplan', format: 'Excel', inhalt: 'Mitarbeiter, Datum, Auftrag' },
  {
    quelle: 'Materialeinkäufe',
    format: 'Excel',
    inhalt: 'Datum, Lieferant, Auftrag, Betrag – teils ohne Auftragsbezug (Lagermaterial)',
  },
  { quelle: 'Mitarbeiter', format: 'Excel', inhalt: 'Personalnummer, Lohnkostensatz pro Stunde' },
]

const auftraege = [
  { art: 'Wartung/Kundendienst', anzahl: 198 },
  { art: 'Elektro', anzahl: 52 },
  { art: 'Heizung', anzahl: 43 },
  { art: 'Sanitär', anzahl: 35 },
  { art: 'Lüftung', anzahl: 29 },
]

const aufwandTabellen = [
  {
    titel: 'Mit bestehender Excel-Vorlage',
    zeilen: [
      { schritt: 'Neue Daten in die Vorlage kopieren', zeit: '0,5 Std.' },
      { schritt: 'Tage mit mehreren Aufträgen und fehlende Zuordnungen von Hand korrigieren', zeit: '2 Std.' },
      { schritt: 'Lücken und Fehler prüfen', zeit: '1 Std.' },
      { schritt: 'Monatsübersicht aktualisieren', zeit: '0,5 Std.' },
    ],
    summe: 'ca. 4 Std.',
  },
  {
    titel: 'Ohne Vorlage, jeden Monat neu',
    zeilen: [
      { schritt: 'Rechnungsexport und Excel-Listen in eine Arbeitsmappe kopieren', zeit: '1 Std.' },
      { schritt: 'Stempelzeiten über den Einsatzplan den Aufträgen zuordnen', zeit: '3 Std.' },
      { schritt: 'Materialkosten und Rechnungen den Aufträgen zuordnen', zeit: '1,5 Std.' },
      { schritt: 'Lücken und Fehler prüfen', zeit: '1,5 Std.' },
      { schritt: 'Monatsübersicht erstellen', zeit: '1 Std.' },
    ],
    summe: 'ca. 8 Std.',
  },
]

const th = `pb-3 text-left font-semibold ${cardLabel}`
const td = 'border-t border-black/[0.06] py-3 pr-6 align-top text-[15px] leading-relaxed text-[#424245]'
/** Rechtsbündige letzte Spalte (ohne Abstand rechts) */
const tdRechts = 'border-t border-black/[0.06] py-3 pl-4 text-right align-top text-[15px] leading-relaxed whitespace-nowrap text-[#424245]'

function DatenquellenDetail() {
  return (
    <div>
      {/* Handy: Liste untereinander */}
      <dl className="md:hidden">
        {datenquellen.map((d) => (
          <div key={d.quelle} className="border-t border-black/[0.06] py-4 first:border-t-0 first:pt-0">
            <dt className="text-[15px] font-semibold text-[#1d1d1f]">{d.quelle}</dt>
            <dd className="mt-1 text-[13px] text-[#6e6e73]">{d.format}</dd>
            <dd className="mt-1 text-[15px] leading-relaxed text-[#424245]">{d.inhalt}</dd>
          </div>
        ))}
      </dl>

      {/* Desktop: Tabelle */}
      <div className="hidden md:block">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <th className={th}>Quelle</th>
              <th className={th}>Format</th>
              <th className={th}>Inhalt</th>
            </tr>
          </thead>
          <tbody>
            {datenquellen.map((d) => (
              <tr key={d.quelle}>
                <td className={`${td} font-semibold text-[#1d1d1f]`}>{d.quelle}</td>
                <td className={td}>{d.format}</td>
                <td className={td}>{d.inhalt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 overflow-hidden rounded-[22px]">
        {STEMPELUHR_BILD ? (
          <Image
            src={STEMPELUHR_BILD}
            alt="Auszug aus den Stempeluhr-Daten"
            width={2880}
            height={1800}
            sizes="(max-width: 768px) 90vw, 1040px"
            className="h-auto w-full"
          />
        ) : (
          <div className="flex aspect-[16/7] flex-col items-center justify-center gap-2 bg-[#e8e8ed] text-center text-[#6e6e73]">
            <ImageIcon className="size-8 text-[#0071e3]" strokeWidth={1.5} aria-hidden="true" />
            <p className="text-[15px] font-semibold text-[#1d1d1f]">Bild folgt</p>
            <p className="text-[13px]">stempeluhr.png</p>
          </div>
        )}
      </div>
    </div>
  )
}

function AuftraegeDetail() {
  const max = Math.max(...auftraege.map((a) => a.anzahl))
  return (
    <div>
      <p className={cardLabel}>Aufträge pro Monat nach Leistungsart</p>
      <ul className="mt-5 space-y-4">
        {auftraege.map((a) => (
          <li key={a.art} className="grid grid-cols-[minmax(0,9rem)_1fr_auto] items-center gap-4 sm:grid-cols-[12rem_1fr_auto]">
            <span className="text-[15px] text-[#424245]">{a.art}</span>
            <span className="h-3 overflow-hidden rounded-full bg-[#e8e8ed]" aria-hidden="true">
              <span
                className="block h-full rounded-full bg-[#0071e3]"
                style={{ width: `${(a.anzahl / max) * 100}%` }}
              />
            </span>
            <span className="w-10 text-right text-[15px] font-semibold tabular-nums">{a.anzahl}</span>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-[15px] leading-relaxed text-[#424245]">
        Gut die Hälfte sind kleine Kundendiensteinsätze, die jeweils als eigener Auftrag zählen.
      </p>
    </div>
  )
}

function AufwandDetail() {
  return (
    <div>
      {/* Zwei Tabellen nebeneinander, auf dem Handy untereinander */}
      <div className="grid gap-10 lg:grid-cols-2">
        {aufwandTabellen.map((t) => (
          <div key={t.titel}>
            <h3 className="text-[19px] leading-snug font-bold tracking-tight text-[#1d1d1f]">{t.titel}</h3>
            <table className="mt-4 w-full border-collapse">
              <thead>
                <tr>
                  <th className={th}>Arbeitsschritt</th>
                  <th className={`${th} text-right`}>Zeit</th>
                </tr>
              </thead>
              <tbody>
                {t.zeilen.map((z) => (
                  <tr key={z.schritt}>
                    <td className={td}>{z.schritt}</td>
                    <td className={tdRechts}>{z.zeit}</td>
                  </tr>
                ))}
                <tr>
                  <td className={`${td} font-semibold text-[#1d1d1f]`}>Summe</td>
                  <td className={`${tdRechts} font-semibold text-[#1d1d1f]`}>{t.summe}</td>
                </tr>
              </tbody>
            </table>
          </div>
        ))}
      </div>
      <p className="mt-6 text-[13px] leading-relaxed text-[#6e6e73]">
        Annahme: manuelle Auswertung in Excel durch eine Bürokraft. Geschätzte Werte, nicht gemessen.
      </p>
    </div>
  )
}

const kacheln: { id: string; wert: string; label: string; detail: () => ReactNode }[] = [
  {
    id: 'datenquellen',
    wert: '5 Datenquellen',
    label: 'Rechnungen, Stempeluhr, Einsatzplan, Material, Mitarbeiter',
    detail: DatenquellenDetail,
  },
  {
    id: 'auftraege',
    wert: 'rund 370 Aufträge pro Monat',
    label: 'davon gut die Hälfte kleine Kundendiensteinsätze',
    detail: AuftraegeDetail,
  },
  {
    id: 'aufwand',
    wert: 'ca. 4–8 Std. pro Monat',
    label: 'geschätzter Aufwand für die manuelle Auswertung in Excel',
    detail: AufwandDetail,
  },
]

export function AnnahmenInteraktiv() {
  const uid = useId()
  const [offen, setOffen] = useState<string | null>(null)
  // Zuletzt gezeigter Inhalt bleibt während der Zuklapp-Animation sichtbar
  const [gezeigt, setGezeigt] = useState<string>(kacheln[0].id)

  function toggle(id: string) {
    if (offen === id) {
      setOffen(null)
    } else {
      setGezeigt(id)
      setOffen(id)
    }
  }

  const aktiv = kacheln.find((k) => k.id === gezeigt) ?? kacheln[0]
  const aktivIndex = kacheln.indexOf(aktiv)
  const Detail = aktiv.detail
  const panelId = `${uid}-details`

  // Nach dem Aufklappen sanft so weit scrollen, dass der Detailbereich sichtbar ist
  const mobilRef = useRef<HTMLDivElement | null>(null)
  const desktopRef = useRef<HTMLDivElement | null>(null)
  useEffect(() => {
    if (offen === null) return
    const t = setTimeout(() => {
      const el = [mobilRef.current, desktopRef.current].find((e) => e && e.offsetParent !== null)
      el?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }, 320)
    return () => clearTimeout(t)
  }, [offen])

  // Detailbereich: weiches Auf- und Zuklappen über grid-template-rows
  function panel(variante: 'mobil' | 'desktop') {
    const mobil = variante === 'mobil'
    return (
      <div
        ref={mobil ? mobilRef : desktopRef}
        id={mobil ? `${panelId}-mobil` : panelId}
        role="region"
        aria-labelledby={`${uid}-${aktiv.id}`}
        aria-hidden={offen === null}
        style={mobil ? { order: aktivIndex * 2 + 1 } : undefined}
        className={`grid transition-[grid-template-rows,opacity,margin] duration-300 ease-out ${
          mobil ? 'md:hidden' : 'hidden md:grid'
        } ${
          offen
            ? `${mobil ? '' : 'mt-5'} grid-rows-[1fr] opacity-100`
            : `${mobil ? '-mt-5' : 'mt-0'} grid-rows-[0fr] opacity-0`
        }`}
      >
        <div className="-mx-6 min-h-0 overflow-hidden" inert={offen === null}>
          {/* Innenabstand, damit der Kartenschatten nicht abgeschnitten wird */}
          <div className="px-6 pb-6">
            <div className={`p-7 sm:p-10 ${card}`}>
              <div key={aktiv.id} className="animate-in fade-in duration-300">
                <Detail />
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="grid gap-5 md:grid-cols-3">
        {kacheln.map((k, i) => {
          const istOffen = offen === k.id
          return (
            <button
              key={k.id}
              id={`${uid}-${k.id}`}
              type="button"
              aria-expanded={istOffen}
              aria-controls={panelId}
              onClick={() => toggle(k.id)}
              style={{ order: i * 2 }}
              className={`group flex h-full flex-col px-7 py-[30px] text-left transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_24px_60px_-12px_rgba(0,113,227,0.22)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071e3] active:scale-[0.98] ${card} ${
                istOffen ? 'border-[#0071e3]/40 shadow-[0_8px_30px_rgba(0,113,227,0.12)]' : ''
              }`}
            >
              <span className="text-[clamp(26px,2.6vw,34px)] leading-tight font-bold tracking-[-0.03em] text-[#1d1d1f]">
                {k.wert}
              </span>
              <span className="mt-2 text-[15px] font-medium text-[#1d1d1f]">{k.label}</span>
              <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm text-[#0071e3]">
                Details
                <ChevronDown
                  className={`size-4 transition-transform duration-300 ${istOffen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </span>
            </button>
          )
        })}
        {/* Handy: Detailbereich direkt unter der angeklickten Kachel */}
        {panel('mobil')}
      </div>

      {/* Laptop: Detailbereich unter der Kachelreihe */}
      {panel('desktop')}
    </div>
  )
}
