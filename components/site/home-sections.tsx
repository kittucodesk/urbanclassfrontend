import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Footer, Header } from '@/components/site/chrome'
import { EnquiryForm } from '@/components/site/enquiry-form'
import { HeroSearch } from '@/components/site/hero-search'
import { cms } from '@/lib/cms'
import { BRAND } from '@/lib/site-data'

type Property = Awaited<ReturnType<typeof cms.getEntries<'properties'>>>[number]
type Community = Awaited<ReturnType<typeof cms.getEntries<'communities'>>>[number]
type Project = Awaited<ReturnType<typeof cms.getEntries<'projects'>>>[number]
type JournalEntry = Awaited<ReturnType<typeof cms.getEntries<'journal'>>>[number]

export function HomeHero({
  locations,
  types,
}: {
  locations: string[]
  types: string[]
}) {
  return (
    <section
      className="relative min-h-[100svh] flex flex-col justify-between bg-[#090A0B] text-white overflow-hidden"
      aria-label="Urban Class Properties"
    >
      <div className="absolute inset-0">
        <Image
          src="/editorial-dubai.png"
          alt="Contemporary luxury villa residence in Dubai"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090A0B]/92 via-[#090A0B]/40 to-[#090A0B]/60" />
      </div>

      <Header dark />

      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-6 md:px-[6%] pt-32 pb-10 md:pt-36 md:pb-12 flex-1 flex flex-col justify-end gap-10">
        <div className="max-w-3xl space-y-5">
          <h1 className="font-serif text-[clamp(2.8rem,6vw,5.4rem)] leading-[0.98] tracking-[-0.02em] text-white">
            EXCEPTIONAL LIVING.
            <br />
            <span className="text-[#E8DFD0]">EXTRAORDINARY ADDRESSES.</span>
          </h1>
          <p className="max-w-lg text-[15px] leading-relaxed text-[#E8DFD0]/90">
            Discover a curated collection of exceptional residences across Dubai.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <Link
              href="/buy"
              className="inline-flex items-center gap-3 px-7 py-3.5 bg-[#C5A253] text-[#111111] text-[10px] font-semibold tracking-[0.2em] uppercase hover:bg-[#D6B66A] transition-colors"
            >
              EXPLORE PROPERTIES
              <ArrowUpRight size={15} />
            </Link>
            <Link
              href="#consultation"
              className="inline-flex items-center gap-3 px-7 py-3.5 border border-white/40 text-white text-[10px] font-semibold tracking-[0.2em] uppercase hover:border-[#C5A253] hover:text-[#C5A253] transition-colors"
            >
              SPEAK WITH AN ADVISOR
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>

        <HeroSearch locations={locations} types={types} />
      </div>
    </section>
  )
}

