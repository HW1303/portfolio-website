import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Clock, ChevronDown, Download } from 'lucide-react'
import { Reveal } from '@/components/entwuerfe/reveal'
import { Carousel } from '@/components/entwuerfe/carousel'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { projects } from '@/lib/projects'
import {
  arbeitsbereiche,
  arbeitsbereicheHeading,
  hero,
  projekteHeading,
  ueberMich,
  ueberMichHeading,
  verfuegbarkeit,
} from '@/lib/content'

// STARTSEITE (aus Entwurf 7 übernommen)
// Texte stehen in lib/content.ts, Projekte in lib/projects.ts.

const wrap = 'mx-auto w-full max-w-[1200px] px-5 sm:px-10'
const screen = 'flex min-h-[calc(100svh/var(--page-zoom)_-_56px)] scroll-mt-14 flex-col justify-center py-20'
const karte = 'rounded-[28px] border border-black/[0.04] bg-white shadow-[0_4px_24px_rgba(0,0,0,0.06)]'
const grauVerlauf = {
  background: [
    // feines Punktraster (fest am Fenster, damit es über alle Abschnitte durchläuft)
    'radial-gradient(circle, rgba(0,0,0,0.08) 1px, transparent 1.4px) 0 0 / 22px 22px fixed',
    // hellgraue Fläche, die oben und unten in Weiß ausläuft
    'linear-gradient(to bottom, #ffffff 0%, #e8e8ed 18%, #e8e8ed 82%, #ffffff 100%)',
  ].join(', '),
}
/** Einheitliches Blau für alle Projektkarten */
const projektBlau = '#d6e6fb'

/** Einzeilige Abschnittsüberschrift (bricht nur auf schmalen Bildschirmen um) */
function Heading({ title, muted }: { title: string; muted: string }) {
  return (
    <h2 className="text-[clamp(22px,2.2vw,28px)] leading-tight font-bold tracking-[-0.02em]">
      {title} <span className="text-[#86868b]">{muted}</span>
    </h2>
  )
}

