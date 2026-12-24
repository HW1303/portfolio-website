'use client'

import { Fragment, useEffect, useId, useRef, useState } from 'react'
import { ArrowDown, ArrowRight, BarChart3, ChevronDown, Database, FileCode2, Table2 } from 'lucide-react'
import { card, cardLabel } from '@/lib/styles'

// Ablauf „Monatsreporting & Nachkalkulation“: kompakte Leiste mit vier Stationen,
// Klick klappt die Arbeitsschritte der Station auf (standardmäßig eingeklappt).
// Handy: direkt unter der angeklickten Station. Laptop: unter der Leiste.

const stationen = [
  {
    icon: Database,
    titel: 'Datenquellen',
    text: 'Stempeluhr, Einsatzplan, Material, Rechnungen',
    schritte: [
      {
        titel: 'Alle Daten an einem Ort',
        text: 'Die Rechnungen kommen als monatlicher Export aus der Handwerkersoftware. Stempeluhr, Einsatzplan und Materialeinkäufe pflegt das Büro laufend in Excel. Alle Dateien liegen in einem gemeinsamen Ordner. Für einen neuen Monat wird nur die neue Rechnungsdatei abgelegt, am Skript ändert sich nichts.',
      },
    ],
  },
  {
    icon: FileCode2,
    titel: 'Python-Skript',
    text: 'Stunden zuordnen, bereinigen, zusammenführen',
    schritte: [
      {
        titel: 'Stunden zuordnen',
        text: 'Die Stempeluhr zeigt, wie lange jemand gearbeitet hat, aber nicht woran. Der Einsatzplan zeigt, wer an welchem Tag bei welchem Auftrag war. Das Skript verbindet beides über Mitarbeiter und Datum. Hatte jemand mehrere Aufträge an einem Tag, werden die Stunden gleichmäßig aufgeteilt.',
      },
      {
        titel: 'Bereinigen',
        text: 'Fehlt beim Ausstempeln die Uhrzeit, setzt das Skript den Durchschnitt der Kollegen vom selben Tag ein. Stunden und Material ohne Auftrag gehen nicht verloren, sondern bleiben als eigene Position erhalten. So stimmen am Ende die Gesamtkosten.',
      },
    ],
  },
  {
    icon: Table2,
    titel: 'Ergebnisdatei',
    text: 'eine Zeile pro Auftrag und Monat',
    schritte: [
      {
        titel: 'Alles in einer Tabelle',
        text: 'Pro Auftrag und Monat stehen Umsatz, Arbeitsstunden, Personalkosten und Materialkosten in einer Zeile. Jeder Betrag landet in dem Monat, in dem er angefallen ist, auch bei Aufträgen über mehrere Monate. Zur Kontrolle werden die Summen mit den Ausgangsdaten abgeglichen.',
      },
    ],
  },
  {
    icon: BarChart3,
    titel: 'Power BI',
    text: 'Monatsübersicht und Nachkalkulation',
    schritte: [
      {
        titel: 'Zwei Fragen, zwei Seiten',
        text: 'Die Monatsübersicht zeigt Umsatz, Kosten und Deckungsbeitrag pro Monat und wie sich die Zahlen entwickeln. Die Nachkalkulation zeigt, welche Leistungsarten am meisten beitragen und welche Aufträge Verlust gemacht haben. Für neue Zahlen reicht es, das Skript zu starten und in Power BI auf „Aktualisieren“ zu klicken.',
      },
    ],
  },
]

