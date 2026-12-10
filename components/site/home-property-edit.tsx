'use client'

import React, { useMemo, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Bath, BedDouble, Expand } from 'lucide-react'

export interface EditPropertyItem {
  slug: string
  href: string
  title: string
  location: string
  type: string
  price: string
  bedrooms?: number
  bathrooms?: number
  size?: string
  statusLabel: string
  collectionTag: string
  featured: boolean
  image: string
  isOffPlan?: boolean
}

const FILTER_TABS = [
  'All',
  'Featured Residences',
  'New to Market',
  'Signature Villas',
  'Exceptional Penthouses',
  'Off-Plan Opportunities',
] as const

export function HomePropertyEdit({ items }: { items: EditPropertyItem[] }) {
  const [activeTab, setActiveTab] = useState<(typeof FILTER_TABS)[number]>('All')

  const filtered = useMemo(() => {
    if (activeTab === 'All') return items.slice(0, 5)
    if (activeTab === 'Featured Residences') {
      return items.filter((item) => item.featured || item.collectionTag === 'Featured Residence')
    }
    if (activeTab === 'New to Market') {
      return items.filter((item) => item.collectionTag === 'New to Market')
    }
    if (activeTab === 'Signature Villas') {
      return items.filter((item) => item.type.toLowerCase().includes('villa') && !item.isOffPlan)
    }
    if (activeTab === 'Exceptional Penthouses') {
      return items.filter((item) => item.type.toLowerCase().includes('penthouse'))
    }
    if (activeTab === 'Off-Plan Opportunities') {
      return items.filter((item) => item.isOffPlan)
    }
    return items
  }, [activeTab, items])

  const displayItems = filtered.length ? filtered : items.slice(0, 4)

  return (
    <div>
      {/* Editorial Filter Tabs */}
      <div
        className="flex flex-wrap items-center gap-x-8 gap-y-3 border-y border-[#E6D7B2]/15 py-5 mb-14"
        role="tablist"
        aria-label="Filter property collection"
      >
        {FILTER_TABS.map((tab) => {
          const isActive = activeTab === tab
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab)}
              className={`text-[10px] tracking-[0.2em] uppercase font-semibold transition-colors cursor-pointer pb-1 border-b ${
                isActive
                  ? 'text-[#C5A253] border-[#C5A253]'
                  : 'text-[#E6D7B2]/65 border-transparent hover:text-[#F4F0E8]'
              }`}
            >
              {tab}
            </button>
          )
        })}
      </div>

      {/* Asymmetrical Editorial Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-16 lg:gap-x-10">
        {displayItems.map((item, idx) => {
          const isHeroSlot = idx === 0
          const isOffsetSlot = idx === 1
          const colSpanClass = isHeroSlot
            ? 'lg:col-span-7'
            : isOffsetSlot
            ? 'lg:col-span-5 lg:mt-20'
            : idx % 2 === 0
            ? 'lg:col-span-6'
            : 'lg:col-span-6 lg:mt-14'

          const imageHeightClass = isHeroSlot
            ? 'h-[360px] md:h-[540px]'
            : isOffsetSlot
            ? 'h-[340px] md:h-[440px]'
            : 'h-[320px] md:h-[420px]'

          return (
            <article key={`${item.slug}-${idx}`} className={colSpanClass}>
              <Link
                href={item.href}
                className={`editorial-image-wrap relative block w-full ${imageHeightClass} bg-[#121316]`}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes={isHeroSlot ? '(max-width: 1024px) 100vw, 58vw' : '(max-width: 1024px) 100vw, 45vw'}
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090A0B]/70 via-transparent to-transparent" />
                <span className="absolute top-5 left-5 px-3.5 py-2 bg-[#090A0B]/85 backdrop-blur-sm border border-[#E6D7B2]/20 text-[9px] tracking-[0.2em] uppercase font-semibold text-[#E6D7B2]">
                  {item.statusLabel}
                </span>
                <span className="absolute bottom-5 right-5 w-11 h-11 bg-[#F4F0E8] text-[#090A0B] flex items-center justify-center transition-transform duration-300 hover:bg-[#C5A253]">
                  <ArrowUpRight size={18} />
                </span>
              </Link>

              <div className="pt-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <p className="text-[10px] tracking-[0.22em] uppercase text-[#C5A253] font-semibold mb-2">
                    {item.location} · {item.type}
                  </p>
                  <Link href={item.href} className="group inline-block">
                    <h3 className="font-serif text-3xl md:text-4xl text-[#F4F0E8] group-hover:text-[#E6D7B2] transition-colors">
                      {item.title}
                    </h3>
                  </Link>
                </div>
                <p className="font-serif text-2xl text-[#E6D7B2] whitespace-nowrap">{item.price}</p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#E6D7B2]/15 flex flex-wrap items-center gap-6 text-[11px] text-[#77736B]">
                {typeof item.bedrooms === 'number' && (
                  <span className="inline-flex items-center gap-2 text-[#E6D7B2]/80">
                    <BedDouble size={14} className="text-[#C5A253]" />
                    {item.bedrooms} Bedrooms
                  </span>
                )}
                {typeof item.bathrooms === 'number' && (
                  <span className="inline-flex items-center gap-2 text-[#E6D7B2]/80">
                    <Bath size={14} className="text-[#C5A253]" />
                    {item.bathrooms} Bathrooms
                  </span>
                )}
                {item.size && (
                  <span className="inline-flex items-center gap-2 text-[#E6D7B2]/80">
                    <Expand size={14} className="text-[#C5A253]" />
                    {item.size}
                  </span>
                )}
                <Link
                  href={item.href}
                  className="sm:ml-auto inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#C5A253] hover:text-[#F4F0E8] transition-colors"
                >
                  VIEW PROPERTY
                  <ArrowUpRight size={13} />
                </Link>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
