import { ScrollEinblenden } from '@/components/scroll-einblenden'

/** Absätze, die beim Scrollen nacheinander langsam erscheinen. */
export function ScrollAbsaetze({ absaetze }: { absaetze: string[] }) {
  return (
    <div className="space-y-9 md:space-y-11">
      {absaetze.map((a) => (
        <ScrollEinblenden key={a.slice(0, 20)}>
          <p className="text-[#1d1d1f]">{a}</p>
        </ScrollEinblenden>
      ))}
    </div>
  )
}
