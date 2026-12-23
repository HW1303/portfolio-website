import { Fragment } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown, ArrowLeft, ArrowRight, BarChart3, CalendarRange, Database, FileCode2, Table2, Calculator, ImageIcon, MousePointerClick, SplitSquareHorizontal } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { LoomVideo } from '@/components/loom-video'
import { AnnahmenInteraktiv } from '@/components/case-studies/annahmen-interaktiv'
import { Reveal } from '@/components/entwuerfe/reveal'
import { card, cardLabel, container, grauVerlauf } from '@/lib/styles'

// Inhalte der Case Study „Monatsreporting und Nachkalkulation auf Knopfdruck“.

/** Loom-Video: ID aus der Freigabe-URL (loom.com/share/<ID>) eintragen, sonst Platzhalter */
const LOOM_ID: string | null = null

/** Dashboard-Bilder: Dateien nach public/projekte/ legen und Pfade eintragen, sonst Platzhalter */
const BILD_MONATSUEBERSICHT: string | null = null
const BILD_NACHKALKULATION: string | null = null

/** Anteil der Aufträge mit negativem Deckungsbeitrag – aus deiner eigenen Auswertung eintragen */
const ANTEIL_NEGATIV = '[X] %'

const section = 'scroll-mt-14 py-16 sm:py-24'
const fliesstext = 'text-[17px] leading-relaxed text-[#424245]'

const tags = ['Python', 'pandas', 'Power BI']

const kennzahlen = [
  { wert: '5 Datenquellen', label: 'in einer Auswertung zusammengeführt' },
  { wert: 'ca. 10 Std. / Monat', label: 'manueller Reporting-Aufwand im Modellszenario' },
  { wert: `${ANTEIL_NEGATIV} der Aufträge`, label: 'mit negativem Deckungsbeitrag sichtbar gemacht' },
]

/**
 * Ablauf als vier Stationen von links nach rechts.
 * Jede Station zeigt darunter die Arbeitsschritte, die zu ihr gehören.
 */
const stationen = [
  {
    icon: Database,
    titel: 'Datenquellen',
    text: 'Stempeluhr, Einsatzplan, Material, Rechnungen',
    schritte: [
      {
        titel: 'Datenquellen einlesen',
        text: 'Ein Python-Skript liest alle Dateien aus einem festen Ordner ein, neue Monatsdateien kommen automatisch dazu.',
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
        text: 'Stempeluhr und Einsatzplan werden über Mitarbeiter und Datum verknüpft. Hat ein Mitarbeiter mehrere Aufträge an einem Tag, werden die Stunden aufgeteilt.',
      },
      {
        titel: 'Bereinigen',
        text: 'Fehlende Stempelzeiten werden geschätzt, Kosten ohne Auftragsbezug bleiben als eigene Position erhalten.',
      },
    ],
  },
  {
    icon: Table2,
    titel: 'Ergebnisdatei',
    text: 'eine Zeile pro Auftrag und Monat',
    schritte: [
      {
        titel: 'Zusammenführen',
        text: 'Umsatz, Personal- und Materialkosten werden pro Auftrag und Monat verbunden.',
      },
    ],
  },
  {
    icon: BarChart3,
    titel: 'Power BI',
    text: 'Monatsübersicht und Nachkalkulation',
    schritte: [
      {
        titel: 'Dashboard',
        text: 'Power BI zeigt die Monatsübersicht und die Nachkalkulation nach Leistungsart und Auftrag.',
      },
    ],
  },
]

const bilder = [
  { titel: 'Monatsübersicht', src: BILD_MONATSUEBERSICHT },
  { titel: 'Nachkalkulation', src: BILD_NACHKALKULATION },
]

