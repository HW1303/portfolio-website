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

// ENTWURF 1 – „Klar & editorial“
// Viel Weißraum, offene Layouts ohne Kartenflut, schimmernder Name,
// sanftes Einblenden beim Scrollen. Farben: Blau + Violett als Akzent.

export const metadata = { title: 'Entwurf 1 – Hauke Werner', robots: { index: false } }

const wrap = 'mx-auto w-full max-w-[1200px] px-5 sm:px-10'
const screen = 'flex min-h-[calc(100svh-56px)] scroll-mt-14 flex-col justify-center py-20'

function Heading({ title, muted }: { title: string; muted: string }) {
  return (
    <h2 className="text-[clamp(36px,5vw,56px)] leading-[1.05] font-bold tracking-[-0.035em]">
      {title} <span className="text-[#86868b]">{muted}</span>
    </h2>
  )
}

export default function Entwurf1() {
  const [featured, ...rest] = projects

  return (
    <div className="bg-white text-[#1d1d1f]">
      <DraftHeader />

      <main id="top" className="overflow-x-hidden">
        {/* Hero */}
        <section className="relative flex min-h-[calc(100svh-56px)] flex-col items-center justify-center px-5 text-center">
          <p className="intro-up text-sm font-medium text-[#6e6e73]" style={{ animationDelay: '0ms' }}>
            {hero.kicker}
          </p>
          <h1
            className="intro-up gradient-text mt-6 text-[clamp(64px,11vw,148px)] leading-[0.95] font-bold tracking-[-0.05em]"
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
            className="absolute bottom-8 flex flex-col items-center gap-1 text-[13px] text-[#86868b] hover:text-[#1d1d1f]"
          >
            {hero.scrollHinweis}
            <ChevronDown className="size-4 animate-bounce" aria-hidden="true" />
          </a>
        </section>

        {/* Über mich */}
        <section id="ueber-mich" className={`${screen} bg-[#f5f5f7]`}>
          <div className={`${wrap} grid items-center gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-20`}>
            <Reveal>
              <div className="relative mx-auto aspect-[4/5] w-full max-w-[420px] overflow-hidden rounded-[32px] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.25)]">
                <Image
                  src="/hauke-werner.jpg"
                  alt="Porträt von Hauke Werner"
                  fill
                  sizes="(max-width: 768px) 90vw, 420px"
                  className="object-cover"
                />
              </div>
            </Reveal>

            <div>
              <Reveal>
                <Heading {...ueberMichHeading} />
              </Reveal>
              <div className="mt-8 space-y-5 text-[19px] leading-relaxed text-[#424245]">
                {ueberMich.map((absatz, i) => (
                  <Reveal key={absatz.slice(0, 20)} delay={120 + i * 100}>
                    <p>{absatz}</p>
                  </Reveal>
                ))}
              </div>

              <Reveal delay={450}>
                <dl className="mt-12 grid grid-cols-3 divide-x divide-black/10 border-y border-black/10">
                  {verfuegbarkeit.map((v) => (
                    <div key={v.wert} className="px-3 py-6 text-center first:pl-0 last:pr-0 sm:px-5">
                      <dt className="text-[clamp(24px,3vw,38px)] leading-none font-bold tracking-[-0.03em] text-[#0071e3]">
                        {v.wert}
                      </dt>
                      <dd className="mt-2 text-[13px] leading-snug text-[#6e6e73] sm:text-sm">{v.label}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Projekte */}
        <section id="projekte" className={screen}>
          <div className={wrap}>
            <Reveal>
              <Heading {...projekteHeading} />
            </Reveal>

            {featured && (
              <Reveal delay={150}>
                <Link
                  href={`/projekt/${featured.slug}`}
                  className="group mt-12 grid overflow-hidden rounded-[32px] bg-[#f5f5f7] transition-transform duration-500 hover:-translate-y-1 md:grid-cols-2"
                >
                  <div className="flex flex-col p-8 sm:p-12">
                    <p className="text-xs font-semibold tracking-[0.06em] text-[#86868b] uppercase">Projekt 01</p>
                    <h3 className="mt-3 text-[clamp(28px,3vw,40px)] leading-[1.1] font-bold tracking-[-0.03em]">
                      {featured.title}
                    </h3>
                    <p className="mt-4 text-[17px] leading-relaxed text-[#424245]">{featured.teaser}</p>
                    <span className="mt-8 inline-flex items-center gap-1 text-[17px] text-[#0066cc]">
                      Mehr erfahren
                      <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                  <div
                    className="relative flex min-h-[260px] flex-wrap content-center justify-center gap-3 p-10"
                    style={{ background: `linear-gradient(135deg, ${featured.cardColor}, #ede9fb)` }}
                  >
                    {featured.tags.map((tag, i) => (
                      <span
                        key={tag}
                        className="rounded-full bg-white px-4 py-2 text-sm font-medium shadow-[0_8px_20px_-8px_rgba(0,0,0,0.2)] transition-transform duration-500 group-hover:-translate-y-1"
                        style={{ transitionDelay: `${i * 40}ms` }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </Link>
              </Reveal>
            )}

            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {rest.map((p, i) => (
                <Reveal key={p.slug} delay={250 + i * 100}>
                  <Link
                    href={`/projekt/${p.slug}`}
                    className="group flex h-full flex-col rounded-[28px] bg-[#f5f5f7] p-8 transition-transform duration-500 hover:-translate-y-1 sm:p-10"
                  >
                    <p className="text-xs font-semibold tracking-[0.06em] text-[#86868b] uppercase">
                      Projekt {String(i + 2).padStart(2, '0')}
                    </p>
                    <h3 className="mt-3 text-[26px] font-bold tracking-tight">{p.title}</h3>
                    <p className="mt-3 text-base leading-relaxed text-[#424245]">{p.teaser}</p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {p.tags.map((t) => (
                        <span key={t} className="rounded-full bg-white px-3 py-1.5 text-[13px] font-medium">
                          {t}
                        </span>
                      ))}
                    </div>
                    <span className="mt-auto inline-flex items-center gap-1 pt-6 text-base text-[#0066cc]">
                      Mehr erfahren
                      <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Wo ich unterstütze */}
        <section id="arbeitsbereiche" className={`${screen} bg-[#f5f5f7]`}>
          <div className={wrap}>
            <Reveal>
              <Heading {...arbeitsbereicheHeading} />
            </Reveal>
            <ol className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
              {arbeitsbereiche.map((b, i) => (
                <Reveal key={b.nummer} as="li" delay={i * 110}>
                  <div className="h-full border-t-2 border-[#0071e3] pt-6">
                    <p className="text-[40px] leading-none font-bold tracking-[-0.04em] text-[#0071e3]/25">{b.nummer}</p>
                    <h3 className="mt-5 text-[21px] leading-snug font-bold tracking-tight">{b.titel}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-[#424245]">{b.text}</p>
                    <p className="mt-5 text-[13px] leading-relaxed text-[#86868b]">{b.tags.join(' · ')}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>
      </main>

      {/* Kontakt */}
      <footer id="kontakt" className="scroll-mt-14">
        <div className={`${wrap} py-24 text-center`}>
          <Reveal>
            <h2 className="text-[clamp(40px,6vw,72px)] leading-none font-bold tracking-[-0.045em]">{kontakt.titel}</h2>
            <p className="mt-4 text-[21px] text-[#6e6e73]">{kontakt.untertitel}</p>
          </Reveal>

          <div className="mx-auto mt-12 grid max-w-[860px] gap-5 text-left md:grid-cols-2">
            <Reveal delay={120}>
              <div className="h-full rounded-[28px] bg-[#f5f5f7] p-8">
                <Mail className="size-6 text-[#0071e3]" aria-hidden="true" />
                <p className="mt-6 text-sm text-[#6e6e73]">E-Mail</p>
                <p className="mt-1 text-[22px] font-semibold tracking-tight break-all select-all">{kontakt.email}</p>
                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <CopyButton text={kontakt.email} label="Adresse kopieren" />
                  <a href={`mailto:${kontakt.email}`} className="text-[#0066cc] hover:underline">
                    E-Mail schreiben ›
                  </a>
                </div>
              </div>
            </Reveal>
            <Reveal delay={220}>
              <div className="h-full rounded-[28px] bg-[#f5f5f7] p-8">
                <Phone className="size-6 text-[#0071e3]" aria-hidden="true" />
                <p className="mt-6 text-sm text-[#6e6e73]">Telefon</p>
                <p className="mt-1 text-[22px] font-semibold tracking-tight select-all">{kontakt.telefonAnzeige}</p>
                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <CopyButton text={kontakt.telefonAnzeige} label="Nummer kopieren" />
                  <a href={kontakt.telefonLink} className="text-[#0066cc] hover:underline">
                    Anrufen ›
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
        <DraftBottomBar />
      </footer>

      <DraftSwitcher current={1} />
    </div>
  )
}
