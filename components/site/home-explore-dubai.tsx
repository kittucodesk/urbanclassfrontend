'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

export interface ExploreCommunityItem {
  slug: string
  title: string
  location: string
  description: string
  highlights: string
  image: string
}

export function HomeExploreDubaiClient({
  communities,
}: {
  communities: ExploreCommunityItem[]
}) {
  const [activeIndex, setActiveIndex] = useState(0)
  const active = communities[activeIndex] || communities[0]

  if (!active) return null

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
      {/* Left: Interactive Editorial Destination Index */}
      <div className="lg:col-span-6 divide-y divide-white/12 border-y border-white/12">
        {communities.map((community, idx) => {
          const isActive = idx === activeIndex
          return (
            <div
              key={community.slug}
              onMouseEnter={() => setActiveIndex(idx)}
              className="group"
            >
              <Link
                href={`/communities/${community.slug}`}
                onFocus={() => setActiveIndex(idx)}
                className="py-5 flex items-center justify-between gap-4 transition-colors"
              >
                <div className="flex items-baseline gap-5">
                  <span
                    className={`font-serif text-lg transition-colors ${
                      isActive ? 'text-[#C5A253]' : 'text-[#77736B]'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <div>
                    <h3
                      className={`font-serif text-2xl md:text-3xl transition-colors ${
                        isActive ? 'text-white' : 'text-[#E8DFD0]/55 group-hover:text-white'
                      }`}
                    >
                      {community.title}
                    </h3>
                    <p
                      className={`text-[11px] tracking-[0.14em] uppercase mt-0.5 transition-colors ${
                        isActive ? 'text-[#C5A253]' : 'text-[#77736B]'
                      }`}
                    >
                      {community.location}
                    </p>
                  </div>
                </div>

                <span
                  className={`inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.2em] uppercase transition-all ${
                    isActive
                      ? 'text-[#C5A253] translate-x-0 opacity-100'
                      : 'text-[#77736B] opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0'
                  }`}
                >
                  EXPLORE <ArrowUpRight size={14} />
                </span>
              </Link>
            </div>
          )
        })}
      </div>

      {/* Right: Live Architectural Preview */}
      <div className="lg:col-span-6 space-y-5">
        <Link
          href={`/communities/${active.slug}`}
          className="group editorial-image-wrap relative block h-[340px] sm:h-[420px] lg:h-[480px] bg-[#090A0B]"
        >
          <Image
            key={active.image}
            src={active.image}
            alt={active.title}
            fill
            sizes="(max-width: 1024px) 100vw, 48vw"
            className="object-cover"
          />
          <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#090A0B]/85 via-transparent to-transparent" />
          <div className="pointer-events-none absolute bottom-6 left-6 right-6 z-10 flex items-end justify-between gap-4">
            <div>
              <p className="text-[9px] tracking-[0.22em] uppercase text-[#C5A253] font-semibold mb-1">
                {active.highlights}
              </p>
              <p className="text-[13px] text-[#E8DFD0]/90 max-w-md line-clamp-2">
                {active.description}
              </p>
            </div>
            <span className="shrink-0 w-10 h-10 bg-[#C5A253] text-[#111111] flex items-center justify-center">
              <ArrowUpRight size={16} />
            </span>
          </div>
        </Link>
      </div>
    </div>
  )
}
