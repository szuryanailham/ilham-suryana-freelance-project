import type { MetadataRoute } from 'next'
import { siteUrl } from '@/components/portfolio/content'
import { getPostSlugs } from '@/components/portfolio/posts'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', '/blog/', ...getPostSlugs().map(slug => `/blog/${slug}/`)]

  return paths.map(path => ({ url: new URL(path, siteUrl).href }))
}
