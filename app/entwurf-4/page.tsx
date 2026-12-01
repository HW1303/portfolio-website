import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, ChevronDown, Download, Mail, Phone } from 'lucide-react'
import { Reveal } from '@/components/entwuerfe/reveal'
import { DraftBottomBar, DraftHeader, DraftSwitcher } from '@/components/entwuerfe/draft-chrome'
import { CopyButton } from '@/components/copy-button'
import { projects } from '@/lib/projects'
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

// ENTWURF 4 – Kombination
// Start aus Entwurf 1 (dezenter Schimmer), alle weiteren Bereiche im
// Glas-Konzept aus Entwurf 2. Farben einheitlich: Blau + Türkis.

export const metadata = { title: 'Entwurf 4 – Hauke Werner', robots: { index: false } }

const wrap = 'mx-auto w-full max-w-[1200px] px-5 sm:px-10'
const screen = 'flex min-h-[calc(100svh-56px)] scroll-mt-14 flex-col justify-center py-20'
const glass =
  'rounded-[28px] border border-white/70 bg-white/55 shadow-[0_8px_32px_rgba(31,38,135,0.08)] backdrop-blur-2xl'
/** Einheitliche Farbtöne für die Projektkarten (Blau → Türkis) */
const projektTone = ['#d6e6fb', '#d3eef3', '#dbe9f7']
const label = 'text-xs font-semibold tracking-[0.06em] text-[#6e6e73] uppercase'

function Heading({ title, muted }: { title: string; muted: string }) {
  return (
    <h2 className="text-[clamp(32px,4.4vw,48px)] leading-[1.08] font-bold tracking-[-0.03em]">
      {title} <span className="text-[#86868b]">{muted}</span>
    </h2>
  )
}

