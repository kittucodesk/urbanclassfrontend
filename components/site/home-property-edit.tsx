'use client'

import React, { useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { CardImageSlider } from '@/components/site/card-image-slider'
import { ShortlistButton } from '@/components/site/shortlist-provider'

export interface EditPropertyItem {
  slug: string
  href: string
  title: string
  location: string
  type: string
  category: 'Buy' | 'Rent'
  price: string
  bedrooms: number
  bathrooms: number
  size: string
  featured: boolean
  image: string
  gallery?: string[]
}

const TABS = [
  { key: 'All', label: 'Selected Edit' },
  { key: 'Buy', label: 'Buy' },
  { key: 'Rent', label: 'Rent' },
] as const

export function HomePropertyEdit({ items }: { items: EditPropertyItem[] }) {
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]['key']>('All')

  const { featured, supporting } = useMemo(() => {
    const pool =
      activeTab === 'All' ? items : items.filter((item) => item.category === activeTab)
    const lead = pool.find((p) => p.featured) || pool[0]
    const rest = lead ? pool.filter((p) => p.slug !== lead.slug).slice(0, 2) : []
    return { featured: lead, supporting: rest }
  }, [activeTab, items])

  if (!featured) return null

  return (
    <div className="space-y-10">
      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#111111]/12 pb-4">
        <div className="flex items-center gap-7" role="tablist" aria-label="Filter featured residences">
          {TABS.map((tab) => {
            const active = activeTab === tab.key
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.key)}
                className={`text-[10px] tracking-[0.22em] uppercase font-semibold pb-4 -mb-[17px] border-b-2 transition-colors cursor-pointer ${
                  active
                    ? 'text-[#111111] border-[#C5A253]'
                    : 'text-[#77736B] border-transparent hover:text-[#111111]'
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>

        <Link
          href={activeTab === 'Rent' ? '/rent' : '/buy'}
          className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#111111] hover:text-[#C5A253] transition-colors"
        >
          {activeTab === 'Rent' ? 'VIEW ALL RENTALS' : 'VIEW ALL PROPERTIES'}
          <ArrowUpRight size={14} />
        </Link>
      </div>

      {/* 1 Prominent Featured + 2 Supporting Properties */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Prominent Featured Property */}
        <article className="lg:col-span-7 bg-white border border-[#111111]/10 flex flex-col justify-between transition-colors hover:border-[#C5A253]/60">
          <div className="relative h-[320px] sm:h-[420px] lg:h-[480px] bg-[#111111]">
            <CardImageSlider
              images={[featured.image, ...(featured.gallery || [])]}
              alt={`${featured.title} in ${featured.location}`}
              href={featured.href}
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
            <span className="pointer-events-none absolute top-5 left-5 z-20 px-3.5 py-1.5 bg-[#111111]/90 text-white text-[9px] tracking-[0.2em] uppercase font-semibold">
              {featured.category === 'Buy' ? 'For Sale' : 'For Rent'} · {featured.type}
            </span>
            <ShortlistButton
              slug={featured.slug}
              className="absolute top-5 right-5 z-20 w-10 h-10 bg-white/95 text-[#111111] flex items-center justify-center hover:bg-[#111111] hover:text-white transition-colors"
            />
          </div>

          <div className="p-7 md:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-[10px] tracking-[0.2em] uppercase text-[#C5A253] font-semibold">
                {featured.location}
              </p>
              <Link href={featured.href} className="inline-block group">
                <h3 className="font-serif text-3xl md:text-4xl text-[#111111] group-hover:text-[#C5A253] transition-colors">
                  {featured.title}
                </h3>
              </Link>
              <p className="text-[12px] text-[#77736B] pt-1">
                {featured.bedrooms} Bedrooms · {featured.bathrooms} Bathrooms · {featured.size}
              </p>
            </div>
            <div className="sm:text-right space-y-2">
              <p className="font-serif text-2xl md:text-3xl text-[#111111] whitespace-nowrap">
                {featured.price}
              </p>
              <Link
                href={featured.href}
                className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#111111] hover:text-[#C5A253] transition-colors"
              >
                VIEW RESIDENCE <ArrowUpRight size={13} />
              </Link>
            </div>
          </div>
        </article>

        {/* 2 Supporting Properties */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-8">
          {supporting.map((prop) => (
            <article
              key={prop.slug}
              className="flex-1 bg-white border border-[#111111]/10 grid grid-cols-1 sm:grid-cols-12 transition-colors hover:border-[#C5A253]/60"
            >
              <div className="relative sm:col-span-5 h-[220px] sm:h-auto min-h-[220px] bg-[#111111]">
                <CardImageSlider
                  images={[prop.image, ...(prop.gallery || [])]}
                  alt={`${prop.title} in ${prop.location}`}
                  href={prop.href}
                  sizes="(max-width: 1024px) 100vw, 22vw"
                />
                <span className="pointer-events-none absolute top-3 left-3 z-20 px-2.5 py-1 bg-[#111111]/90 text-white text-[9px] tracking-[0.18em] uppercase font-semibold">
                  {prop.category === 'Buy' ? 'For Sale' : 'For Rent'}
                </span>
                <ShortlistButton
                  slug={prop.slug}
                  className="absolute top-3 right-3 z-20 w-8 h-8 bg-white/95 text-[#111111] flex items-center justify-center hover:bg-[#111111] hover:text-white transition-colors"
                />
              </div>

              <div className="sm:col-span-7 p-6 flex flex-col justify-between gap-4">
                <div className="space-y-1.5">
                  <p className="text-[9px] tracking-[0.2em] uppercase text-[#C5A253] font-semibold">
                    {prop.location} · {prop.type}
                  </p>
                  <Link href={prop.href} className="block group">
                    <h3 className="font-serif text-2xl text-[#111111] group-hover:text-[#C5A253] transition-colors">
                      {prop.title}
                    </h3>
                  </Link>
                  <p className="font-serif text-xl text-[#111111] pt-1">{prop.price}</p>
                </div>

                <div className="pt-3 border-t border-[#111111]/10 flex items-center justify-between gap-2 text-[11px] text-[#77736B]">
                  <span>
                    {prop.bedrooms} Bed · {prop.bathrooms} Bath · {prop.size}
                  </span>
                  <Link
                    href={prop.href}
                    aria-label={`View ${prop.title}`}
                    className="inline-flex items-center gap-1 text-[9px] font-semibold tracking-[0.18em] uppercase text-[#111111] hover:text-[#C5A253] transition-colors shrink-0"
                  >
                    VIEW <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
