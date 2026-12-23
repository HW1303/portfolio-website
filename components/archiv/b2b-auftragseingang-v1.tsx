import Link from 'next/link'
import { AlertTriangle, ArrowLeft, CheckCircle2, UserCheck } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { VideoTabs, type VideoTab } from '@/components/video-tabs'
import { Reveal } from '@/components/entwuerfe/reveal'
import { card, cardLabel, container, grauVerlauf } from '@/lib/styles'

/** Abstand der Abschnitte (oben und unten, damit die Hintergrund-Verläufe Platz haben) */
const section = 'scroll-mt-14 py-16 sm:py-24'

// Inhalte der Case Study „Automatisierter B2B-Auftragseingang“.

const tech = ['BPMN', 'PostgreSQL', 'n8n', 'Supabase', 'OpenAI', 'JavaScript']

type Quelle = { label: string; href: string }

const annahmen: {
  wert: string
  label: string
  prefix: string
  quellen: Quelle[]
}[] = [
  {
    wert: '1.500',
    label: 'Bestellungen pro Monat',
    prefix: 'Abgeleitet aus Praxisfällen:',
    quellen: [
      { label: 'BACHL', href: 'https://www.workist.com/success-stories/bachl' },
      { label: 'Brennenstuhl', href: 'https://www.workist.com/success-stories/brennenstuhl' },
      { label: 'Wero', href: 'https://www.workist.com/success-stories/wero' },
    ],
  },
  {
    wert: '12 Min.',
    label: 'manuelle Bearbeitung pro Bestellung',
    prefix: 'Abgeleitet aus Forschung und Praxisfällen:',
    quellen: [
      { label: 'Forschung', href: 'https://osuva.uwasa.fi/bitstreams/e29da2a3-3a92-46a5-b961-7b863f1b0c75/download' },
      { label: 'EVG', href: 'https://www.workist.com/success-stories/evg' },
      { label: 'BACHL', href: 'https://www.workist.com/success-stories/bachl' },
    ],
  },
  {
    wert: '70 %',
    label: 'Standardfälle im Automatisierungsszenario',
    prefix: 'Abgeleitet aus dokumentierten Ergebnissen:',
    quellen: [
      { label: 'Zentis', href: 'https://www.workist.com/success-stories/zentis' },
      { label: 'APQC', href: 'https://www.apqc.org/what-we-do/benchmarking/open-standards-benchmarking/measures/percentage-sales-orders-requiring-no' },
      { label: 'Siemens Healthineers', href: 'https://www.esker.com/company/customer-success-stories/siemens-healthineers-customer-story/' },
    ],
  },
]

const modelle: VideoTab[] = [
  {
    id: 'bpmn',
    label: 'BPMN-Prozessmodell',
    title: 'BPMN-Prozessmodell',
    description:
      'Der vollständige Ablauf vom Eingang der Bestellung über Zuordnung und Prüfung bis zur automatischen Verarbeitung oder manuellen Klärung.',
    youtubeId: 'EVAQ9KIjXfg',
  },
  {
    id: 'data',
    label: 'Datenmodell',
    title: 'Datenmodell',
    description:
      'Die zentrale Datenstruktur hinter dem Prozess: Kunden, Angebote, Bestellungen, Positionen und Klärfälle.',
    youtubeId: 'Dm0u8BHiqqg',
  },
]

const pfade = [
  {
    icon: CheckCircle2,
    titel: 'Happy Path',
    situation:
      'Das Angebot ist eindeutig zugeordnet und Bestellung und Angebot stimmen in allen relevanten Punkten überein.',
    reaktion:
      'Auftrag und Positionen werden angelegt und die Auftragsbestätigung wird vorbereitet.',
  },
  {
    icon: AlertTriangle,
    titel: 'Abweichung erkannt',
    situation:
      'Bestellung und Angebot unterscheiden sich beispielsweise bei Menge, Preis, Liefertermin oder Konditionen.',
    reaktion:
      'Die Abweichung wird dokumentiert und als Klärfall an einen Mitarbeiter übergeben.',
  },
  {
    icon: UserCheck,
    titel: 'Keine eindeutige Zuordnung',
    situation:
      'Die Bestellung enthält keine ausreichend eindeutige Referenz auf ein vorhandenes Angebot.',
    reaktion:
      'Mögliche Angebote werden nach festen Kriterien bewertet. Ein ausreichend sicherer Kandidat wird zur menschlichen Prüfung vorgeschlagen.',
  },
]

