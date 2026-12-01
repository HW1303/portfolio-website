import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, ChevronDown, Download, Mail, Phone } from 'lucide-react'
import { Reveal } from '@/components/entwuerfe/reveal'
import { Carousel } from '@/components/entwuerfe/carousel'
import { DraftBottomBar, DraftHeader, DraftSwitcher } from '@/components/entwuerfe/draft-chrome'
import { CopyButton } from '@/components/copy-button'
import { projects } from '@/lib/projects'
import { textFont } from '@/lib/fonts'
import {
  arbeitsbereiche,
  arbeitsbereicheHeading,
  hero,
  kontakt,
  projekteHeading,
  ueberMich,
  ueberMichHeading,
  verfuegbarkeit,
} from '@/lib/content'

// ENTWURF 6 – Weiterentwicklung von Entwurf 5
// • „Portfolio“ oben links  • Überschriften einzeilig  • kein Schimmer mehr,
//   stattdessen drei dezente Intro-Varianten (?intro=a | b | c)
// • Foto oben nicht abgeschnitten  • Zahlen schwarz  • Projekte einheitlich blau
//   und seitlich wischbar  • eigene Schrift für den Über-mich-Text

export const metadata = { title: 'Entwurf 6 – Hauke Werner', robots: { index: false } }

type Intro = 'a' | 'b' | 'c'

