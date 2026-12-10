'use client'

import React, { useState } from 'react'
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

  if (!uniqueImages.length) return null

  const current = uniqueImages[activeIndex] || uniqueImages[0]

  return (
    <div className="space-y-4">
      <div className="relative w-full h-[380px] sm:h-[480px] lg:h-[620px] bg-[#090A0B] overflow-hidden group">
        <Image
          src={current}
          alt={`${title} — view ${activeIndex + 1}`}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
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
                onClick={() =>
                  setActiveIndex((prev) => (prev - 1 + uniqueImages.length) % uniqueImages.length)
                }
                aria-label="Previous image"
                className="p-3 border border-[#E6D7B2]/25 text-[#F4F0E8] hover:border-[#C5A253] cursor-pointer"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev + 1) % uniqueImages.length)}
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
