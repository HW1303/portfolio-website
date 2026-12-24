// HW-Logo als SVG mit Animation (Einflug beim Laden, Glanz und leichtes Auseinanderziehen beim Hovern).
// Die Animationen stehen in app/globals.css unter „HW-Logo“.

const pfadH =
  'M63.0 10.0L46.0 20.0L46.0 53.0L18.0 53.0L18.0 10.0L1.0 20.0L1.0 110.0L18.0 110.0L18.0 70.0L46.0 70.0L46.0 78.4L63.0 68.4Z'
const pfadW =
  'M65.0 110.0L82.0 82.0L99.0 110.0L118.0 110.0L118.0 10.0L101.0 20.0L101.0 83.0L82.0 53.0L63.0 83.0L63.0 75.6L46.0 85.6L46.0 110.0Z'

export function LogoHW({
  className = '',
  variante = 'dunkel',
}: {
  className?: string
  /** dunkel: für helle Flächen, hell: für dunkle Flächen (Weiß und helleres Blau) */
  variante?: 'dunkel' | 'hell'
}) {
  const farbeH = variante === 'hell' ? '#ffffff' : '#1d1d1f'
  const farbeW = variante === 'hell' ? '#2997ff' : '#0071e3'
  const id = variante
  return (
    <svg viewBox="1 10 117 100" className={`hw-logo ${className}`} aria-hidden="true">
      <defs>
        <clipPath id={`hw-logo-form-${id}`}>
          <path d={pfadH} />
          <path d={pfadW} />
        </clipPath>
        <linearGradient id={`hw-logo-glanz-${id}`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.75" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path className="hw-logo-h" d={pfadH} fill={farbeH} />
      <path className="hw-logo-w" d={pfadW} fill={farbeW} />
      {/* Glanzstreifen, der nur innerhalb der Buchstaben sichtbar ist */}
      <g clipPath={`url(#hw-logo-form-${id})`}>
        <rect className="hw-logo-glanz-start" x="-60" y="0" width="45" height="130" fill={`url(#hw-logo-glanz-${id})`} transform="skewX(-20)" />
        <rect className="hw-logo-glanz" x="-60" y="0" width="45" height="130" fill={`url(#hw-logo-glanz-${id})`} transform="skewX(-20)" />
      </g>
    </svg>
  )
}
