import Image from 'next/image'
import Link from 'next/link'
import { ChevronDown, Download } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooterV2 as SiteFooter } from '@/components/archiv/site-footer-v2'
import { ProjectCard } from '@/components/project-card'
import { SectionHeading } from '@/components/section-heading'
import { projects } from '@/lib/projects'
import { card, cardLabel, container, screenSection, scrollRow } from '@/lib/styles'
import {
  arbeitsbereiche,
  arbeitsbereicheHeading,
  hero,
  projekteHeading,
  ueberMich,
  ueberMichHeading,
  verfuegbarkeit,
} from '@/lib/content'

// Texte stehen in lib/content.ts


export const metadata = { title: 'Variante B – Hauke Werner', robots: { index: false } }

// ARCHIV: Startseite vor Übernahme von Entwurf 7
export default function HomePageVarianteB() {
  return (
    <>
      <SiteHeader />

      <main id="top" className="w-full overflow-x-hidden">
        {/* Hero – zentriert, nur Name und das, was dazugehört */}
        <section className="relative flex min-h-[calc(100svh-56px)] items-center justify-center overflow-hidden px-5 py-20 text-center">
          {/* Dezentes Punktraster, zur Mitte hin sichtbar, zum Rand ausgeblendet */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                'radial-gradient(circle, #c7c7cc 1px, transparent 1.2px)',
              backgroundSize: '26px 26px',
              maskImage:
                'radial-gradient(ellipse 60% 55% at 50% 50%, black 0%, transparent 75%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 60% 55% at 50% 50%, black 0%, transparent 75%)',
            }}
          />
          {/* Weiches helles Licht hinter dem Namen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 h-[520px] w-[820px] max-w-[120vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/80 blur-3xl"
          />

          <div className="relative mx-auto max-w-[880px]">
            <p className="inline-flex rounded-full bg-card px-4 py-2 text-[13px] font-medium text-muted-foreground shadow-card">
              {hero.kicker}
            </p>
            <h1 className="mt-7 text-[clamp(56px,9vw,120px)] leading-[0.98] font-bold tracking-[-0.045em]">
              {hero.titel}
            </h1>
            <p className="mx-auto mt-6 max-w-[620px] text-[19px] leading-[1.5] text-muted-foreground sm:text-[22px]">
              {hero.untertitel}
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
              <a
                href="/cv.pdf"
                download
                className="inline-flex items-center gap-2 rounded-full bg-primary px-[22px] py-3 text-base font-medium text-primary-foreground transition-colors hover:bg-[#0077ed]"
              >
                <Download className="size-4" aria-hidden="true" />
                {hero.buttonLebenslauf}
              </a>
              <Link href="#projekte" className="text-base text-link hover:underline">
                {hero.linkProjekte}
              </Link>
            </div>
          </div>

          {/* Hinweis zum Weiterscrollen */}
          <Link
            href="#ueber-mich"
            className="absolute bottom-8 left-1/2 inline-flex -translate-x-1/2 flex-col items-center gap-1 text-[13px] text-muted-foreground transition-colors hover:text-foreground"
          >
            {hero.scrollHinweis}
            <ChevronDown className="size-4 animate-bounce" aria-hidden="true" />
          </Link>
        </section>

        {/* Über mich */}
        <section id="ueber-mich" className={screenSection}>
          <div className={container}>
            <SectionHeading {...ueberMichHeading} />

            <div className="mt-7 flex flex-wrap gap-5">
              <div className={`min-w-0 flex-[1_1_480px] p-7 sm:p-10 ${card}`}>
                <div className="space-y-5 text-[17px] leading-relaxed text-[#424245]">
                  {ueberMich.map((absatz) => (
                    <p key={absatz.slice(0, 20)}>{absatz}</p>
                  ))}
                </div>
              </div>

              <figure
                className={`relative min-h-[360px] flex-[1_1_260px] overflow-hidden md:max-w-[300px] ${card}`}
              >
                <Image
                  src="/hauke-werner.jpg"
                  alt="Porträt von Hauke Werner"
                  fill
                  sizes="(max-width: 768px) 90vw, 300px"
                  className="object-cover"
                />
              </figure>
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

        {/* Projekte */}
        <section id="projekte" className={screenSection}>
          <div className={container}>
            <SectionHeading {...projekteHeading} />

            <div className={scrollRow}>
              {projects.map((project, i) => (
                <ProjectCard key={project.slug} project={project} index={i} />
              ))}
            </div>
          </div>
        </section>
        {/* Wo ich unterstütze */}
        <section id="arbeitsbereiche" className={screenSection}>
          <div className={container}>
            <SectionHeading {...arbeitsbereicheHeading} />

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

      </main>

      <SiteFooter />
    </>
  )
}
