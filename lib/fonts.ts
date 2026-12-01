import { Manrope } from 'next/font/google'

/**
 * Schrift für Fließtexte wie „Über mich“: modern, klar, mit etwas mehr
 * Charakter als die Standardschrift – aber gut lesbar und unaufgeregt.
 */
export const textFont = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
})
