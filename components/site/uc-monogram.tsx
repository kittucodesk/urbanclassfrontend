import React from 'react'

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

export function UcWordmark({ dark = false }: { dark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-3.5 group">
      <UcMonogram
        className="w-9 h-9 transition-transform duration-500 group-hover:scale-[1.03]"
        strokeColor="#C5A253"
        textColor={dark ? '#F4F0E8' : '#090A0B'}
      />
      <span className="flex flex-col leading-none">
        <span
          className={`text-[11px] font-semibold tracking-[0.26em] uppercase ${
            dark ? 'text-[#F4F0E8]' : 'text-[#090A0B]'
          }`}
        >
          URBAN CLASS
        </span>
        <span className="text-[8px] font-medium tracking-[0.38em] uppercase text-[#C5A253] mt-1.5">
          PROPERTIES
        </span>
      </span>
    </span>
  )
}

export function UcLoadingState({ label = 'CURATING RESIDENCES' }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-5">
      <UcMonogram className="w-12 h-12 animate-monogram-pulse" strokeColor="#C5A253" textColor="#C5A253" />
      <p className="text-[10px] tracking-[0.28em] uppercase text-[#77736B] font-semibold">{label}</p>
    </div>
  )
}
