import Link from 'next/link'
import { ArrowLeft, ImageIcon } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { ZoomableImage } from '@/components/zoomable-image'
import { Reveal } from '@/components/entwuerfe/reveal'
import { card, cardLabel, container, grauVerlauf } from '@/lib/styles'

// Inhalte der Case Study „Automatisierte Erfassung von Kundenanfragen“.

/** Bild des n8n-Workflows: Datei nach public/ legen und Pfad eintragen, z. B. '/projekte/kundenanfragen-workflow.png' */
const WORKFLOW_BILD: string | null = '/Anfragenerfassung-n8n.png'

const section = 'scroll-mt-14 py-16 sm:py-24'
const fliesstext = 'text-[17px] leading-relaxed text-[#424245]'

const tags = ['n8n', 'OpenAI', 'Gmail', 'Google Sheets']

const kennzahlen = [
  { wert: 'ca. 20 Std. / Monat', label: 'manueller Erfassungsaufwand, der im Standardfall wegfällt' },
  { wert: 'Kein Abtippen', label: 'Kontaktdaten und Anliegen werden direkt aus der Anfrage übernommen' },
  {
    wert: 'Eine zentrale Liste',
    label: 'Anfragen aus Formular und E-Mail mit Nummer, Datum und Status, offene Anfragen auf einen Blick',
  },
  { wert: 'Sofortige Bestätigung', label: 'Der Kunde weiß direkt, dass seine Anfrage angekommen ist' },
]

const annahmen = [
  { wert: '60', label: 'Anfragen pro Woche' },
  { wert: '5 Min.', label: 'manuelle Erfassung und Eingangsbestätigung pro Anfrage' },
  { wert: 'ca. 20 Std.', label: 'manueller Erfassungsaufwand pro Monat' },
]

const ablauf = [
  {
    titel: 'Eingang',
    text: 'Anfragen aus dem Kontaktformular und freie E-Mails gehen im selben Postfach ein. Der Workflow ruft neue Nachrichten automatisch ab.',
  },
  {
    titel: 'Auslesen',
    text: 'Ein KI-Modul liest jede Anfrage und extrahiert Kontaktdaten, Adresse, Leistung, Umfang und Wunschtermin.',
  },
  {
    titel: 'E-Mail-Adresse zuordnen',
    text: 'Bei Formularanfragen wird die im Formular eingetragene E-Mail-Adresse übernommen, bei freien E-Mails die Absenderadresse.',
  },
  {
    titel: 'Erfassen',
    text: 'Jede Anfrage erhält eine fortlaufende Anfragenummer, das Eingangsdatum und den Status „offen“. Sie wird als neue Zeile in die Anfrageliste eingetragen.',
  },
  {
    titel: 'Bestätigen',
    text: 'Der Kunde erhält automatisch eine Eingangsbestätigung mit seiner Anfragenummer. Danach wird die E-Mail als gelesen markiert.',
  },
]

const entscheidungen = [
  {
    titel: 'Keine automatische Rückfrage bei fehlenden Angaben',
    text: 'Technisch umsetzbar, aber mit mehr Aufwand. Unvollständige Anfragen sind in der Liste erkennbar und werden vom Team nachgefasst.',
  },
  {
    titel: 'Kein Filter für Nicht-Anfragen',
    text: 'Bei einem eigenen Postfach nur für Anfragen nicht nötig. Bei einem gemischten Postfach wäre ein vorgeschalteter KI-Filter die nächste Ausbaustufe.',
  },
]

