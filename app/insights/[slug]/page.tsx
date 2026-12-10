import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Shell } from '@/components/site/chrome'
import { cms } from '@/lib/cms'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const entry = await cms.getEntry('journal', slug)
  if (!entry) return {}
  return {
    title: entry.data.title,
    description: entry.data.description,
    openGraph: {
      title: entry.data.title,
      description: entry.data.description,
      images: [entry.data.image],
    },
  }
}

function extractHeadings(body: string) {
  return body
    .split(/\n\n+/)
    .map((b) => b.trim())
    .filter((b) => b.startsWith('### '))
    .map((b) => b.replace(/^###\s+/, ''))
}

function renderArticleBlocks(body: string) {
  return body
    .split(/\n\n+/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block, index) => {
      if (block.startsWith('### ')) {
        const heading = block.replace(/^###\s+/, '')
        const id = heading.toLowerCase().replace(/[^a-z0-9]+/g, '-')
        return (
          <h2 id={id} key={index} className="font-serif text-3xl text-[#171716] pt-6 scroll-mt-28">
            {heading}
          </h2>
        )
      }
      return (
        <p key={index} className="text-[16px] text-[#4A4741] leading-[1.9]">
          {block}
        </p>
      )
    })
}

export default async function InsightDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const entry = await cms.getEntry('journal', slug)
  if (!entry || entry.data.status !== 'published') notFound()
  const a = entry.data
  const headings = entry.body ? extractHeadings(entry.body) : []

  const related = (await cms.getEntries('journal'))
    .filter((item) => item.slug !== slug && item.data.status === 'published')
    .slice(0, 2)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.title,
    description: a.description,
    image: a.image,
    author: { '@type': 'Person', name: a.author },
  }

  return (
    <Shell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="max-w-[1600px] mx-auto px-6 md:px-[6%] pb-28">
        <div className="pt-12 pb-10 border-b border-[#171716]/12 max-w-4xl">
          <Link
            href="/insights"
            className="inline-flex items-center gap-2 text-[10px] tracking-[0.22em] uppercase text-[#77736B] hover:text-[#171716] mb-8"
          >
            <ArrowLeft size={14} /> BACK TO JOURNAL
          </Link>
          <div className="flex flex-wrap items-center gap-3 text-[10px] tracking-[0.22em] uppercase text-[#C5A253] font-semibold mb-4">
            <span>{a.category}</span>
            <span className="text-[#77736B]">·</span>
            <span className="text-[#77736B]">{a.readTime}</span>
            <span className="text-[#77736B]">·</span>
            <span className="text-[#77736B]">{a.publishedAt}</span>
          </div>
          <h1 className="font-serif text-[clamp(2.4rem,5vw,4.6rem)] leading-[1.02] tracking-[-0.025em] text-[#171716]">
            {a.title}
          </h1>
          <p className="mt-6 text-[16px] text-[#77736B] leading-[1.8]">{a.description}</p>
          <p className="mt-6 text-[11px] tracking-[0.18em] uppercase text-[#171716] font-semibold">
            By {a.author}
            {a.authorRole ? ` — ${a.authorRole}` : ''}
          </p>
        </div>

        <div className="relative h-[340px] md:h-[540px] my-12 bg-[#090A0B]">
          <Image src={a.image} alt={a.title} fill priority sizes="100vw" className="object-cover" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {headings.length > 0 && (
            <aside className="lg:col-span-3">
              <div className="lg:sticky lg:top-28 border-t border-[#171716]/15 pt-5 space-y-3">
                <p className="text-[9px] tracking-[0.22em] uppercase text-[#C5A253] font-semibold">
                  IN THIS BRIEF
                </p>
                <ul className="space-y-2.5 text-[13px] text-[#77736B]">
                  {headings.map((h) => {
                    const id = h.toLowerCase().replace(/[^a-z0-9]+/g, '-')
                    return (
                      <li key={id}>
                        <a href={`#${id}`} className="hover:text-[#171716] transition-colors">
                          {h}
                        </a>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </aside>
          )}

          <div className={`${headings.length > 0 ? 'lg:col-span-7' : 'lg:col-span-8 lg:col-start-3'} space-y-6`}>
            {entry.body ? renderArticleBlocks(entry.body) : null}

            <div className="mt-14 p-8 bg-[#090A0B] text-[#F4F0E8] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <p className="text-[10px] tracking-[0.22em] uppercase text-[#C5A253] font-semibold">
                  PRIVATE ADVISORY
                </p>
                <p className="font-serif text-2xl mt-1">Discuss this market brief with our team.</p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 px-6 py-3.5 bg-[#C5A253] text-[#090A0B] text-[10px] font-semibold tracking-[0.2em] uppercase shrink-0"
              >
                SPEAK WITH AN ADVISOR <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-24 pt-14 border-t border-[#171716]/12">
            <p className="text-[10px] tracking-[0.22em] uppercase text-[#C5A253] font-semibold mb-6">
              FURTHER READING
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/insights/${item.slug}`}
                  className="group block border-b border-[#171716]/12 pb-6 space-y-2"
                >
                  <span className="text-[9px] tracking-[0.2em] uppercase text-[#C5A253] font-semibold">
                    {item.data.category} · {item.data.readTime}
                  </span>
                  <h3 className="font-serif text-2xl text-[#171716] group-hover:text-[#C5A253] transition-colors">
                    {item.data.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>
    </Shell>
  )
}
