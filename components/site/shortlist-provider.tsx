'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import { Bookmark } from 'lucide-react'

interface ShortlistContextValue {
  slugs: string[]
  isShortlisted: (slug: string) => boolean
  toggleShortlist: (slug: string) => void
  removeShortlist: (slug: string) => void
  clearShortlist: () => void
}

const STORAGE_KEY = 'ucp_shortlist_v1'

const ShortlistContext = createContext<ShortlistContextValue>({
  slugs: [],
  isShortlisted: () => false,
  toggleShortlist: () => {},
  removeShortlist: () => {},
  clearShortlist: () => {},
})

export function ShortlistProvider({ children }: { children: React.ReactNode }) {
  const [slugs, setSlugs] = useState<string[]>([])
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        if (Array.isArray(parsed)) setSlugs(parsed.filter((s) => typeof s === 'string'))
      }
    } catch {
      // ignore storage errors
    } finally {
      setHydrated(true)
    }
  }, [])

  useEffect(() => {
    if (!hydrated) return
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(slugs))
    } catch {
      // ignore storage errors
    }
  }, [slugs, hydrated])

  const isShortlisted = (slug: string) => slugs.includes(slug)

  const toggleShortlist = (slug: string) => {
    setSlugs((prev) => (prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]))
  }

  const removeShortlist = (slug: string) => {
    setSlugs((prev) => prev.filter((s) => s !== slug))
  }

  const clearShortlist = () => setSlugs([])

  return (
    <ShortlistContext.Provider
      value={{ slugs, isShortlisted, toggleShortlist, removeShortlist, clearShortlist }}
    >
      {children}
    </ShortlistContext.Provider>
  )
}

export function useShortlist() {
  return useContext(ShortlistContext)
}

export function ShortlistButton({
  slug,
  className = '',
  showLabel = false,
}: {
  slug: string
  className?: string
  showLabel?: boolean
}) {
  const { isShortlisted, toggleShortlist } = useShortlist()
  const active = isShortlisted(slug)

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        toggleShortlist(slug)
      }}
      aria-label={active ? 'Remove from shortlist' : 'Save to shortlist'}
      aria-pressed={active}
      className={`inline-flex items-center gap-2 transition-colors cursor-pointer ${className}`}
    >
      <Bookmark
        size={15}
        className={active ? 'fill-[#C5A253] text-[#C5A253]' : 'text-current'}
      />
      {showLabel && (
        <span className="text-[10px] font-semibold tracking-[0.18em] uppercase">
          {active ? 'SHORTLISTED' : 'SHORTLIST'}
        </span>
      )}
    </button>
  )
}
