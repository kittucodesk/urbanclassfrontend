'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, Check, MessageCircle } from 'lucide-react'
import { getWhatsAppUrl } from '@/lib/site-data'

interface EnquiryFormProps {
  theme?: 'dark' | 'light'
  defaultInterest?: string
  defaultLocation?: string
  propertySlug?: string
  propertyTitle?: string
  compact?: boolean
}

const INTEREST_OPTIONS = [
  'Acquiring a Residence',
  'Leasing a Residence',
  'Off-Plan Allocation',
  'Request a Private Viewing',
  'Selling a Property',
  'Private Portfolio Advisory',
]

const COUNTRY_CODES = ['+971', '+44', '+1', '+966', '+41', '+33', '+65']

const LOCATION_OPTIONS = [
  'Palm Jumeirah',
  'Jumeirah Bay Island',
  'Dubai Hills Estate',
  'Emirates Hills',
  'Downtown Dubai',
  'Dubai Marina',
  'District One',
  'Dubai Creek Harbour',
  'Open to Advisory',
]

const BUDGET_OPTIONS = [
  'AED 3M – AED 8M',
  'AED 8M – AED 20M',
  'AED 20M – AED 50M',
  'AED 50M+',
  'Annual Lease (AED 250K+)',
]

export function EnquiryForm({
  theme = 'dark',
  defaultInterest = 'Acquiring a Residence',
  defaultLocation = '',
  propertySlug,
  propertyTitle,
  compact = false,
}: EnquiryFormProps) {
  const isDark = theme === 'dark'

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [countryCode, setCountryCode] = useState('+971')
  const [phone, setPhone] = useState('')
  const [interestedIn, setInterestedIn] = useState(defaultInterest)
  const [preferredLocation, setPreferredLocation] = useState(defaultLocation)
  const [budgetRange, setBudgetRange] = useState('')
  const [message, setMessage] = useState(
    propertyTitle ? `I would like to request further details and a private viewing for ${propertyTitle}.` : ''
  )
  const [consent, setConsent] = useState(true)
  const [website, setWebsite] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [referenceId, setReferenceId] = useState<string | null>(null)

  const labelClass = `block text-[10px] font-semibold tracking-[0.22em] uppercase mb-2.5 ${
    isDark ? 'text-[#C5A253]' : 'text-[#77736B]'
  }`

  const inputClass = `w-full bg-transparent border-b py-3 text-[13px] transition-colors focus:outline-none ${
    isDark
      ? 'border-[#E6D7B2]/20 text-[#F4F0E8] placeholder:text-[#77736B] focus:border-[#C5A253]'
      : 'border-[#171716]/20 text-[#171716] placeholder:text-[#77736B] focus:border-[#C5A253]'
  }`

  const selectOptionClass = isDark ? 'bg-[#090A0B] text-[#F4F0E8]' : 'bg-[#F4F0E8] text-[#171716]'

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setSubmitting(true)

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          email,
          phone: `${countryCode} ${phone}`.trim(),
          interestedIn,
          preferredLocation,
          budgetRange,
          message,
          propertySlug,
          propertyTitle,
          consent,
          website,
        }),
      })

      const data = await response.json()
      if (!response.ok) {
        const firstFieldError = data.fieldErrors
          ? (Object.values(data.fieldErrors).flat()[0] as string | undefined)
          : undefined
        setError(firstFieldError || data.error || 'Please check your details and try again.')
        return
      }

      setReferenceId(data.referenceId)
    } catch {
      setError('Unable to send your request right now. Please try WhatsApp or call our DIFC desk.')
    } finally {
      setSubmitting(false)
    }
  }

  const whatsappText = propertyTitle
    ? `Hello Urban Class Properties, I would like to enquire about ${propertyTitle}.`
    : 'Hello Urban Class Properties, I would like to arrange a private property consultation in Dubai.'

  if (referenceId) {
    return (
      <div
        className={`p-8 md:p-10 border ${
          isDark ? 'border-[#C5A253]/40 bg-[#121316]' : 'border-[#C5A253]/50 bg-white'
        }`}
      >
        <div className="w-10 h-10 border border-[#C5A253] flex items-center justify-center mb-6 text-[#C5A253]">
          <Check size={18} />
        </div>
        <p className="text-[10px] tracking-[0.24em] uppercase text-[#C5A253] font-semibold mb-3">
          ENQUIRY RECEIVED · {referenceId}
        </p>
        <h3 className={`font-serif text-3xl mb-4 ${isDark ? 'text-[#F4F0E8]' : 'text-[#171716]'}`}>
          Thank you, {fullName}.
        </h3>
        <p className={`text-[13px] leading-relaxed mb-8 ${isDark ? 'text-[#E6D7B2]/80' : 'text-[#77736B]'}`}>
          A senior advisor from Urban Class Properties will review your brief and respond personally.
        </p>
        <div className="flex flex-wrap gap-4">
          <a
            href={getWhatsAppUrl(whatsappText)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-6 py-3.5 border border-[#C5A253] text-[#C5A253] text-[10px] font-semibold tracking-[0.2em] uppercase hover:bg-[#C5A253] hover:text-[#090A0B] transition-colors"
          >
            <MessageCircle size={15} />
            MESSAGE ON WHATSAPP
          </a>
          <button
            type="button"
            onClick={() => {
              setReferenceId(null)
              setMessage('')
            }}
            className={`text-[10px] tracking-[0.2em] uppercase font-semibold underline underline-offset-4 ${
              isDark ? 'text-[#E6D7B2]' : 'text-[#171716]'
            }`}
          >
            Send another enquiry
          </button>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      {/* Honeypot spam protection */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        className="hidden"
        aria-hidden="true"
      />

      <div className={`grid grid-cols-1 ${compact ? '' : 'md:grid-cols-2'} gap-6`}>
        <div>
          <label htmlFor="uc-fullName" className={labelClass}>
            Full Name *
          </label>
          <input
            id="uc-fullName"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="uc-email" className={labelClass}>
            Email Address *
          </label>
          <input
            id="uc-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@domain.com"
            className={inputClass}
          />
        </div>
      </div>

      <div className={`grid grid-cols-1 ${compact ? '' : 'md:grid-cols-2'} gap-6`}>
        <div>
          <label htmlFor="uc-phone" className={labelClass}>
            Contact Number *
          </label>
          <div className="flex items-end gap-3">
            <select
              aria-label="Country code"
              value={countryCode}
              onChange={(e) => setCountryCode(e.target.value)}
              className={`w-24 shrink-0 bg-transparent border-b py-3 text-[13px] focus:outline-none ${
                isDark
                  ? 'border-[#E6D7B2]/20 text-[#F4F0E8] focus:border-[#C5A253]'
                  : 'border-[#171716]/20 text-[#171716] focus:border-[#C5A253]'
              }`}
            >
              {COUNTRY_CODES.map((code) => (
                <option key={code} value={code} className={selectOptionClass}>
                  {code}
                </option>
              ))}
            </select>
            <input
              id="uc-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="50 000 0000"
              className={inputClass}
            />
          </div>
        </div>
        <div>
          <label htmlFor="uc-interestedIn" className={labelClass}>
            Enquiry Type
          </label>
          <select
            id="uc-interestedIn"
            value={interestedIn}
            onChange={(e) => setInterestedIn(e.target.value)}
            className={inputClass}
          >
            {INTEREST_OPTIONS.map((option) => (
              <option key={option} value={option} className={selectOptionClass}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      {!compact && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="uc-location" className={labelClass}>
              Preferred Location
            </label>
            <select
              id="uc-location"
              value={preferredLocation}
              onChange={(e) => setPreferredLocation(e.target.value)}
              className={inputClass}
            >
              <option value="" className={selectOptionClass}>
                Select a Dubai community
              </option>
              {LOCATION_OPTIONS.map((loc) => (
                <option key={loc} value={loc} className={selectOptionClass}>
                  {loc}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="uc-budget" className={labelClass}>
              Budget Range
            </label>
            <select
              id="uc-budget"
              value={budgetRange}
              onChange={(e) => setBudgetRange(e.target.value)}
              className={inputClass}
            >
              <option value="" className={selectOptionClass}>
                Select budget guidance
              </option>
              {BUDGET_OPTIONS.map((b) => (
                <option key={b} value={b} className={selectOptionClass}>
                  {b}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      <div>
        <label htmlFor="uc-message" className={labelClass}>
          Message *
        </label>
        <textarea
          id="uc-message"
          rows={compact ? 3 : 4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share your preferred residence style, timeline, or private viewing request."
          className={inputClass}
        />
      </div>

      <label className="flex items-start gap-3 cursor-pointer text-[12px] leading-relaxed">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1 accent-[#C5A253]"
        />
        <span className={isDark ? 'text-[#E6D7B2]/75' : 'text-[#77736B]'}>
          I consent to Urban Class Properties processing my enquiry in accordance with the{' '}
          <Link href="/privacy-policy" className="text-[#C5A253] underline underline-offset-4">
            Privacy Policy
          </Link>
          .
        </span>
      </label>

      {error && (
        <p className="text-[12px] text-[#D6B66A] border-l-2 border-[#C5A253] pl-3 py-1" role="alert">
          {error}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <button
          type="submit"
          disabled={submitting}
          className={`inline-flex items-center gap-4 px-7 py-4 text-[10px] font-semibold tracking-[0.22em] uppercase transition-colors cursor-pointer disabled:opacity-60 ${
            isDark
              ? 'bg-[#C5A253] text-[#090A0B] hover:bg-[#D6B66A]'
              : 'bg-[#171716] text-[#F4F0E8] hover:bg-[#C5A253] hover:text-[#090A0B]'
          }`}
        >
          {submitting ? 'SENDING REQUEST...' : 'SUBMIT ENQUIRY'}
          <ArrowUpRight size={15} />
        </button>

        <a
          href={getWhatsAppUrl(whatsappText)}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-3 px-6 py-4 border text-[10px] font-semibold tracking-[0.2em] uppercase transition-colors ${
            isDark
              ? 'border-[#E6D7B2]/30 text-[#E6D7B2] hover:border-[#C5A253] hover:text-[#C5A253]'
              : 'border-[#171716]/25 text-[#171716] hover:border-[#C5A253]'
          }`}
        >
          <MessageCircle size={15} />
          WHATSAPP ADVISOR
        </a>
      </div>
    </form>
  )
}
