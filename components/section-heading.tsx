/**
 * Zweifarbige Abschnittsüberschrift: schwarzer Teil + grauer Zusatz.
 * Beispiel: „Projekte. Was ich bisher gebaut habe.“
 */
export function SectionHeading({
  title,
  muted,
  as: Tag = 'h2',
  size = 'md',
  id,
}: {
  title: string
  muted?: string
  as?: 'h1' | 'h2' | 'h3'
  size?: 'md' | 'lg'
  id?: string
}) {
  // Beide Größen bewusst klein und einzeilig wie auf der Startseite
  const sizeClass =
    size === 'lg'
      ? 'text-[clamp(22px,2.4vw,30px)] leading-tight tracking-[-0.02em]'
      : 'text-[clamp(22px,2.2vw,28px)] leading-tight tracking-[-0.02em]'

  return (
    <Tag id={id} className={`font-bold ${sizeClass}`}>
      {title}
      {muted && (
        <>
          {' '}
          <span className="text-[#86868b]">{muted}</span>
        </>
      )}
    </Tag>
  )
}
