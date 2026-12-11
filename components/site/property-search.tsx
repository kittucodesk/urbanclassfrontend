'use client'

import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { ChevronDown, LayoutGrid, List, SlidersHorizontal, X } from 'lucide-react'
import { PropertyCard, PropertyEntry } from '@/components/site/discovery'
import { UcLoadingState } from '@/components/site/uc-monogram'

interface Facets {
  locations: string[]
  types: string[]
  developers: string[]
}

interface PropertySearchProps {
  initialCategory: 'Buy' | 'Rent'
  initialItems: PropertyEntry[]
  initialTotal: number
  initialFacets: Facets
  initialType?: string
  initialLocation?: string
}

const BED_OPTIONS = [
  { label: 'Any Bedrooms', value: '' },
  { label: '2+ Beds', value: '2' },
  { label: '3+ Beds', value: '3' },
  { label: '4+ Beds', value: '4' },
  { label: '5+ Beds', value: '5' },
  { label: '6+ Beds', value: '6' },
]

const BATH_OPTIONS = [
  { label: 'Any Bathrooms', value: '' },
  { label: '3+ Baths', value: '3' },
  { label: '4+ Baths', value: '4' },
  { label: '5+ Baths', value: '5' },
  { label: '6+ Baths', value: '6' },
]

const SIZE_OPTIONS = [
  { label: 'Any Size', value: '' },
  { label: '2,000+ sq ft', value: '2000' },
  { label: '3,500+ sq ft', value: '3500' },
  { label: '6,000+ sq ft', value: '6000' },
  { label: '9,000+ sq ft', value: '9000' },
]

const PRICE_PRESETS_BUY = [
  { label: 'Any', value: '' },
  { label: 'AED 3M', value: '3000000' },
  { label: 'AED 5M', value: '5000000' },
  { label: 'AED 10M', value: '10000000' },
  { label: 'AED 20M', value: '20000000' },
  { label: 'AED 40M', value: '40000000' },
  { label: 'AED 70M', value: '70000000' },
]

const PRICE_PRESETS_RENT = [
  { label: 'Any', value: '' },
  { label: 'AED 250K / yr', value: '250000' },
  { label: 'AED 400K / yr', value: '400000' },
  { label: 'AED 750K / yr', value: '750000' },
  { label: 'AED 1.5M / yr', value: '1500000' },
]

