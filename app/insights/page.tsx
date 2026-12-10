import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Shell } from '@/components/site/chrome'
import { Intro } from '@/components/site/discovery'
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
              The Urban Class <em className="text-[#77736B]">Journal.</em>
            </>
          }
          description="Market perspectives, architectural essays, and community guides authored by our Dubai advisory team."
        />

        <div className="pt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {articles.map((article) => {
            const a = article.data
            return (
              <article key={article.slug} className="group border-b border-[#090A0B]/12 pb-10 flex flex-col">
                <Link
                  href={`/insights/${article.slug}`}
                  className="editorial-image-wrap relative block h-[280px] bg-[#090A0B]"
                >
                  <Image
                    src={a.image}
                    alt={a.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </Link>
                <div className="pt-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-[9px] tracking-[0.22em] uppercase text-[#C5A253] font-semibold">
                      <span>{a.category}</span>
                      <span className="text-[#77736B]">·</span>
                      <span className="text-[#77736B]">{a.readTime}</span>
                    </div>
                    <Link href={`/insights/${article.slug}`} className="block">
                      <h2 className="font-serif text-3xl text-[#090A0B] group-hover:text-[#C5A253] transition-colors leading-tight">
                        {a.title}
                      </h2>
                    </Link>
                    <p className="text-[13px] text-[#77736B] leading-relaxed">{a.description}</p>
                  </div>
                  <div className="pt-4 flex items-center justify-between text-[10px] tracking-[0.18em] uppercase">
                    <span className="text-[#77736B]">
                      {a.publishedAt} · {a.author}
                    </span>
                    <Link
                      href={`/insights/${article.slug}`}
                      className="inline-flex items-center gap-1.5 text-[#090A0B] font-semibold group-hover:text-[#C5A253]"
                    >
                      READ <ArrowUpRight size={13} />
                    </Link>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </Shell>
  )
}
