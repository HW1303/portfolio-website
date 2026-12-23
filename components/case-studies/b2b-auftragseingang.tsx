import Link from 'next/link'
import { AlertTriangle, ArrowLeft, CheckCircle2, UserCheck } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { VideoTabs, type VideoTab } from '@/components/video-tabs'
import { Reveal } from '@/components/entwuerfe/reveal'
import { card, cardLabel, container, grauVerlauf } from '@/lib/styles'

// Inhalte der Case Study „Abgleich von Kundenbestellungen mit Angeboten“.
// Aufbau wie „Automatisierte Erfassung von Kundenanfragen“:
// oben in einer Minute erfassbar, unten die Details für Interessierte.

const section = 'scroll-mt-14 py-16 sm:py-24'
const fliesstext = 'text-[17px] leading-relaxed text-[#424245]'
const quellenLink = 'text-[#0066cc] hover:underline'

const tags = ['n8n', 'OpenAI', 'PostgreSQL', 'BPMN']

const kennzahlen = [
  { wert: 'bis zu 210 Std. / Monat', label: 'adressierbare Routinearbeit im Modellszenario' },
  { wert: '3 Prozesspfade', label: 'Standardfall, Abweichung und unsichere Zuordnung' },
  { wert: 'Human-in-the-Loop', label: 'Unsichere Fälle gehen immer an einen Mitarbeiter' },
]

const demos: VideoTab[] = [
  {
    id: 'intro',
    label: 'Einführung',
    title: 'Einführung',
    description: 'Aufbau der Demo und die gezeigten Prozessfälle.',
    youtubeId: 'iifxYo8YmQQ',
  },
  {
    id: 'happy',
    label: 'Happy-Path',
    title: 'Happy-Path',
    description: 'Bestellung und Angebot stimmen überein – der Auftrag wird automatisch verarbeitet.',
    youtubeId: 'pPkU5scNYPM',
  },
  {
    id: 'deviation',
    label: 'Direkte Abweichung',
    title: 'Direkte Abweichung',
    description: 'Angebot eindeutig zugeordnet, aber Bestelldaten weichen ab – das System erstellt einen Klärfall.',
    youtubeId: 'Fn9SpTvSC4c',
  },
  {
    id: 'fuzzy',
    label: 'Fuzzy-Matching',
    title: 'Fuzzy-Zuordnung',
    description: 'Angebotsreferenz fehlt – das System bewertet Kandidaten und übergibt den besten Treffer zur Prüfung.',
    youtubeId: 'YndSIXF7xkI',
  },
]

type Quelle = { label: string; href: string }

const annahmen: { wert: string; label: string; quellen: Quelle[] }[] = [
  {
    wert: '1.500',
    label: 'Bestellungen pro Monat',
    quellen: [
      { label: 'BACHL', href: 'https://www.workist.com/success-stories/bachl' },
      { label: 'Brennenstuhl', href: 'https://www.workist.com/success-stories/brennenstuhl' },
      { label: 'Wero', href: 'https://www.workist.com/success-stories/wero' },
    ],
  },
  {
    wert: '12 Min.',
    label: 'manuelle Bearbeitung pro Bestellung',
    quellen: [
      { label: 'Forschung', href: 'https://osuva.uwasa.fi/bitstreams/e29da2a3-3a92-46a5-b961-7b863f1b0c75/download' },
      { label: 'EVG', href: 'https://www.workist.com/success-stories/evg' },
      { label: 'BACHL', href: 'https://www.workist.com/success-stories/bachl' },
    ],
  },
  {
    wert: '70 %',
    label: 'Standardfälle ohne manuellen Eingriff',
    quellen: [
      { label: 'Zentis', href: 'https://www.workist.com/success-stories/zentis' },
      { label: 'APQC', href: 'https://www.apqc.org/what-we-do/benchmarking/open-standards-benchmarking/measures/percentage-sales-orders-requiring-no' },
      { label: 'Siemens Healthineers', href: 'https://www.esker.com/company/customer-success-stories/siemens-healthineers-customer-story/' },
    ],
  },
]