const demos: VideoTab[] = [
  {
    id: 'intro',
    label: 'Einführung',
    title: 'Einführung',
    description: 'Kurze Einführung in den Aufbau der Demo und die gezeigten Prozessfälle.',
    youtubeId: 'iifxYo8YmQQ',
  },
  {
    id: 'happy',
    label: 'Happy-Path',
    title: 'Happy-Path',
    description:
      'Bestellung und Angebot stimmen überein. Der Auftrag wird automatisch verarbeitet.',
    youtubeId: 'pPkU5scNYPM',
  },
  {
    id: 'deviation',
    label: 'Direkte Abweichung',
    title: 'Direkte Abweichung',
    description:
      'Das Angebot ist eindeutig zugeordnet, aber relevante Bestelldaten weichen ab. Das System erstellt einen Klärfall.',
    youtubeId: 'Fn9SpTvSC4c',
  },
  {
    id: 'fuzzy',
    label: 'Fuzzy-Matching',
    title: 'Fuzzy-Zuordnung',
    description:
      'Eine eindeutige Angebotsreferenz fehlt. Das System bewertet mögliche Kandidaten und übergibt den besten Treffer zur Prüfung.',
    youtubeId: 'YndSIXF7xkI',
  },
]

const zeigt = [
  { titel: 'Prozessverständnis', text: 'Analyse und Modellierung eines vollständigen B2B-Auftragsprozesses.' },
  { titel: 'Entscheidungslogik', text: 'Klare Regeln für Standardfälle, Abweichungen und unsichere Entscheidungen.' },
  { titel: 'Technische Umsetzung', text: 'Umsetzung und Test eines funktionsfähigen Automatisierungs-MVP.' },
  { titel: 'Wirtschaftliche Einordnung', text: 'Transparentes Szenario auf Basis recherchierter Annahmen, ohne einen real gemessenen ROI zu behaupten.' },
]

const behauptetNicht = [
  { titel: 'Kein reales Kundenprojekt', text: 'Unternehmen, Prozessdaten und konkrete Ausgangssituation sind modelliert.' },
  { titel: 'Kein Produktiveinsatz', text: 'Der MVP wurde prototypisch umgesetzt und getestet, aber nicht in einem realen Unternehmen betrieben.' },
  { titel: 'Keine gemessene Zeit- oder Kostenersparnis', text: 'Das wirtschaftliche Ergebnis ist ein Szenario und kein Vorher-Nachher-Messergebnis.' },
  { titel: 'Kein allgemeingültiger ROI', text: 'Der tatsächliche Business Case hängt vom konkreten Unternehmen, Prozess und Automatisierungsgrad ab.' },
]

const fliesstext = 'text-[17px] leading-relaxed text-[#424245]'
const quellenLink = 'text-[#0066cc] hover:underline'

function Rechnung({
  teile,
}: {
  teile: ({ wert: string; label: string } | string)[]
}) {
  return (
    <div className="mt-6 flex flex-wrap items-end gap-x-4 gap-y-4">
      {teile.map((teil, i) =>
        typeof teil === 'string' ? (
          <span key={i} className="pb-6 text-2xl font-medium text-[#86868b]">
            {teil}
          </span>
        ) : (
          <div key={i}>
            <p className="text-[clamp(28px,2.8vw,40px)] leading-none font-bold tracking-[-0.03em]">
              {teil.wert}
            </p>
            <p className="mt-2 text-[15px] text-[#6e6e73]">{teil.label}</p>
          </div>
        ),
      )}
    </div>
  )
}

