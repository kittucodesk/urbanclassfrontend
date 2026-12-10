import type { Metadata } from 'next'
import { Shell } from '@/components/site/chrome'
import { Intro } from '@/components/site/discovery'
import { InsightsBrowser } from '@/components/site/insights-browser'
import { cms } from '@/lib/cms'

export const metadata: Metadata = {
  title: 'Market Insights & Journal',
  description:
    'Editorial perspectives on Dubai luxury real estate, architecture, off-plan due diligence, and community living.',
}

export default async function InsightsPage() {
  const articles = (await cms.getEntries('journal')).filter((a) => a.data.status === 'published')

  return (
    <Shell>
      <div className="max-w-[1600px] mx-auto px-6 md:px-[6%] pb-28">
        <Intro
          eyebrow="INSIGHTS & JOURNAL"
          title={
            <>
              Urban Class <em className="text-[#77736B]">Journal.</em>
            </>
          }
          description="Market perspectives, architectural essays, and community guides authored by our Dubai advisory team."
        />
        <InsightsBrowser articles={articles} />
      </div>
    </Shell>
  )
}
