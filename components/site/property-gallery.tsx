'use client'

import React, { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'

export function PropertyGallery({
  images,
  title,
}: {
  images: string[]
  title: string
}) {
  const uniqueImages = Array.from(new Set(images.filter(Boolean)))
  const [activeIndex, setActiveIndex] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const touchStartX = useRef<number | null>(null)

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % uniqueImages.length)
  }, [uniqueImages.length])

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + uniqueImages.length) % uniqueImages.length)
  }, [uniqueImages.length])

  useEffect(() => {
    if (!lightboxOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false)
      if (e.key === 'ArrowRight' && uniqueImages.length > 1) goNext()
      if (e.key === 'ArrowLeft' && uniqueImages.length > 1) goPrev()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [lightboxOpen, uniqueImages.length, goNext, goPrev])

  function handleTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0]?.clientX ?? null
  }

  function handleTouchEnd(e: React.TouchEvent) {
    if (touchStartX.current === null || uniqueImages.length <= 1) return
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current
    const delta = endX - touchStartX.current
    if (Math.abs(delta) > 45) {
      if (delta < 0) goNext()
      else goPrev()
    }
    touchStartX.current = null
  }

  if (!uniqueImages.length) return null

  const current = uniqueImages[activeIndex] || uniqueImages[0]

  return (
    <div className="space-y-4">
      <div
        className="relative w-full h-[360px] sm:h-[480px] lg:h-[600px] bg-[#090A0B] overflow-hidden group"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <Image
          src={current}
          alt={`${title} — view ${activeIndex + 1}`}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        {uniqueImages.length > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous image"
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#090A0B]/70 text-[#F4F0E8] flex items-center justify-center opacity-80 hover:opacity-100 transition-opacity cursor-pointer"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next image"
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#090A0B]/70 text-[#F4F0E8] flex items-center justify-center opacity-80 hover:opacity-100 transition-opacity cursor-pointer"
            >
              <ChevronRight size={18} />
            </button>
          </>
        )}

        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label="Open full-screen gallery"
          className="absolute bottom-5 right-5 inline-flex items-center gap-2.5 px-4 py-2.5 bg-[#090A0B]/85 text-[#F4F0E8] border border-[#E6D7B2]/25 text-[10px] font-semibold tracking-[0.2em] uppercase hover:bg-[#C5A253] hover:text-[#090A0B] transition-colors cursor-pointer"
        >
          <Expand size={14} />
          VIEW GALLERY ({uniqueImages.length})
        </button>
      </div>

      {uniqueImages.length > 1 && (
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
          {uniqueImages.map((src, idx) => (
            <button
              key={`${src}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`relative h-20 sm:h-24 overflow-hidden border transition-all cursor-pointer ${
                idx === activeIndex
                  ? 'border-[#C5A253] opacity-100'
                  : 'border-transparent opacity-65 hover:opacity-100'
              }`}
            >
              <Image src={src} alt={`${title} thumbnail ${idx + 1}`} fill sizes="16vw" className="object-cover" />
            </button>
          ))}
        </div>
      )}

      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#090A0B]/95 flex flex-col justify-between p-6 md:p-10"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} image gallery`}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="flex items-center justify-between text-[#F4F0E8]">
            <span className="text-[10px] tracking-[0.22em] uppercase text-[#C5A253]">
              {title} · {activeIndex + 1} / {uniqueImages.length}
            </span>
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close gallery"
              className="p-2 text-[#F4F0E8] hover:text-[#C5A253] cursor-pointer"
            >
              <X size={24} />
            </button>
          </div>

          <div className="relative flex-1 my-6">
            <Image
              src={current}
              alt={`${title} enlarged view ${activeIndex + 1}`}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>

          {uniqueImages.length > 1 && (
            <div className="flex items-center justify-center gap-6">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous image"
                className="p-3 border border-[#E6D7B2]/25 text-[#F4F0E8] hover:border-[#C5A253] cursor-pointer"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next image"
                className="p-3 border border-[#E6D7B2]/25 text-[#F4F0E8] hover:border-[#C5A253] cursor-pointer"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