const entscheidungen = [
  {
    icon: SplitSquareHorizontal,
    titel: 'Gleichmäßige Aufteilung der Stunden',
    text: 'Bei mehreren Aufträgen an einem Tag werden die Stunden gleichmäßig verteilt statt nach Uhrzeit. Das ist nicht exakt, aber nachvollziehbar und ohne zusätzliche Daten umsetzbar.',
  },
  {
    icon: Calculator,
    titel: 'Deckungsbeitrag statt Gewinn',
    text: 'Abgezogen werden nur Personal- und Materialkosten. Gemeinkosten wie Fahrzeuge, Miete und Verwaltung sind nicht enthalten.',
  },
  {
    icon: CalendarRange,
    titel: 'Zeitliche Verschiebung',
    text: 'Kosten und Rechnungen fallen oft in unterschiedlichen Monaten an. Einzelne Monate können dadurch verzerrt sein, über mehrere Monate gleicht sich das aus.',
  },
  {
    icon: MousePointerClick,
    titel: 'Manueller Start',
    text: 'Skript und Aktualisierung werden von Hand angestoßen. Eine vollständige Automatisierung wäre die nächste Ausbaustufe.',
  },
]

function Rechnung({ teile }: { teile: ({ wert: string; label: string } | string)[] }) {
  return (
    <div className="mt-6 flex flex-wrap items-end gap-x-4 gap-y-4">
      {teile.map((teil, i) =>
        typeof teil === 'string' ? (
          <span key={i} className="pb-6 text-2xl font-medium text-[#86868b]">
            {teil}
          </span>
        ) : (
          <div key={i}>
            <p className="text-[clamp(28px,2.8vw,40px)] leading-none font-bold tracking-[-0.03em]">{teil.wert}</p>
            <p className="mt-2 text-[15px] text-[#6e6e73]">{teil.label}</p>
          </div>
        ),
      )}
    </div>
  )
}

