import React from 'react'
import { getWhatsAppUrl } from '@/lib/site-data'

export function WhatsAppFloat() {
  const href = getWhatsAppUrl(
    'Hello Urban Class Properties, I would like to know more about your properties.'
  )

  return (
    <div className="fixed bottom-5 right-5 md:bottom-7 md:right-7 z-40 group flex items-center gap-3">
      <span
        role="tooltip"
        className="pointer-events-none hidden md:inline-block px-3.5 py-2 bg-[#111111] text-white border border-white/15 text-[10px] font-semibold tracking-[0.16em] uppercase whitespace-nowrap opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 group-focus-within:opacity-100 group-focus-within:translate-x-0 transition-all duration-300 shadow-lg"
      >
        Chat with us
      </span>

      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Urban Class Properties on WhatsApp"
        className="w-13 h-13 md:w-14 md:h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-[0_8px_24px_rgba(0,0,0,0.28)] ring-2 ring-white/90 hover:scale-105 active:scale-95 transition-transform duration-300"
      >
        <svg
          viewBox="0 0 32 32"
          fill="currentColor"
          className="w-7 h-7"
          aria-hidden="true"
        >
          <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16.004c0 2.353.615 4.65 1.784 6.676L2.556 29.6l7.08-1.857a13.28 13.28 0 0 0 6.368 1.622h.005c7.363 0 13.337-5.973 13.337-13.336 0-3.562-1.387-6.912-3.905-9.43a13.25 13.25 0 0 0-9.437-3.932Zm7.777 18.967c-.327.92-1.91 1.76-2.648 1.87-.68.102-1.54.145-2.487-.156-.573-.182-1.31-.425-2.256-.833-3.97-1.714-6.562-5.71-6.76-5.974-.198-.263-1.612-2.144-1.612-4.09 0-1.946 1.02-2.902 1.383-3.298.363-.396.792-.495 1.056-.495.264 0 .528.003.759.014.244.012.57-.093.892.68.327.792 1.122 2.737 1.221 2.935.099.198.165.429.033.693-.132.264-.198.429-.396.66-.198.231-.417.516-.594.693-.198.198-.404.413-.173.809.231.396 1.026 1.693 2.203 2.742 1.514 1.35 2.79 1.768 3.186 1.966.396.198.627.165.858-.099.231-.264.99-1.155 1.254-1.551.264-.396.528-.33.891-.198.363.132 2.31 1.09 2.706 1.288.396.198.66.297.759.462.099.165.099.957-.228 1.877Z" />
        </svg>
      </a>
    </div>
  )
}
