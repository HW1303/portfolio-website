import { PlayCircle } from 'lucide-react'

/**
 * Bettet ein Loom-Video ein. Ohne `loomId` erscheint ein sauberer Platzhalter.
 * Die ID steht in der Loom-Freigabe-URL: loom.com/share/<ID>
 */
export function LoomVideo({ loomId, title }: { loomId: string | null; title: string }) {
  return (
    <div className="overflow-hidden rounded-[28px] bg-black shadow-[0_4px_24px_rgba(0,0,0,0.12)]">
      <div className="aspect-video w-full">
        {loomId ? (
          <iframe
            src={`https://www.loom.com/embed/${loomId}?hideEmbedTopBar=true`}
            title={title}
            className="h-full w-full"
            loading="lazy"
            allow="fullscreen; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#e8e8ed] text-center text-[#6e6e73]">
            <PlayCircle className="size-12 text-[#0071e3]" strokeWidth={1.5} aria-hidden="true" />
            <p className="text-[17px] font-semibold text-[#1d1d1f]">Video folgt</p>
            <p className="max-w-[360px] px-6 text-sm">Kurze Demo des Ablaufs (ca. 1,5 Minuten)</p>
          </div>
        )}
      </div>
    </div>
  )
}
