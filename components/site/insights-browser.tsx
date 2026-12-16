'use client'

import React, { useMemo, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Search } from 'lucide-react'
import { cms } from '@/lib/cms'

type JournalEntry = Awaited<ReturnType<typeof cms.getEntries<'journal'>>>[number]

export function InsightsBrowser({ articles }: { articles: JournalEntry[] }) {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [query, setQuery] = useState('')

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(articles.map((a) => a.data.category)))],
    [articles]
  )

  const filtered = useMemo(() => {
    return articles.filter((article) => {
      const matchesCategory =
        selectedCategory === 'All' || article.data.category === selectedCategory
      const q = query.trim().toLowerCase()
      const matchesQuery =
        !q ||
        article.data.title.toLowerCase().includes(q) ||
        article.data.description.toLowerCase().includes(q)
      return matchesCategory && matchesQuery
    })
  }, [articles, selectedCategory, query])

  const featured = filtered[0]
  const rest = filtered.slice(1)

  return (
    <div className="pt-10 space-y-14">
      {/* Category & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-[#171716]/12">
        <div className="flex flex-wrap gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 text-[10px] font-semibold tracking-[0.18em] uppercase border transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#171716] text-[#F4F0E8] border-[#171716]'
                  : 'border-[#171716]/15 text-[#77736B] hover:border-[#C5A253] hover:text-[#171716]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search size={15} className="absolute left-0 top-1/2 -translate-y-1/2 text-[#C5A253]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search journal..."
            className="w-full bg-transparent border-b border-[#171716]/20 pl-6 py-2 text-[13px] focus:border-[#C5A253] focus:outline-none"
          />
        </div>
      </div>

      {!filtered.length ? (
        <div className="py-20 text-center space-y-3">
          <h2 className="font-serif text-3xl">No articles match your filter.</h2>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All')
              setQuery('')
            }}
            className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#C5A253] underline underline-offset-4 cursor-pointer"
          >
            RESET FILTERS
          </button>
        </div>
      ) : (
        <>
          {/* Featured Article */}
          {featured && (
            <article className="bg-white border border-[#111111]/10 hover:border-[#C5A253]/60 transition-colors grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <Link
                href={`/insights/${featured.slug}`}
                className="editorial-image-wrap relative block lg:col-span-7 h-[320px] md:h-[420px] bg-[#111111]"
              >
                <Image
                  src={featured.data.image}
                  alt={featured.data.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </Link>
              <div className="lg:col-span-5 p-7 md:p-9 flex flex-col justify-center space-y-5">
                <p className="text-[10px] tracking-[0.22em] uppercase text-[#C5A253] font-semibold">
                  FEATURED · {featured.data.category} · {featured.data.readTime}
                </p>
                <Link href={`/insights/${featured.slug}`} className="block group">
                  <h2 className="font-serif text-3xl md:text-4xl text-[#111111] group-hover:text-[#C5A253] transition-colors leading-tight">
                    {featured.data.title}
                  </h2>
                </Link>
                <p className="text-[14px] text-[#77736B] leading-relaxed">
                  {featured.data.description}
                </p>
                <p className="text-[11px] tracking-[0.18em] uppercase text-[#77736B]">
                  {featured.data.publishedAt} · {featured.data.author}
                </p>
                <div>
                  <Link
                    href={`/insights/${featured.slug}`}
                    className="inline-flex items-center gap-3 px-6 py-3.5 bg-[#111111] text-white text-[10px] font-semibold tracking-[0.2em] uppercase hover:bg-[#C5A253] hover:text-[#111111] transition-colors"
                  >
                    READ ARTICLE <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>
            </article>
          )}

          {/* Remaining Grid */}
          {rest.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {rest.map((article) => {
                const a = article.data
                return (
                  <article
                    key={article.slug}
                    className="group bg-white border border-[#111111]/10 hover:border-[#C5A253]/60 transition-colors flex flex-col"
                  >
                    <Link
                      href={`/insights/${article.slug}`}
                      className="editorial-image-wrap relative block h-[240px] bg-[#111111]"
                    >
                      <Image
                        src={a.image}
                        alt={a.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover"
                      />
                    </Link>
                    <div className="p-6 md:p-7 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-3">
                        <div className="flex items-center gap-3 text-[9px] tracking-[0.22em] uppercase text-[#C5A253] font-semibold">
                          <span>{a.category}</span>
                          <span className="text-[#77736B]">·</span>
                          <span className="text-[#77736B]">{a.readTime}</span>
                        </div>
                        <Link href={`/insights/${article.slug}`} className="block">
                          <h3 className="font-serif text-2xl md:text-3xl text-[#111111] group-hover:text-[#C5A253] transition-colors leading-tight">
                            {a.title}
                          </h3>
                        </Link>
                        <p className="text-[13px] text-[#77736B] leading-relaxed">{a.description}</p>
                      </div>
                      <div className="pt-4 border-t border-[#111111]/10 flex items-center justify-between text-[10px] tracking-[0.18em] uppercase">
                        <span className="text-[#77736B]">
                          {a.publishedAt} · {a.author}
                        </span>
                        <Link
                          href={`/insights/${article.slug}`}
                          className="inline-flex items-center gap-1.5 text-[#111111] font-semibold group-hover:text-[#C5A253]"
                        >
                          READ <ArrowUpRight size={13} />
                        </Link>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          )}
        </>
      )}
    </div>
  )
}
