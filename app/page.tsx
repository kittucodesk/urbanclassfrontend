import {
  HomeCollection,
  HomeConsultation,
  HomeDestinations,
  HomeDifference,
  HomeHero,
  HomeIntroduction,
  HomeJournal,
  HomeOffPlan,
  HomePageFooter,
  HomeSignatureExperience,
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

  return (
    <main className="bg-[#090A0B]">
      <HomeHero />
      <HomeIntroduction />
      <HomeCollection properties={properties} projects={projects} />
      <HomeDestinations communities={communities} properties={properties} />
      <HomeOffPlan projects={projects} />
      <HomeDifference />
      <HomeSignatureExperience />
      <HomeJournal articles={articles} />
      <HomeConsultation />
      <HomePageFooter />
    </main>
  )
}
