export const BRAND = {
  name: 'Urban Class Properties',
  shortName: 'URBAN CLASS',
  tagline: 'Beyond Property. A Class Above.',
  footerTagline: 'URBAN CLASS PROPERTIES — A CLASS ABOVE THE ORDINARY.',
  creativeDirection: 'QUIET LUXURY. BOLD ARCHITECTURE. EXCEPTIONAL ADDRESSES.',
  location: 'Dubai, United Arab Emirates',
  address: 'Level 14, Gate Village Building 08, DIFC, Dubai, UAE',
  email: 'advisory@urbanclassproperties.ae',
  phone: '+971 4 550 8820',
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '971505508820',
  reraNote: 'RERA Registered Brokerage · ORN & Broker Registration available on official mandate documentation.',
}

export function getWhatsAppUrl(message: string) {
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export function parseNumericPrice(price: string, priceNumeric?: number): number {
  if (typeof priceNumeric === 'number' && !Number.isNaN(priceNumeric)) return priceNumeric
  const digits = price.replace(/[^0-9]/g, '')
  return digits ? Number(digits) : 0
}

export interface TeamMember {
  slug: string
  name: string
  role: string
  specialty: string
  languages: string[]
  bio: string
  image: string
  email: string
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    slug: 'tariq-al-mansoor',
    name: 'Tariq Al Mansoor',
    role: 'Managing Partner — Private Client Advisory',
    specialty: 'Waterfront Estates, Jumeirah Bay Island & Palm Jumeirah',
    languages: ['English', 'Arabic'],
    bio: 'Tariq advises family offices, principals, and international buyers on prime residential acquisitions across Dubai’s coastal and golf-front enclaves, with a focus on architectural integrity and long-term capital preservation.',
    image: '/images/advisory-lounge.jpg',
    email: 'tariq@urbanclassproperties.ae',
  },
  {
    slug: 'nadia-vance',
    name: 'Nadia Vance',
    role: 'Senior Private Advisor',
    specialty: 'Penthouses, Downtown Dubai & Off-Plan Allocations',
    languages: ['English', 'French'],
    bio: 'With a background in architectural design and European residential advisory, Nadia guides clients through off-plan due diligence, sky residence acquisitions, and bespoke interior-led searches.',
    image: '/editorial-interior.png',
    email: 'nadia@urbanclassproperties.ae',
  },
  {
    slug: 'layla-haddad',
    name: 'Layla Haddad',
    role: 'Head of Leasing & Relocation',
    specialty: 'Dubai Hills Estate, District One & Executive Residences',
    languages: ['English', 'Arabic', 'Spanish'],
    bio: 'Layla leads private leasing and executive relocation mandates, pairing incoming families and senior executives with turnkey villas and residences across Dubai’s most established communities.',
    image: '/images/villa-dubai-hills.jpg',
    email: 'layla@urbanclassproperties.ae',
  },
  {
    slug: 'daniel-keller',
    name: 'Daniel Keller',
    role: 'Director of Market Research & Portfolio Strategy',
    specialty: 'Market Intelligence, Yield Analysis & Developer Track Records',
    languages: ['English', 'German'],
    bio: 'Daniel oversees market research and asset-level benchmarking for Urban Class clients, translating DLD transaction patterns and masterplan timelines into clear, objective advisory briefs.',
    image: '/editorial-residence.png',
    email: 'daniel@urbanclassproperties.ae',
  },
]
