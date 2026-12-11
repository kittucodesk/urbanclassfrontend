import React from 'react'
import Image from 'next/image'

export function UcMonogram({
  className = 'w-10 h-10',
  strokeColor = '#C5A253',
  textColor = 'currentColor',
}: {
  className?: string
  strokeColor?: string
  textColor?: string
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="60" height="60" stroke={strokeColor} strokeWidth="1" strokeOpacity="0.6" />
      <path
        d="M17 18V36C17 42.0751 21.4772 47 27 47C32.5228 47 37 42.0751 37 36V18"
        stroke={textColor}
        strokeWidth="1.6"
        strokeLinecap="square"
      />
      <path
        d="M48 23.5C46.1 20.1 42.6 18 38.6 18C32.5 18 27.6 23.4 27.6 32C27.6 40.6 32.5 46 38.6 46C42.8 46 46.3 43.7 48.2 40.1"
        stroke={strokeColor}
        strokeWidth="1.6"
        strokeLinecap="square"
      />
    </svg>
  )
}

export function UcWordmark({
  dark = false,
  size = 'md',
}: {
  dark?: boolean
  size?: 'sm' | 'md' | 'lg'
}) {
  const dimensions =
    size === 'lg'
      ? 'w-24 h-24'
      : size === 'sm'
      ? 'w-14 h-14'
      : 'w-16 h-16 md:w-[68px] md:h-[68px]'

  return (
    <span
      className={`inline-flex items-center justify-center overflow-hidden transition-opacity duration-300 hover:opacity-90 ${
        dark
          ? 'bg-transparent'
          : 'bg-[#090A0B] p-1 border border-[#C5A253]/30'
      }`}
    >
      <Image
        src="/images/urban-class-logo.jpg"
        alt="Urban Class Properties"
        width={96}
        height={96}
        priority
        className={`${dimensions} object-contain ${dark ? 'mix-blend-lighten' : ''}`}
      />
    </span>
  )
}

export function UcLoadingState({ label = 'CURATING RESIDENCES' }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-5">
      <div className="animate-monogram-pulse bg-[#090A0B] p-2 border border-[#C5A253]/30">
        <Image
          src="/images/urban-class-logo.jpg"
          alt="Urban Class Properties"
          width={64}
          height={64}
          className="w-14 h-14 object-contain"
        />
      </div>
      <p className="text-[10px] tracking-[0.28em] uppercase text-[#77736B] font-semibold">{label}</p>
    </div>
  )
}
