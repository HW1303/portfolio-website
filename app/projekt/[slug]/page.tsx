import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { ArrowLeft } from 'lucide-react'

import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { getProject, projects } from '@/lib/projects'
import { ScrollEinblenden } from '@/components/scroll-einblenden'
import { SectionHeading } from '@/components/section-heading'
import { card, cardLabel, container, grauVerlauf } from '@/lib/styles'
import { B2BAuftragseingang } from '@/components/case-studies/b2b-auftragseingang'
import { Kundenanfragen } from '@/components/case-studies/kundenanfragen'
import { Monatsreporting } from '@/components/case-studies/monatsreporting'

// Projekte mit eigener, ausführlicher Case Study. Alle anderen nutzen die Standardvorlage unten.
const caseStudies: Record<string, () => React.JSX.Element> = {
  'n8n-bestell-angebotsabgleich': B2BAuftragseingang,
  'kundenanfragen-erfassung': Kundenanfragen,
  'monatsreporting-nachkalkulation': Monatsreporting,
}

type Props = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)

  if (!project) {
    return { title: 'Projekt nicht gefunden' }
  }

  return {
    title: project.title,
    description: project.teaser,
    alternates: { canonical: `/projekt/${project.slug}` },
  }
}


export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const project = getProject(slug)

  if (!project) {
    notFound()
  }

  const CaseStudy = caseStudies[project.slug]
  if (CaseStudy) {
    return (
      <>
        <SiteHeader />
        <main className="raster w-full overflow-x-clip">
          <CaseStudy />
        </main>
        <SiteFooter />
      </>
    )
  }

  const index = projects.findIndex((p) => p.slug === project.slug)
  const next = projects[(index + 1) % projects.length]

  return (
    <>
      <SiteHeader />

      <main className="raster w-full overflow-x-clip">
        {/* Kopf */}
        <section className={`${container} pt-12 pb-16 sm:pt-16`}>
          <Link
            href="/#projekte"
            className="inline-flex items-center gap-1 text-sm text-[#0071e3] hover:underline"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Alle Projekte
          </Link>

          <p className={`intro-up mt-10 ${cardLabel}`}>
            Projekt {String(index + 1).padStart(2, '0')}
          </p>
          <h1 className="intro-up mt-3 max-w-[900px] text-[clamp(36px,5vw,64px)] leading-[1.05] font-bold tracking-[-0.03em] text-balance">
            {project.title}
          </h1>
          <p
            className="intro-up mt-5 max-w-[680px] text-[19px] leading-[1.5] text-[#6e6e73] sm:text-[21px]"
            style={{ animationDelay: '150ms' }}
          >
            {project.teaser}
          </p>

          <ul
            className="intro-up mt-7 flex flex-wrap gap-2"
            style={{ animationDelay: '280ms' }}
            aria-label="Eingesetzte Werkzeuge"
          >
            {project.tags.map((tag) => (
              <li key={tag} className="rounded-full bg-[#e8e8ed] px-3 py-1.5 text-[13px] font-medium">
                {tag}
              </li>
            ))}
          </ul>
        </section>

        {/* Inhalt */}
        <section className="py-16 sm:py-24" style={grauVerlauf}>
          <div className={`${container} flex flex-col gap-5`}>
            {project.sections.map((section, i) => (
              <ScrollEinblenden key={section.title}>
                <div className={`p-8 sm:p-10 ${card}`}>
                  <SectionHeading title={`${section.title}.`} />
                  <p className="mt-4 max-w-[760px] text-[17px] leading-relaxed text-[#424245]">
                    {section.text}
                  </p>
                </div>
              </ScrollEinblenden>
            ))}

            {next.slug !== project.slug && (
              <Link
                href={`/projekt/${next.slug}`}
                className="mt-6 self-start text-base text-[#0071e3] hover:underline"
              >
                Nächstes Projekt: {next.title} ›
              </Link>
            )}
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}
