import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Clock } from 'lucide-react'
import { Carousel } from '@/components/entwuerfe/carousel'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { ArbeitsweisePfad } from '@/components/arbeitsweise-pfad'
import { ScrollAbsaetze } from '@/components/scroll-absaetze'
import { ScrollEinblenden } from '@/components/scroll-einblenden'
import { projects } from '@/lib/projects'
import {
  arbeitsbereiche,
  arbeitsbereicheHeading,
  hero,
  projekteHeading,
  ueberMich,
  ueberMichSteckbrief,
  ueberMichHeading,
} from '@/lib/content'

// STARTSEITE (aus Entwurf 7 übernommen)
// Texte stehen in lib/content.ts, Projekte in lib/projects.ts.

const wrap = 'mx-auto w-full max-w-[1200px] px-5 sm:px-10'
const screen = 'flex min-h-[calc(100svh/var(--page-zoom)_-_56px)] scroll-mt-14 flex-col justify-center py-20'
const karte = 'rounded-[28px] border border-black/[0.04] bg-white shadow-[0_4px_24px_rgba(0,0,0,0.06)]'
const grauVerlauf = {
  background: [
    // feines Punktraster
    'radial-gradient(circle, rgba(0,0,0,0.08) 1px, transparent 1.4px) 0 0 / 22px 22px',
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

      <main id="top" className="overflow-x-clip">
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
              href="#projekte"
              className="inline-flex items-center gap-2 rounded-full bg-[#0071e3] px-6 py-3.5 text-base font-medium text-white transition-all hover:scale-[1.03] hover:bg-[#0077ed]"
            >
              {hero.buttonProjekte}
            </a>
            <a href="#ueber-mich" className="text-base text-[#0071e3] hover:underline">
              {hero.linkUeberMich}
            </a>
          </div>
        </section>

        {/* Projekte – seitlich wischbar */}
        <section id="projekte" className={screen}>
          <div className={wrap}>
            <ScrollEinblenden>
              <Heading {...projekteHeading} />
            </ScrollEinblenden>
            <ScrollEinblenden>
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
                      <span className="text-[44px] leading-none font-bold tracking-[-0.04em] text-[#1d1d1f]/15 transition-colors duration-500 group-hover:text-[#0071e3]">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="flex size-10 items-center justify-center rounded-full bg-white shadow-sm transition-all duration-500 group-hover:rotate-45 group-hover:bg-[#0071e3] group-hover:text-white">
                        <ArrowUpRight className="size-5" aria-hidden="true" />
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col px-7 pt-4 pb-7">
                      <p className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#6e6e73]">
                        <Clock className="size-3.5" aria-hidden="true" />
                        {p.lesezeit} Lesezeit
                      </p>
                      {/* Kennzeichnung: fiktive Case Study oder reales Projekt */}
                      <span
                        className={`mt-2 inline-flex w-fit items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-[0.04em] uppercase ${
                          p.art === 'real' ? 'bg-[#0071e3] text-white' : 'bg-[#e8e8ed] text-[#6e6e73]'
                        }`}
                      >
                        {p.art === 'real' ? 'Praxisprojekt' : 'Modellprojekt'}
                      </span>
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
            </ScrollEinblenden>
          </div>
        </section>

        {/* Über mich – Bild links, Text rechts */}
        <section id="ueber-mich" className={screen} style={grauVerlauf}>
          <div className={wrap}>
            <ScrollEinblenden>
              <Heading {...ueberMichHeading} />
            </ScrollEinblenden>
            <div className="mt-8 grid gap-10 md:grid-cols-12 md:gap-14">
              {/* Text direkt auf der Seite, Absatz für Absatz eingeblendet */}
              <div className="md:col-span-8">
                <div className="max-w-[62ch] text-[clamp(18px,1.5vw,21px)] leading-[1.7] font-medium">
                  <ScrollAbsaetze absaetze={ueberMich} />
                </div>

              </div>
              {/* Foto im natürlichen Format (4:5), rechts, auf großen Bildschirmen beim Lesen mitlaufend */}
              <div className="md:col-span-4">
                <div className="md:sticky md:top-24">
                  <ScrollEinblenden>
                  <div className="group mx-auto max-w-[320px] overflow-hidden rounded-[28px] shadow-[0_12px_40px_-12px_rgba(0,0,0,0.25)] md:max-w-none">
                    <Image
                      src="/hauke-werner.jpg"
                      alt="Porträt von Hauke Werner"
                      width={691}
                      height={864}
                      sizes="(max-width: 768px) 90vw, 380px"
                      className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                    {/* Kurzer Steckbrief unter dem Foto */}
                    <div className="mx-auto mt-5 max-w-[320px] px-1 md:max-w-none">
                      <p className="text-[17px] font-semibold tracking-tight text-[#1d1d1f]">Hauke Werner</p>
                      <ul className="mt-0.5 text-[15px] leading-snug text-[#6e6e73]">
                        {ueberMichSteckbrief.map((zeile) => (
                          <li key={zeile}>{zeile}</li>
                        ))}
                      </ul>
                    </div>
                  </ScrollEinblenden>
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* Wie ich arbeite – eigener Abschnitt mit gleichem Abstand wie die anderen */}
        <section id="arbeitsweise" className={`${screen} mt-16 md:mt-28`}>
          <div className={wrap}>
            <ScrollEinblenden>
              <Heading {...arbeitsbereicheHeading} />
            </ScrollEinblenden>
            <ArbeitsweisePfad schritte={arbeitsbereiche} />
          </div>
        </section>

      </main>

      <SiteFooter prozessEnde />

    </div>
  )
}