// ARCHIV: Monatsreporting Version 2 (vier Stationen mit Unterschritten nebeneinander), nicht in Verwendung
export function MonatsreportingV2() {
  return (
    <>
      {/* Kopf: Einordnung, Titel, Kurzbeschreibung, Tags */}
      <section className={`${container} pt-12 pb-16 sm:pt-16`}>
        <Link href="/#projekte" className="inline-flex items-center gap-1 text-sm text-[#0066cc] hover:underline">
          <ArrowLeft className="size-4" aria-hidden="true" />
          Alle Projekte
        </Link>

        <p className="intro-up mt-10 text-sm font-medium text-[#6e6e73]">
          Fiktive Case Study · Controlling & Datenanalyse
        </p>
        <h1 className="intro-up mt-3 max-w-[900px] text-[clamp(36px,5vw,64px)] leading-[1.05] font-bold tracking-[-0.03em] text-balance">
          Monatsreporting und Nachkalkulation auf Knopfdruck
        </h1>
        <p
          className="intro-up mt-5 max-w-[760px] text-[19px] leading-[1.5] text-[#6e6e73] sm:text-[21px]"
          style={{ animationDelay: '150ms' }}
        >
          Daten aus Stempeluhr, Einsatzplan, Materialeinkäufen und Rechnungen werden automatisch zusammengeführt und
          in einem Dashboard ausgewertet: Wie lief der Monat, und welche Aufträge haben sich gelohnt?
        </p>
        <ul
          className="intro-up mt-7 flex flex-wrap gap-2"
          style={{ animationDelay: '280ms' }}
          aria-label="Eingesetzte Werkzeuge"
        >
          {tags.map((t) => (
            <li key={t} className="rounded-full bg-[#e8e8ed] px-3 py-1.5 text-[13px] font-medium">
              {t}
            </li>
          ))}
        </ul>
      </section>

      {/* 01 Problem & Ausgangslage */}
      <section className={section} style={grauVerlauf}>
        <Reveal className={container}>
          <p className={cardLabel}>01</p>
          <div className="mt-2">
            <SectionHeading title="Problem & Ausgangslage." size="lg" />
          </div>

          <div className={`mt-7 p-7 sm:p-10 ${card}`}>
            <div className={`max-w-[820px] space-y-4 ${fliesstext}`}>
              <p>
                Ein mittelständischer Handwerksbetrieb hat seine Zahlen in mehreren einzelnen Dateien. Rechnungen, Materialeinkäufe und Arbeitszeiten werden getrennt erfasst.
                Der Monatsbericht wird jedes Mal von Hand zusammengestellt. Die Arbeitsstunden sind keinem Auftrag zugeordnet.
              </p>
              <p>
               Es fehlt eine einfache Übersicht, die sofort zeigt, welche Aufträge und Leistungsarten Geld bringen und wie der Monat insgesamt gelaufen ist.
              </p>
            </div>
          </div>

          <p className={`mt-12 ${cardLabel}`}>Annahmen für das Modellszenario</p>
          <div className="mt-5">
            <AnnahmenInteraktiv />
          </div>
          <p className="mt-5 max-w-[820px] text-[13px] leading-relaxed text-[#6e6e73]">
            Unternehmen und Daten sind modelliert. Die Werte wurden nicht in einem realen Unternehmen gemessen.
          </p>
        </Reveal>
      </section>

      {/* 02 Lösung & Ablauf */}
      <section className={section}>
        <Reveal className={container}>
          <p className={cardLabel}>02</p>
          <div className="mt-2">
            <SectionHeading title="Lösung & Ablauf." size="lg" />
          </div>

          {/* Ablauf: vier Stationen mit den jeweiligen Arbeitsschritten; erscheinen nacheinander */}
          <div className="mt-7 flex flex-col items-stretch gap-3 lg:flex-row lg:gap-0">
            {stationen.map((station, i) => {
              const Icon = station.icon
              return (
                <Fragment key={station.titel}>
                  <Reveal delay={i * 180} className="lg:flex-1">
                    <div className={`flex h-full flex-col p-7 ${card}`}>
                      <div className="flex items-center justify-between">
                        <span className="flex size-11 items-center justify-center rounded-full bg-[#0071e3]/10 text-[#0071e3]">
                          <Icon className="size-5" aria-hidden="true" />
                        </span>
                        <span className={cardLabel}>Schritt {i + 1}</span>
                      </div>
                      <h3 className="mt-5 text-[21px] leading-snug font-bold tracking-tight">{station.titel}</h3>
                      <p className="mt-1 text-[15px] leading-relaxed text-[#6e6e73]">{station.text}</p>

                      <ul className="mt-6 space-y-4 border-t border-black/[0.06] pt-5">
                        {station.schritte.map((schritt) => (
                          <li key={schritt.titel} className="flex gap-3">
                            <span className="mt-[9px] size-1.5 shrink-0 rounded-full bg-[#0071e3]" aria-hidden="true" />
                            <div>
                              <p className="text-[15px] font-semibold text-[#1d1d1f]">{schritt.titel}</p>
                              <p className="mt-1 text-[14px] leading-relaxed text-[#424245]">{schritt.text}</p>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                  {i < stationen.length - 1 && (
                    <Reveal delay={i * 180 + 90} className="flex items-center justify-center lg:items-start lg:px-2 lg:pt-[52px]">
                      <ArrowRight className="hidden size-5 text-[#86868b] lg:block" aria-hidden="true" />
                      <ArrowDown className="size-5 text-[#86868b] lg:hidden" aria-hidden="true" />
                    </Reveal>
                  )}
                </Fragment>
              )
            })}
          </div>

          <p className={`mt-12 ${cardLabel}`}>Dashboard</p>
          <div className="mt-5 grid gap-5 lg:grid-cols-2">
            {bilder.map((b) => (
              <figure key={b.titel} className={`overflow-hidden ${card}`}>
                {b.src ? (
                  <Image
                    src={b.src}
                    alt={`Power-BI-Dashboard: ${b.titel}`}
                    width={1600}
                    height={900}
                    className="h-auto w-full"
                  />
                ) : (
                  <div className="flex aspect-[16/10] flex-col items-center justify-center gap-3 bg-[#e8e8ed] text-center text-[#6e6e73]">
                    <ImageIcon className="size-10 text-[#0071e3]" strokeWidth={1.5} aria-hidden="true" />
                    <p className="text-[17px] font-semibold text-[#1d1d1f]">Bild folgt</p>
                  </div>
                )}
                <figcaption className="px-6 py-4 text-[15px] font-medium">{b.titel}</figcaption>
              </figure>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Kennzahlen & Video */}
      <section className={section} style={grauVerlauf}>
        <div className={container}>
          {/* Kennzahlen */}
          <div className="grid gap-4 md:grid-cols-3">
            {kennzahlen.map((k, i) => (
              <Reveal key={k.label} delay={i * 100}>
                <div className={`flex h-full flex-col px-7 py-8 ${card}`}>
                  <p className="text-[clamp(26px,2.6vw,34px)] leading-tight font-bold tracking-[-0.03em]">{k.wert}</p>
                  <p className="mt-3 text-[15px] leading-snug text-[#6e6e73]">{k.label}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Video */}
          <Reveal delay={150} className="mt-6">
            <LoomVideo loomId={LOOM_ID} title="Demo: Monatsreporting und Nachkalkulation" />
          </Reveal>
        </div>
      </section>

      {/* 03 Bewusste Entscheidungen */}
      <section className={section}>
        <Reveal className={container}>
          <p className={cardLabel}>03</p>
          <div className="mt-2">
            <SectionHeading title="Bewusste Entscheidungen." size="lg" />
          </div>

          <div className="mt-7 grid gap-5 md:grid-cols-2">
            {entscheidungen.map((e) => {
              const Icon = e.icon
              return (
                <div key={e.titel} className={`flex flex-col px-7 py-[30px] ${card}`}>
                  <Icon className="size-7 text-[#0071e3]" aria-hidden="true" />
                  <h3 className="mt-5 text-[20px] leading-snug font-bold tracking-tight">{e.titel}</h3>
                  <p className="mt-3 text-base leading-relaxed text-[#424245]">{e.text}</p>
                </div>
              )
            })}
          </div>
        </Reveal>
      </section>

      {/* 04 Wirtschaftliche Einordnung */}
      <section className={section} style={grauVerlauf}>
        <Reveal className={container}>
          <p className={cardLabel}>04</p>
          <div className="mt-2">
            <SectionHeading title="Wirtschaftliche Einordnung." size="lg" />
          </div>

          <div className={`mt-7 p-7 sm:p-10 ${card}`}>
            <p className={cardLabel}>Manueller Reporting-Aufwand im Modellszenario</p>
            <Rechnung
              teile={[
                { wert: '10 Std.', label: 'pro Monatsbericht' },
                '×',
                { wert: '12', label: 'Monate' },
                '=',
                { wert: '120 Std.', label: 'pro Jahr' },
              ]}
            />
          </div>

          <div className={`mt-5 p-7 sm:p-10 ${card}`}>
            <p className={cardLabel}>Der größere Nutzen: Nachkalkulation</p>
            <p className={`mt-4 max-w-[820px] ${fliesstext}`}>
              Aufträge und Leistungsarten mit negativem Deckungsbeitrag werden sichtbar. Das ist die Grundlage, um
              Preise anzupassen und Aufträge gezielter anzunehmen.
            </p>
          </div>

          <p className="mt-5 max-w-[820px] text-[13px] leading-relaxed text-[#6e6e73]">
            Es handelt sich um ein Szenario, nicht um eine gemessene Ersparnis.
          </p>
        </Reveal>
      </section>

      {/* 05 Einordnung */}
      <section className={section}>
        <Reveal className={container}>
          <p className={cardLabel}>05</p>
          <div className="mt-2">
            <SectionHeading title="Einordnung." size="lg" />
          </div>
          <div className={`mt-7 p-7 sm:p-10 ${card}`}>
            <p className={`max-w-[820px] ${fliesstext}`}>
              Die Case Study zeigt meine Herangehensweise an Datenaufbereitung, Kennzahlen und wirtschaftliche
              Bewertung anhand eines modellierten Unternehmens, nicht den Erfolg eines realen Kundenprojekts.
            </p>
          </div>
        </Reveal>
      </section>
    </>
  )
}
