import Image from 'next/image'
import Link from 'next/link'
import { Download } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { ProjectCard } from '@/components/project-card'
import { SectionHeading } from '@/components/section-heading'
import { projects } from '@/lib/projects'
import { card, cardLabel, container, scrollRow, section } from '@/lib/styles'

// VARIANTE A (Archiv): Hero mit Foto rechts.
// Texte der Startseite – hier zentral anpassen.
const hero = {
  kicker: 'BWL-Student · Universität Bayreuth · Prozesse, Daten & Automatisierung',
  titel: 'Hauke Werner',
  untertitel:
    'Ich unterstütze Teams im Tagesgeschäft und helfe dabei, Abläufe mit Daten und Automatisierung zu verbessern.',
}

const ueberMich = [
  'Ich studiere BWL im zweiten Semester an der Universität Bayreuth und interessiere mich besonders für die Schnittstelle zwischen Wirtschaft, Digitalisierung und IT. Aktuell suche ich eine Werkstudentenstelle, in der ich früh praktische Erfahrung sammeln und reale Unternehmensabläufe kennenlernen kann.',
  'Mich interessiert, wie Unternehmen mit Daten, Software und digitalen Systemen arbeiten und wie sich betriebliche Abläufe sinnvoll unterstützen und verbessern lassen.',
  'Wichtig ist mir, wirtschaftliches Verständnis mit technischer Umsetzung zu verbinden. Ich möchte verstehen, wie Unternehmen arbeiten, wie Entscheidungen getroffen werden und wie digitale Lösungen dabei praktisch eingesetzt werden können.',
]

const verfuegbarkeit = [
  { wert: '15 h', label: 'pro Woche im Semester' },
  { wert: '30 h', label: 'pro Woche in der vorlesungsfreien Zeit' },
  { wert: 'Ab sofort', label: 'verfügbar' },
]

const arbeitsbereiche = [
  {
    nummer: '01',
    titel: 'Prozesse analysieren & modellieren',
    text: 'Abläufe nachvollziehen, Zusammenhänge erkennen und Prozesse strukturiert dokumentieren.',
    tags: ['Prozessanalyse', 'BPMN'],
  },
  {
    nummer: '02',
    titel: 'Mit Daten & Software arbeiten',
    text: 'Daten strukturiert verarbeiten und mich in bestehende Softwaretools, Systeme und Schnittstellen einarbeiten.',
    tags: ['Daten', 'Softwaretools', 'SQL'],
  },
  {
    nummer: '03',
    titel: 'Digitale Lösungen umsetzen',
    text: 'Technische Lösungen und Workflows entwickeln, testen und schrittweise verbessern.',
    tags: ['n8n', 'Python', 'APIs'],
  },
  {
    nummer: '04',
    titel: 'Im Tagesgeschäft mit anpacken',
    text: 'Daten pflegen, Ergebnisse prüfen, Aufgaben dokumentieren und Teams zuverlässig im operativen Alltag unterstützen.',
    tags: ['Datenpflege', 'Operative Unterstützung'],
  },
]

export const metadata = { title: 'Variante A – Hauke Werner', robots: { index: false } }

export default function HomePageVarianteA() {
  return (
    <>
      <SiteHeader />

      <main id="top" className="w-full overflow-x-hidden">
        {/* Hero */}
        <section
          className={`${container} flex min-h-[calc(100svh-56px)] flex-wrap content-center items-center justify-between gap-14 py-16`}
        >
          <div className="min-w-0 flex-[999_1_480px]">
            <p className="text-sm font-medium text-muted-foreground">
              {hero.kicker}
            </p>
            <h1 className="mt-4 text-[clamp(44px,6vw,80px)] leading-[1.02] font-bold tracking-[-0.035em]">
              {hero.titel}
            </h1>
            <p className="mt-5 max-w-[560px] text-[19px] leading-[1.5] text-muted-foreground sm:text-[21px]">
              {hero.untertitel}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href="/cv.pdf"
                download
                className="inline-flex items-center gap-2 rounded-full bg-primary px-[22px] py-3 text-base font-medium text-primary-foreground transition-colors hover:bg-[#0077ed]"
              >
                <Download className="size-4" aria-hidden="true" />
                Lebenslauf herunterladen
              </a>
              <Link href="#projekte" className="text-base text-link hover:underline">
                Projekte ansehen ›
              </Link>
            </div>

          </div>

          <figure className="w-full max-w-[320px] flex-[1_1_260px]">
            <div className={`relative aspect-[4/5] overflow-hidden ${card}`}>
              <Image
                src="/hauke-werner.jpg"
                alt="Porträt von Hauke Werner"
                fill
                priority
                sizes="(max-width: 640px) 90vw, 320px"
                className="object-cover"
              />
            </div>
          </figure>
        </section>

        {/* Über mich */}
        <section id="ueber-mich" className={section}>
          <div className={container}>
            <SectionHeading title="Über mich." muted="Wer ich bin und was ich suche." />

            <div className={`mt-7 p-7 sm:p-10 ${card}`}>
              <div className="max-w-[860px] space-y-5 text-[17px] leading-relaxed text-[#424245]">
                {ueberMich.map((absatz) => (
                  <p key={absatz.slice(0, 20)}>{absatz}</p>
                ))}
              </div>
            </div>

            {/* Verfügbarkeit */}
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
              {verfuegbarkeit.map((v) => (
                <div
                  key={v.wert}
                  className={`px-7 py-8 text-center ${card}`}
                >
                  <p className="text-[40px] leading-none font-bold tracking-[-0.03em]">
                    {v.wert}
                  </p>
                  <p className="mt-3 text-[15px] text-muted-foreground">
                    {v.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Wo ich unterstütze */}
        <section id="arbeitsbereiche" className={section}>
          <div className={container}>
            <SectionHeading
              title="Wo ich unterstütze."
              muted="An der Schnittstelle zwischen Prozessverständnis, technischer Umsetzung und operativer Entlastung."
            />

            <ol className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
              {arbeitsbereiche.map((bereich) => (
                <li
                  key={bereich.nummer}
                  className={`flex flex-col px-7 py-[30px] ${card}`}
                >
                  <p className={cardLabel}>Arbeitsbereich {bereich.nummer}</p>
                  <h3 className="mt-2.5 text-[22px] leading-snug font-bold tracking-tight">
                    {bereich.titel}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[#424245]">
                    {bereich.text}
                  </p>
                  <div className="mt-auto flex flex-wrap gap-2 pt-6">
                    {bereich.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-background px-3 py-1.5 text-[13px] font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Projekte */}
        <section id="projekte" className={`${section} pb-10`}>
          <div className={container}>
            <SectionHeading
              title="Projekte."
              muted="Von der Problemstellung bis zur wirtschaftlichen Bewertung."
            />

            <div className={scrollRow}>
              {projects.map((project, i) => (
                <ProjectCard key={project.slug} project={project} index={i} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}
