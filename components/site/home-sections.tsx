import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Footer, Header } from '@/components/site/chrome'
import { CardImageSlider } from '@/components/site/card-image-slider'
import { EnquiryForm } from '@/components/site/enquiry-form'
import { HeroSearch } from '@/components/site/hero-search'
import { ExploreCommunityItem, HomeExploreDubaiClient } from '@/components/site/home-explore-dubai'
import { EditPropertyItem, HomePropertyEdit } from '@/components/site/home-property-edit'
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
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090A0B]/92 via-[#090A0B]/45 to-[#090A0B]/60" />
      </div>

      <Header dark />

      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-6 md:px-[6%] pt-28 pb-10 md:pt-32 md:pb-14 flex-1 flex flex-col justify-end gap-8 md:gap-10">
        <div className="max-w-3xl space-y-5">
          <h1 className="animate-editorial-up font-serif text-[clamp(2.5rem,5.6vw,5.2rem)] leading-[0.98] tracking-[-0.02em] text-white">
            EXCEPTIONAL LIVING.
            <br />
            <span className="text-[#E8DFD0]">EXTRAORDINARY ADDRESSES.</span>
          </h1>
          <p className="animate-editorial-up-delay-1 max-w-lg text-[15px] leading-relaxed text-[#E8DFD0]/90">
            Discover a curated collection of exceptional residences across Dubai.
          </p>

          <div className="animate-editorial-up-delay-2 pt-2 flex flex-wrap items-center gap-4">
            <Link
              href="/buy"
              className="inline-flex items-center gap-3 px-7 py-3.5 bg-[#C5A253] text-[#111111] text-[10px] font-semibold tracking-[0.2em] uppercase hover:bg-[#D6B66A] active:bg-[#B89444] transition-colors"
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

        <div className="animate-editorial-up-delay-2">
          <HeroSearch locations={locations} types={types} />
        </div>
      </div>
    </section>
  )
}