export default function HomePage() {

  return (
    <div className="raster relative text-[#1d1d1f]">
      <SiteHeader />

      <main id="top" className="overflow-x-hidden">
        {/* Hero */}
        <section className="relative flex min-h-[calc(100svh/var(--page-zoom)_-_56px)] flex-col items-center justify-center px-5 text-center">
          <p className="intro-up inline-flex items-center gap-2.5 text-sm font-medium text-[#6e6e73]">
            <span className="soft-pulse size-2 rounded-full bg-[#0071e3]" aria-hidden="true" />
            {hero.kicker}
          </p>
          <h1
            className="intro-up mt-5 text-[clamp(52px,8.5vw,112px)] leading-[0.95] font-bold tracking-[-0.05em]"
            style={{ animationDelay: '120ms' }}
          >
            {hero.titel}
          </h1>
          <p
            className="intro-up mx-auto mt-6 max-w-[600px] text-[clamp(18px,1.6vw,21px)] leading-[1.45] text-[#6e6e73]"
            style={{ animationDelay: '260ms' }}
          >
            {hero.untertitel}
          </p>
          <div
            className="intro-up mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-3"
            style={{ animationDelay: '400ms' }}
          >
            <a
              href="/cv.pdf"
              download
              className="inline-flex items-center gap-2 rounded-full bg-[#0071e3] px-6 py-3.5 text-base font-medium text-white transition-all hover:scale-[1.03] hover:bg-[#0077ed]"
            >
              <Download className="size-4" aria-hidden="true" />
              {hero.buttonLebenslauf}
            </a>
            <a href="#projekte" className="text-base text-[#0066cc] hover:underline">
              {hero.linkProjekte}
            </a>
          </div>
          <a
            href="#ueber-mich"
            className="absolute bottom-8 flex flex-col items-center gap-1 text-[13px] text-[#6e6e73] hover:text-[#1d1d1f]"
          >
            {hero.scrollHinweis}
            <ChevronDown className="size-4 animate-bounce" aria-hidden="true" />
          </a>
        </section>

        {/* Über mich – Bild links, Text rechts */}
        <section id="ueber-mich" className={screen} style={grauVerlauf}>
          <div className={wrap}>
            <Reveal>
              <Heading {...ueberMichHeading} />
            </Reveal>
            <div className="mt-8 grid gap-4 md:grid-cols-12">
              <Reveal className="md:col-span-4" delay={100}>
                <div className={`relative h-full min-h-[360px] overflow-hidden p-2 ${karte}`}>
                  <div className="relative h-full min-h-[344px] overflow-hidden rounded-[22px]">
                    <Image
                      src="/hauke-werner.jpg"
                      alt="Porträt von Hauke Werner"
                      fill
                      sizes="(max-width: 768px) 90vw, 400px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
              </Reveal>
              <Reveal className="md:col-span-8" delay={200}>
                <div className={`flex h-full flex-col overflow-hidden ${karte}`}>
                  <div className="flex-1 p-8 sm:p-10">
                    <div className="space-y-5 text-[18px] leading-relaxed text-[#2d2d30]">
                      {ueberMich.map((a) => (
                        <p key={a.slice(0, 20)}>{a}</p>
                      ))}
                    </div>
                  </div>
                  {/* Verfügbarkeit als kompakte Zeile direkt unter dem Text */}
                  <div className="grid grid-cols-3 divide-x divide-black/[0.06] border-t border-black/[0.06]">
                    {verfuegbarkeit.map((v) => (
                      <div key={v.wert} className="px-3 py-5 text-center sm:px-6">
                        <p className="text-[clamp(20px,2.4vw,28px)] leading-none font-bold tracking-[-0.03em] text-[#1d1d1f]">
                          {v.wert}
                        </p>
                        <p className="mt-2 text-[12px] leading-snug text-[#6e6e73] sm:text-[13px]">{v.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Projekte – seitlich wischbar */}
        <section id="projekte" className={screen}>
          <div className={wrap}>
            <Reveal>
              <Heading {...projekteHeading} />
            </Reveal>
            <Reveal delay={100}>
              <Carousel label="Projekte">
                {projects.map((p, i) => (
                  <Link
                    key={p.slug}
                    data-card
                    href={`/projekt/${p.slug}`}
                    className={`group flex min-h-[420px] w-[340px] max-w-[82vw] shrink-0 snap-start flex-col overflow-hidden ${karte} transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_24px_60px_-12px_rgba(0,113,227,0.22)] sm:w-[360px]`}
                  >
                    <div
                      className="flex h-28 items-end justify-between px-7 pb-4"
                      style={{ background: `linear-gradient(135deg, ${projektBlau}, rgba(255,255,255,0))` }}
                    >
                      <span className="text-[44px] leading-none font-bold tracking-[-0.04em] text-[#1d1d1f]/15">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="flex size-10 items-center justify-center rounded-full bg-white shadow-sm transition-transform duration-500 group-hover:rotate-45">
                        <ArrowUpRight className="size-5" aria-hidden="true" />
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col px-7 pt-4 pb-7">
                      <p className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#6e6e73]">
                        <Clock className="size-3.5" aria-hidden="true" />
                        {p.lesezeit} Lesezeit
                      </p>
                      <h3 className="mt-2 text-[23px] leading-tight font-bold tracking-tight">{p.title}</h3>
                      <p className="mt-3 text-[15px] leading-relaxed text-[#424245]">{p.teaser}</p>
                      <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
                        {p.tags.map((t) => (
                          <span key={t} className="rounded-full bg-[#e8e8ed] px-3 py-1 text-[12px] font-medium">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Link>
                ))}
              </Carousel>
            </Reveal>
          </div>
        </section>

        {/* Wo ich unterstütze */}
        <section id="arbeitsbereiche" className={screen} style={grauVerlauf}>
          <div className={wrap}>
            <Reveal>
              <Heading {...arbeitsbereicheHeading} />
            </Reveal>
            <ol className="mt-8 grid gap-4 md:grid-cols-2">
              {arbeitsbereiche.map((b, i) => (
                <Reveal key={b.nummer} as="li" delay={i * 100}>
                  <div className={`flex h-full gap-6 p-7 sm:p-8 ${karte}`}>
                    <span className="bg-gradient-to-b from-[#0071e3] to-[#30b0c7] bg-clip-text text-[48px] leading-none font-bold tracking-[-0.05em] text-transparent">
                      {b.nummer}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-[21px] leading-snug font-bold tracking-tight">{b.titel}</h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-[#424245]">{b.text}</p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {b.tags.map((t) => (
                          <span key={t} className="rounded-full bg-[#e8e8ed] px-3 py-1 text-[12px] font-medium">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>
      </main>

      <SiteFooter />

    </div>
  )
}
