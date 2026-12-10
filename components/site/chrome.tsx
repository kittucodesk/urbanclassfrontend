'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { BRAND, getWhatsAppUrl } from '@/lib/site-data'
import { UcWordmark } from '@/components/site/uc-monogram'

const NAV_LINKS = [
  { label: 'Buy', href: '/buy' },
  { label: 'Rent', href: '/rent' },
  { label: 'Off-Plan', href: '/off-plan' },
  { label: 'Communities', href: '/communities' },
  { label: 'Insights', href: '/insights' },
  { label: 'About', href: '/about' },
  { label: 'Team', href: '/team' },
]

export function Header({ dark = false }: { dark?: boolean }) {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header
      className={`relative z-30 w-full border-b transition-colors ${
        dark
          ? 'border-[#E6D7B2]/15 text-[#F4F0E8] bg-transparent'
          : 'border-[#090A0B]/12 text-[#090A0B] bg-[#F4F0E8]/95 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-[6%] h-22 md:h-24 flex items-center justify-between gap-6">
        <Link href="/" aria-label="Urban Class Properties home" className="shrink-0">
          <UcWordmark dark={dark} />
        </Link>

        <nav className="hidden lg:flex items-center gap-8 text-[11px] font-medium tracking-[0.14em] uppercase" aria-label="Main navigation">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href || pathname.startsWith(`${link.href}/`)
            return (
              <Link
                key={link.href}
                href={link.href}
                data-active={active}
                className="nav-link-editorial transition-colors hover:text-[#C5A253]"
              >
                {link.label}
              </Link>
            )
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <Link
            href="/contact"
            className={`inline-flex items-center gap-3 px-5 py-3 border text-[10px] font-semibold tracking-[0.2em] uppercase transition-colors ${
              dark
                ? 'border-[#C5A253]/70 text-[#F4F0E8] hover:bg-[#C5A253] hover:text-[#090A0B]'
                : 'border-[#090A0B] text-[#090A0B] hover:bg-[#090A0B] hover:text-[#F4F0E8]'
            }`}
          >
            PRIVATE ADVISORY
            <ArrowUpRight size={14} />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="lg:hidden p-2 text-current"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 top-22 z-50 bg-[#090A0B] text-[#F4F0E8] px-6 py-10 flex flex-col justify-between overflow-y-auto">
          <nav className="flex flex-col gap-6" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-serif text-3xl text-[#F4F0E8] hover:text-[#C5A253] transition-colors border-b border-[#E6D7B2]/12 pb-4 flex items-center justify-between"
              >
                <span>{link.label}</span>
                <ArrowUpRight size={18} className="text-[#C5A253]" />
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-4 inline-flex items-center justify-center gap-3 px-6 py-4 bg-[#C5A253] text-[#090A0B] text-[10px] font-semibold tracking-[0.22em] uppercase"
            >
              SPEAK WITH AN ADVISOR
              <ArrowUpRight size={15} />
            </Link>
          </nav>

          <div className="pt-10 border-t border-[#E6D7B2]/15 text-[11px] text-[#77736B] space-y-2">
            <p className="text-[#C5A253] tracking-[0.2em] uppercase text-[9px]">{BRAND.tagline}</p>
            <p>{BRAND.address}</p>
            <p>{BRAND.phone}</p>
          </div>
        </div>
      )}
    </header>
  )
}

export function Footer() {
  return (
    <footer className="bg-[#090A0B] text-[#F4F0E8] border-t border-[#E6D7B2]/15">
      <div className="max-w-[1600px] mx-auto px-6 md:px-[6%] pt-20 pb-12">
        {/* Top editorial band */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-[#E6D7B2]/15">
          <div className="lg:col-span-5 space-y-6">
            <Link href="/" aria-label="Urban Class Properties home">
              <UcWordmark dark />
            </Link>
            <p className="font-serif text-3xl md:text-4xl text-[#F4F0E8] leading-tight max-w-md pt-2">
              Beyond Property. <em className="text-[#E6D7B2]">A Class Above.</em>
            </p>
            <p className="text-[13px] text-[#77736B] leading-relaxed max-w-sm">
              An exclusive Dubai real estate advisory dedicated to architectural residences, waterfront estates,
              and private client representation.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-10">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.24em] uppercase text-[#C5A253] mb-5">
                PORTFOLIO
              </p>
              <ul className="space-y-3 text-[13px] text-[#E6D7B2]/80">
                <li>
                  <Link href="/buy" className="hover:text-[#C5A253] transition-colors">
                    Buy Properties
                  </Link>
                </li>
                <li>
                  <Link href="/rent" className="hover:text-[#C5A253] transition-colors">
                    Rent Properties
                  </Link>
                </li>
                <li>
                  <Link href="/off-plan" className="hover:text-[#C5A253] transition-colors">
                    Off-Plan Projects
                  </Link>
                </li>
                <li>
                  <Link href="/communities" className="hover:text-[#C5A253] transition-colors">
                    Communities
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-[10px] font-semibold tracking-[0.24em] uppercase text-[#C5A253] mb-5">
                ADVISORY
              </p>
              <ul className="space-y-3 text-[13px] text-[#E6D7B2]/80">
                <li>
                  <Link href="/about" className="hover:text-[#C5A253] transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/team" className="hover:text-[#C5A253] transition-colors">
                    Our Team
                  </Link>
                </li>
                <li>
                  <Link href="/insights" className="hover:text-[#C5A253] transition-colors">
                    Market Insights
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-[#C5A253] transition-colors">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="text-[10px] font-semibold tracking-[0.24em] uppercase text-[#C5A253] mb-5">
                PRIVATE DESK
              </p>
              <div className="space-y-3 text-[13px] text-[#E6D7B2]/80">
                <p>{BRAND.address}</p>
                <p>
                  <a href={`tel:${BRAND.phone.replace(/\s+/g, '')}`} className="hover:text-[#C5A253] transition-colors">
                    {BRAND.phone}
                  </a>
                </p>
                <p>
                  <a href={`mailto:${BRAND.email}`} className="hover:text-[#C5A253] transition-colors break-all">
                    {BRAND.email}
                  </a>
                </p>
                <div className="pt-2 flex items-center gap-4 text-[10px] tracking-[0.18em] uppercase text-[#C5A253]">
                  <a
                    href={getWhatsAppUrl('Hello Urban Class Properties, I would like to speak with an advisor.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#F4F0E8] transition-colors"
                  >
                    WhatsApp
                  </a>
                  <span className="text-[#77736B]">·</span>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#F4F0E8] transition-colors"
                  >
                    Instagram
                  </a>
                  <span className="text-[#77736B]">·</span>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#F4F0E8] transition-colors"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom regulatory & tagline */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-[11px] text-[#77736B]">
          <div className="space-y-1">
            <p className="text-[10px] tracking-[0.22em] uppercase text-[#C5A253] font-semibold">
              {BRAND.footerTagline}
            </p>
            <p>{BRAND.reraNote}</p>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-[#E6D7B2] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#E6D7B2] transition-colors">
              Terms &amp; Conditions
            </Link>
            <span>© {new Date().getFullYear()} Urban Class Properties</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#F4F0E8] text-[#090A0B]">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}
