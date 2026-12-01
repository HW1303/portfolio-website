'use client'

import { useState } from 'react'

export type VideoTab = {
  id: string
  label: string
  title: string
  description: string
  youtubeId: string
}

/** Umschalter im Apple-Stil mit YouTube-Video (ohne Cookies) darunter */
export function VideoTabs({ tabs }: { tabs: VideoTab[] }) {
  const [activeId, setActiveId] = useState(tabs[0].id)
  const active = tabs.find((t) => t.id === activeId) ?? tabs[0]

  return (
    <div>
      <div
        role="tablist"
        className="inline-flex max-w-full flex-wrap gap-1 rounded-[22px] bg-[#e8e8ed] p-1"
      >
        {tabs.map((tab) => {
          const isActive = tab.id === active.id
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(tab.id)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-white text-[#1d1d1f] shadow-[0_1px_4px_rgba(0,0,0,0.12)]'
                  : 'text-[#424245] hover:text-foreground'
              }`}
            >
              {tab.label}
            </button>
          )
        })}
      </div>

      <div className="mt-5 overflow-hidden rounded-[28px] bg-black shadow-[0_4px_24px_rgba(0,0,0,0.12)]">
        <div className="aspect-video w-full">
          <iframe
            key={active.youtubeId}
            src={`https://www.youtube-nocookie.com/embed/${active.youtubeId}?rel=0&playsinline=1`}
            title={active.title}
            className="h-full w-full"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </div>

      <p className="mt-4 text-[17px] font-semibold">{active.title}</p>
      <p className="mt-1 max-w-[760px] text-base leading-relaxed text-[#6e6e73]">
        {active.description}
      </p>
    </div>
  )
}
