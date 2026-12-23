'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Play, PlayCircle } from 'lucide-react'

/**
 * YouTube-Video mit „Klick zum Laden“: Bis zum Klick wird nur ein lokales
 * Vorschaubild gezeigt – kein YouTube-Code, keine Ladezeit, kein Tracking.
 * Erst der Klick lädt den Player (youtube-nocookie) und startet das Video.
 *
 * youtubeId: die ID aus dem YouTube-Link, z. B. youtu.be/<ID> oder youtube.com/watch?v=<ID>
 */
export function YouTubeVideo({
  youtubeId,
  poster,
  title,
}: {
  youtubeId: string | null
  poster: string
  title: string
}) {
  const [aktiv, setAktiv] = useState(false)

  return (
    <div className="overflow-hidden rounded-[28px] bg-black shadow-[0_4px_24px_rgba(0,0,0,0.12)]">
      <div className="relative aspect-video w-full">
        {aktiv && youtubeId ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&playsinline=1&vq=hd2160`}
            title={title}
            className="absolute inset-0 h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => youtubeId && setAktiv(true)}
            disabled={!youtubeId}
            className="group absolute inset-0 block h-full w-full cursor-pointer disabled:cursor-default focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#0071e3]"
            aria-label={youtubeId ? `Video abspielen: ${title}` : 'Video folgt'}
          >
            <Image
              src={poster}
              alt=""
              fill
              sizes="(max-width: 1200px) 100vw, 1120px"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.01]"
            />
            <span className="absolute inset-0 bg-black/20 transition-colors duration-300 group-hover:bg-black/10" />
            {youtubeId ? (
              <span className="absolute top-1/2 left-1/2 flex size-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#1d1d1f] shadow-[0_8px_30px_rgba(0,0,0,0.25)] transition-transform duration-300 group-hover:scale-105">
                <Play className="ml-1 size-8 fill-current" aria-hidden="true" />
              </span>
            ) : (
              <span className="absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full bg-white/95 px-5 py-3 text-[15px] font-semibold text-[#1d1d1f]">
                <PlayCircle className="size-5 text-[#0071e3]" aria-hidden="true" />
                Video folgt
              </span>
            )}
          </button>
        )}
      </div>
    </div>
  )
}