const wrap = 'mx-auto w-full max-w-[1200px] px-5 sm:px-10'
const screen = 'flex min-h-[calc(100svh-56px)] scroll-mt-14 flex-col justify-center py-20'
const karte = 'rounded-[28px] border border-black/[0.04] bg-white shadow-[0_4px_24px_rgba(0,0,0,0.06)]'
const label = 'text-xs font-semibold tracking-[0.06em] text-[#6e6e73] uppercase'
const grauVerlauf = {
  background: 'linear-gradient(to bottom, #ffffff 0%, #f5f5f7 18%, #f5f5f7 82%, #ffffff 100%)',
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

function Name({ intro }: { intro: Intro }) {
  const base = 'mt-6 text-[clamp(64px,11vw,148px)] leading-[0.95] font-bold tracking-[-0.05em]'

  if (intro === 'a') {
    // A: Buchstaben blenden einmalig nacheinander ein
    return (
      <h1 className={base} aria-label={hero.titel}>
        {hero.titel.split('').map((z, i) => (
          <span key={i} aria-hidden="true" className="letter-in" style={{ animationDelay: `${150 + i * 45}ms` }}>
            {z === ' ' ? ' ' : z}
          </span>
        ))}
      </h1>
    )
  }

  return (
    <div className="intro-up" style={{ animationDelay: '120ms' }}>
      <h1 className={base}>{hero.titel}</h1>
      {intro === 'b' && (
        // B: feine blaue Linie zeichnet sich einmalig unter dem Namen
        <div className="mx-auto mt-6 h-[3px] w-24 overflow-hidden rounded-full">
          <div className="line-draw h-full w-full rounded-full bg-[#0071e3]" />
        </div>
      )}
    </div>
  )
}

export default async function Entwurf6({
  searchParams,
}: {
  searchParams: Promise<{ intro?: string }>
}) {
  const { intro: introParam } = await searchParams
  const intro: Intro = introParam === 'b' || introParam === 'c' ? introParam : 'a'

  return (
    <div className="relative bg-white text-[#1d1d1f]">
      <DraftHeader brand="Portfolio" />

      <main id="top" className="overflow-x-hidden">
        {/* Hero */}
        <section className="relative flex min-h-[calc(100svh-56px)] flex-col items-center justify-center px-5 text-center">
          <p className="intro-up inline-flex items-center gap-2.5 text-sm font-medium text-[#6e6e73]">
            {intro === 'c' && (
              // C: kleiner, sanft pulsierender Punkt
              <span className="soft-pulse size-2 rounded-full bg-[#0071e3]" aria-hidden="true" />
            )}
            {hero.kicker}
          </p>
          <Name intro={intro} />
          <p
            className="intro-up mx-auto mt-7 max-w-[640px] text-[clamp(19px,1.8vw,24px)] leading-[1.45] text-[#6e6e73]"
            style={{ animationDelay: '500ms' }}
          >
            {hero.untertitel}
          </p>
          <div
            className="intro-up mt-11 flex flex-wrap items-center justify-center gap-x-7 gap-y-3"
            style={{ animationDelay: '650ms' }}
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
                <div className={`h-full p-8 sm:p-10 ${karte}`}>
                  <div className={`${textFont.className} space-y-5 text-[18px] leading-[1.7] text-[#2d2d30]`}>
                    {ueberMich.map((a) => (
                      <p key={a.slice(0, 20)}>{a}</p>
                    ))}
                  </div>
                </div>
              </Reveal>
              {verfuegbarkeit.map((v, i) => (
                <Reveal key={v.wert} className="md:col-span-4" delay={300 + i * 90}>
                  <div className={`flex h-full flex-col items-center justify-center px-6 py-8 text-center ${karte}`}>
                    <p className="text-[44px] leading-none font-bold tracking-[-0.04em] text-[#1d1d1f]">{v.wert}</p>
                    <p className="mt-3 text-[15px] text-[#6e6e73]">{v.label}</p>
                  </div>
                </Reveal>
              ))}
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
                      <h3 className="text-[23px] leading-tight font-bold tracking-tight">{p.title}</h3>
                      <p className="mt-3 text-[15px] leading-relaxed text-[#424245]">{p.teaser}</p>
                      <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
                        {p.tags.map((t) => (
                          <span key={t} className="rounded-full bg-[#f5f5f7] px-3 py-1 text-[12px] font-medium">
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
                          <span key={t} className="rounded-full bg-[#f5f5f7] px-3 py-1 text-[12px] font-medium">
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

      {/* Kontakt */}
      <footer id="kontakt" className="scroll-mt-14">
        <div className={`${wrap} py-24`}>
          <Reveal>
            <div className={`mx-auto max-w-[920px] overflow-hidden ${karte}`}>
              <div className="px-8 pt-10 pb-8 text-center sm:px-12">
                <h2 className="text-[clamp(36px,5vw,56px)] leading-none font-bold tracking-[-0.04em]">{kontakt.titel}</h2>
                <p className="mt-3 text-[19px] text-[#6e6e73]">{kontakt.untertitel}</p>
              </div>
              <div className="grid border-t border-black/[0.06] md:grid-cols-2 md:divide-x md:divide-black/[0.06]">
                <div className="p-8 sm:p-10">
                  <p className={`flex items-center gap-2 ${label}`}>
                    <Mail className="size-4 text-[#0071e3]" aria-hidden="true" /> E-Mail
                  </p>
                  <p className="mt-3 text-[21px] font-semibold tracking-tight break-all select-all">{kontakt.email}</p>
                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                    <CopyButton text={kontakt.email} label="Adresse kopieren" />
                    <a href={`mailto:${kontakt.email}`} className="text-[#0066cc] hover:underline">
                      E-Mail schreiben ›
                    </a>
                  </div>
                </div>
                <div className="border-t border-black/[0.06] p-8 sm:p-10 md:border-t-0">
                  <p className={`flex items-center gap-2 ${label}`}>
                    <Phone className="size-4 text-[#0071e3]" aria-hidden="true" /> Telefon
                  </p>
                  <p className="mt-3 text-[21px] font-semibold tracking-tight select-all">{kontakt.telefonAnzeige}</p>
                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                    <CopyButton text={kontakt.telefonAnzeige} label="Nummer kopieren" />
                    <a href={kontakt.telefonLink} className="text-[#0066cc] hover:underline">
                      Anrufen ›
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
        <DraftBottomBar />
      </footer>

      {/* Umschalter für die Intro-Varianten (nur zum Vergleichen) */}
      <div className="fixed bottom-4 left-4 z-[60] flex items-center gap-1 rounded-full bg-black/80 p-1 text-[12px] font-medium text-white shadow-lg backdrop-blur">
        <span className="px-2 text-white/60">Intro</span>
        {(['a', 'b', 'c'] as const).map((v) => (
          <Link
            key={v}
            href={`/entwurf-6?intro=${v}`}
            className={`rounded-full px-3 py-1.5 uppercase ${v === intro ? 'bg-white text-black' : 'text-white/70 hover:text-white'}`}
          >
            {v}
          </Link>
        ))}
      </div>

      <DraftSwitcher current={6} />
    </div>
  )
}
