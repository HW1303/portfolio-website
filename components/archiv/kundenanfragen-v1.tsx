import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ImageIcon, Info, ShieldCheck, Workflow } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { LoomVideo } from '@/components/loom-video'
import { Reveal } from '@/components/entwuerfe/reveal'
import { card, cardLabel, container, grauVerlauf } from '@/lib/styles'

// Inhalte der Case Study „Automatisierte Erfassung von Kundenanfragen“.

/** Loom-Video: ID aus der Freigabe-URL (loom.com/share/<ID>) eintragen, sonst Platzhalter */
const LOOM_ID: string | null = null

/** Bild des n8n-Workflows: Datei nach public/ legen und Pfad eintragen, z. B. '/projekte/kundenanfragen-workflow.png' */
const WORKFLOW_BILD: string | null = null

const section = 'scroll-mt-14 py-16 sm:py-24'
const fliesstext = 'text-[17px] leading-relaxed text-[#424245]'

const tags = ['n8n', 'OpenAI', 'Gmail', 'Google Sheets', 'Python']

const kennzahlen = [
  { wert: 'ca. 20 Std. / Monat', label: 'manueller Erfassungsaufwand im Modellszenario' },
  { wert: '2 Eingangskanäle', label: 'Kontaktformular und E-Mail in einem Ablauf' },
  { wert: 'Jede Anfrage', label: 'mit Nummer, Datum und Status erfasst' },
]

const annahmen = [
  { wert: '60', label: 'Anfragen pro Woche' },
  { wert: '5 Min.', label: 'manuelle Erfassung und Antwort pro Anfrage' },
]

const ablauf = [
  { titel: 'Eingang', text: 'Formular-Mails und freie E-Mails landen im selben Postfach.' },
  {
    titel: 'Auslesen',
    text: 'Ein KI-Modul extrahiert aus dem Freitext Kontakt, Adresse, Leistung, Umfang und Wunschtermin.',
  },
  {
    titel: 'Absender zuordnen',
    text: 'Bei Formular-Mails wird die angegebene Adresse übernommen, bei freien Mails der Absender.',
  },
  {
    titel: 'Erfassen',
    text: 'Jede Anfrage bekommt eine fortlaufende Nummer, das Eingangsdatum und den Status „offen“ und wird in die Anfrageliste eingetragen.',
  },
  {
    titel: 'Bestätigen',
    text: 'Der Kunde erhält automatisch eine Eingangsbestätigung mit seiner Anfragenummer.',
  },
]

const entscheidungen = [
  {
    icon: Info,
    titel: 'Keine automatische Rückfrage bei fehlenden Angaben',
    text: 'Technisch umsetzbar, aber mit deutlich mehr Aufwand. Unvollständige Anfragen sind in der Liste erkennbar und werden vom Team nachgefasst.',
  },
  {
    icon: Workflow,
    titel: 'Kein Filter für Nicht-Anfragen',
    text: 'Bei einem eigenen Postfach nur für Anfragen nicht nötig. Bei einem gemischten Postfach wäre ein vorgeschalteter KI-Filter die nächste Ausbaustufe.',
  },
  {
    icon: ShieldCheck,
    titel: 'Datenschutz',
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

// ARCHIV: Kundenanfragen Version 1 (Kennzahlen + Video oben, fünf Abschnitte), nicht in Verwendung
export function KundenanfragenV1() {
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
          Automatisierte Erfassung von Kundenanfragen
        </h1>
        <p
          className="intro-up mt-5 max-w-[760px] text-[19px] leading-[1.5] text-[#6e6e73] sm:text-[21px]"
          style={{ animationDelay: '150ms' }}
        >
          Anfragen über Kontaktformular und E-Mail werden automatisch ausgelesen, mit Anfragenummer, Datum und
          Status in einer zentralen Liste erfasst und mit einer Eingangsbestätigung beantwortet.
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

        {/* Video */}
        <Reveal delay={150} className="mt-6">
          <LoomVideo loomId={LOOM_ID} title="Demo: Automatisierte Erfassung von Kundenanfragen" />
        </Reveal>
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
                überträgt Name, Kontakt, Adresse und Anliegen von Hand in eine Liste und antwortet einzeln.
              </p>
              <p>
                Das kostet Zeit, führt zu Übertragungsfehlern, und einzelne Anfragen gehen im Postfach unter.
              </p>
            </div>
          </div>

          <p className={`mt-12 ${cardLabel}`}>Annahmen für das Modellszenario</p>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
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

          <p className={`mt-12 ${cardLabel}`}>n8n-Workflow</p>
          <div className={`mt-5 overflow-hidden ${card}`}>
            {WORKFLOW_BILD ? (
              <Image
                src={WORKFLOW_BILD}
                alt="n8n-Workflow zur automatischen Erfassung von Kundenanfragen"
                width={1600}
                height={900}
                className="h-auto w-full"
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

      {/* 03 Bewusste Entscheidungen */}
      <section className={section} style={grauVerlauf}>
        <Reveal className={container}>
          <p className={cardLabel}>03</p>
          <div className="mt-2">
            <SectionHeading title="Bewusste Entscheidungen." size="lg" />
          </div>

          <div className="mt-7 grid gap-5 lg:grid-cols-3">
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
      <section className={section}>
        <Reveal className={container}>
          <p className={cardLabel}>04</p>
          <div className="mt-2">
            <SectionHeading
              title="Wirtschaftliche Einordnung."
              size="lg"
            />
          </div>

          <div className={`mt-7 p-7 sm:p-10 ${card}`}>
            <p className={cardLabel}>Manueller Erfassungsaufwand im Modellszenario</p>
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
              Dieser Aufwand wird im Standardfall durch die Automatisierung adressiert. Es handelt sich um ein
              Szenario, nicht um eine gemessene Ersparnis. Einführungs- und Betriebsaufwand sind nicht
              berücksichtigt.
            </p>
          </div>
        </Reveal>
      </section>

      {/* 05 Einordnung */}
      <section className={section} style={grauVerlauf}>
        <Reveal className={container}>
          <p className={cardLabel}>05</p>
          <div className="mt-2">
            <SectionHeading
              title="Einordnung."
              size="lg"
            />
          </div>
          <div className={`mt-7 p-7 sm:p-10 ${card}`}>
            <p className={`max-w-[820px] ${fliesstext}`}>
              Die Case Study zeigt meine Herangehensweise an Prozessanalyse, Automatisierung und wirtschaftliche
              Bewertung anhand eines modellierten Unternehmens, nicht den Erfolg eines realen Kundenprojekts.
            </p>
          </div>
        </Reveal>
      </section>
    </>
  )
}