export function PropertySearch({
  initialCategory,
  initialItems,
  initialTotal,
  initialFacets,
  initialType = '',
  initialLocation = '',
}: PropertySearchProps) {
  const category = initialCategory

  const [type, setType] = useState(initialType)
  const [location, setLocation] = useState(initialLocation)
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [minSize, setMinSize] = useState('')
  const [beds, setBeds] = useState('')
  const [baths, setBaths] = useState('')
  const [furnishing, setFurnishing] = useState('')
  const [developer, setDeveloper] = useState('')
  const [sort, setSort] = useState('featured')
  const [page, setPage] = useState(1)
  const [view, setView] = useState<'grid' | 'list'>('grid')
  const [advancedOpen, setAdvancedOpen] = useState(false)
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  const [items, setItems] = useState<PropertyEntry[]>(initialItems)
  const [total, setTotal] = useState(initialTotal)
  const [totalPages, setTotalPages] = useState(Math.max(1, Math.ceil(initialTotal / 6)))
  const [facets, setFacets] = useState<Facets>(initialFacets)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

      const fetchResults = useCallback(async () => {
        setLoading(true)
        setError(null)
        try {
          const params = new URLSearchParams()
          params.set('category', category)
          if (type) params.set('type', type)
          if (location) params.set('location', location)
          if (minPrice) params.set('minPrice', minPrice)
          if (maxPrice) params.set('maxPrice', maxPrice)
          if (minSize) params.set('minSize', minSize)
          if (beds) params.set('beds', beds)
          if (baths) params.set('baths', baths)
          if (furnishing) params.set('furnishing', furnishing)
          if (developer && category === 'Buy') params.set('developer', developer)
          if (sort) params.set('sort', sort)
          params.set('page', String(page))
          params.set('limit', '6')

            const res = await fetch(`/api/properties?${params.toString()}`)
            if (!res.ok) throw new Error('Failed to load properties')
            const data = await res.json()
            setItems(data.items)
            setTotal(data.total)
            setTotalPages(data.totalPages)
            if (data.facets) setFacets(data.facets)
          } catch {
            setError('Unable to update search results right now. Please try again.')
          } finally {
            setLoading(false)
          }
        }, [category, type, location, minPrice, maxPrice, minSize, beds, baths, furnishing, developer, sort, page])

useEffect(() => {
  const timer = setTimeout(() => {
    fetchResults()
  }, 100)
  return () => clearTimeout(timer)
}, [fetchResults])

const activeFilters = useMemo(() => {
  const chips: { key: string; label: string; clear: () => void }[] = []
  if (type) chips.push({ key: 'type', label: `Type: ${type}`, clear: () => setType('') })
  if (location) chips.push({ key: 'location', label: `Location: ${location}`, clear: () => setLocation('') })
  if (minPrice)
    chips.push({
      key: 'minPrice',
      label: `Min: AED ${Number(minPrice).toLocaleString()}`,
      clear: () => setMinPrice(''),
    })
  if (maxPrice)
    chips.push({
      key: 'maxPrice',
      label: `Max: AED ${Number(maxPrice).toLocaleString()}`,
      clear: () => setMaxPrice(''),
    })
  if (beds) chips.push({ key: 'beds', label: `${beds}+ Bedrooms`, clear: () => setBeds('') })
  if (baths) chips.push({ key: 'baths', label: `${baths}+ Bathrooms`, clear: () => setBaths('') })
  if (minSize) chips.push({ key: 'minSize', label: `${Number(minSize).toLocaleString()}+ sq ft`, clear: () => setMinSize('') })
  if (furnishing) chips.push({ key: 'furnishing', label: furnishing, clear: () => setFurnishing('') })
  if (developer) chips.push({ key: 'developer', label: `Developer: ${developer}`, clear: () => setDeveloper('') })
  return chips
}, [type, location, minPrice, maxPrice, minSize, beds, baths, furnishing, developer])

function clearAll() {
  setType('')
  setLocation('')
  setMinPrice('')
  setMaxPrice('')
  setMinSize('')
  setBeds('')
  setBaths('')
  setFurnishing('')
  setDeveloper('')
  setSort('featured')
  setPage(1)
}

const priceOptions = category === 'Buy' ? PRICE_PRESETS_BUY : PRICE_PRESETS_RENT

const selectClass =
  'w-full bg-transparent border-b border-[#171716]/20 py-2.5 text-[12px] text-[#171716] focus:border-[#C5A253] focus:outline-none'
const filterLabelClass =
  'block text-[9px] font-semibold tracking-[0.2em] uppercase text-[#77736B] mb-1.5'

return (
  <section className="py-12 md:py-16">
        {/* Primary Search Panel */}
        <div className="bg-white border border-[#171716]/10 p-6 md:p-8">
          <div className="flex items-center justify-between lg:hidden pb-4 mb-4 border-b border-[#171716]/10">
            <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#171716]">
              SEARCH {category.toUpperCase()}
            </span>
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((prev) => !prev)}
              className="inline-flex items-center gap-2 px-3.5 py-2 border border-[#171716]/20 text-[10px] font-semibold tracking-[0.18em] uppercase"
            >
              <SlidersHorizontal size={14} />
              {mobileFiltersOpen ? 'Hide' : 'Filters'}
            </button>
          </div>

            <div className={`${mobileFiltersOpen ? 'block' : 'hidden'} lg:block space-y-6`}>
              {/* 4 Essential Filters */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                <div className="lg:col-span-1">
                  <label htmlFor="filter-location" className={filterLabelClass}>
                    Location
                  </label>
                  <select
                    id="filter-location"
                    value={location}
                    onChange={(e) => {
                      setLocation(e.target.value)
                      setPage(1)
                    }}
                    className={selectClass}
                  >
                    <option value="">All Dubai Communities</option>
                    {facets.locations.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="filter-type" className={filterLabelClass}>
                    Property Type
                  </label>
                  <select
                    id="filter-type"
                    value={type}
                    onChange={(e) => {
                      setType(e.target.value)
                      setPage(1)
                    }}
                    className={selectClass}
                  >
                    <option value="">All Types</option>
                    {facets.types.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="filter-min-price" className={filterLabelClass}>
                    Min Price
                  </label>
                  <select
                    id="filter-min-price"
                    value={minPrice}
                    onChange={(e) => {
                      setMinPrice(e.target.value)
                      setPage(1)
                    }}
                    className={selectClass}
                  >
                    {priceOptions.map((opt) => (
                      <option key={`min-${opt.label}`} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="filter-max-price" className={filterLabelClass}>
                    Max Price
                  </label>
                  <select
                    id="filter-max-price"
                    value={maxPrice}
                    onChange={(e) => {
                      setMaxPrice(e.target.value)
                      setPage(1)
                    }}
                    className={selectClass}
                  >
                    {priceOptions.map((opt) => (
                      <option key={`max-${opt.label}`} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="filter-beds" className={filterLabelClass}>
                    Bedrooms
                  </label>
                  <select
                    id="filter-beds"
                    value={beds}
                    onChange={(e) => {
                      setBeds(e.target.value)
                      setPage(1)
                    }}
                    className={selectClass}
                  >
                    {BED_OPTIONS.map((opt) => (
                      <option key={`bed-${opt.label}`} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Advanced Filters Toggle */}
              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setAdvancedOpen((prev) => !prev)}
                  className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#77736B] hover:text-[#171716] cursor-pointer"
                >
                  <span>Advanced Filters</span>
                  <ChevronDown
                    size={14}
                    className={`text-[#C5A253] transition-transform ${advancedOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                {activeFilters.length > 0 && (
                  <button
                    type="button"
                    onClick={clearAll}
                    className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#C5A253] hover:text-[#171716] transition-colors cursor-pointer"
                  >
                    CLEAR ALL FILTERS
                  </button>
                )}
              </div>

              {advancedOpen && (
                <div className="pt-4 border-t border-[#171716]/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div>
                    <label htmlFor="filter-baths" className={filterLabelClass}>
                      Bathrooms
                    </label>
                    <select
                      id="filter-baths"
                      value={baths}
                      onChange={(e) => {
                        setBaths(e.target.value)
                        setPage(1)
                      }}
                      className={selectClass}
                    >
                      {BATH_OPTIONS.map((opt) => (
                        <option key={`bath-${opt.label}`} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="filter-size" className={filterLabelClass}>
                      Property Size
                    </label>
                    <select
                      id="filter-size"
                      value={minSize}
                      onChange={(e) => {
                        setMinSize(e.target.value)
                        setPage(1)
                      }}
                      className={selectClass}
                    >
                      {SIZE_OPTIONS.map((opt) => (
                        <option key={`size-${opt.label}`} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="filter-furnishing" className={filterLabelClass}>
                      Furnishing
                    </label>
                    <select
                      id="filter-furnishing"
                      value={furnishing}
                      onChange={(e) => {
                        setFurnishing(e.target.value)
                        setPage(1)
                      }}
                      className={selectClass}
                    >
                      <option value="">Any Furnishing</option>
                      <option value="Furnished">Furnished</option>
                      <option value="Unfurnished">Unfurnished</option>
                      <option value="Part-Furnished">Part-Furnished</option>
                    </select>
                  </div>

                  {category === 'Buy' && (
                    <div>
                      <label htmlFor="filter-developer" className={filterLabelClass}>
                        Developer
                      </label>
                      <select
                        id="filter-developer"
                        value={developer}
                        onChange={(e) => {
                          setDeveloper(e.target.value)
                          setPage(1)
                        }}
                        className={selectClass}
                      >
                        <option value="">All Developers</option>
                        {facets.developers.map((dev) => (
                          <option key={dev} value={dev}>
                            {dev}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Active Filter Chips */}
            {activeFilters.length > 0 && (
              <div className="mt-6 pt-5 border-t border-[#171716]/10 flex flex-wrap items-center gap-2.5">
                <span className="text-[9px] tracking-[0.2em] uppercase text-[#77736B] mr-2">ACTIVE:</span>
                {activeFilters.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    onClick={chip.clear}
                    className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#F4F0E8] border border-[#171716]/15 text-[10px] tracking-[0.12em] uppercase text-[#171716] hover:border-[#C5A253] cursor-pointer"
                  >
                    {chip.label}
                    <X size={12} className="text-[#C5A253]" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Results Toolbar */}
          <div className="mt-10 pb-5 border-b border-[#171716]/12 flex flex-wrap items-center justify-between gap-4">
            <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#171716]">
              {total} {total === 1 ? 'RESIDENCE' : 'RESIDENCES'} AVAILABLE
            </p>

            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <label htmlFor="sort-select" className="text-[9px] tracking-[0.2em] uppercase text-[#77736B]">
                  SORT:
                </label>
                <select
                  id="sort-select"
                  value={sort}
                  onChange={(e) => {
                    setSort(e.target.value)
                    setPage(1)
                  }}
                  className="bg-transparent text-[11px] font-semibold text-[#171716] border-b border-[#171716]/20 py-1 focus:outline-none focus:border-[#C5A253]"
                >
                  <option value="featured">Curated Order</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="beds-desc">Bedrooms: Most to Fewest</option>
                </select>
              </div>

              <div className="inline-flex border border-[#171716]/15">
                <button
                  type="button"
                  onClick={() => setView('grid')}
                  aria-label="Grid view"
                  className={`p-2 cursor-pointer ${view === 'grid' ? 'bg-[#171716] text-[#F4F0E8]' : 'text-[#77736B]'
                    }`}
                >
                  <LayoutGrid size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => setView('list')}
                  aria-label="List view"
                  className={`p-2 cursor-pointer ${view === 'list' ? 'bg-[#171716] text-[#F4F0E8]' : 'text-[#77736B]'
                    }`}
                >
                  <List size={15} />
                </button>
              </div>
            </div>
          </div>

          {loading ? (
            <UcLoadingState label="FILTERING PORTFOLIO" />
          ) : error ? (
            <div className="py-16 text-center space-y-4">
              <p className="text-[14px] text-[#77736B]">{error}</p>
              <button
                type="button"
                onClick={() => fetchResults()}
                className="px-6 py-3 bg-[#171716] text-[#F4F0E8] text-[10px] font-semibold tracking-[0.2em] uppercase cursor-pointer"
              >
                RETRY SEARCH
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-20 text-center space-y-4">
              <h3 className="font-serif text-3xl text-[#171716]">No matching residences found.</h3>
              <p className="text-[14px] text-[#77736B] max-w-md mx-auto">
                Broaden your search criteria or contact our private advisory desk for discreet off-market
                availability.
              </p>
              <button
                type="button"
                onClick={clearAll}
                className="mt-2 px-6 py-3.5 border border-[#171716] text-[10px] font-semibold tracking-[0.2em] uppercase hover:bg-[#171716] hover:text-[#F4F0E8] transition-colors cursor-pointer"
              >
                RESET ALL FILTERS
              </button>
            </div>
          ) : view === 'grid' ? (
            <div className="pt-10 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16">
              {items.map((property, index) => (
                <PropertyCard key={property.slug} property={property} index={index} layout="grid" />
              ))}
            </div>
          ) : (
            <div className="divide-y divide-[#171716]/10">
              {items.map((property, index) => (
                <PropertyCard key={property.slug} property={property} index={index} layout="list" />
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <div className="mt-16 pt-8 border-t border-[#171716]/12 flex items-center justify-between">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="px-5 py-2.5 border border-[#171716]/20 text-[10px] font-semibold tracking-[0.2em] uppercase disabled:opacity-35 cursor-pointer"
              >
                PREVIOUS
              </button>
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#77736B]">
                PAGE {page} OF {totalPages}
              </span>
              <button
                type="button"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="px-5 py-2.5 border border-[#171716]/20 text-[10px] font-semibold tracking-[0.2em] uppercase disabled:opacity-35 cursor-pointer"
              >
                NEXT
              </button>
            </div>
          )}
        </section>
        )
}
