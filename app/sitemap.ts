import type { MetadataRoute } from 'next'
import { projects } from '@/lib/projects'

const basis = 'https://www.hauke-werner.de'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: basis, changeFrequency: 'monthly', priority: 1 },
    ...projects.map((projekt) => ({
      url: `${basis}/projekt/${projekt.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ]
}