const ablauf = [
  { titel: 'Eingang', text: 'Die Kundenbestellung kommt als PDF per E-Mail.' },
  { titel: 'Auslesen', text: 'Bestelldaten werden automatisch erfasst und strukturiert.' },
  {
    titel: 'Zuordnen',
    text: 'Die Bestellung wird dem passenden Angebot zugeordnet – ohne Referenz per Fuzzy-Matching.',
  },
  {
    titel: 'Prüfen',
    text: 'Positionen, Mengen, Preise, Liefertermine und Konditionen werden regelbasiert verglichen.',
  },
  {
    titel: 'Entscheiden',
    text: 'Standardfälle laufen automatisch durch, alles andere geht als Klärfall an einen Mitarbeiter.',
  },
]

const modelle: VideoTab[] = [
  {
    id: 'bpmn',
    label: 'BPMN-Prozessmodell',
    title: 'BPMN-Prozessmodell',
    description: 'Der vollständige Ablauf vom Bestelleingang bis zur automatischen Verarbeitung oder Klärung.',
    youtubeId: 'EVAQ9KIjXfg',
  },
  {
    id: 'data',
    label: 'Datenmodell',
    title: 'Datenmodell',
    description: 'Kunden, Angebote, Bestellungen, Positionen und Klärfälle.',
    youtubeId: 'Dm0u8BHiqqg',
  },
]

const pfade = [
  {
    icon: CheckCircle2,
    titel: 'Happy Path',
    situation: 'Angebot eindeutig zugeordnet, alle relevanten Punkte stimmen überein.',
    reaktion: 'Auftrag und Positionen werden angelegt, die Auftragsbestätigung wird vorbereitet.',
  },
  {
    icon: AlertTriangle,
    titel: 'Abweichung erkannt',
    situation: 'Menge, Preis, Liefertermin oder Konditionen weichen vom Angebot ab.',
    reaktion: 'Die Abweichung wird dokumentiert und als Klärfall an einen Mitarbeiter übergeben.',
  },
  {
    icon: UserCheck,
    titel: 'Keine eindeutige Zuordnung',
    situation: 'Die Bestellung enthält keine eindeutige Referenz auf ein Angebot.',
    reaktion: 'Mögliche Angebote werden nach festen Kriterien bewertet, der sicherste Kandidat geht zur menschlichen Prüfung.',
  },
]

const zeigt = [
  'Analyse und Modellierung eines vollständigen B2B-Auftragsprozesses',
  'Klare Regeln für Standardfälle, Abweichungen und unsichere Entscheidungen',
  'Umsetzung und Test eines funktionsfähigen Automatisierungs-MVP',
  'Transparentes wirtschaftliches Szenario ohne behaupteten ROI',
]

