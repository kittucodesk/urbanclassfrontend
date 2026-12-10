import React from 'react'
import { MessageCircle } from 'lucide-react'
import { getWhatsAppUrl } from '@/lib/site-data'

export function WhatsAppFloat() {
  return (
    <a
      href={getWhatsAppUrl('Hello Urban Class Properties, I would like to speak with an advisor.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact Urban Class Properties on WhatsApp"
      className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2.5 px-4 py-3 bg-[#090A0B] text-[#F4F0E8] border border-[#C5A253]/60 shadow-xl hover:bg-[#C5A253] hover:text-[#090A0B] transition-colors"
    >
      <MessageCircle size={17} className="text-[#C5A253] group-hover:text-current" />
      <span className="hidden sm:inline text-[9px] font-semibold tracking-[0.2em] uppercase">
        WHATSAPP
      </span>
    </a>
  )
}
