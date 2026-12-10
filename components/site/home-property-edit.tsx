'use client'

import React, { useMemo, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

export interface EditPropertyItem {
  slug: string
  href: string
  title: string
  location: string
  type: string
  category: 'Buy' | 'Rent'
  price: string
  bedrooms?: number
  bathrooms?: number
  size?: string
  featured: boolean
  image: string
}

const TABS = ['All', 'Buy', 'Rent'] as const

export function HomePropertyEdit({ items }: { items: EditPropertyItem[] }) {
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>('All')

  const displayItems = useMemo(() => {
    const filtered =
      activeTab === 'All'
        ? items
        : items.filter((item) => item.category === activeTab)
    return filtered.slice(0, 4)
  }, [activeTab, items])

  return (
    <div>
      {/* Minimal 3-way editorial filter */}
      <div className="flex items-center gap-8 border-b border-[#E6D7B2]/15 pb-4 mb-14" role="tablist">
        {TABS.map((tab) => {
          const active = activeTab === tab
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab)}
              className={`text-[10px] tracking-[0.22em] uppercase font-semibold pb-2 -mb-[17px] border-b transition-colors cursor-pointer ${
                active
                  ? 'text-[#C5A253] border-[#C5A253]'
                  : 'text-[#77736B] border-transparent hover:text-[#F4F0E8]'
              }`}
            >
              {tab === 'All' ? 'Selected Edit' : tab}
            </button>
          )
        })}
      </div>

      {/* Clean Asymmetrical 2-Column Editorial Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-16 lg:gap-x-12">
        {displayItems.map((item, idx) => {
          const isLead = idx === 0
          const isSecond = idx === 1
          const colSpan = isLead
            ? 'lg:col-span-7'
            : isSecond
            ? 'lg:col-span-5 lg:mt-20'
            : 'lg:col-span-6'

          const imgHeight = isLead
            ? 'h-[360px] md:h-[520px]'
            : isSecond
            ? 'h-[340px] md:h-[420px]'
            : 'h-[320px] md:h-[400px]'

          return (
            <article key={item.slug} className={colSpan}>
              <Link
                href={item.href}
                className={`editorial-image-wrap relative block w-full ${imgHeight} bg-[#121316]`}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes={isLead ? '(max-width: 1024px) 100vw, 58vw' : '(max-width: 1024px) 100vw, 45vw'}
                  className="object-cover"
                />
              </Link>

              <div className="pt-6 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <div>
                  <p className="text-[10px] tracking-[0.22em] uppercase text-[#C5A253] font-medium mb-1.5">
                    {item.location}
                  </p>
                  <Link href={item.href} className="group">
                    <h3 className="font-serif text-3xl md:text-4xl text-[#F4F0E8] group-hover:text-[#E6D7B2] transition-colors">
                      {item.title}
                    </h3>
                  </Link>
                </div>
                <p className="font-serif text-2xl text-[#E6D7B2] whitespace-nowrap">{item.price}</p>
              </div>

              <p className="mt-3 text-[12px] text-[#77736B] tracking-wide">
                {item.type}
                {typeof item.bedrooms === 'number' ? ` · ${item.bedrooms} Beds` : ''}
                {typeof item.bathrooms === 'number' ? ` · ${item.bathrooms} Baths` : ''}
                {item.size ? ` · ${item.size}` : ''}
              </p>
            </article>
          )
        })}
      </div>
    </div>
  )
}
