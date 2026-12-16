import type { MetadataRoute } from 'next'
import { cms } from '@/lib/cms'
import { TEAM_MEMBERS } from '@/lib/site-data'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://urbanclassfrontend.vercel.app'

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
    '/shortlist',
    '/privacy-policy',
    '/terms',
    '/cookie-policy',
    '/disclaimer',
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
    ...TEAM_MEMBERS.map((m) => ({
      url: `${baseUrl}/team/${m.slug}`,
      lastModified: new Date(),
    })),
  ]

  return [...staticRoutes, ...dynamicRoutes]
}