export function HomeFeaturedProperties({ properties }: { properties: Property[] }) {
  if (!properties.length) return null

  const items: EditPropertyItem[] = properties.map((p) => ({
    slug: p.slug,
    href: `/property/${p.slug}`,
    title: p.data.title,
    location: p.data.location,
    type: p.data.type,
    category: p.data.category,
    price: p.data.price,
    bedrooms: p.data.bedrooms,
    bathrooms: p.data.bathrooms,
    size: p.data.size,
    featured: Boolean(p.data.featured),
    image: p.data.image,
    gallery: p.data.gallery,
  }))

  return (
    <section className="bg-[#F4F0E8] text-[#111111] py-20 md:py-28">
      <div className="max-w-[1600px] mx-auto px-6 md:px-[6%]">
        <div className="mb-8">
          <p className="text-[10px] font-semibold tracking-[0.24em] uppercase text-[#C5A253] mb-2">
            FEATURED PORTFOLIO
          </p>
          <h2 className="font-serif text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.05] text-[#111111]">
            DISCOVER EXCEPTIONAL RESIDENCES
          </h2>
        </div>

        <HomePropertyEdit items={items} />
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

  const list: ExploreCommunityItem[] = (ordered.length >= 4 ? ordered : communities.slice(0, 6)).map(
    (c) => ({
      slug: c.slug,
      title: c.data.title,
      location: c.data.location,
      description: c.data.description,
      highlights: c.data.highlights,
      image: c.data.image,
    })
  )

  if (!list.length) return null

  return (
    <section className="bg-[#111111] text-white py-20 md:py-28">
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
            className="inline-flex items-center gap-2.5 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#E8DFD0] hover:text-[#C5A253] transition-colors"
          >
            ALL COMMUNITIES <ArrowUpRight size={14} />
          </Link>
        </div>

        <HomeExploreDubaiClient communities={list} />
      </div>
    </section>
  )
}

export function HomeOffPlan({ projects }: { projects: Project[] }) {
  if (!projects.length) return null

  return (
    <section className="bg-white text-[#111111] py-20 md:py-28">
      <div className="max-w-[1600px] mx-auto px-6 md:px-[6%]">
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#111111]/12">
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
            className="inline-flex items-center gap-2.5 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#111111] hover:text-[#C5A253] transition-colors"
          >
            VIEW ALL PROJECTS <ArrowUpRight size={14} />
          </Link>
        </div>

        {/* Full-width alternating architectural brochure rows */}
        <div className="divide-y divide-[#111111]/12">
          {projects.slice(0, 3).map((project, idx) => {
            const p = project.data
            const reversed = idx % 2 === 1
            return (
              <article
                key={project.slug}
                className="py-10 first:pt-2 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <div
                  className={`relative h-[280px] md:h-[360px] lg:col-span-6 bg-[#111111] ${
                    reversed ? 'lg:order-2' : ''
                  }`}
                >
                  <CardImageSlider
                    images={[p.image, ...(p.gallery || [])]}
                    alt={p.title}
                    href={`/off-plan/${project.slug}`}
                    sizes="(max-width: 1024px) 100vw, 48vw"
                  />
                </div>

                <div className={`lg:col-span-6 space-y-5 ${reversed ? 'lg:order-1' : ''}`}>
                  <div className="flex items-center justify-between text-[10px] tracking-[0.22em] uppercase text-[#C5A253] font-semibold">
                    <span>{p.location}</span>
                    <span className="text-[#77736B]">{p.developer}</span>
                  </div>

                  <Link href={`/off-plan/${project.slug}`} className="block group">
                    <h3 className="font-serif text-3xl md:text-4xl text-[#111111] group-hover:text-[#C5A253] transition-colors">
                      {p.title}
                    </h3>
                  </Link>

                  <p className="text-[14px] text-[#77736B] leading-relaxed max-w-xl">
                    {p.description}
                  </p>

                  <div className="pt-4 border-t border-[#111111]/10 grid grid-cols-3 gap-4">
                    <div>
                      <span className="block text-[9px] tracking-[0.18em] uppercase text-[#77736B] mb-1">
                        STARTING FROM
                      </span>
                      <span className="font-serif text-xl text-[#111111]">{p.price}</span>
                    </div>
                    <div>
                      <span className="block text-[9px] tracking-[0.18em] uppercase text-[#77736B] mb-1">
                        COMPLETION
                      </span>
                      <span className="text-[13px] font-medium text-[#111111]">{p.completion}</span>
                    </div>
                    <div>
                      <span className="block text-[9px] tracking-[0.18em] uppercase text-[#77736B] mb-1">
                        PAYMENT PLAN
                      </span>
                      <span className="text-[13px] font-medium text-[#111111]">{p.payment}</span>
                    </div>
                  </div>

                  <div className="pt-1">
                    <Link
                      href={`/off-plan/${project.slug}`}
                      className="inline-flex items-center gap-2.5 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#111111] hover:text-[#C5A253] transition-colors"
                    >
                      EXPLORE PROJECT <ArrowUpRight size={14} />
                    </Link>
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
    <section className="bg-[#090A0B] text-white py-24 md:py-32">
      <div className="max-w-[1600px] mx-auto px-6 md:px-[6%] grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <p className="text-[10px] font-semibold tracking-[0.26em] uppercase text-[#C5A253]">
            BRAND PHILOSOPHY
          </p>
          <blockquote className="font-serif text-[clamp(2.2rem,4vw,3.8rem)] leading-[1.06] text-white">
            &ldquo;True luxury is measured in proportion, privacy, and permanence—never volume.&rdquo;
          </blockquote>
          <div className="pt-2 pl-6 border-l border-[#C5A253] space-y-5 max-w-lg">
            <p className="text-[14px] text-[#E8DFD0]/80 leading-[1.85]">
              Urban Class Properties advises private clients, families, and international investors on
              acquiring, leasing, and positioning architectural residences across Dubai.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-3 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#C5A253] hover:text-white transition-colors"
            >
              ABOUT URBAN CLASS <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5 relative h-[360px] md:h-[460px] bg-[#171716] overflow-hidden">
          <Image
            src="/images/advisory-lounge.jpg"
            alt="Urban Class Properties private advisory lounge"
            fill
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  )
}

export function HomeLifestyleArchitecture() {
  return (
    <section className="bg-[#F4F0E8] text-[#111111] py-20 md:py-28">
      <div className="max-w-[1600px] mx-auto px-6 md:px-[6%] space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.24em] uppercase text-[#C5A253] mb-2">
              LIFESTYLE &amp; ARCHITECTURE
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.05]">
              THE ART OF ELEVATED LIVING
            </h2>
          </div>
          <p className="text-[13px] text-[#77736B] max-w-sm">
            Explore residences curated by architectural typology and coastal lifestyle.
          </p>
        </div>

        {/* Lookbook composition: 2 tall frames + 1 wide panoramic banner */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            href="/buy?type=Penthouse"
            className="group editorial-image-wrap relative block h-[380px] md:h-[520px] bg-[#111111]"
          >
            <Image
              src="/images/penthouse-terrace.jpg"
              alt="Penthouse interiors and sky terraces in Dubai"
              fill
              sizes="(max-width: 768px) 100vw, 48vw"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#090A0B]/80 via-transparent to-transparent" />
            <div className="pointer-events-none absolute bottom-6 left-6 right-6 z-10 flex items-center justify-between text-white">
              <div>
                <span className="block text-[9px] tracking-[0.22em] uppercase text-[#C5A253] font-semibold">
                  SKY RESIDENCES
                </span>
                <span className="font-serif text-3xl">Penthouse Interiors</span>
              </div>
              <ArrowUpRight size={18} className="text-[#C5A253]" />
            </div>
          </Link>

          <Link
            href="/buy?type=Villa"
            className="group editorial-image-wrap relative block h-[380px] md:h-[520px] bg-[#111111]"
          >
            <Image
              src="/images/jumeirah-bay-island.jpg"
              alt="Waterfront villas in Dubai"
              fill
              sizes="(max-width: 768px) 100vw, 48vw"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#090A0B]/80 via-transparent to-transparent" />
            <div className="pointer-events-none absolute bottom-6 left-6 right-6 z-10 flex items-center justify-between text-white">
              <div>
                <span className="block text-[9px] tracking-[0.22em] uppercase text-[#C5A253] font-semibold">
                  COASTAL SANCTUARIES
                </span>
                <span className="font-serif text-3xl">Waterfront Villas</span>
              </div>
              <ArrowUpRight size={18} className="text-[#C5A253]" />
            </div>
          </Link>
        </div>

        <Link
          href="/buy"
          className="group editorial-image-wrap relative block h-[260px] md:h-[340px] bg-[#111111]"
        >
          <Image
            src="/images/villa-dubai-hills.jpg"
            alt="Contemporary architecture and private outdoor spaces"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#090A0B]/85 via-[#090A0B]/35 to-transparent" />
          <div className="pointer-events-none absolute bottom-7 left-7 right-7 z-10 flex items-end justify-between text-white">
            <div>
              <span className="block text-[9px] tracking-[0.22em] uppercase text-[#C5A253] font-semibold mb-1">
                OUTDOOR LIVING &amp; AMENITIES
              </span>
              <span className="font-serif text-3xl md:text-4xl">Contemporary Architecture</span>
            </div>
            <span className="hidden sm:inline-flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase text-[#C5A253] font-semibold">
              VIEW COLLECTION <ArrowUpRight size={14} />
            </span>
          </div>
        </Link>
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
    <section className="bg-[#111111] text-white py-20 md:py-28">
      <div className="max-w-[1600px] mx-auto px-6 md:px-[6%]">
        <div className="mb-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7">
            <p className="text-[10px] font-semibold tracking-[0.24em] uppercase text-[#C5A253] mb-2">
              WHY URBAN CLASS
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] leading-[1.06]">
              A CONSIDERED APPROACH TO ADVISORY
            </h2>
          </div>
          <p className="lg:col-span-5 text-[13px] text-[#E8DFD0]/70 leading-relaxed">
            Private wealth discipline applied to every residential acquisition and mandate.
          </p>
        </div>

        {/* 4-row horizontal manifesto table */}
        <div className="divide-y divide-white/12 border-y border-white/12">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.num}
              className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline"
            >
              <span className="md:col-span-2 font-serif text-3xl text-[#C5A253]">{pillar.num}</span>
              <h3 className="md:col-span-4 font-serif text-2xl md:text-3xl text-white">
                {pillar.title}
              </h3>
              <p className="md:col-span-6 text-[14px] text-[#E8DFD0]/75 leading-relaxed">
                {pillar.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function HomeInsights({ articles }: { articles: JournalEntry[] }) {
  if (!articles.length) return null

  return (
    <section className="bg-white text-[#111111] py-20 md:py-28">
      <div className="max-w-[1600px] mx-auto px-6 md:px-[6%]">
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#111111]/12">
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
            className="inline-flex items-center gap-2.5 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#111111] hover:text-[#C5A253] transition-colors"
          >
            ALL ARTICLES <ArrowUpRight size={14} />
          </Link>
        </div>

        {/* Clean borderless editorial magazine row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {articles.slice(0, 3).map((article) => (
            <article key={article.slug} className="group flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <Link
                  href={`/insights/${article.slug}`}
                  className="editorial-image-wrap relative block h-[240px] bg-[#111111]"
                >
                  <Image
                    src={article.data.image}
                    alt={article.data.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </Link>

                <div className="flex items-center justify-between text-[9px] tracking-[0.22em] uppercase text-[#C5A253] font-semibold pt-1">
                  <span>{article.data.category}</span>
                  <span className="text-[#77736B]">{article.data.publishedAt}</span>
                </div>

                <Link href={`/insights/${article.slug}`} className="block">
                  <h3 className="font-serif text-2xl md:text-3xl text-[#111111] group-hover:text-[#C5A253] transition-colors leading-snug">
                    {article.data.title}
                  </h3>
                </Link>

                <p className="text-[13px] text-[#77736B] leading-relaxed line-clamp-2">
                  {article.data.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#111111]/12">
                <Link
                  href={`/insights/${article.slug}`}
                  className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#111111] group-hover:text-[#C5A253] transition-colors"
                >
                  READ ARTICLE <ArrowUpRight size={13} />
                </Link>
              </div>
            </article>
          ))}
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
