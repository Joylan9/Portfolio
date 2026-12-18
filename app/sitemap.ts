import { MetadataRoute } from 'next'
import { absoluteUrl, CONTENT_UPDATED, PROJECT_ENTRIES, RESUME_PATH } from './lib/site'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(CONTENT_UPDATED)
  return [
    { url: absoluteUrl('/'), lastModified, changeFrequency: 'monthly', priority: 1 },
    { url: absoluteUrl('/about'), lastModified, changeFrequency: 'monthly', priority: 0.9 },
    { url: absoluteUrl('/hire'), lastModified, changeFrequency: 'monthly', priority: 0.9 },
    { url: absoluteUrl('/projects'), lastModified, changeFrequency: 'monthly', priority: 0.8 },
    ...PROJECT_ENTRIES.map((p) => ({
      url: absoluteUrl(p.path),
      lastModified,
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    })),
    { url: absoluteUrl(RESUME_PATH), lastModified, changeFrequency: 'yearly', priority: 0.5 },
  ]
}
