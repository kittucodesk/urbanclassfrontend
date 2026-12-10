import type { MetadataRoute } from 'next'
import { cms } from '@/lib/cms'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://urbanclassproperties.ae'

  const [properties, communities, projects, journal] = await Promise.all([
    cms.getEntries('properties'),
    cms.getEntries('communities'),
    cms.getEntries('projects'),
    cms.getEntries('journal'),
  ])

  const staticRoutes = [
    '',
    '/buy',
    '/rent',
    '/off-plan',
    '/communities',
    '/insights',
    '/about',
    '/team',
    '/contact',
    '/privacy-policy',
    '/terms',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }))

  const dynamicRoutes = [
    ...properties
      .filter((e) => e.data.status === 'published')
      .map((e) => ({ url: `${baseUrl}/property/${e.slug}`, lastModified: new Date() })),
    ...communities
      .filter((e) => e.data.status === 'published')
      .map((e) => ({ url: `${baseUrl}/communities/${e.slug}`, lastModified: new Date() })),
    ...projects
      .filter((e) => e.data.status === 'published')
      .map((e) => ({ url: `${baseUrl}/off-plan/${e.slug}`, lastModified: new Date() })),
    ...journal
      .filter((e) => e.data.status === 'published')
      .map((e) => ({ url: `${baseUrl}/insights/${e.slug}`, lastModified: new Date() })),
  ]

  return [...staticRoutes, ...dynamicRoutes]
}