const voraussetzungen = [
  {
    titel: 'KI-Einsatz',
    text: 'Im echten Einsatz wären ein Auftragsverarbeitungsvertrag mit dem KI-Anbieter und ein Hinweis in der Datenschutzerklärung nötig.',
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

export function Kundenanfragen() {
  return (
    <>
      {/* Kopf: Einordnung, Titel, Kurzbeschreibung, Tags */}
      <section className={`${container} pt-12 pb-16 sm:pt-16`}>
        <Link href="/#projekte" className="inline-flex items-center gap-1 text-sm text-[#0066cc] hover:underline">
          <ArrowLeft className="size-4" aria-hidden="true" />
          Alle Projekte
        </Link>

        <p className="intro-up mt-10 text-sm font-medium text-[#6e6e73]">
          Fiktive Case Study · Prozessautomatisierung
        </p>
        <h1 className="intro-up mt-3 max-w-[900px] text-[clamp(36px,5vw,64px)] leading-[1.05] font-bold tracking-[-0.03em] text-balance">
          Automatisierte Erfassung von Kundenanfragen
        </h1>
        <p
          className="intro-up mt-5 max-w-[760px] text-[19px] leading-[1.5] text-[#6e6e73] sm:text-[21px]"
          style={{ animationDelay: '150ms' }}
        >
          Anfragen über Kontaktformular und E-Mail werden automatisch ausgelesen, mit Anfragenummer, Datum und
          Status in einer zentralen Liste erfasst, und der Kunde erhält eine Eingangsbestätigung.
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
            <SectionHeading
              title="Problem & Ausgangslage."
              size="lg"
            />
          </div>

          <div className={`mt-7 p-7 sm:p-10 ${card}`}>
            <div className={`max-w-[820px] space-y-4 ${fliesstext}`}>
              <p>
                In einem Gebäudetechnik-Unternehmen mit rund 80 Mitarbeitern gehen Kundenanfragen über das
                Kontaktformular der Website und per E-Mail ein. Der Vertriebsinnendienst liest jede Anfrage,
                überträgt Name, Kontakt, Adresse und Anliegen von Hand in eine Liste und bestätigt den Eingang
                einzeln.
              </p>
              <p>
                Das kostet Zeit und führt zu Übertragungsfehlern. Es gibt keine Übersicht, welche Anfragen noch offen
                sind. Einzelne Anfragen gehen im Postfach unter oder bleiben lange unbeantwortet, und Kunden wenden
                sich an die Konkurrenz.
              </p>
            </div>
          </div>

          <p className={`mt-12 ${cardLabel}`}>Annahmen für das Modellszenario</p>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {annahmen.map((a) => (
              <div key={a.wert} className={`px-7 py-[30px] ${card}`}>
                <p className="text-5xl leading-none font-bold tracking-[-0.03em]">{a.wert}</p>
                <p className="mt-2 text-[15px] font-medium">{a.label}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 max-w-[820px] text-[13px] leading-relaxed text-[#6e6e73]">
            Die Werte sind Modellannahmen und wurden nicht in einem realen Unternehmen gemessen.
          </p>
        </Reveal>
      </section>

      {/* 02 Lösung & Ablauf */}
      <section className={section}>
        <Reveal className={container}>
          <p className={cardLabel}>02</p>
          <div className="mt-2">
            <SectionHeading
              title="Lösung & Ablauf."
              size="lg"
            />
          </div>

          {/* Ablauf als Zeitleiste: Nummer links mit Verbindungslinie, Titel und Text daneben */}
          <ol className={`mt-7 px-7 py-4 sm:px-10 sm:py-6 ${card}`}>
            {ablauf.map((schritt, i) => (
              <Reveal as="li" key={schritt.titel} delay={i * 90}>
                <div className="relative grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 sm:gap-x-7">
                  {/* Nummer + Linie zum nächsten Schritt */}
                  <div className="relative flex flex-col items-center pt-5 sm:pt-6">
                    <span className="relative z-10 flex size-10 items-center justify-center rounded-full bg-[#0071e3] text-[15px] font-semibold text-white">
                      {i + 1}
                    </span>
                    {i < ablauf.length - 1 && (
                      <span className="absolute top-[60px] bottom-[-20px] w-px bg-[#0071e3]/20 sm:top-[64px] sm:bottom-[-24px]" aria-hidden="true" />
                    )}
                  </div>
                  <div
                    className={`grid gap-1 py-5 sm:py-6 md:grid-cols-[240px_minmax(0,1fr)] md:gap-8 ${
                      i < ablauf.length - 1 ? 'border-b border-black/[0.06]' : ''
                    }`}
                  >
                    <h3 className="text-[19px] leading-snug font-bold tracking-tight md:pt-2">{schritt.titel}</h3>
                    <p className="text-[16px] leading-relaxed text-[#424245] md:pt-2">{schritt.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>

          <p className={`mt-12 ${cardLabel}`}>n8n-Workflow</p>
          <div className={`mt-5 overflow-hidden ${card}`}>
            {WORKFLOW_BILD ? (
              <ZoomableImage
                src={WORKFLOW_BILD}
                alt="n8n-Workflow zur automatischen Erfassung von Kundenanfragen"
                width={2518}
                height={982}
                sizes="(max-width: 1200px) 100vw, 1120px"
              />
            ) : (
              <div className="flex aspect-[16/7] flex-col items-center justify-center gap-3 bg-[#e8e8ed] text-center text-[#6e6e73]">
                <ImageIcon className="size-10 text-[#0071e3]" strokeWidth={1.5} aria-hidden="true" />
                <p className="text-[17px] font-semibold text-[#1d1d1f]">Bild folgt</p>
                <p className="text-sm">Screenshot des n8n-Workflows</p>
              </div>
            )}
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

          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {kennzahlen.map((k) => (
              <div key={k.wert} className={`flex h-full flex-col px-7 py-8 ${card}`}>
                <p className="text-[clamp(26px,2.6vw,34px)] leading-tight font-bold tracking-[-0.03em]">{k.wert}</p>
                <p className="mt-3 text-[15px] leading-snug text-[#6e6e73]">{k.label}</p>
              </div>
            ))}
          </div>

          <div className={`mt-5 p-7 sm:p-10 ${card}`}>
            <p className={cardLabel}>Manueller Aufwand im Modellszenario</p>
            <Rechnung
              teile={[
                { wert: '60', label: 'Anfragen / Woche' },
                '×',
                { wert: '5 Min.', label: 'pro Anfrage' },
                '=',
                { wert: '5 Std.', label: 'pro Woche' },
                '≈',
                { wert: '20 Std.', label: 'pro Monat' },
              ]}
            />
            <p className="mt-6 text-[13px] text-[#6e6e73]">
              60 Anfragen × 5 Min. = 300 Min. = 5 Std. pro Woche, also rund 20 Std. pro Monat
            </p>
          </div>

          <div className={`mt-5 p-7 sm:p-10 ${card}`}>
            <p className={`max-w-[820px] ${fliesstext}`}>
              Dieser Aufwand fällt im Standardfall weg. Unvollständige Anfragen fasst das Team weiterhin nach, die
              inhaltliche Antwort bleibt manuell. Es handelt sich um ein Szenario, nicht um eine gemessene Ersparnis.
              Einführungs- und Betriebsaufwand sind nicht berücksichtigt.
            </p>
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

          {/* Bewusste Entscheidungen und Voraussetzungen */}
          <div className={`mt-7 p-7 sm:p-10 ${card}`}>
            {[
              { label: 'Bewusste Entscheidungen', punkte: entscheidungen },
              { label: 'Voraussetzungen', punkte: voraussetzungen },
            ].map((gruppe, gi) => (
              <div key={gruppe.label} className={gi > 0 ? 'mt-8 border-t border-black/[0.06] pt-8' : ''}>
                <p className={cardLabel}>{gruppe.label}</p>
                <ul className="mt-5 divide-y divide-black/[0.06]">
                  {gruppe.punkte.map((e) => (
                    <li key={e.titel} className="py-4 first:pt-0 last:pb-0">
                      <p className={fliesstext}>
                        <strong className="font-semibold text-[#1d1d1f]">{e.titel}:</strong> {e.text}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Abschlusssatz, optisch zurückgenommen */}
          <p className="mt-6 max-w-[820px] text-[15px] leading-relaxed text-[#6e6e73]">
            Die Case Study zeigt meine Herangehensweise an Prozessanalyse, Automatisierung und wirtschaftliche
            Bewertung anhand eines modellierten Unternehmens, nicht den Erfolg eines realen Kundenprojekts.
          </p>
        </Reveal>
      </section>
    </>
  )
}