export function AblaufInteraktiv() {
  const uid = useId()
  // Standardmäßig eingeklappt; Klick öffnet, erneuter Klick schließt
  const [offen, setOffen] = useState<number | null>(null)
  // Zuletzt gezeigter Inhalt bleibt während der Zuklapp-Animation sichtbar
  const [gezeigt, setGezeigt] = useState(0)

  function toggle(i: number) {
    if (offen === i) {
      setOffen(null)
    } else {
      setGezeigt(i)
      setOffen(i)
    }
  }

  function wechseln(i: number) {
    setGezeigt(i)
    setOffen(i)
  }

  const station = stationen[gezeigt]
  const Icon = station.icon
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
  }, [offen, gezeigt])

  // Detailbereich: weiches Auf- und Zuklappen über grid-template-rows
  function panel(variante: 'mobil' | 'desktop') {
    const mobil = variante === 'mobil'
    return (
      <div
        ref={mobil ? mobilRef : desktopRef}
        id={mobil ? `${panelId}-mobil` : panelId}
        role="region"
        aria-labelledby={`${uid}-station-${gezeigt}`}
        aria-hidden={offen === null}
        style={mobil ? { order: gezeigt * 3 + 1 } : undefined}
        className={`grid transition-[grid-template-rows,opacity,margin] duration-300 ease-out ${
          mobil ? 'lg:hidden' : 'hidden lg:grid'
        } ${
          offen !== null
            ? `${mobil ? '' : 'mt-5'} grid-rows-[1fr] opacity-100`
            : `${mobil ? '-mt-2' : 'mt-0'} grid-rows-[0fr] opacity-0`
        }`}
      >
        <div className="-mx-6 min-h-0 overflow-hidden" inert={offen === null}>
          {/* Innenabstand, damit der Kartenschatten nicht abgeschnitten wird */}
          <div className="px-6 pb-6">
            <div className={`p-7 sm:p-10 ${card}`}>
              <div key={gezeigt} className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div className="flex items-center gap-3">
                  <span className="flex size-9 items-center justify-center rounded-full bg-[#0071e3]/10 text-[#0071e3]">
                    <Icon className="size-[18px]" aria-hidden="true" />
                  </span>
                  <p className={cardLabel}>
                    Schritt {gezeigt + 1} · {station.titel}
                  </p>
                </div>

                <div className={`mt-6 grid gap-x-10 gap-y-6 ${station.schritte.length > 1 ? 'md:grid-cols-2' : ''}`}>
                  {station.schritte.map((schritt) => (
                    <div key={schritt.titel} className="max-w-[640px]">
                      <h3 className="text-[21px] leading-snug font-bold tracking-tight">{schritt.titel}</h3>
                      <p className="mt-2 text-[17px] leading-relaxed text-[#424245]">{schritt.text}</p>
                    </div>
                  ))}
                </div>

                {/* Weiter / Zurück */}
                <div className="mt-8 flex items-center justify-between border-t border-black/[0.06] pt-5 text-[15px]">
                  <button
                    type="button"
                    onClick={() => wechseln(gezeigt - 1)}
                    className="text-[#0071e3] hover:underline disabled:invisible"
                    disabled={gezeigt === 0}
                  >
                    ‹ {gezeigt > 0 ? stationen[gezeigt - 1].titel : ''}
                  </button>
                  <button
                    type="button"
                    onClick={() => wechseln(gezeigt + 1)}
                    className="text-[#0071e3] hover:underline disabled:invisible"
                    disabled={gezeigt === stationen.length - 1}
                  >
                    {gezeigt < stationen.length - 1 ? stationen[gezeigt + 1].titel : ''} ›
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div>
      {/* Leiste mit den vier Stationen */}
      <div className="flex flex-col items-stretch gap-2 lg:flex-row lg:gap-0">
        {stationen.map((s, i) => {
          const istOffen = offen === i
          const SIcon = s.icon
          return (
            <Fragment key={s.titel}>
              <button
                id={`${uid}-station-${i}`}
                type="button"
                aria-expanded={istOffen}
                aria-controls={panelId}
                onClick={() => toggle(i)}
                style={{ order: i * 3 }}
                className={`group flex flex-1 items-center gap-4 px-5 py-4 text-left transition-all duration-500 hover:-translate-y-1 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071e3] lg:flex-col lg:items-start lg:gap-0 lg:px-6 lg:py-6 ${card} ${
                  istOffen
                    ? 'border-[#0071e3]/40 shadow-[0_8px_30px_rgba(0,113,227,0.12)]'
                    : 'hover:shadow-[0_24px_60px_-12px_rgba(0,113,227,0.22)]'
                }`}
              >
                <span
                  className={`flex size-11 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                    istOffen ? 'bg-[#0071e3] text-white' : 'bg-[#0071e3]/10 text-[#0071e3]'
                  }`}
                >
                  <SIcon className="size-5" aria-hidden="true" />
                </span>
                <span className="flex min-w-0 flex-1 flex-col lg:mt-4">
                  <span className={`block ${cardLabel}`}>Schritt {i + 1}</span>
                  <span className="mt-1 block text-[19px] leading-snug font-bold tracking-tight text-[#1d1d1f]">
                    {s.titel}
                  </span>
                  <span className="mt-1 block text-[14px] leading-relaxed text-[#6e6e73]">{s.text}</span>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm text-[#0071e3]">
                    Details
                    <ChevronDown
                      className={`size-4 transition-transform duration-300 ${istOffen ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </span>
                </span>
              </button>
              {i < stationen.length - 1 && (
                <span className="flex items-center justify-center lg:px-2" aria-hidden="true" style={{ order: i * 3 + 2 }}>
                  <ArrowRight className="hidden size-5 text-[#86868b] lg:block" />
                  <ArrowDown className="size-5 text-[#86868b] lg:hidden" />
                </span>
              )}
            </Fragment>
          )
        })}
        {/* Handy: Detailbereich direkt unter der angeklickten Station */}
        {panel('mobil')}
      </div>

      {/* Laptop: Detailbereich unter der Leiste */}
      {panel('desktop')}
    </div>
  )
}
