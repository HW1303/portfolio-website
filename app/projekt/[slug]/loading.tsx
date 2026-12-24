import { LogoHW } from '@/components/logo-hw'

/** Wird sofort angezeigt, während eine Projektseite lädt – damit man sieht, dass der Klick angekommen ist. */
export default function Laden() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-5 bg-white">
      <LogoHW className="h-12 w-auto animate-pulse" />
      <p className="text-[14px] text-[#6e6e73]">Projekt wird geladen …</p>
    </div>
  )
}