export default function Entwurf4() {
  return (
    <div className="relative bg-[#f5f5f7] text-[#1d1d1f]">
      {/* Schwebende Farbflächen */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="blob absolute -top-[10%] -left-[10%] h-[55vmax] w-[55vmax] rounded-full bg-[#0071e3]/18 blur-[130px]" />
        <div
          className="blob absolute top-[30%] -right-[15%] h-[50vmax] w-[50vmax] rounded-full bg-[#30b0c7]/18 blur-[130px]"
          style={{ animationDelay: '-6s' }}
        />
        <div
          className="blob absolute -bottom-[20%] left-[20%] h-[45vmax] w-[45vmax] rounded-full bg-[#5ac8fa]/14 blur-[130px]"
          style={{ animationDelay: '-12s' }}
        />
      </div>

      <div className="relative">
        <DraftHeader />

        <main id="top" className="overflow-x-hidden">
          {/* Hero – aus Entwurf 1, dezenter Schimmer */}
          <section className="relative flex min-h-[calc(100svh-56px)] flex-col items-center justify-center px-5 text-center">
            <p className="intro-up text-sm font-medium text-[#6e6e73]">{hero.kicker}</p>
            <h1
              className="intro-up gradient-text-soft mt-6 text-[clamp(64px,11vw,148px)] leading-[0.95] font-bold tracking-[-0.05em]"
              style={{ animationDelay: '120ms' }}
            >
              {hero.titel}
            </h1>
            <p
              className="intro-up mx-auto mt-7 max-w-[640px] text-[clamp(19px,1.8vw,24px)] leading-[1.45] text-[#6e6e73]"
              style={{ animationDelay: '260ms' }}
            >
              {hero.untertitel}
            </p>
            <div
              className="intro-up mt-11 flex flex-wrap items-center justify-center gap-x-7 gap-y-3"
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

          {/* Über mich – Bento */}
          <section id="ueber-mich" className={screen}>
            <div className={wrap}>
              <Reveal>
                <Heading {...ueberMichHeading} />
              </Reveal>
              <div className="mt-8 grid gap-4 md:grid-cols-12">
                <Reveal className="md:col-span-4" delay={100}>
                  <div className={`relative h-full min-h-[340px] overflow-hidden ${glass} p-2`}>
                    <div className="relative h-full min-h-[324px] overflow-hidden rounded-[22px]">
                      <Image
                        src="/hauke-werner.jpg"
                        alt="Porträt von Hauke Werner"
                        fill
                        sizes="(max-width: 768px) 90vw, 400px"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </Reveal>
                <Reveal className="md:col-span-8" delay={200}>
                  <div className={`h-full p-8 sm:p-10 ${glass}`}>
                    <div className="space-y-5 text-[18px] leading-relaxed text-[#2d2d30]">
                      {ueberMich.map((a) => (
                        <p key={a.slice(0, 20)}>{a}</p>
                      ))}
                    </div>
                  </div>
                </Reveal>
                {verfuegbarkeit.map((v, i) => (
                  <Reveal key={v.wert} className="md:col-span-4" delay={300 + i * 90}>
                    <div className={`flex h-full flex-col items-center justify-center px-6 py-8 text-center ${glass}`}>
                      <p className="bg-gradient-to-br from-[#0071e3] to-[#30b0c7] bg-clip-text text-[44px] leading-none font-bold tracking-[-0.04em] text-transparent">
                        {v.wert}
                      </p>
                      <p className="mt-3 text-[15px] text-[#6e6e73]">{v.label}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* Projekte */}
          <section id="projekte" className={screen}>
            <div className={wrap}>
              <Reveal>
                <Heading {...projekteHeading} />
              </Reveal>
              <div className="mt-8 grid gap-4 md:grid-cols-3">
                {projects.map((p, i) => (
                  <Reveal key={p.slug} delay={100 + i * 110}>
                    <Link
                      href={`/projekt/${p.slug}`}
                      className={`group flex h-full min-h-[420px] flex-col overflow-hidden ${glass} transition-all duration-500 hover:-translate-y-2 hover:bg-white/75 hover:shadow-[0_24px_60px_-12px_rgba(0,113,227,0.25)]`}
                    >
                      <div
                        className="flex h-28 items-end justify-between px-7 pb-4"
                        style={{ background: `linear-gradient(135deg, ${projektTone[i % projektTone.length]}, rgba(255,255,255,0))` }}
                      >
                        <span className="text-[44px] leading-none font-bold tracking-[-0.04em] text-[#1d1d1f]/15">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="flex size-10 items-center justify-center rounded-full bg-white/80 transition-transform duration-500 group-hover:rotate-45">
                          <ArrowUpRight className="size-5" aria-hidden="true" />
                        </span>
                      </div>
                      <div className="flex flex-1 flex-col px-7 pt-4 pb-7">
                        <h3 className="text-[23px] leading-tight font-bold tracking-tight">{p.title}</h3>
                        <p className="mt-3 text-[15px] leading-relaxed text-[#424245]">{p.teaser}</p>
                        <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
                          {p.tags.map((t) => (
                            <span key={t} className="rounded-full bg-white/80 px-3 py-1 text-[12px] font-medium">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* Wo ich unterstütze */}
          <section id="arbeitsbereiche" className={screen}>
            <div className={wrap}>
              <Reveal>
                <Heading {...arbeitsbereicheHeading} />
              </Reveal>
              <ol className="mt-8 grid gap-4 md:grid-cols-2">
                {arbeitsbereiche.map((b, i) => (
                  <Reveal key={b.nummer} as="li" delay={i * 100}>
                    <div className={`flex h-full gap-6 p-7 sm:p-8 ${glass}`}>
                      <span className="bg-gradient-to-b from-[#0071e3] to-[#30b0c7] bg-clip-text text-[48px] leading-none font-bold tracking-[-0.05em] text-transparent">
                        {b.nummer}
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-[21px] leading-snug font-bold tracking-tight">{b.titel}</h3>
                        <p className="mt-2 text-[15px] leading-relaxed text-[#424245]">{b.text}</p>
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {b.tags.map((t) => (
                            <span key={t} className="rounded-full bg-white/80 px-3 py-1 text-[12px] font-medium">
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
              <div className={`mx-auto max-w-[920px] overflow-hidden ${glass}`}>
                <div className="px-8 pt-10 pb-8 text-center sm:px-12">
                  <h2 className="text-[clamp(36px,5vw,56px)] leading-none font-bold tracking-[-0.04em]">{kontakt.titel}</h2>
                  <p className="mt-3 text-[19px] text-[#6e6e73]">{kontakt.untertitel}</p>
                </div>
                <div className="grid border-t border-white/80 md:grid-cols-2 md:divide-x md:divide-white/80">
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
                  <div className="border-t border-white/80 p-8 sm:p-10 md:border-t-0">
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
      </div>

      <DraftSwitcher current={4} />
    </div>
  )
}
