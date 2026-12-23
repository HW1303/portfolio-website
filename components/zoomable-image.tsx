'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Maximize2, X } from 'lucide-react'

/**
 * Bild, das sich per Klick groß öffnet (Vollbild-Ansicht).
 * Schließen per ✕, Klick auf den Hintergrund oder Esc.
 */
export function ZoomableImage({
  src,
  alt,
  width,
  height,
  sizes,
}: {
  src: string
  alt: string
  width: number
  height: number
  sizes?: string
}) {
  const [offen, setOffen] = useState(false)
  const schliessenRef = useRef<HTMLButtonElement>(null)
  const ausloeserRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!offen) return
    const vorher = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    schliessenRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOffen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = vorher
      window.removeEventListener('keydown', onKey)
      ausloeserRef.current?.focus()
    }
  }, [offen])

  return (
    <>
      <button
        ref={ausloeserRef}
        type="button"
        onClick={() => setOffen(true)}
        className="group relative block w-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0071e3]"
        aria-label={`${alt} vergrößern`}
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]"
        />
        <span className="absolute right-3 bottom-3 flex size-9 items-center justify-center rounded-full bg-white/90 text-[#1d1d1f] opacity-0 shadow-[0_2px_12px_rgba(0,0,0,0.15)] transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
          <Maximize2 className="size-4" aria-hidden="true" />
        </span>
      </button>

      {offen &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={alt}
            onClick={() => setOffen(false)}
            className="animate-in fade-in fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 duration-200 sm:p-10"
          >
            <button
              ref={schliessenRef}
              type="button"
              onClick={() => setOffen(false)}
              className="absolute top-4 right-4 flex size-10 items-center justify-center rounded-full bg-white/90 text-[#1d1d1f] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              aria-label="Schließen"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
            <Image
              src={src}
              alt={alt}
              width={width}
              height={height}
              sizes="100vw"
              onClick={(e) => e.stopPropagation()}
              className="animate-in zoom-in-95 h-auto max-h-full w-auto max-w-full rounded-[18px] object-contain shadow-2xl duration-200"
            />
          </div>,
          document.body,
        )}
    </>
  )
}
