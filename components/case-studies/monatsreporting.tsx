import Link from 'next/link'
import { ArrowLeft, ImageIcon } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { YouTubeVideo } from '@/components/youtube-video'
import { ZoomableImage } from '@/components/zoomable-image'
import { AnnahmenInteraktiv } from '@/components/case-studies/annahmen-interaktiv'
import { AblaufInteraktiv } from '@/components/case-studies/ablauf-interaktiv'
import { Reveal } from '@/components/entwuerfe/reveal'
import { card, cardLabel, container, grauVerlauf } from '@/lib/styles'

// Inhalte der Case Study „Monatsreporting und Nachkalkulation auf Knopfdruck“.

/**
 * YouTube-Video (nicht gelistet): ID aus dem Link eintragen, z. B. youtu.be/<ID>.
 * Solange null, erscheint das Vorschaubild mit „Video folgt“.
 */
const YOUTUBE_ID: string | null = 'F79Ne5zomiA'

/** Dashboard-Bilder in public/ – bei null erscheint ein Platzhalter mit Dateinamen */
const BILD_MONATSUEBERSICHT: string | null = '/monatsuebersicht.png'
const BILD_NACHKALKULATION: string | null = '/nachkalkulation.png'


const section = 'scroll-mt-14 py-16 sm:py-24'
const fliesstext = 'text-[17px] leading-relaxed text-[#424245]'

const tags = ['Python', 'Power BI', 'Excel']

const bilder = [
  {
    titel: 'Monatsübersicht',
    src: BILD_MONATSUEBERSICHT,
    datei: 'monatsuebersicht.png',
    unterschrift: 'Monatsübersicht: Umsatz, Kosten und Deckungsbeitrag pro Monat, filterbar nach Monat.',
  },
  {
    titel: 'Nachkalkulation',
    src: BILD_NACHKALKULATION,
    datei: 'nachkalkulation.png',
    unterschrift: 'Nachkalkulation: Deckungsbeitrag nach Leistungsart und pro Auftrag.',
  },
]

const entscheidungen = [
  {
    titel: 'Stunden gleichmäßig aufteilen',
    text: 'Hat ein Mitarbeiter mehrere Aufträge an einem Tag, werden seine Stunden gleichmäßig verteilt. Eine Aufteilung nach Uhrzeit wäre genauer, setzt aber einen Einsatzplan mit Uhrzeiten voraus.',
  },
  {
    titel: 'Deckungsbeitrag statt Gewinn',
    text: 'Pro Auftrag werden nur Personal- und Materialkosten abgezogen. Gemeinkosten wie Fahrzeuge, Miete und Verwaltung lassen sich keinem Auftrag direkt zuordnen und sind deshalb nicht enthalten.',
  },
  {
    titel: 'Monatswerte mit Verschiebung',
    text: 'Material wird oft vor dem Auftrag gekauft, die Rechnung folgt danach. Ein einzelner Monat kann dadurch zu gut oder zu schlecht aussehen. Über mehrere Monate gleicht sich das aus.',
  },
  {
    titel: 'Manueller Start',
    text: 'Skript und Dashboard werden von Hand aktualisiert, das dauert wenige Minuten. Eine Automatisierung wäre die nächste Ausbaustufe und ließe sich in kurzer Zeit einrichten.',
  },
]