const behauptetNicht = [
  'Kein reales Kundenprojekt – Unternehmen und Prozessdaten sind modelliert',
  'Kein Produktiveinsatz – der MVP wurde prototypisch getestet',
  'Keine gemessene Zeit- oder Kostenersparnis',
  'Kein allgemeingültiger ROI – er hängt von Unternehmen und Prozess ab',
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

export function B2BAuftragseingang() {
  return (
    <>
      {/* Oberer Teil – in einer Minute erfassbar */}
      <section className={`${container} pt-12 pb-16 sm:pt-16`}>
        <Link href="/#projekte" className="inline-flex items-center gap-1 text-sm text-[#0066cc] hover:underline">
          <ArrowLeft className="size-4" aria-hidden="true" />
          Alle Projekte
        </Link>

        <p className="intro-up mt-10 text-sm font-medium text-[#6e6e73]">
          Fiktive Case Study · Prozessautomatisierung
        </p>
        <h1 className="intro-up mt-3 max-w-[900px] text-[clamp(36px,5vw,64px)] leading-[1.05] font-bold tracking-[-0.03em] text-balance">
          Abgleich von Kundenbestellungen mit Angeboten
        </h1>
        <p
          className="intro-up mt-5 max-w-[760px] text-[19px] leading-[1.5] text-[#6e6e73] sm:text-[21px]"
          style={{ animationDelay: '150ms' }}
        >
          PDF-Bestellungen werden automatisch erfasst, passenden Angeboten zugeordnet, auf Abweichungen geprüft und
          je nach Ergebnis automatisiert verarbeitet oder zur Klärung übergeben.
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

        {/* Kennzahlen */}
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {kennzahlen.map((k, i) => (
            <Reveal key={k.wert} delay={i * 100}>
              <div className={`flex h-full flex-col px-7 py-8 ${card}`}>
                <p className="text-[clamp(26px,2.6vw,34px)] leading-tight font-bold tracking-[-0.03em]">{k.wert}</p>
                <p className="mt-3 text-[15px] leading-snug text-[#6e6e73]">{k.label}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Demo-Videos */}
        <Reveal delay={150} className="mt-10">
          <p className={cardLabel}>Das System in der Praxis</p>
          <div className="mt-4">
            <VideoTabs tabs={demos} />
          </div>
        </Reveal>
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
                Kundenbestellungen treffen per E-Mail als PDF ein. Mitarbeiter erfassen die Daten, suchen das
                passende Angebot, vergleichen Positionen und Konditionen und klären Abweichungen.
              </p>
              <p>
                Bei hohem Volumen bindet das viele Arbeitsstunden, verzögert die Bearbeitung und erhöht das
                Fehlerrisiko. Abweichungen und unsichere Zuordnungen dürfen trotzdem nicht einfach automatisch
                übergangen werden.
              </p>
            </div>
          </div>

          <p className={`mt-12 ${cardLabel}`}>Annahmen für das Modellszenario</p>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {annahmen.map((a) => (
              <div key={a.wert} className={`flex flex-col px-7 py-[30px] ${card}`}>
                <p className="text-5xl leading-none font-bold tracking-[-0.03em]">{a.wert}</p>
                <p className="mt-2 text-[15px] font-medium">{a.label}</p>
                <p className="mt-auto pt-6 text-[13px] leading-relaxed text-[#6e6e73]">
                  Quellen:{' '}
                  {a.quellen.map((q, i) => (
                    <span key={q.href}>
                      <a href={q.href} target="_blank" rel="noreferrer" className={quellenLink}>
                        {q.label}
                      </a>
                      {i < a.quellen.length - 1 ? ', ' : ''}
                    </span>
                  ))}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-5 max-w-[820px] text-[13px] leading-relaxed text-[#6e6e73]">
            Die Werte sind aus Forschung, Benchmarks und veröffentlichten Praxisfällen abgeleitete Modellannahmen und
            wurden nicht in einem konkreten Unternehmen gemessen.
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

          <ol className="mt-7 grid gap-4 md:grid-cols-5">
            {ablauf.map((schritt, i) => (
              <li key={schritt.titel} className={`flex flex-col px-6 py-7 ${card}`}>
                <span className="flex size-9 items-center justify-center rounded-full bg-[#0071e3] text-sm font-semibold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-5 text-[19px] leading-snug font-bold tracking-tight">{schritt.titel}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#424245]">{schritt.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-5 text-[13px] text-[#6e6e73]">
            Zusätzlich berücksichtigt: Dubletten, unvollständige Bestellungen und Fälle ohne ausreichend sichere
            Angebotszuordnung.
          </p>

          <p className={`mt-12 ${cardLabel}`}>Prozessmodell & Datenmodell</p>
          <div className="mt-5">
            <VideoTabs tabs={modelle} />
          </div>
        </Reveal>
      </section>

      {/* 03 Entscheidungslogik */}
      <section className={section} style={grauVerlauf}>
        <Reveal className={container}>
          <p className={cardLabel}>03</p>
          <div className="mt-2">
            <SectionHeading title="Entscheidungslogik." size="lg" />
          </div>
          <p className={`mt-5 max-w-[820px] ${fliesstext}`}>
            Automatisiert wird nur, was eindeutig ist. Alles Unsichere landet bewusst beim Menschen.
          </p>

          <div className="mt-7 grid gap-5 lg:grid-cols-3">
            {pfade.map((pfad) => {
              const Icon = pfad.icon
              return (
                <div key={pfad.titel} className={`flex flex-col px-7 py-[30px] ${card}`}>
                  <Icon className="size-7 text-[#0071e3]" aria-hidden="true" />
                  <h3 className="mt-5 text-[20px] leading-snug font-bold tracking-tight">{pfad.titel}</h3>
                  <p className="mt-3 text-base leading-relaxed text-[#424245]">{pfad.situation}</p>
                  <div className="mt-auto pt-6">
                    <div className="border-t border-black/[0.06] pt-5">
                      <p className={cardLabel}>Systemreaktion</p>
                      <p className="mt-2 text-base leading-relaxed font-medium">{pfad.reaktion}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </Reveal>
      </section>

      {/* 04 Wirtschaftliche Einordnung */}
      <section className={section}>
        <Reveal className={container}>
          <p className={cardLabel}>04</p>
          <div className="mt-2">
            <SectionHeading title="Wirtschaftliche Einordnung." size="lg" />
          </div>

          <div className={`mt-7 p-7 sm:p-10 ${card}`}>
            <p className={cardLabel}>Manueller Aufwand und Automatisierungsszenario</p>
            <Rechnung
              teile={[
                { wert: '1.500', label: 'Bestellungen / Monat' },
                '×',
                { wert: '12 Min.', label: 'pro Bestellung' },
                '=',
                { wert: '300 Std.', label: 'Aufwand / Monat' },
                '× 70 % =',
                { wert: 'bis 210 Std.', label: 'adressierbar / Monat' },
              ]}
            />
          </div>

          <div className={`mt-5 p-7 sm:p-12 ${card}`}>
            <p className={cardLabel}>Ergebnis</p>
            <p className="mt-4 text-[clamp(36px,5vw,64px)] leading-none font-bold tracking-[-0.035em] text-[#0071e3]">
              bis zu 210 Stunden / Monat
            </p>
            <p className="mt-4 max-w-[760px] text-[19px] leading-normal text-[#424245]">
              Routinearbeit könnte im Szenario aus der manuellen Bearbeitung herausgenommen werden – rechnerisch ein
              Kapazitätswert von bis zu <strong className="font-semibold text-[#1d1d1f]">ca. 6.500 € pro Monat</strong>{' '}
              bei rund 31 € pro Stunde.
            </p>
          </div>

          <p className="mt-5 max-w-[820px] text-[13px] leading-relaxed text-[#6e6e73]">
            Szenario, keine nachgewiesene Ersparnis: Ob der MVP im Betrieb 70 % der Aufträge ohne Eingriff verarbeitet,
            müsste mit realen Daten und einer Vorher-Nachher-Messung belegt werden. Einführungs-, Betriebs- und
            Kontrollaufwand sind nicht berücksichtigt. Stundensatz abgeleitet aus dem{' '}
            <a
              href="https://web.arbeitsagentur.de/entgeltatlas/beruf/14587"
              target="_blank"
              rel="noreferrer"
              className={quellenLink}
            >
              Median-Bruttogehalt für Verkaufssachbearbeiter
            </a>{' '}
            zuzüglich Arbeitgeberanteilen.
          </p>
        </Reveal>
      </section>

      {/* 05 Einordnung */}
      <section className={section} style={grauVerlauf}>
        <Reveal className={container}>
          <p className={cardLabel}>05</p>
          <div className="mt-2">
            <SectionHeading title="Einordnung." size="lg" />
          </div>

          <div className={`mt-7 p-7 sm:p-10 ${card}`}>
            <p className={`max-w-[820px] ${fliesstext}`}>
              Die Case Study zeigt meine Herangehensweise an Prozessanalyse, Automatisierung und wirtschaftliche
              Bewertung – nicht den Erfolg eines realen Kundenprojekts. Sie war mein erster vollständiger
              Automatisierungs-Case; künftige Projekte richte ich an realen Unternehmen und validierten
              Prozessproblemen aus.
            </p>

            <div className="mt-8 grid gap-8 border-t border-black/[0.06] pt-8 md:grid-cols-2">
              {[
                { icon: CheckCircle2, titel: 'Was sie zeigt', punkte: zeigt },
                { icon: AlertTriangle, titel: 'Was sie nicht behauptet', punkte: behauptetNicht },
              ].map((block) => {
                const Icon = block.icon
                return (
                  <div key={block.titel}>
                    <p className="flex items-center gap-2 text-[17px] font-semibold">
                      <Icon className="size-5 text-[#0071e3]" aria-hidden="true" />
                      {block.titel}
                    </p>
                    <ul className="mt-4 space-y-2.5">
                      {block.punkte.map((p) => (
                        <li key={p} className="flex gap-3 text-[15px] leading-relaxed text-[#424245]">
                          <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-[#86868b]" aria-hidden="true" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                )
              })}
            </div>
          </div>
        </Reveal>
      </section>
    </>
  )
}
