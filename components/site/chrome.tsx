'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, Bookmark, ChevronDown, Menu, MessageCircle, Search, X } from 'lucide-react'
import { BRAND, getWhatsAppUrl } from '@/lib/site-data'
import { GlobalSearchModal } from '@/components/site/global-search-modal'
import { useShortlist } from '@/components/site/shortlist-provider'
import { UcWordmark } from '@/components/site/uc-monogram'

interface MegaMenuData {
  key: string
  label: string
  href: string
  eyebrow: string
  headline: string
  image: string
  links: { label: string; href: string; sub?: string }[]
}

const MEGA_MENUS: MegaMenuData[] = [
  {
    key: 'buy',
    label: 'Buy',
    href: '/buy',
    eyebrow: 'ACQUISITIONS',
    headline: 'Architectural residences for private ownership.',
    image: '/editorial-dubai.png',
    links: [
      { label: 'All Residential Properties', href: '/buy', sub: 'Full sales portfolio' },
      { label: 'Villas', href: '/buy?type=Villa', sub: 'Waterfront & golf-front estates' },
      { label: 'Penthouses', href: '/buy?type=Penthouse', sub: 'Full-floor sky residences' },
      { label: 'Apartments', href: '/buy?type=Apartment', sub: 'Harbourfront & city sanctuaries' },
      { label: 'Townhouses', href: '/buy?type=Townhouse', sub: 'Parkside family residences' },
    ],
  },
  {
    key: 'rent',
    label: 'Rent',
    href: '/rent',
    eyebrow: 'PRIVATE LEASING',
    headline: 'Turnkey villas and residences for annual lease.',
    image: '/editorial-interior.png',
    links: [
      { label: 'Luxury Rentals', href: '/rent', sub: 'All available leases' },
      { label: 'Villas for Rent', href: '/rent?type=Villa', sub: 'District One & Dubai Hills' },
      { label: 'Penthouses for Rent', href: '/rent?type=Penthouse', sub: 'Downtown & coastal views' },
      { label: 'Apartments for Rent', href: '/rent?type=Apartment', sub: 'Creek Harbour & Marina' },
    ],
  },
  {
    key: 'off-plan',
    label: 'Off-Plan',
    href: '/off-plan',
    eyebrow: 'FUTURE ADDRESSES',
    headline: 'Selected developments across Dubai’s growth corridors.',
    image: '/editorial-residence.png',
    links: [
      { label: 'All Off-Plan Projects', href: '/off-plan', sub: 'Complete curated allocation' },
      { label: 'New Launches', href: '/off-plan?status=new-launches', sub: 'Upcoming waterfront releases' },
      { label: 'Featured Developments', href: '/off-plan?status=featured', sub: 'Signature architectural releases' },
      { label: 'Projects by Developer', href: '/off-plan#developers', sub: 'Emaar, Omniyat & Meraas' },
    ],
  },
  {
    key: 'communities',
    label: 'Communities',
    href: '/communities',
    eyebrow: 'DESTINATIONS OF DISTINCTION',
    headline: 'Explore Dubai’s most established residential enclaves.',
    image: '/images/jumeirah-bay-island.jpg',
    links: [
      { label: 'All Dubai Communities', href: '/communities', sub: 'Complete area directory' },
      { label: 'Palm Jumeirah', href: '/communities/palm-jumeirah', sub: 'Private beachfront island' },
      { label: 'Jumeirah Bay Island', href: '/communities/jumeirah-bay-island', sub: 'Ultra-low-density enclave' },
      { label: 'Dubai Hills Estate', href: '/communities/dubai-hills-estate', sub: 'Championship golf sanctuary' },
      { label: 'Downtown Dubai', href: '/communities/downtown-dubai', sub: 'Cultural & skyline core' },
    ],
  },
  {
    key: 'about',
    label: 'About Us',
    href: '/about',
    eyebrow: 'URBAN CLASS ADVISORY',
    headline: 'Private wealth standards for Dubai real estate.',
    image: '/images/advisory-lounge.jpg',
    links: [
      { label: 'About Urban Class', href: '/about', sub: 'Philosophy & perspective' },
      { label: 'Our Team', href: '/team', sub: 'Senior advisory specialists' },
      { label: 'Why Choose Us', href: '/about#approach', sub: 'Our four-pillar approach' },
      { label: 'Contact Us', href: '/contact', sub: 'DIFC private office' },
    ],
  },
]

