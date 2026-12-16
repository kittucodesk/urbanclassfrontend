'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowRight, ChevronDown, MapPin, Search } from 'lucide-react'

const TABS = [
  { key: 'buy', label: 'Buy' },
  { key: 'rent', label: 'Rent' },
  { key: 'off-plan', label: 'Off-Plan' },
] as const

const LOCATIONS = [
  'Palm Jumeirah',
  'Downtown Dubai',
  'Dubai Hills Estate',
  'Emirates Hills',
  'Dubai Marina',
  'Jumeirah Bay Island',
  'District One',
  'Dubai Creek Harbour',
]

const TYPES = ['Villa', 'Penthouse', 'Apartment', 'Townhouse']

export function HeroSearch({
  locations = LOCATIONS,
  types = TYPES,
}: {
  locations?: string[]
  types?: string[]
}) {
  const router = useRouter()
  const [mode, setMode] = useState<'buy' | 'rent' | 'off-plan'>('buy')
  const [location, setLocation] = useState('')
  const [type, setType] = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (mode === 'off-plan') {
      const params = new URLSearchParams()
      if (location) params.set('location', location)
      const qs = params.toString()
      router.push(qs ? `/off-plan?${qs}` : '/off-plan')
      return
    }
    const params = new URLSearchParams()
    if (location) params.set('location', location)
    if (type) params.set('type', type)
    const qs = params.toString()
    router.push(qs ? `/${mode}?${qs}` : `/${mode}`)
  }

  return (
    <div className="w-full max-w-5xl bg-[#111111]/92 backdrop-blur-md border border-white/15 shadow-2xl">
      <div className="flex border-b border-white/10" role="tablist" aria-label="Property search category">
        {TABS.map((tab) => {
          const active = mode === tab.key
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setMode(tab.key)}
              className={`px-6 py-3 text-[10px] font-semibold tracking-[0.2em] uppercase transition-colors cursor-pointer ${
                active
                  ? 'bg-[#C5A253] text-[#111111]'
                  : 'text-[#E8DFD0]/80 hover:text-white hover:bg-white/5'
              }`}
            >
              {tab.label}
            </button>
          )
        })}
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-12 items-stretch divide-y md:divide-y-0 md:divide-x divide-white/10"
      >
        <div className="md:col-span-5 px-5 py-4 flex flex-col justify-center">
          <label
            htmlFor="hero-location"
            className="text-[9px] tracking-[0.2em] uppercase text-[#C5A253] font-semibold mb-1.5 flex items-center gap-1.5"
          >
            <MapPin size={11} /> LOCATION
          </label>
          <div className="relative">
            <select
              id="hero-location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full appearance-none bg-transparent pr-6 text-[13px] text-white focus:outline-none cursor-pointer"
            >
              <option value="" className="bg-[#111111] text-white">
                {mode === 'off-plan' ? 'All Dubai Developments' : 'All Dubai Locations'}
              </option>
              {locations.map((loc) => (
                <option key={loc} value={loc} className="bg-[#111111] text-white">
                  {loc}
                </option>
              ))}
            </select>
            <ChevronDown
              size={14}
              className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-[#C5A253]"
            />
          </div>
        </div>

        <div className="md:col-span-4 px-5 py-4 flex flex-col justify-center">
          <label
            htmlFor="hero-type"
            className="text-[9px] tracking-[0.2em] uppercase text-[#C5A253] font-semibold mb-1.5"
          >
            PROPERTY TYPE
          </label>
          <div className="relative">
            <select
              id="hero-type"
              value={type}
              onChange={(e) => setType(e.target.value)}
              disabled={mode === 'off-plan'}
              className="w-full appearance-none bg-transparent pr-6 text-[13px] text-white focus:outline-none disabled:opacity-45 cursor-pointer"
            >
              <option value="" className="bg-[#111111] text-white">
                {mode === 'off-plan' ? 'All Development Types' : 'All Property Types'}
              </option>
              {types.map((t) => (
                <option key={t} value={t} className="bg-[#111111] text-white">
                  {t}
                </option>
              ))}
            </select>
            <ChevronDown
              size={14}
              className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-[#C5A253]"
            />
          </div>
        </div>

        <button
          type="submit"
          className="md:col-span-3 px-6 py-4 bg-white text-[#111111] hover:bg-[#C5A253] active:bg-[#B89444] transition-colors flex items-center justify-center gap-3 text-[10px] font-semibold tracking-[0.22em] uppercase cursor-pointer"
        >
          <Search size={14} />
          SEARCH
          <ArrowRight size={14} />
        </button>
      </form>
    </div>
  )
}
