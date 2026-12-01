import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ChevronDown, Download, Mail, Phone } from 'lucide-react'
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

// ENTWURF 3 – „Bühne“
// Hell mit einer dunklen Bühne für die Projekte (wie Apple-Produktseiten),
// Laufband mit Werkzeugen, Arbeitsbereiche als ruhige Liste.
// Farben: Blau + ein warmer Orange-Akzent.

export const metadata = { title: 'Entwurf 3 – Hauke Werner', robots: { index: false } }

const wrap = 'mx-auto w-full max-w-[1200px] px-5 sm:px-10'
const screen = 'flex min-h-[calc(100svh-56px)] scroll-mt-14 flex-col justify-center py-20'

const werkzeuge = Array.from(
  new Set([...arbeitsbereiche.flatMap((b) => b.tags), ...(projects[0]?.tags ?? [])]),
)

function Heading({ title, muted, dark = false }: { title: string; muted: string; dark?: boolean }) {
  return (
    <h2 className="text-[clamp(36px,5vw,56px)] leading-[1.05] font-bold tracking-[-0.035em]">
      {title} <span className={dark ? 'text-white/45' : 'text-[#86868b]'}>{muted}</span>
    </h2>
  )
}

export default function Entwurf3() {
  return (
    <div className="bg-[#fbfbfd] text-[#1d1d1f]">
      <DraftHeader />

      <main id="top" className="overflow-x-hidden">
        {/* Hero */}
        <section className="relative flex min-h-[calc(100svh-56px-64px)] flex-col items-center justify-center px-5 text-center">
          <p className="intro-up text-sm font-semibold tracking-wide text-[#ff6a00]">{hero.kicker}</p>
          <h1 className="mt-6 text-[clamp(64px,11vw,148px)] leading-[0.95] font-bold tracking-[-0.05em]">
            {hero.titel.split(' ').map((wort, i) => (
              <span key={wort} className="intro-up inline-block" style={{ animationDelay: `${120 + i * 140}ms` }}>
                {wort}
                {i === 0 ? ' ' : ''}
              </span>
            ))}
          </h1>
          <p
            className="intro-up mx-auto mt-7 max-w-[640px] text-[clamp(19px,1.8vw,24px)] leading-[1.45] text-[#6e6e73]"
            style={{ animationDelay: '420ms' }}
          >
            {hero.untertitel}
          </p>
          <div
            className="intro-up mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-3"
            style={{ animationDelay: '560ms' }}
          >
            <a
              href="/cv.pdf"
              download
              className="inline-flex items-center gap-2 rounded-full bg-[#0071e3] px-6 py-3.5 text-base font-medium text-white transition-transform hover:scale-[1.03]"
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
            className="absolute bottom-6 flex flex-col items-center gap-1 text-[13px] text-[#86868b] hover:text-[#1d1d1f]"
          >
            {hero.scrollHinweis}
            <ChevronDown className="size-4 animate-bounce" aria-hidden="true" />
          </a>
        </section>

        {/* Laufband mit Werkzeugen */}
        <div
          className="relative h-16 overflow-hidden border-y border-black/5 bg-white"
          style={{
            maskImage: 'linear-gradient(90deg, transparent, black 12%, black 88%, transparent)',
            WebkitMaskImage: 'linear-gradient(90deg, transparent, black 12%, black 88%, transparent)',
          }}
          aria-label="Werkzeuge und Themen"
        >
          <div className="marquee flex h-full w-max items-center gap-10 pr-10">
            {[...werkzeuge, ...werkzeuge].map((w, i) => (
              <span key={`${w}-${i}`} className="flex items-center gap-10 text-[15px] font-medium whitespace-nowrap text-[#6e6e73]">
                {w}
                <span className="size-1 rounded-full bg-[#ff6a00]" aria-hidden="true" />
              </span>
            ))}
          </div>
        </div>

        {/* Über mich */}
        <section id="ueber-mich" className={screen}>
          <div className={wrap}>
            <Reveal>
              <Heading {...ueberMichHeading} />
            </Reveal>
            <div className="mt-10 grid gap-10 md:grid-cols-[minmax(0,1fr)_320px] md:gap-14">
              <div className="space-y-6">
                {ueberMich.map((a, i) => (
                  <Reveal key={a.slice(0, 20)} delay={100 + i * 110}>
                    <p className={`leading-relaxed ${i === 0 ? 'text-[24px] font-medium tracking-tight text-[#1d1d1f]' : 'text-[19px] text-[#424245]'}`}>
                      {a}
                    </p>
                  </Reveal>
                ))}
              </div>
              <Reveal delay={200}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-[24px]">
                  <Image src="/hauke-werner.jpg" alt="Porträt von Hauke Werner" fill sizes="320px" className="object-cover" />
                </div>
              </Reveal>
            </div>

            <div className="mt-14 grid gap-4 sm:grid-cols-3">
              {verfuegbarkeit.map((v, i) => (
                <Reveal key={v.wert} delay={i * 100}>
                  <div className="rounded-[20px] bg-white p-7 shadow-[0_2px_12px_rgba(0,0,0,0.05)]">
                    <p className="text-[42px] leading-none font-bold tracking-[-0.04em]">{v.wert}</p>
                    <p className="mt-3 text-[15px] text-[#6e6e73]">{v.label}</p>
                    <div className="mt-6 h-1 w-10 rounded-full bg-gradient-to-r from-[#0071e3] to-[#ff6a00]" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Projekte – dunkle Bühne */}
        <section id="projekte" className={`${screen} bg-black text-white`}>
          <div className={wrap}>
            <Reveal>
              <Heading {...projekteHeading} dark />
            </Reveal>
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {projects.map((p, i) => (
                <Reveal key={p.slug} delay={100 + i * 120}>
                  <Link
                    href={`/projekt/${p.slug}`}
                    className="group relative flex h-full min-h-[440px] flex-col overflow-hidden rounded-[28px] bg-[#161617] p-8 transition-all duration-500 hover:bg-[#1d1d1f]"
                  >
                    {/* Lichtschein beim Überfahren */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full opacity-30 blur-3xl transition-opacity duration-500 group-hover:opacity-70"
                      style={{ background: i % 2 === 0 ? '#0071e3' : '#ff6a00' }}
                    />
                    <p className="relative text-xs font-semibold tracking-[0.08em] text-white/45 uppercase">
                      Projekt {String(i + 1).padStart(2, '0')}
                    </p>
                    <h3 className="relative mt-4 text-[26px] leading-tight font-bold tracking-tight">{p.title}</h3>
                    <p className="relative mt-4 text-[15px] leading-relaxed text-white/65">{p.teaser}</p>
                    <div className="relative mt-auto pt-8">
                      <div className="flex flex-wrap gap-1.5">
                        {p.tags.map((t) => (
                          <span key={t} className="rounded-full border border-white/15 px-3 py-1 text-[12px] text-white/75">
                            {t}
                          </span>
                        ))}
                      </div>
                      <span className="mt-6 inline-flex items-center gap-1.5 text-[15px] text-[#2997ff]">
                        Mehr erfahren
                        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Wo ich unterstütze – ruhige Liste */}
        <section id="arbeitsbereiche" className={screen}>
          <div className={wrap}>
            <Reveal>
              <Heading {...arbeitsbereicheHeading} />
            </Reveal>
            <ol className="mt-10 border-t border-black/10">
              {arbeitsbereiche.map((b, i) => (
                <Reveal key={b.nummer} as="li" delay={i * 90}>
                  <div className="group grid gap-4 border-b border-black/10 py-8 transition-colors hover:bg-white md:grid-cols-[80px_minmax(0,1fr)_minmax(0,1.2fr)] md:items-baseline md:gap-8 md:px-4">
                    <span className="text-[15px] font-semibold text-[#ff6a00]">{b.nummer}</span>
                    <h3 className="text-[24px] leading-snug font-bold tracking-tight transition-colors group-hover:text-[#0071e3]">
                      {b.titel}
                    </h3>
                    <div>
                      <p className="text-[16px] leading-relaxed text-[#424245]">{b.text}</p>
                      <p className="mt-3 text-[13px] text-[#86868b]">{b.tags.join(' · ')}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>
      </main>

      {/* Kontakt – dunkel */}
      <footer id="kontakt" className="scroll-mt-14 bg-black text-white">
        <div className={`${wrap} py-24`}>
          <Reveal>
            <h2 className="text-center text-[clamp(44px,7vw,88px)] leading-none font-bold tracking-[-0.05em]">
              {kontakt.titel}
            </h2>
            <p className="mt-4 text-center text-[21px] text-white/55">{kontakt.untertitel}</p>
          </Reveal>
          <div className="mx-auto mt-12 grid max-w-[880px] gap-5 md:grid-cols-2">
            {[
              {
                icon: Mail,
                label: 'E-Mail',
                wert: kontakt.email,
                kopieren: 'Adresse kopieren',
                href: `mailto:${kontakt.email}`,
                aktion: 'E-Mail schreiben ›',
              },
              {
                icon: Phone,
                label: 'Telefon',
                wert: kontakt.telefonAnzeige,
                kopieren: 'Nummer kopieren',
                href: kontakt.telefonLink,
                aktion: 'Anrufen ›',
              },
            ].map((k, i) => {
              const Icon = k.icon
              return (
                <Reveal key={k.label} delay={120 + i * 100}>
                  <div className="h-full rounded-[28px] bg-[#161617] p-8">
                    <span className="flex size-11 items-center justify-center rounded-full bg-white/10">
                      <Icon className="size-5 text-[#2997ff]" aria-hidden="true" />
                    </span>
                    <p className="mt-6 text-sm text-white/50">{k.label}</p>
                    <p className="mt-1 text-[22px] font-semibold tracking-tight break-all select-all">{k.wert}</p>
                    <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                      <CopyButton text={k.wert} label={k.kopieren} />
                      <a href={k.href} className="text-[#2997ff] hover:underline">
                        {k.aktion}
                      </a>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
        <DraftBottomBar dark />
      </footer>

      <DraftSwitcher current={3} />
    </div>
  )
}