export function HomeFeaturedProperties({ properties }: { properties: Property[] }) {
  if (!properties.length) return null

  const featured = properties.find((p) => p.data.featured) || properties[0]
  const supporting = properties.filter((p) => p.slug !== featured.slug).slice(0, 2)

  return (
    <section className="bg-[#F4F0E8] text-[#111111] py-20 md:py-28">
      <div className="max-w-[1600px] mx-auto px-6 md:px-[6%]">
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#111111]/12">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.24em] uppercase text-[#C5A253] mb-2">
              FEATURED PORTFOLIO
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.05] text-[#111111]">
              DISCOVER EXCEPTIONAL RESIDENCES
            </h2>
          </div>
          <Link
            href="/buy"
            className="inline-flex items-center gap-2.5 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#111111] hover:text-[#C5A253] transition-colors"
          >
            VIEW ALL PROPERTIES <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* 1 Prominent Featured Property */}
          <article className="lg:col-span-7 bg-white border border-[#111111]/10">
            <Link
              href={`/property/${featured.slug}`}
              className="editorial-image-wrap relative block h-[340px] sm:h-[440px] lg:h-[500px] bg-[#111111]"
            >
              <Image
                src={featured.data.image}
                alt={featured.data.title}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
              <span className="absolute top-5 left-5 px-3.5 py-1.5 bg-[#111111] text-white text-[9px] tracking-[0.2em] uppercase font-semibold">
                {featured.data.category === 'Buy' ? 'For Sale' : 'For Rent'} · Featured
              </span>
            </Link>

            <div className="p-7 md:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-[10px] tracking-[0.2em] uppercase text-[#C5A253] font-semibold">
                  {featured.data.location}
                </p>
                <Link href={`/property/${featured.slug}`} className="block group">
                  <h3 className="font-serif text-3xl md:text-4xl text-[#111111] group-hover:text-[#C5A253] transition-colors">
                    {featured.data.title}
                  </h3>
                </Link>
                <p className="text-[12px] text-[#77736B] pt-1">
                  {featured.data.bedrooms} Bedrooms · {featured.data.bathrooms} Bathrooms ·{' '}
                  {featured.data.size}
                </p>
              </div>
              <div className="sm:text-right space-y-2">
                <p className="font-serif text-2xl md:text-3xl text-[#111111]">
                  {featured.data.price}
                </p>
                <Link
                  href={`/property/${featured.slug}`}
                  className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#111111] hover:text-[#C5A253]"
                >
                  VIEW RESIDENCE <ArrowUpRight size={13} />
                </Link>
              </div>
            </div>
          </article>

          {/* 2 Supporting Properties */}
          <div className="lg:col-span-5 space-y-8">
            {supporting.map((prop) => (
              <article
                key={prop.slug}
                className="bg-white border border-[#111111]/10 grid grid-cols-1 sm:grid-cols-12"
              >
                <Link
                  href={`/property/${prop.slug}`}
                  className="editorial-image-wrap relative block sm:col-span-5 h-[220px] sm:h-auto min-h-[220px] bg-[#111111]"
                >
                  <Image
                    src={prop.data.image}
                    alt={prop.data.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 22vw"
                    className="object-cover"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#111111] text-white text-[9px] tracking-[0.18em] uppercase font-semibold">
                    {prop.data.category === 'Buy' ? 'For Sale' : 'For Rent'}
                  </span>
                </Link>

                <div className="sm:col-span-7 p-6 flex flex-col justify-between gap-4">
                  <div className="space-y-1.5">
                    <p className="text-[9px] tracking-[0.2em] uppercase text-[#C5A253] font-semibold">
                      {prop.data.location}
                    </p>
                    <Link href={`/property/${prop.slug}`} className="block group">
                      <h3 className="font-serif text-2xl text-[#111111] group-hover:text-[#C5A253] transition-colors">
                        {prop.data.title}
                      </h3>
                    </Link>
                    <p className="font-serif text-xl text-[#111111] pt-1">{prop.data.price}</p>
                  </div>

                  <div className="pt-3 border-t border-[#111111]/10 flex items-center justify-between text-[11px] text-[#77736B]">
                    <span>
                      {prop.data.bedrooms} Bed · {prop.data.bathrooms} Bath · {prop.data.size}
                    </span>
                    <Link
                      href={`/property/${prop.slug}`}
                      aria-label={`View ${prop.data.title}`}
                      className="text-[#111111] hover:text-[#C5A253]"
                    >
                      <ArrowUpRight size={15} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function HomeExploreDubai({ communities }: { communities: Community[] }) {
  const targetOrder = [
    'Palm Jumeirah',
    'Downtown Dubai',
    'Dubai Hills Estate',
    'Emirates Hills',
    'Dubai Marina',
    'Jumeirah Bay Island',
  ]

  const ordered = targetOrder
    .map((name) => communities.find((c) => c.data.title.toLowerCase() === name.toLowerCase()))
    .filter((c): c is Community => Boolean(c))

  const list = ordered.length >= 4 ? ordered : communities.slice(0, 6)
  if (!list.length) return null

  const spanClasses = [
    'lg:col-span-7 h-[340px] md:h-[400px]',
    'lg:col-span-5 h-[340px] md:h-[400px]',
    'lg:col-span-4 h-[300px] md:h-[340px]',
    'lg:col-span-4 h-[300px] md:h-[340px]',
    'lg:col-span-4 h-[300px] md:h-[340px]',
    'lg:col-span-12 h-[300px] md:h-[360px]',
  ]

  return (
    <section className="bg-white text-[#111111] py-20 md:py-28">
      <div className="max-w-[1600px] mx-auto px-6 md:px-[6%]">
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.24em] uppercase text-[#C5A253] mb-2">
              EXPLORE DUBAI
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.05]">
              DISTINGUISHED COMMUNITIES
            </h2>
          </div>
          <Link
            href="/communities"
            className="inline-flex items-center gap-2.5 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#111111] hover:text-[#C5A253]"
          >
            ALL COMMUNITIES <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          {list.map((community, idx) => (
            <Link
              key={community.slug}
              href={`/communities/${community.slug}`}
              className={`group relative block overflow-hidden bg-[#111111] ${
                spanClasses[idx] || 'lg:col-span-6 h-[320px]'
              }`}
            >
              <Image
                src={community.data.image}
                alt={community.data.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090A0B]/90 via-[#090A0B]/25 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 flex items-end justify-between gap-4 text-white">
                <div className="max-w-lg">
                  <h3 className="font-serif text-2xl md:text-3xl">{community.data.title}</h3>
                  <p className="mt-1.5 text-[12px] text-[#E8DFD0]/85 line-clamp-2">
                    {community.data.description}
                  </p>
                </div>
                <span className="shrink-0 inline-flex items-center gap-1.5 text-[9px] tracking-[0.2em] uppercase text-[#C5A253] font-semibold">
                  EXPLORE <ArrowUpRight size={13} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export function HomeOffPlan({ projects }: { projects: Project[] }) {
  if (!projects.length) return null

  return (
    <section className="bg-[#111111] text-white py-20 md:py-28">
      <div className="max-w-[1600px] mx-auto px-6 md:px-[6%]">
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/12">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.24em] uppercase text-[#C5A253] mb-2">
              OFF-PLAN DEVELOPMENTS
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.05]">
              THE NEXT GENERATION OF DUBAI LIVING
            </h2>
          </div>
          <Link
            href="/off-plan"
            className="inline-flex items-center gap-2.5 text-[10px] font-semibold tracking-[0.2em] uppercase text-white hover:text-[#C5A253]"
          >
            VIEW ALL PROJECTS <ArrowUpRight size={14} />
          </Link>
        </div>

        {/* Horizontal Project Showcase */}
        <div className="flex lg:grid lg:grid-cols-3 gap-7 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0 snap-x">
          {projects.slice(0, 3).map((project) => {
            const p = project.data
            return (
              <article
                key={project.slug}
                className="min-w-[85vw] sm:min-w-[60vw] lg:min-w-0 snap-start bg-[#090A0B] border border-white/10 flex flex-col"
              >
                <Link
                  href={`/off-plan/${project.slug}`}
                  className="editorial-image-wrap relative block h-[280px] bg-[#171716]"
                >
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    sizes="(max-width: 1024px) 85vw, 33vw"
                    className="object-cover"
                  />
                </Link>

                <div className="p-7 flex-1 flex flex-col justify-between gap-6">
                  <div className="space-y-2">
                    <p className="text-[9px] tracking-[0.22em] uppercase text-[#C5A253] font-semibold">
                      {p.location} · {p.developer}
                    </p>
                    <Link href={`/off-plan/${project.slug}`} className="block group">
                      <h3 className="font-serif text-3xl text-white group-hover:text-[#E8DFD0] transition-colors">
                        {p.title}
                      </h3>
                    </Link>
                    <p className="font-serif text-xl text-[#E8DFD0] pt-1">{p.price}</p>
                  </div>

                  <div className="pt-4 border-t border-white/10 grid grid-cols-2 gap-4 text-[11px]">
                    <div>
                      <span className="block text-[9px] tracking-[0.18em] uppercase text-[#77736B]">
                        COMPLETION
                      </span>
                      <span className="text-white">{p.completion}</span>
                    </div>
                    <div>
                      <span className="block text-[9px] tracking-[0.18em] uppercase text-[#77736B]">
                        PAYMENT PLAN
                      </span>
                      <span className="text-white">{p.payment}</span>
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function HomeBrandIntro() {
  return (
    <section className="bg-[#F4F0E8] text-[#111111] py-20 md:py-28">
      <div className="max-w-[1600px] mx-auto px-6 md:px-[6%] grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 editorial-image-wrap relative h-[360px] md:h-[480px] bg-[#111111]">
          <Image
            src="/images/advisory-lounge.jpg"
            alt="Urban Class Properties private advisory lounge"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div className="lg:col-span-6 space-y-6 lg:pl-6">
          <p className="text-[10px] font-semibold tracking-[0.24em] uppercase text-[#C5A253]">
            URBAN CLASS PROPERTIES
          </p>
          <h2 className="font-serif text-[clamp(2.2rem,3.8vw,3.4rem)] leading-[1.06] text-[#111111]">
            An independent brokerage built on architectural judgement.
          </h2>
          <p className="text-[15px] text-[#77736B] leading-[1.8] max-w-lg">
            We advise private clients, families, and international investors on acquiring, leasing,
            and positioning distinguished residences across Dubai’s premier neighbourhoods.
          </p>
          <Link
            href="/about"
            className="inline-flex items-center gap-3 px-7 py-3.5 bg-[#111111] text-white text-[10px] font-semibold tracking-[0.2em] uppercase hover:bg-[#C5A253] hover:text-[#111111] transition-colors"
          >
            ABOUT URBAN CLASS <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  )
}

const LIFESTYLE_FRAMES = [
  {
    src: '/images/penthouse-terrace.jpg',
    label: 'PENTHOUSE INTERIORS',
    span: 'lg:col-span-7 h-[320px] md:h-[420px]',
  },
  {
    src: '/images/jumeirah-bay-island.jpg',
    label: 'WATERFRONT VILLAS',
    span: 'lg:col-span-5 h-[320px] md:h-[420px]',
  },
  {
    src: '/images/villa-dubai-hills.jpg',
    label: 'CONTEMPORARY ARCHITECTURE',
    span: 'lg:col-span-4 h-[280px] md:h-[320px]',
  },
  {
    src: '/editorial-interior.png',
    label: 'BESPOKE LIVING SPACES',
    span: 'lg:col-span-4 h-[280px] md:h-[320px]',
  },
  {
    src: '/editorial-residence.png',
    label: 'PROMENADE & AMENITIES',
    span: 'lg:col-span-4 h-[280px] md:h-[320px]',
  },
]

export function HomeLifestyleArchitecture() {
  return (
    <section className="bg-[#090A0B] text-white py-20 md:py-28">
      <div className="max-w-[1600px] mx-auto px-6 md:px-[6%]">
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.24em] uppercase text-[#C5A253] mb-2">
              LIFESTYLE &amp; ARCHITECTURE
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.05]">
              THE ART OF ELEVATED LIVING
            </h2>
          </div>
          <p className="text-[13px] text-[#E8DFD0]/75 max-w-sm">
            Natural stone, coastal light, and private outdoor sanctuaries crafted for modern Dubai.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
          {LIFESTYLE_FRAMES.map((frame) => (
            <div
              key={frame.label}
              className={`editorial-image-wrap relative overflow-hidden bg-[#171716] ${frame.span}`}
            >
              <Image
                src={frame.src}
                alt={frame.label}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090A0B]/75 via-transparent to-transparent" />
              <span className="absolute bottom-5 left-5 text-[9px] tracking-[0.22em] uppercase text-[#E8DFD0] font-semibold">
                {frame.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const PILLARS = [
  {
    num: '01',
    title: 'Curated Property Selection',
    body: 'Every residence is vetted for architectural quality, orientation, and lasting neighbourhood value.',
  },
  {
    num: '02',
    title: 'Personalised Advisory',
    body: 'Dedicated senior advisors tailor each search around your privacy, schedule, and objectives.',
  },
  {
    num: '03',
    title: 'Market Knowledge',
    body: 'Clear, objective insight grounded in Dubai Land Department data and masterplan delivery.',
  },
  {
    num: '04',
    title: 'End-to-End Assistance',
    body: 'Discreet coordination from private viewings and negotiation through to transfer and handover.',
  },
]

export function HomeWhyUrbanClass() {
  return (
    <section className="bg-[#E8DFD0]/45 text-[#111111] py-20 md:py-24 border-y border-[#111111]/10">
      <div className="max-w-[1600px] mx-auto px-6 md:px-[6%]">
        <div className="mb-12">
          <p className="text-[10px] font-semibold tracking-[0.24em] uppercase text-[#C5A253] mb-2">
            WHY URBAN CLASS
          </p>
          <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] leading-[1.06]">
            A CONSIDERED APPROACH TO ADVISORY
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PILLARS.map((pillar) => (
            <div key={pillar.num} className="bg-white p-7 border border-[#111111]/10 space-y-3">
              <span className="font-serif text-2xl text-[#C5A253] block">{pillar.num}</span>
              <h3 className="font-serif text-2xl text-[#111111]">{pillar.title}</h3>
              <p className="text-[13px] text-[#77736B] leading-relaxed">{pillar.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function HomeInsights({ articles }: { articles: JournalEntry[] }) {
  if (!articles.length) return null

  const lead = articles[0]
  const rest = articles.slice(1, 3)

  return (
    <section className="bg-[#F4F0E8] text-[#111111] py-20 md:py-28">
      <div className="max-w-[1600px] mx-auto px-6 md:px-[6%]">
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.24em] uppercase text-[#C5A253] mb-2">
              INSIGHTS &amp; JOURNAL
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.05]">
              PERSPECTIVES ON DUBAI REAL ESTATE
            </h2>
          </div>
          <Link
            href="/insights"
            className="inline-flex items-center gap-2.5 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#111111] hover:text-[#C5A253]"
          >
            ALL ARTICLES <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <article className="lg:col-span-7 bg-white border border-[#111111]/10">
            <Link
              href={`/insights/${lead.slug}`}
              className="editorial-image-wrap relative block h-[300px] md:h-[380px] bg-[#111111]"
            >
              <Image
                src={lead.data.image}
                alt={lead.data.title}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </Link>
            <div className="p-7 space-y-3">
              <p className="text-[9px] tracking-[0.22em] uppercase text-[#C5A253] font-semibold">
                {lead.data.category} · {lead.data.publishedAt}
              </p>
              <Link href={`/insights/${lead.slug}`} className="block group">
                <h3 className="font-serif text-3xl text-[#111111] group-hover:text-[#C5A253] transition-colors">
                  {lead.data.title}
                </h3>
              </Link>
              <Link
                href={`/insights/${lead.slug}`}
                className="inline-flex items-center gap-2 pt-2 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#111111] hover:text-[#C5A253]"
              >
                READ ARTICLE <ArrowUpRight size={13} />
              </Link>
            </div>
          </article>

          <div className="lg:col-span-5 space-y-8">
            {rest.map((article) => (
              <article
                key={article.slug}
                className="bg-white border border-[#111111]/10 grid grid-cols-1 sm:grid-cols-12"
              >
                <Link
                  href={`/insights/${article.slug}`}
                  className="editorial-image-wrap relative block sm:col-span-5 h-[200px] sm:h-auto min-h-[200px] bg-[#111111]"
                >
                  <Image
                    src={article.data.image}
                    alt={article.data.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 22vw"
                    className="object-cover"
                  />
                </Link>
                <div className="sm:col-span-7 p-6 flex flex-col justify-between gap-3">
                  <div className="space-y-2">
                    <p className="text-[9px] tracking-[0.2em] uppercase text-[#C5A253] font-semibold">
                      {article.data.category} · {article.data.publishedAt}
                    </p>
                    <Link href={`/insights/${article.slug}`} className="block group">
                      <h3 className="font-serif text-2xl text-[#111111] group-hover:text-[#C5A253] transition-colors leading-snug">
                        {article.data.title}
                      </h3>
                    </Link>
                  </div>
                  <Link
                    href={`/insights/${article.slug}`}
                    className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#111111] hover:text-[#C5A253]"
                  >
                    READ ARTICLE <ArrowUpRight size={13} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function HomeConsultation() {
  return (
    <section
      id="consultation"
      className="relative bg-[#090A0B] text-white py-24 md:py-32 overflow-hidden"
    >
      <Image
        src="/home-dubai-evening.png"
        alt="Dubai waterfront architecture at twilight"
        fill
        sizes="100vw"
        className="object-cover opacity-25"
      />
      <div className="relative z-10 max-w-[1600px] mx-auto px-6 md:px-[6%] grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 space-y-5">
          <p className="text-[10px] font-semibold tracking-[0.24em] uppercase text-[#C5A253]">
            PRIVATE CONSULTATION
          </p>
          <h2 className="font-serif text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.02]">
            LET&apos;S FIND YOUR NEXT ADDRESS.
          </h2>
          <p className="text-[14px] text-[#E8DFD0]/80 leading-relaxed max-w-md">
            Connect with our Dubai advisory desk for private viewings, off-plan allocations, or
            discreet portfolio guidance.
          </p>
          <div className="pt-4 space-y-1 text-[13px] text-[#E8DFD0]/70">
            <p>{BRAND.address}</p>
            <p>{BRAND.phone}</p>
          </div>
        </div>

        <div className="lg:col-span-7 bg-[#111111]/95 border border-white/10 p-8 md:p-10">
          <EnquiryForm theme="dark" compact />
        </div>
      </div>
    </section>
  )
}

export function HomePageFooter() {
  return <Footer />
}
