'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { X } from 'lucide-react'

const CONSENT_KEY = 'ucp_cookie_consent_v1'

interface ConsentState {
  essential: true
  analytics: boolean
  marketing: boolean
  updatedAt: string
}

export function CookieBanner() {
  const [visible, setVisible] = useState(false)
  const [managing, setManaging] = useState(false)
  const [analytics, setAnalytics] = useState(false)
  const [marketing, setMarketing] = useState(false)

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CONSENT_KEY)
      if (!saved) {
        setVisible(true)
      }
    } catch {
      setVisible(true)
    }
  }, [])

  function saveConsent(nextAnalytics: boolean, nextMarketing: boolean) {
    const payload: ConsentState = {
      essential: true,
      analytics: nextAnalytics,
      marketing: nextMarketing,
      updatedAt: new Date().toISOString(),
    }
    try {
      window.localStorage.setItem(CONSENT_KEY, JSON.stringify(payload))
    } catch {
      // ignore storage errors
    }
    setVisible(false)
    setManaging(false)
  }

  if (!visible) return null

  return (
    <div
      className="fixed bottom-4 left-4 right-4 md:left-8 md:right-auto md:max-w-xl z-50 bg-[#090A0B] text-[#F4F0E8] border border-[#C5A253]/35 p-6 shadow-2xl"
      role="dialog"
      aria-label="Cookie preferences"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[9px] tracking-[0.24em] uppercase text-[#C5A253] font-semibold mb-1.5">
            COOKIE PREFERENCES
          </p>
          <p className="text-[12px] text-[#E6D7B2]/85 leading-relaxed">
            We use essential cookies to support shortlist and enquiry functionality. Optional analytics and
            marketing cookies are only enabled with your consent. Read our{' '}
            <Link href="/cookie-policy" className="text-[#C5A253] underline underline-offset-4">
              Cookie Policy
            </Link>
            .
          </p>
        </div>
        <button
          type="button"
          onClick={() => saveConsent(false, false)}
          aria-label="Dismiss and reject non-essential cookies"
          className="text-[#77736B] hover:text-[#F4F0E8] cursor-pointer p-1"
        >
          <X size={16} />
        </button>
      </div>

      {managing && (
        <div className="mt-4 pt-4 border-t border-[#E6D7B2]/15 space-y-3 text-[12px]">
          <label className="flex items-center justify-between gap-3">
            <span className="text-[#F4F0E8]">Essential Cookies (Always Active)</span>
            <input type="checkbox" checked disabled className="accent-[#C5A253]" />
          </label>
          <label className="flex items-center justify-between gap-3 cursor-pointer">
            <span className="text-[#E6D7B2]/85">Analytics Cookies</span>
            <input
              type="checkbox"
              checked={analytics}
              onChange={(e) => setAnalytics(e.target.checked)}
              className="accent-[#C5A253]"
            />
          </label>
          <label className="flex items-center justify-between gap-3 cursor-pointer">
            <span className="text-[#E6D7B2]/85">Marketing Cookies</span>
            <input
              type="checkbox"
              checked={marketing}
              onChange={(e) => setMarketing(e.target.checked)}
              className="accent-[#C5A253]"
            />
          </label>
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => saveConsent(true, true)}
          className="px-4 py-2.5 bg-[#C5A253] text-[#090A0B] text-[9px] font-semibold tracking-[0.2em] uppercase hover:bg-[#D6B66A] transition-colors cursor-pointer"
        >
          ACCEPT ALL
        </button>
        <button
          type="button"
          onClick={() => saveConsent(false, false)}
          className="px-4 py-2.5 border border-[#E6D7B2]/30 text-[#F4F0E8] text-[9px] font-semibold tracking-[0.2em] uppercase hover:border-[#C5A253] transition-colors cursor-pointer"
        >
          REJECT NON-ESSENTIAL
        </button>
        {managing ? (
          <button
            type="button"
            onClick={() => saveConsent(analytics, marketing)}
            className="px-4 py-2.5 text-[9px] font-semibold tracking-[0.2em] uppercase text-[#C5A253] underline underline-offset-4 cursor-pointer"
          >
            SAVE PREFERENCES
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setManaging(true)}
            className="px-3 py-2.5 text-[9px] font-semibold tracking-[0.2em] uppercase text-[#E6D7B2]/75 hover:text-[#C5A253] cursor-pointer"
          >
            MANAGE PREFERENCES
          </button>
        )}
      </div>
    </div>
  )
}
