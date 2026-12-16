'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { PropertyCard, PropertyEntry } from '@/components/site/discovery'
import { useShortlist } from '@/components/site/shortlist-provider'

export function ShortlistGrid({ allProperties }: { allProperties: PropertyEntry[] }) {
  const { slugs, clearShortlist } = useShortlist()
  const saved = allProperties.filter((p) => slugs.includes(p.slug))

  if (!saved.length) {
    return (
      <div className="py-24 text-center space-y-5">
        <h2 className="font-serif text-4xl text-[#090A0B]">Your shortlist is currently empty.</h2>
        <p className="text-[14px] text-[#77736B] max-w-md mx-auto">
          Select the bookmark icon on any residence across our portfolio to save it here for comparison.
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-4">
          <Link
            href="/buy"
            className="inline-flex items-center gap-3 px-7 py-4 bg-[#111111] text-white text-[10px] font-semibold tracking-[0.2em] uppercase hover:bg-[#C5A253] hover:text-[#111111] transition-colors"
          >
            EXPLORE BUY PORTFOLIO <ArrowUpRight size={15} />
          </Link>
          <Link
            href="/rent"
            className="inline-flex items-center gap-3 px-7 py-4 border border-[#111111]/25 text-[10px] font-semibold tracking-[0.2em] uppercase hover:border-[#C5A253] transition-colors"
          >
            EXPLORE RENTALS <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-12">
      <div className="flex items-center justify-between pb-6 border-b border-[#090A0B]/12">
        <span className="text-[10px] font-semibold tracking-[0.2em] uppercase">
          {saved.length} {saved.length === 1 ? 'SAVED RESIDENCE' : 'SAVED RESIDENCES'}
        </span>
        <button
          type="button"
          onClick={clearShortlist}
          className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#C5A253] hover:text-[#090A0B] cursor-pointer"
        >
          CLEAR SHORTLIST
        </button>
      </div>
      <div className="pt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
        {saved.map((property, index) => (
          <PropertyCard key={property.slug} property={property} index={index} />
        ))}
      </div>
    </div>
  )
}
