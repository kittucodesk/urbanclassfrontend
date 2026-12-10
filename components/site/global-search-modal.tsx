'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Search, X } from 'lucide-react'
import type { PropertyEntry } from '@/components/site/discovery'

const QUICK_DESTINATIONS = [
  'Palm Jumeirah',
  'Jumeirah Bay Island',
  'Dubai Hills Estate',
  'Downtown Dubai',
  'Dubai Marina',
]

export function GlobalSearchModal({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<PropertyEntry[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!open) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open, onClose])

  useEffect(() => {
    if (!open) return
    const timer = setTimeout(async () => {
      setLoading(true)
      try {
        const params = new URLSearchParams({ limit: '4' })
        if (query.trim()) params.set('q', query.trim())
        const res = await fetch(`/api/properties?${params.toString()}`)
        if (res.ok) {
          const data = await res.json()
          setResults(data.items || [])
        }
      } catch {
        // ignore transient search errors
      } finally {
        setLoading(false)
      }
    }, 180)
    return () => clearTimeout(timer)
  }, [query, open])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 bg-[#090A0B]/95 backdrop-blur-md text-[#F4F0E8] overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Global property search"
    >
      <div className="max-w-[1200px] mx-auto px-6 py-10 md:py-16">
        <div className="flex items-center justify-between pb-8 border-b border-[#E6D7B2]/15">
          <span className="text-[10px] tracking-[0.26em] uppercase text-[#C5A253] font-semibold">
            SEARCH PORTFOLIO
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-2 text-[#F4F0E8] hover:text-[#C5A253] cursor-pointer"
          >
            <X size={24} />
          </button>
        </div>

        <div className="mt-10 relative">
          <Search size={22} className="absolute left-0 top-1/2 -translate-y-1/2 text-[#C5A253]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by residence, community, or property type..."
            className="w-full bg-transparent border-b border-[#E6D7B2]/25 pl-10 pr-4 py-5 font-serif text-2xl md:text-4xl text-[#F4F0E8] placeholder:text-[#77736B] focus:border-[#C5A253] focus:outline-none"
          />
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <span className="text-[9px] tracking-[0.2em] uppercase text-[#77736B] mr-2">
            POPULAR:
          </span>
          {QUICK_DESTINATIONS.map((dest) => (
            <button
              key={dest}
              type="button"
              onClick={() => setQuery(dest)}
              className="px-3.5 py-1.5 border border-[#E6D7B2]/20 text-[10px] tracking-[0.16em] uppercase text-[#E6D7B2]/80 hover:border-[#C5A253] hover:text-[#C5A253] cursor-pointer"
            >
              {dest}
            </button>
          ))}
        </div>

        <div className="mt-12">
          <p className="text-[10px] tracking-[0.22em] uppercase text-[#77736B] mb-6">
            {loading ? 'SEARCHING...' : `${results.length} MATCHING RESIDENCES`}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {results.map((item) => (
              <Link
                key={item.slug}
                href={`/property/${item.slug}`}
                onClick={onClose}
                className="group flex items-center gap-5 p-4 border border-[#E6D7B2]/12 hover:border-[#C5A253]/60 transition-colors"
              >
                <div className="relative w-24 h-24 shrink-0 bg-[#121316]">
                  <Image
                    src={item.data.image}
                    alt={item.data.title}
                    fill
                    sizes="120px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[9px] tracking-[0.2em] uppercase text-[#C5A253]">
                    {item.data.location} · {item.data.category}
                  </p>
                  <h3 className="font-serif text-2xl text-[#F4F0E8] truncate group-hover:text-[#C5A253]">
                    {item.data.title}
                  </h3>
                  <p className="text-[13px] text-[#E6D7B2]/80 mt-1">{item.data.price}</p>
                </div>
                <ArrowUpRight size={17} className="text-[#C5A253] shrink-0" />
              </Link>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/buy"
              onClick={onClose}
              className="inline-flex items-center gap-3 px-6 py-3.5 bg-[#C5A253] text-[#090A0B] text-[10px] font-semibold tracking-[0.2em] uppercase"
            >
              ALL BUY PROPERTIES <ArrowUpRight size={14} />
            </Link>
            <Link
              href="/rent"
              onClick={onClose}
              className="inline-flex items-center gap-3 px-6 py-3.5 border border-[#E6D7B2]/30 text-[#F4F0E8] text-[10px] font-semibold tracking-[0.2em] uppercase"
            >
              ALL RENTALS <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