export function Header({ dark = false }: { dark?: boolean }) {
  const pathname = usePathname()
  const { slugs } = useShortlist()
  const [scrolled, setScrolled] = useState(false)
  const [activeMega, setActiveMega] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null)
  const [searchOpen, setSearchOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setActiveMega(null)
    setMobileOpen(false)
  }, [pathname])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveMega(null)
        setMobileOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const currentMega = MEGA_MENUS.find((m) => m.key === activeMega)

  const headerSurface = dark
    ? scrolled || activeMega
      ? 'bg-[#111111]/95 backdrop-blur-md border-white/12 text-white'
      : 'bg-transparent border-white/12 text-white'
    : 'bg-[#F4F0E8]/95 backdrop-blur-md border-[#111111]/12 text-[#111111]'

  return (
    <>
      <header
        onMouseLeave={() => setActiveMega(null)}
        className={`${dark ? 'fixed top-0 left-0 right-0' : 'sticky top-0'
          } z-40 w-full border-b transition-colors duration-300 ${headerSurface}`}
      >
        <div className="max-w-[1600px] mx-auto px-6 md:px-[6%] h-20 flex items-center justify-between gap-4">
          <Link href="/" aria-label="Urban Class Properties home" className="shrink-0">
            <UcWordmark dark={dark} size="sm" />
          </Link>

          <nav
            className="hidden xl:flex items-center gap-6 text-[11px] font-medium tracking-[0.12em] uppercase"
            aria-label="Main navigation"
          >
            <Link
              href="/"
              data-active={pathname === '/'}
              onMouseEnter={() => setActiveMega(null)}
              className="nav-link-editorial transition-colors hover:text-[#C5A253]"
            >
              Home
            </Link>

            {MEGA_MENUS.map((menu) => {
              const isActive = pathname === menu.href || pathname.startsWith(`${menu.href}/`)
              return (
                <div
                  key={menu.key}
                  onMouseEnter={() => setActiveMega(menu.key)}
                  className="relative py-3"
                >
                  <Link
                    href={menu.href}
                    data-active={isActive || activeMega === menu.key}
                    onFocus={() => setActiveMega(menu.key)}
                    className="nav-link-editorial inline-flex items-center gap-1 transition-colors hover:text-[#C5A253]"
                  >
                    {menu.label}
                  </Link>
                </div>
              )
            })}

            <Link
              href="/insights"
              data-active={pathname === '/insights' || pathname.startsWith('/insights/')}
              onMouseEnter={() => setActiveMega(null)}
              className="nav-link-editorial transition-colors hover:text-[#C5A253]"
            >
              Insights
            </Link>
            <Link
              href="/contact"
              data-active={pathname === '/contact'}
              onMouseEnter={() => setActiveMega(null)}
              className="nav-link-editorial transition-colors hover:text-[#C5A253]"
            >
              Contact
            </Link>
          </nav>

          <div
            onMouseEnter={() => setActiveMega(null)}
            className="hidden xl:flex items-center gap-4"
          >
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Open portfolio search"
              className="p-2.5 hover:text-[#C5A253] transition-colors cursor-pointer"
            >
              <Search size={17} />
            </button>

            <Link
              href="/shortlist"
              aria-label={`View shortlist (${slugs.length} saved)`}
              className="relative p-2.5 hover:text-[#C5A253] transition-colors"
            >
              <Bookmark size={17} />
              {slugs.length > 0 && (
                <span className="absolute top-1 right-0.5 min-w-[16px] h-4 px-1 bg-[#C5A253] text-[#090A0B] text-[9px] font-bold flex items-center justify-center rounded-full">
                  {slugs.length}
                </span>
              )}
            </Link>

            <Link
              href="/contact"
              className={`inline-flex items-center gap-3 h-[42px] px-5 border text-[10px] font-semibold tracking-[0.2em] uppercase transition-colors ${dark
                ? 'border-[#C5A253]/70 text-white hover:bg-[#C5A253] hover:text-[#111111]'
                : 'bg-[#111111] border-[#111111] text-white hover:bg-[#C5A253] hover:border-[#C5A253] hover:text-[#111111]'
                }`}
            >
              Enquire Now
              <ArrowUpRight size={14} />
            </Link>
          </div>

          <div className="xl:hidden flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Open search"
              className="p-2 text-current"
            >
              <Search size={20} />
            </button>
            <Link href="/shortlist" aria-label="Shortlist" className="relative p-2 text-current">
              <Bookmark size={20} />
              {slugs.length > 0 && (
                <span className="absolute top-1 right-0.5 w-3.5 h-3.5 bg-[#C5A253] text-[#090A0B] text-[8px] font-bold flex items-center justify-center rounded-full">
                  {slugs.length}
                </span>
              )}
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="p-2 text-current"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div >

        {/* Desktop Editorial Mega Menu */}
        {
          currentMega && (
            <div
              className={`hidden xl:block border-t shadow-2xl ${dark
                ? 'bg-[#090A0B] text-[#F4F0E8] border-[#E6D7B2]/15'
                : 'bg-[#F4F0E8] text-[#171716] border-[#171716]/12'
                }`}
            >
              <div className="max-w-[1600px] mx-auto px-[6%] py-10 grid grid-cols-12 gap-10 items-center">
                <div className="col-span-4 space-y-4">
                  <p className="text-[9px] tracking-[0.26em] uppercase text-[#C5A253] font-semibold">
                    {currentMega.eyebrow}
                  </p>
                  <p className="font-serif text-3xl leading-snug">{currentMega.headline}</p>
                  <Link
                    href={currentMega.href}
                    onClick={() => setActiveMega(null)}
                    className="inline-flex items-center gap-3 pt-2 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#C5A253] hover:underline underline-offset-4"
                  >
                    EXPLORE {currentMega.label.toUpperCase()} <ArrowUpRight size={14} />
                  </Link>
                </div>

                <div className="col-span-4 border-l border-[#C5A253]/20 pl-8 space-y-3">
                  {currentMega.links.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setActiveMega(null)}
                      className="group flex items-center justify-between py-1.5 border-b border-transparent hover:border-[#C5A253]/40 transition-colors"
                    >
                      <div>
                        <span className="block text-[13px] font-medium group-hover:text-[#C5A253] transition-colors">
                          {item.label}
                        </span>
                        {item.sub && (
                          <span className="block text-[11px] text-[#77736B]">{item.sub}</span>
                        )}
                      </div>
                      <ArrowUpRight size={14} className="text-[#C5A253] opacity-60 group-hover:opacity-100" />
                    </Link>
                  ))}
                </div>

                <div className="col-span-4">
                  <Link
                    href={currentMega.href}
                    onClick={() => setActiveMega(null)}
                    className="editorial-image-wrap relative block h-52 bg-[#090A0B]"
                  >
                    <Image
                      src={currentMega.image}
                      alt={currentMega.label}
                      fill
                      sizes="33vw"
                      className="object-cover"
                    />
                  </Link>
                </div>
              </div>
            </div>
          )
        }
      </header >

      {/* Full-Screen Mobile Drawer */}
      {
        mobileOpen && (
          <div className="xl:hidden fixed inset-0 z-50 bg-[#090A0B] text-[#F4F0E8] px-6 py-7 flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-[#E6D7B2]/15">
                <Link href="/" onClick={() => setMobileOpen(false)}>
                  <UcWordmark dark size="sm" />
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="p-2 text-[#F4F0E8]"
                >
                  <X size={24} />
                </button>
              </div>

              <nav className="mt-6 flex flex-col divide-y divide-[#E6D7B2]/12" aria-label="Mobile navigation">
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="py-4 font-serif text-2xl flex items-center justify-between"
                >
                  <span>Home</span>
                  <ArrowUpRight size={16} className="text-[#C5A253]" />
                </Link>

                {MEGA_MENUS.map((menu) => {
                  const expanded = mobileExpanded === menu.key
                  return (
                    <div key={menu.key} className="py-3">
                      <button
                        type="button"
                        onClick={() => setMobileExpanded(expanded ? null : menu.key)}
                        className="w-full py-1.5 font-serif text-2xl flex items-center justify-between text-left"
                      >
                        <span>{menu.label}</span>
                        <ChevronDown
                          size={18}
                          className={`text-[#C5A253] transition-transform ${expanded ? 'rotate-180' : ''}`}
                        />
                      </button>
                      {expanded && (
                        <div className="pt-2 pb-3 pl-4 space-y-2.5 border-l border-[#C5A253]/30 mt-2">
                          {menu.links.map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              onClick={() => setMobileOpen(false)}
                              className="block text-[13px] text-[#E6D7B2]/80 hover:text-[#C5A253]"
                            >
                              {item.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  )
                })}

                <Link
                  href="/insights"
                  onClick={() => setMobileOpen(false)}
                  className="py-4 font-serif text-2xl flex items-center justify-between hover:text-[#C5A253] transition-colors"
                >
                  <span>Insights</span>
                  <ArrowUpRight size={16} className="text-[#C5A253]" />
                </Link>
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="py-4 font-serif text-2xl flex items-center justify-between hover:text-[#C5A253] transition-colors"
                >
                  <span>Contact</span>
                  <ArrowUpRight size={16} className="text-[#C5A253]" />
                </Link>
              </nav>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-3 px-6 py-4 bg-[#C5A253] text-[#090A0B] text-[10px] font-semibold tracking-[0.2em] uppercase"
                >
                  ENQUIRE NOW <ArrowUpRight size={15} />
                </Link>
                <a
                  href={getWhatsAppUrl('Hello Urban Class Properties, I would like to speak with an advisor.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 px-6 py-4 border border-[#E6D7B2]/30 text-[#F4F0E8] text-[10px] font-semibold tracking-[0.2em] uppercase"
                >
                  <MessageCircle size={15} className="text-[#C5A253]" />
                  WHATSAPP
                </a>
              </div>
            </div>

            <div className="pt-8 mt-8 border-t border-[#E6D7B2]/15 text-[11px] text-[#77736B] space-y-1.5">
              <p className="text-[#C5A253] tracking-[0.2em] uppercase text-[9px]">{BRAND.tagline}</p>
              <p>{BRAND.address}</p>
              <p>
                {BRAND.phone} · {BRAND.email}
              </p>
            </div>
          </div>
        )
      }

      <GlobalSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  )
}

export function Footer() {
  return (
    <footer className="bg-[#111111] text-[#F4F0E8] border-t border-white/10">
      <div className="max-w-[1600px] mx-auto px-6 md:px-[6%] pt-14 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-12 border-b border-white/10">
          {/* Column 1 - Brand */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" aria-label="Urban Class Properties home">
              <UcWordmark dark size="md" />
            </Link>
            <p className="text-[12px] tracking-[0.18em] uppercase text-[#C5A253] font-medium">
              Exceptional Living. Extraordinary Addresses.
            </p>
            <p className="text-[13px] text-[#77736B] leading-relaxed max-w-xs">
              An independent Dubai real estate advisory dedicated to distinguished residences and
              private client representation.
            </p>
            <div className="pt-2 flex items-center gap-4 text-[10px] tracking-[0.18em] uppercase text-[#C5A253]">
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
              <span className="text-[#77736B]">·</span>
              <a
                href={getWhatsAppUrl('Hello Urban Class Properties.')}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F4F0E8] transition-colors"
              >
                WhatsApp
              </a>
            </div>
          </div>

          {/* Column 2 - Explore */}
          <div className="lg:col-span-2">
            <p className="text-[10px] font-semibold tracking-[0.24em] uppercase text-[#C5A253] mb-5">
              EXPLORE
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
              <li>
                <Link href="/shortlist" className="hover:text-[#C5A253] transition-colors">
                  Shortlisted Homes
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3 - Company */}
          <div className="lg:col-span-2">
            <p className="text-[10px] font-semibold tracking-[0.24em] uppercase text-[#C5A253] mb-5">
              COMPANY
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
                  Insights
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#C5A253] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4 - Information */}
          <div className="lg:col-span-2">
            <p className="text-[10px] font-semibold tracking-[0.24em] uppercase text-[#C5A253] mb-5">
              INFORMATION
            </p>
            <ul className="space-y-3 text-[13px] text-[#E6D7B2]/80">
              <li>
                <Link href="/privacy-policy" className="hover:text-[#C5A253] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#C5A253] transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link href="/cookie-policy" className="hover:text-[#C5A253] transition-colors">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="hover:text-[#C5A253] transition-colors">
                  Website Disclaimer
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5 - Contact */}
          <div className="lg:col-span-2">
            <p className="text-[10px] font-semibold tracking-[0.24em] uppercase text-[#C5A253] mb-5">
              CONTACT
            </p>
            <div className="space-y-3 text-[13px] text-[#E6D7B2]/80">
              <p>
                <a href={`tel:${BRAND.phone.replace(/\s+/g, '')}`} className="hover:text-[#C5A253]">
                  {BRAND.phone}
                </a>
              </p>
              <p>
                <a href={`mailto:${BRAND.email}`} className="hover:text-[#C5A253] break-all">
                  {BRAND.email}
                </a>
              </p>
              <p>
                <a
                  href={getWhatsAppUrl('Hello Urban Class Properties.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C5A253]"
                >
                  WhatsApp Advisory
                </a>
              </p>
              <p className="text-[12px] text-[#77736B] leading-relaxed">{BRAND.address}</p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-[11px] text-[#77736B]">
          <p className="text-[10px] tracking-[0.2em] uppercase text-[#C5A253] font-semibold">
            {BRAND.footerTagline}
          </p>
          <p>Copyright © {new Date().getFullYear()} Urban Class Properties. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#F4F0E8] text-[#111111]">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}