// ARCHIV: Case Study B2B-Auftragseingang Version 1 (nicht in Verwendung)
export function B2BAuftragseingangV1() {
  return (
    <>
      {/* Kopf */}
      <section className={`${container} pt-12 pb-4 sm:pt-16`}>
        <Link
          href="/#projekte"
          className="inline-flex items-center gap-1 text-sm text-[#0066cc] hover:underline"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Alle Projekte
        </Link>

        <p className="intro-up mt-10 text-sm font-medium text-[#6e6e73]">
          Fiktive Case Study · Prozessautomatisierung
        </p>
        <h1 className="intro-up mt-3 max-w-[900px] text-[clamp(36px,5vw,64px)] leading-[1.05] font-bold tracking-[-0.03em] text-balance">
          Automatisierter B2B-Auftragseingang
        </h1>
        <p className="intro-up mt-5 max-w-[720px] text-[19px] leading-[1.5] text-[#6e6e73] sm:text-[21px]" style={{ animationDelay: '150ms' }}>
          PDF-Bestellungen werden automatisch erfasst, passenden Angeboten
          zugeordnet, auf Abweichungen geprüft und je nach Ergebnis
          automatisiert verarbeitet oder zur Klärung übergeben.
        </p>

        <ul className="intro-up mt-7 flex flex-wrap gap-2" style={{ animationDelay: '280ms' }} aria-label="Eingesetzte Werkzeuge">
          {tech.map((t) => (
            <li key={t} className="rounded-full bg-[#f5f5f7] px-3 py-1.5 text-[13px] font-medium">
              {t}
            </li>
          ))}
        </ul>
      </section>

      {/* 01 Problem */}
      <section className={section} style={grauVerlauf}>
        <Reveal className={container}>
          <p className={cardLabel}>01</p>
          <div className="mt-2">
            <SectionHeading
              title="Problem & Ausgangslage."
              muted="Kundenbestellungen treffen per E-Mail als PDF ein."
              size="lg"
            />
          </div>

          <div className={`mt-7 p-7 sm:p-10 ${card}`}>
            <div className={`max-w-[820px] space-y-4 ${fliesstext}`}>
              <p>
                Mitarbeiter müssen die Daten erfassen, das passende Angebot
                finden, Positionen und Konditionen vergleichen und Abweichungen
                klären.
              </p>
              <p>
                Das Problem entsteht durch die Masse: Bei hohem Auftragsvolumen
                bindet dieser wiederkehrende Prüfprozess viele Arbeitsstunden,
                verzögert die Bearbeitung und erhöht das Risiko manueller Fehler.
                Gleichzeitig können Abweichungen und unsichere Zuordnungen nicht
                einfach automatisiert übergangen werden.
              </p>
            </div>
          </div>

          <p className={`mt-12 ${cardLabel}`}>Annahmen für das Modellszenario</p>
          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
            {annahmen.map((a) => (
              <div key={a.wert} className={`flex flex-col px-7 py-[30px] ${card}`}>
                <p className="text-5xl leading-none font-bold tracking-[-0.03em]">{a.wert}</p>
                <p className="mt-2 text-[15px] font-medium">{a.label}</p>
                <p className="mt-auto pt-6 text-[13px] leading-relaxed text-[#6e6e73]">
                  {a.prefix}{' '}
                  {a.quellen.map((q, i) => (
                    <span key={q.href}>
                      <a href={q.href} target="_blank" rel="noreferrer" className={quellenLink}>
                        {q.label}
                      </a>
                      {i < a.quellen.length - 2 ? ', ' : i === a.quellen.length - 2 ? ' und ' : ''}
                    </span>
                  ))}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-5 max-w-[820px] text-[13px] leading-relaxed text-[#6e6e73]">
            Die Werte sind aus Forschung, Benchmarks und veröffentlichten
            Praxisfällen abgeleitete Modellannahmen. Sie wurden nicht gemeinsam
            in einem konkreten Unternehmen gemessen.
          </p>
        </Reveal>
      </section>

      {/* 02 Lösung */}
      <section className={section}>
        <Reveal className={container}>
          <p className={cardLabel}>02</p>
          <div className="mt-2">
            <SectionHeading
              title="Lösung & Prozesslogik."
              muted="Der Workflow übernimmt die repetitiven Schritte des Auftragseingangs."
              size="lg"
            />
          </div>

          <div className={`mt-7 p-7 sm:p-10 ${card}`}>
            <div className={`max-w-[820px] space-y-4 ${fliesstext}`}>
              <p>
                PDF-Bestellungen werden automatisch erfasst, strukturiert und
                dem passenden Angebot zugeordnet. Anschließend prüft das System
                Positionen, Mengen, Preise, Liefertermine und Konditionen
                regelbasiert.
              </p>
              <p>
                Eindeutige Standardfälle werden automatisch weiterverarbeitet.
                Dadurch kann ein großer Teil der manuellen Routinearbeit
                entfallen.
              </p>
              <p>
                Abweichungen und unsichere Zuordnungen werden dagegen nicht
                automatisch übergangen: Das System dokumentiert den Fall, stoppt
                die Verarbeitung und übergibt ihn gezielt an einen Mitarbeiter.
              </p>
            </div>
          </div>

          <p className={`mt-12 ${cardLabel}`}>Prozessmodell & Datenmodell</p>
          <div className="mt-5">
            <VideoTabs tabs={modelle} />
          </div>
          <p className="mt-4 text-[13px] text-[#6e6e73]">
            Zusätzlich berücksichtigt: Dubletten, unvollständige Bestellungen und
            Fälle ohne ausreichend sichere Angebotszuordnung.
          </p>

          <p className={`mt-12 ${cardLabel}`}>Drei zentrale Prozesspfade</p>
          <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {pfade.map((pfad) => {
              const Icon = pfad.icon
              return (
                <div key={pfad.titel} className={`flex flex-col px-7 py-[30px] ${card}`}>
                  <Icon className="size-7 text-[#0071e3]" aria-hidden="true" />
                  <h3 className="mt-5 text-[22px] font-bold tracking-tight">{pfad.titel}</h3>
                  <p className={`mt-5 ${cardLabel}`}>Situation</p>
                  <p className="mt-2 text-base leading-relaxed text-[#424245]">{pfad.situation}</p>
                  <div className="mt-auto pt-6">
                    <div className="border-t border-border pt-5">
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

      {/* 03 Demo */}
      <section className={section} style={grauVerlauf}>
        <Reveal className={container}>
          <p className={cardLabel}>03</p>
          <div className="mt-2">
            <SectionHeading
              title="Das System in der Praxis."
              muted="Drei typische Fälle zeigen, wie das System je nach Bestellsituation reagiert."
              size="lg"
            />
          </div>
          <div className="mt-7">
            <VideoTabs tabs={demos} />
          </div>
        </Reveal>
      </section>

      {/* 04 Wirtschaftliches Potenzial */}
      <section className={section}>
        <Reveal className={container}>
          <p className={cardLabel}>04</p>
          <div className="mt-2">
            <SectionHeading
              title="Wirtschaftliches Potenzial."
              muted="Welchen manuellen Zeitaufwand eine Automatisierung grundsätzlich adressieren könnte."
              size="lg"
            />
          </div>
          <p className={`mt-5 max-w-[820px] ${fliesstext}`}>
            Da der MVP nicht im realen Unternehmensbetrieb getestet wurde, wird
            kein gemessener ROI ausgewiesen. Stattdessen zeigt das Szenario das
            grundsätzliche Potenzial.
          </p>

          <div className="mt-7 grid grid-cols-1 gap-5">
            <div className={`p-7 sm:p-10 ${card}`}>
              <p className={cardLabel}>Modellierter manueller Aufwand</p>
              <Rechnung
                teile={[
                  { wert: '1.500', label: 'Bestellungen / Monat' },
                  '×',
                  { wert: '12 Min.', label: 'pro Bestellung' },
                  '=',
                  { wert: '300 Std.', label: 'Aufwand / Monat' },
                ]}
              />
              <p className="mt-6 text-[13px] text-[#6e6e73]">
                1.500 × 12 Min. = 18.000 Min. = 300 Std. / Monat
              </p>
            </div>

            <div className={`p-7 sm:p-10 ${card}`}>
              <p className={cardLabel}>Automatisierungsszenario</p>
              <Rechnung
                teile={[
                  { wert: '300 Std.', label: 'Aufwand / Monat' },
                  '× 70 % =',
                  { wert: 'bis 210 Std.', label: 'adressierbare Routinearbeit' },
                ]}
              />
              <p className="mt-6 text-[13px] leading-relaxed text-[#6e6e73]">
                Veröffentlichte Praxisfälle zeigen, dass bei bereits
                automatisierten Auftragsprozessen Größenordnungen um 70 %
                touchless verarbeiteter Aufträge erreichbar sein können. Dieser
                Wert wird hier ausschließlich als Szenario verwendet.
              </p>
            </div>
          </div>

          <div className={`mt-5 p-7 sm:p-12 ${card}`}>
            <p className={cardLabel}>Kernaussage</p>
            <p className="mt-4 text-[clamp(36px,5vw,64px)] leading-none font-bold tracking-[-0.035em] text-[#0071e3]">
              bis zu 210 Stunden / Monat
            </p>
            <p className="mt-4 max-w-[720px] text-[19px] leading-normal text-[#424245]">
              könnten im gewählten Szenario aus der manuellen
              Standardfallbearbeitung herausgenommen werden.
            </p>
            <p className="mt-6 max-w-[760px] border-t border-border pt-6 text-base leading-relaxed text-[#424245]">
              Bei einem modellierten Personalkostensatz von rund{' '}
              <strong className="font-semibold text-foreground">31 € pro Stunde</strong>{' '}
              entspräche diese Arbeitszeit rechnerisch einem Kapazitätswert von
              bis zu{' '}
              <strong className="font-semibold text-foreground">ca. 6.500 € pro Monat</strong>.
              Dieser Betrag ist keine nachgewiesene Kostenersparnis.
            </p>
          </div>

          <div className="mt-5 max-w-[820px] space-y-3 text-[13px] leading-relaxed text-[#6e6e73]">
            <p>
              Der Stundensatz dient nur zur monetären Einordnung und wurde aus
              dem{' '}
              <a
                href="https://web.arbeitsagentur.de/entgeltatlas/beruf/14587"
                target="_blank"
                rel="noreferrer"
                className={quellenLink}
              >
                Median-Bruttogehalt für Verkaufssachbearbeiter
              </a>{' '}
              zuzüglich modellierter Arbeitgeberanteile abgeleitet.
            </p>
            <p>
              Ob mein MVP im realen Betrieb tatsächlich 70 % der Aufträge ohne
              manuellen Eingriff verarbeiten würde, ist nicht nachgewiesen. Dafür
              wären reale Prozessdaten, ein Produktivbetrieb und eine
              Vorher-Nachher-Messung notwendig. Ebenso sind Implementierungs-,
              Betriebs- und Kontrollaufwände in der Rechnung nicht berücksichtigt.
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
              muted="Meine Herangehensweise – nicht der Erfolg eines realen Kundenprojekts."
              size="lg"
            />
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 lg:grid-cols-2">
            {[
              { icon: CheckCircle2, titel: 'Was die Case Study zeigt', punkte: zeigt },
              { icon: AlertTriangle, titel: 'Was die Case Study nicht behauptet', punkte: behauptetNicht },
            ].map((block) => {
              const Icon = block.icon
              return (
                <div key={block.titel} className={`p-7 sm:p-10 ${card}`}>
                  <Icon className="size-7 text-[#0071e3]" aria-hidden="true" />
                  <h3 className="mt-5 text-[22px] font-bold tracking-tight">{block.titel}</h3>
                  <div className="mt-6 space-y-5">
                    {block.punkte.map((p) => (
                      <div key={p.titel}>
                        <p className="text-base font-semibold">{p.titel}</p>
                        <p className="mt-1 text-[15px] leading-relaxed text-[#424245]">{p.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>

          <div className={`mt-5 p-7 sm:p-10 ${card}`}>
            <p className="text-[19px] leading-normal font-semibold">
              Dieses Projekt war mein erster vollständiger Automatisierungs-Case.
            </p>
            <p className="mt-2 text-[17px] leading-relaxed text-[#424245]">
              Künftige Projekte werde ich direkt an realen Unternehmen und
              tatsächlich validierten Prozessproblemen ausrichten.
            </p>
          </div>
        </Reveal>
      </section>
    </>
  )
}
