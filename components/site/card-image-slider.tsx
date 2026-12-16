'use client'

import React, { useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface CardImageSliderProps {
  images: string[]
  alt: string
  href: string
  sizes?: string
  className?: string
}

export function CardImageSlider({
  images,
  alt,
  href,
  sizes = '(max-width: 768px) 100vw, 48vw',
  className = 'w-full h-full',
}: CardImageSliderProps) {
  const slides = Array.from(new Set(images.filter(Boolean)))
  const [index, setIndex] = useState(0)
  const touchStartX = useRef<number | null>(null)

  if (!slides.length) return null

  const total = slides.length
  const current = slides[index] || slides[0]

  function prev(e?: React.MouseEvent) {
    if (e) {
      e.preventDefault()
      e.stopPropagation()
    }
    setIndex((curr) => (curr - 1 + total) % total)
  }

  function next(e?: React.MouseEvent) {
    if (e) {
      e.preventDefault()
      e.stopPropagation()
    }
    setIndex((curr) => (curr + 1) % total)
  }

  function handleTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0]?.clientX ?? null
  }

  function handleTouchEnd(e: React.TouchEvent) {
    if (touchStartX.current === null || total <= 1) return
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current
    const delta = endX - touchStartX.current
    if (Math.abs(delta) > 40) {
      if (delta < 0) next()
      else prev()
    }
    touchStartX.current = null
  }

  return (
    <div
      className={`group/slider relative overflow-hidden ${className}`}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <Link href={href} className="editorial-image-wrap relative block w-full h-full">
        <Image
          key={current}
          src={current}
          alt={`${alt}${total > 1 ? ` — image ${index + 1} of ${total}` : ''}`}
          fill
          sizes={sizes}
          className="object-cover"
        />
      </Link>

      {total > 1 && (
        <>
          <button
            type="button"
            onClick={prev}
            aria-label="Previous property image"
            className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 bg-[#090A0B]/75 text-white flex items-center justify-center opacity-85 md:opacity-0 md:group-hover/slider:opacity-100 hover:bg-[#C5A253] hover:text-[#111111] transition-all cursor-pointer"
          >
            <ChevronLeft size={15} />
          </button>

          <button
            type="button"
            onClick={next}
            aria-label="Next property image"
            className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 bg-[#090A0B]/75 text-white flex items-center justify-center opacity-85 md:opacity-0 md:group-hover/slider:opacity-100 hover:bg-[#C5A253] hover:text-[#111111] transition-all cursor-pointer"
          >
            <ChevronRight size={15} />
          </button>

          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 px-2.5 py-1 bg-[#090A0B]/60 backdrop-blur-xs">
            {slides.map((slide, i) => (
              <button
                key={`${slide}-${i}`}
                type="button"
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  setIndex(i)
                }}
                aria-label={`View image ${i + 1}`}
                aria-current={i === index}
                className={`h-1.5 transition-all cursor-pointer ${
                  i === index ? 'w-4 bg-[#C5A253]' : 'w-1.5 bg-white/60 hover:bg-white'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