export function Monatsreporting() {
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

          {/* Ablauf: Stationen-Leiste, Details der gewählten Station darunter */}
          <div className="mt-7">
            <AblaufInteraktiv />
          </div>

          {/* Video */}
          <div className="mt-5">
            <YouTubeVideo
              youtubeId={YOUTUBE_ID}
              poster="/monatsreporting-video.jpg"
              title="Demo: Monatsreporting und Nachkalkulation"
            />
          </div>
        </Reveal>
      </section>

      {/* 03 Ergebnis & Nutzen */}
      <section className={section} style={grauVerlauf}>
        <Reveal className={container}>
          <p className={cardLabel}>03</p>
          <div className="mt-2">
            <SectionHeading title="Ergebnis & Nutzen." size="lg" />
          </div>

          {/* Teil 1 – Dashboard */}
          <div className="mt-7 grid gap-5 lg:grid-cols-2">
            {bilder.map((b) => (
              <figure key={b.titel} className={`overflow-hidden ${card}`}>
                {b.src ? (
                  <ZoomableImage
                    src={b.src}
                    alt={`Power-BI-Dashboard: ${b.titel}`}
                    width={3900}
                    height={2086}
                    sizes="(max-width: 1024px) 90vw, 560px"
                  />
                ) : (
                  <div className="flex aspect-[16/10] flex-col items-center justify-center gap-2 bg-[#e8e8ed] text-center text-[#6e6e73]">
                    <ImageIcon className="size-10 text-[#0071e3]" strokeWidth={1.5} aria-hidden="true" />
                    <p className="text-[17px] font-semibold text-[#1d1d1f]">Bild folgt</p>
                    <p className="text-[13px]">{b.datei}</p>
                  </div>
                )}
                <figcaption className="px-6 py-4 text-[15px] leading-relaxed text-[#424245]">{b.unterschrift}</figcaption>
              </figure>
            ))}
          </div>

          {/* Teil 2 – Nutzen */}
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <div className={`flex flex-col p-7 sm:p-10 ${card}`}>
              <h3 className="text-[21px] leading-snug font-bold tracking-tight">Zeit</h3>
              <p className={`mt-3 ${fliesstext}`}>
                Die manuelle Auswertung in Excel kostet im Modellszenario rund 4–8 Stunden pro Monat, also etwa 50–100
                Stunden im Jahr. Mit dem Skript ist der Monat in wenigen Minuten aktualisiert.
              </p>
              <p className="mt-auto pt-5 text-[13px] leading-relaxed text-[#6e6e73]">
                Herleitung siehe Annahmen oben. Geschätzte Werte, nicht gemessen.
              </p>
            </div>
            <div className={`flex flex-col p-7 sm:p-10 ${card}`}>
              <h3 className="text-[21px] leading-snug font-bold tracking-tight">Transparenz</h3>
              <p className={`mt-3 ${fliesstext}`}>
                Erstmals ist der Deckungsbeitrag pro Auftrag und Leistungsart sichtbar. Im Modellszenario liegt Lüftung bei
                nur 11 % Deckungsbeitrag, die übrigen Leistungsarten bei rund 25 %. Würde Lüftung denselben Wert erreichen,
                z. B. durch angepasste Preise, wären das rund 109.000 € mehr Deckungsbeitrag in sechs Monaten. Ohne
                Nachkalkulation bleiben solche Unterschiede verborgen.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 04 Einordnung */}
      <section className={section}>
        <Reveal className={container}>
          <p className={cardLabel}>04</p>
          <div className="mt-2">
            <SectionHeading title="Einordnung." size="lg" />
          </div>

          {/* Teil 1 – Bewusste Entscheidungen */}
          <div className={`mt-7 p-7 sm:p-10 ${card}`}>
            <p className={cardLabel}>Bewusste Entscheidungen</p>
            <ul className="mt-5 divide-y divide-black/[0.06]">
              {entscheidungen.map((e) => (
                <li key={e.titel} className="py-4 first:pt-0 last:pb-0">
                  <p className={fliesstext}>
                    <strong className="font-semibold text-[#1d1d1f]">{e.titel}:</strong> {e.text}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Teil 2 – Abschlusssatz, optisch zurückgenommen */}
          <p className="mt-6 max-w-[820px] text-[15px] leading-relaxed text-[#6e6e73]">
            Die Case Study basiert auf einem modellierten Unternehmen. Sie zeigt meine Herangehensweise an
            Datenaufbereitung, Kennzahlen und wirtschaftliche Bewertung, nicht den Erfolg eines realen Kundenprojekts.
          </p>
        </Reveal>
      </section>
    </>
  )
}
