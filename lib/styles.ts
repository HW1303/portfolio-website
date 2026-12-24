// Gemeinsame Bausteine für das Design – hier zentral anpassen.

/** Inhaltsbreite und Seitenabstand */
export const container = 'mx-auto w-full max-w-[1200px] px-5 sm:px-10'

/** Weiße Karte mit runden Ecken, feinem Rand und weichem Schatten; beim Hovern leicht wachsen mit blauem Schatten (wie auf der Startseite) */
export const card =
  'rounded-[28px] border border-black/[0.04] bg-white shadow-[0_4px_24px_rgba(0,0,0,0.06)] transition-all duration-500 hover:scale-[1.01] hover:shadow-[0_24px_60px_-12px_rgba(0,113,227,0.22)]'

/** Wie card, aber ohne Hover-Effekt (für lange Textseiten wie Impressum und Datenschutz) */
export const cardStatisch =
  'rounded-[28px] border border-black/[0.04] bg-white shadow-[0_4px_24px_rgba(0,0,0,0.06)]'

/** Hellgrauer Abschnitt mit weichem Übergang ins Weiß oben und unten (als style-Prop) */
export const grauVerlauf = {
  background: [
    // feines Linienraster
    `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32'%3E%3Cpath d='M0 .5H32M.5 0V32' stroke='rgba(0,0,0,0.035)' stroke-width='1'/%3E%3C/svg%3E") 0 0 / 32px 32px`,
    // hellgraue Fläche, die oben und unten in Weiß ausläuft
    'linear-gradient(to bottom, #ffffff 0%, #e8e8ed 18%, #e8e8ed 82%, #ffffff 100%)',
  ].join(', '),
}

/** Kleines graues Label in Großbuchstaben über Karteninhalten */
export const cardLabel =
  'text-xs font-semibold tracking-[0.06em] text-[#6e6e73] uppercase'

/** Reihe von Karten, die man seitlich durchscrollen kann */
export const scrollRow = '-mx-1 flex gap-5 overflow-x-auto px-1 pt-7 pb-9'

/** Abstand zwischen großen Abschnitten */
export const section = 'scroll-mt-14 pt-14 sm:pt-20'

/**
 * Abschnitt, der mindestens eine Bildschirmhöhe füllt und seinen Inhalt
 * vertikal zentriert – so ist beim Scrollen immer nur ein Bereich zu sehen.
 */
export const screenSection =
  'flex min-h-[calc(100svh/var(--page-zoom)_-_56px)] scroll-mt-14 flex-col justify-center py-16'
