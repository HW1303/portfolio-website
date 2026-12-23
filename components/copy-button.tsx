'use client'

import { useState } from 'react'
import { Check, Copy } from 'lucide-react'

/** Kopiert einen Text in die Zwischenablage und bestätigt kurz mit „Kopiert“. */
export function CopyButton({ text, label = 'Kopieren' }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Zwischenablage nicht verfügbar – Text bleibt markierbar
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex items-center gap-1.5 rounded-full bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-[#dcdce1]"
    >
      {copied ? (
        <Check className="size-4 text-primary" aria-hidden="true" />
      ) : (
        <Copy className="size-4" aria-hidden="true" />
      )}
      {copied ? 'Kopiert' : label}
    </button>
  )
}
