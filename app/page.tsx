import {
  HomeBrandIntro,
  HomeConsultation,
  HomeExploreDubai,
  HomeFeaturedProperties,
  HomeHero,
  HomeInsights,
  HomeLifestyleArchitecture,
  HomeOffPlan,
  HomePageFooter,
  HomeWhyUrbanClass,
} from '@/components/site/home-sections'
import { cms } from '@/lib/cms'

export default async function Home() {
  const [allProperties, allCommunities, allProjects, allJournal] = await Promise.all([
    cms.getEntries('properties'),
    cms.getEntries('communities'),
    cms.getEntries('projects'),
    cms.getEntries('journal'),
  ])

  const properties = allProperties.filter((p) => p.data.status === 'published')
  const communities = allCommunities.filter((c) => c.data.status === 'published')
  const projects = allProjects.filter((p) => p.data.status === 'published')
  const articles = allJournal.filter((a) => a.data.status === 'published')

  const locations = Array.from(new Set(properties.map((p) => p.data.location))).sort()
  const types = Array.from(new Set(properties.map((p) => p.data.type))).sort()

  return (
    <main className="bg-[#111111]">
      <HomeHero locations={locations} types={types} />
      <HomeFeaturedProperties properties={properties} />
      <HomeExploreDubai communities={communities} />
      <HomeOffPlan projects={projects} />
      <HomeBrandIntro />
      <HomeLifestyleArchitecture />
      <HomeWhyUrbanClass />
      <HomeInsights articles={articles} />
      <HomeConsultation />
      <HomePageFooter />
    </main>
  )
}
