import Link from 'next/link'
import type { Project } from '@/lib/projects'

export function ProjectCard({
  project,
  index,
}: {
  project: Project
  index: number
}) {
  return (
    <Link
      href={`/projekt/${project.slug}`}
      className="flex min-h-[480px] w-[380px] max-w-[86vw] shrink-0 flex-col overflow-hidden rounded-[18px] bg-card px-[30px] pt-[30px] text-foreground shadow-card transition-transform duration-300 hover:scale-[1.01]"
    >
      <p className="text-xs font-semibold tracking-[0.04em] text-heading-muted">
        PROJEKT {String(index + 1).padStart(2, '0')}
      </p>
      <h3 className="mt-2.5 text-[26px] leading-[1.15] font-bold tracking-tight">
        {project.title}
      </h3>
      <p className="mt-3 text-base leading-normal text-[#424245]">
        {project.teaser}
      </p>
      <span className="mt-4 text-base text-link">Mehr erfahren ›</span>

      <div
        className="-mx-[30px] mt-7 flex min-h-40 flex-1 flex-wrap content-end gap-2 px-[30px] py-6"
        style={{ backgroundColor: project.cardColor }}
      >
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-white/90 px-3 py-1.5 text-[13px] font-medium text-foreground"
          >
            {tag}
          </span>
        ))}
      </div>
    </Link>
  )
}
