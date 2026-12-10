import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { Footer, Header } from '@/components/site/chrome'
import { EnquiryForm } from '@/components/site/enquiry-form'
import { EditPropertyItem, HomePropertyEdit } from '@/components/site/home-property-edit'
import { cms } from '@/lib/cms'
import { BRAND } from '@/lib/site-data'

type Property = Awaited<ReturnType<typeof cms.getEntries<'properties'>>>[number]
type Community = Awaited<ReturnType<typeof cms.getEntries<'communities'>>>[number]
type Project = Awaited<ReturnType<typeof cms.getEntries<'projects'>>>[number]
type JournalEntry = Awaited<ReturnType<typeof cms.getEntries<'journal'>>>[number]

export function HomeHero() {
  return (
    <section
      className="relative min-h-[100svh] flex flex-col justify-between bg-[#090A0B] text-[#F4F0E8] overflow-hidden"
      aria-label="Urban Class Properties"
    >
      <div className="absolute inset-0 overflow-hidden">
        <Image
          src="/editorial-dubai.png"
          alt="Contemporary waterfront villa residence in Dubai"
          fill
          priority
          sizes="100vw"
          className="object-cover animate-ken-burns"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090A0B]/90 via-[#090A0B]/35 to-[#090A0B]/55" />
      </div>

      <Header dark />

      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-6 md:px-[6%] pt-36 pb-16 my-auto">
        <div className="max-w-3xl">
          <h1 className="animate-editorial-up font-serif text-[clamp(3.4rem,7.8vw,7.4rem)] leading-[0.92] tracking-[-0.03em] text-[#F4F0E8]">
            THE ADDRESS
            <br />
            <em className="font-light text-[#E6D7B2]">OF DISTINCTION.</em>
          </h1>
          <p className="animate-editorial-up-delay-1 mt-7 max-w-md text-[15px] leading-[1.85] text-[#E6D7B2]/85">
            Discover exceptional residences, remarkable architecture, and private advisory across Dubai.
          </p>

          <div className="animate-editorial-up-delay-2 mt-10 flex flex-wrap items-center gap-8">
            <Link
              href="/buy"
              className="inline-flex items-center gap-4 px-8 py-4 bg-[#C5A253] text-[#090A0B] text-[10px] font-semibold tracking-[0.22em] uppercase hover:bg-[#D6B66A] transition-colors"
            >
              EXPLORE PROPERTIES
              <ArrowUpRight size={15} />
            </Link>
            <Link
              href="#consultation"
              className="inline-flex items-center gap-2.5 pb-1.5 border-b border-[#E6D7B2]/45 text-[#F4F0E8] text-[10px] font-semibold tracking-[0.22em] uppercase hover:border-[#C5A253] hover:text-[#C5A253] transition-colors"
            >
              SPEAK WITH AN ADVISOR
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-[1600px] mx-auto w-full px-6 md:px-[6%] pb-7 flex items-center justify-between text-[9px] tracking-[0.24em] uppercase text-[#E6D7B2]/65">
        <span>DUBAI, UNITED ARAB EMIRATES</span>
        <a
          href="#introduction"
          className="inline-flex items-center gap-2 text-[#C5A253] hover:text-[#F4F0E8] transition-colors"
        >
          SCROLL
          <ArrowDown size={13} />
        </a>
      </div>
    </section>
  )
}

export function HomeIntroduction() {
  return (
    <section id="introduction" className="bg-[#F4F0E8] text-[#171716] py-28 md:py-36">
      <div className="max-w-[1600px] mx-auto px-6 md:px-[6%] grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
        <div className="lg:col-span-7 space-y-8">
          <p className="text-[10px] font-semibold tracking-[0.26em] uppercase text-[#C5A253]">
            URBAN CLASS PROPERTIES
          </p>
          <h2 className="font-serif text-[clamp(2.8rem,5.2vw,5rem)] leading-[0.98] tracking-[-0.025em]">
            Some addresses are found.
            <br />
            <em className="text-[#77736B]">Others are chosen.</em>
          </h2>
          <p className="max-w-lg text-[15px] leading-[1.9] text-[#77736B]">
            An independent Dubai real estate advisory built for clients who value architectural
            substance, discretion, and long-term perspective.
          </p>
          <Link
            href="/about"
            className="inline-flex items-center gap-3 pb-1.5 border-b border-[#C5A253] text-[10px] font-semibold tracking-[0.22em] uppercase text-[#171716] hover:text-[#C5A253] transition-colors"
          >
            OUR PHILOSOPHY
            <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="lg:col-span-5">
          <div className="editorial-image-wrap relative h-[380px] md:h-[500px] bg-[#E8DFD0]">
            <Image
              src="/editorial-interior.png"
              alt="Architectural travertine living space in Dubai"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export function HomeCollection({ properties }: { properties: Property[] }) {
  const editItems: EditPropertyItem[] = properties.map((p) => ({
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
  }))

  return (
    <section className="bg-[#090A0B] text-[#F4F0E8] py-28 md:py-36">
      <div className="max-w-[1600px] mx-auto px-6 md:px-[6%]">
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.26em] uppercase text-[#C5A253] mb-4">
              CURATED PORTFOLIO
            </p>
            <h2 className="font-serif text-[clamp(2.8rem,5vw,4.6rem)] leading-[0.98] tracking-[-0.025em]">
              THE PROPERTY <em className="text-[#E6D7B2]">EDIT.</em>
            </h2>
          </div>
          <Link
            href="/buy"
            className="inline-flex items-center gap-3 pb-1.5 border-b border-[#C5A253] text-[10px] font-semibold tracking-[0.22em] uppercase text-[#F4F0E8] hover:text-[#C5A253] transition-colors self-start md:self-end"
          >
            EXPLORE ALL PROPERTIES
            <ArrowUpRight size={14} />
          </Link>
        </div>

        <HomePropertyEdit items={editItems} />
      </div>
    </section>
  )
}

export function HomeDestinations({ communities }: { communities: Community[] }) {
  if (!communities.length) return null

  return (
    <section className="bg-[#F4F0E8] text-[#171716] py-28 md:py-36">
      <div className="max-w-[1600px] mx-auto px-6 md:px-[6%]">
        <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.26em] uppercase text-[#C5A253] mb-4">
              DESTINATIONS
            </p>
            <h2 className="font-serif text-[clamp(2.8rem,5vw,4.6rem)] leading-[0.98] tracking-[-0.025em]">
              Signature <em className="text-[#77736B]">locations.</em>
            </h2>
          </div>
          <Link
            href="/communities"
            className="inline-flex items-center gap-3 pb-1.5 border-b border-[#C5A253] text-[10px] font-semibold tracking-[0.22em] uppercase text-[#171716] hover:text-[#C5A253] transition-colors self-start md:self-end"
          >
            ALL COMMUNITIES
            <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {communities.slice(0, 4).map((community) => (
            <Link
              key={community.slug}
              href={`/communities/${community.slug}`}
              className="group relative block h-[340px] md:h-[420px] overflow-hidden bg-[#090A0B]"
            >
              <Image
                src={community.data.image}
                alt={community.data.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090A0B]/85 via-[#090A0B]/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-7 md:p-9 text-[#F4F0E8]">
                <h3 className="font-serif text-3xl md:text-4xl">{community.data.title}</h3>
                <p className="mt-1.5 text-[13px] text-[#E6D7B2]/80 line-clamp-1">
                  {community.data.tagline || community.data.description}
                </p>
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
    <section className="bg-[#090A0B] text-[#F4F0E8] py-28 md:py-36">
      <div className="max-w-[1600px] mx-auto px-6 md:px-[6%]">
        <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.26em] uppercase text-[#C5A253] mb-4">
              OFF-PLAN DEVELOPMENTS
            </p>
            <h2 className="font-serif text-[clamp(2.8rem,5vw,4.6rem)] leading-[0.98] tracking-[-0.025em]">
              THE FUTURE, <em className="text-[#E6D7B2]">WELL PLACED.</em>
            </h2>
          </div>
          <Link
            href="/off-plan"
            className="inline-flex items-center gap-3 pb-1.5 border-b border-[#C5A253] text-[10px] font-semibold tracking-[0.22em] uppercase text-[#F4F0E8] hover:text-[#C5A253] transition-colors self-start md:self-end"
          >
            VIEW ALL PROJECTS
            <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="space-y-16">
          {projects.slice(0, 2).map((project, index) => {
            const p = project.data
            const reversed = index % 2 === 1
            return (
              <article
                key={project.slug}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                <Link
                  href={`/off-plan/${project.slug}`}
                  className={`editorial-image-wrap relative block h-[320px] md:h-[440px] lg:col-span-7 bg-[#121316] ${
                    reversed ? 'lg:order-2' : ''
                  }`}
                >
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                </Link>

                <div className={`lg:col-span-5 space-y-5 ${reversed ? 'lg:order-1' : ''}`}>
                  <p className="text-[10px] tracking-[0.22em] uppercase text-[#C5A253] font-medium">
                    {p.location} · {p.completion}
                  </p>
                  <Link href={`/off-plan/${project.slug}`} className="block group">
                    <h3 className="font-serif text-3xl md:text-4xl text-[#F4F0E8] group-hover:text-[#E6D7B2] transition-colors">
                      {p.title}
                    </h3>
                  </Link>
                  <p className="text-[14px] text-[#77736B] leading-relaxed">{p.description}</p>
                  <p className="font-serif text-2xl text-[#E6D7B2]">{p.price}</p>
                  <p className="text-[12px] text-[#77736B]">
                    {p.developer} · {p.payment}
                  </p>
                  <Link
                    href={`/off-plan/${project.slug}`}
                    className="inline-flex items-center gap-3 pt-2 pb-1.5 border-b border-[#C5A253] text-[10px] font-semibold tracking-[0.22em] uppercase text-[#F4F0E8] hover:text-[#C5A253] transition-colors"
                  >
                    VIEW DEVELOPMENT
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

const DIFFERENCE_POINTS = [
  {
    num: '01',
    title: 'Curated Selection',
    body: 'Every residence is chosen for architectural proportion, natural light, and enduring neighbourhood value.',
  },
  {
    num: '02',
    title: 'Personalised Advisory',
    body: 'Dedicated senior advisors tailor each search around your privacy, family rhythm, and timeline.',
  },
  {
    num: '03',
    title: 'Market-Led Insight',
    body: 'Objective guidance grounded in verified Dubai Land Department transactions and developer track records.',
  },
  {
    num: '04',
    title: 'End-to-End Care',
    body: 'Discreet coordination from private viewings and negotiation through to transfer and handover.',
  },
]

export function HomeDifference() {
  return (
    <section className="bg-[#F4F0E8] text-[#171716] py-28 md:py-36">
      <div className="max-w-[1600px] mx-auto px-6 md:px-[6%] grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
        <div className="lg:col-span-7 space-y-10">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.26em] uppercase text-[#C5A253] mb-4">
              WHY URBAN CLASS
            </p>
            <h2 className="font-serif text-[clamp(2.8rem,4.8vw,4.4rem)] leading-[0.98] tracking-[-0.025em]">
              Private wealth standards <em className="text-[#77736B]">for real estate.</em>
            </h2>
          </div>

          <div className="divide-y divide-[#171716]/12 border-y border-[#171716]/12">
            {DIFFERENCE_POINTS.map((point) => (
              <div key={point.num} className="py-6 grid grid-cols-12 gap-4 items-baseline">
                <span className="col-span-2 font-serif text-2xl text-[#C5A253]">{point.num}</span>
                <div className="col-span-10 space-y-1.5">
                  <h3 className="font-serif text-2xl text-[#171716]">{point.title}</h3>
                  <p className="text-[13px] text-[#77736B] leading-relaxed">{point.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="editorial-image-wrap relative h-[420px] md:h-[540px] bg-[#090A0B]">
            <Image
              src="/images/advisory-lounge.jpg"
              alt="Urban Class Properties private client advisory lounge in Dubai"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export function HomeJournal({ articles }: { articles: JournalEntry[] }) {
  if (!articles.length) return null

  return (
    <section className="bg-[#F4F0E8] text-[#171716] pb-28 md:pb-36 border-t border-[#171716]/10 pt-24">
      <div className="max-w-[1600px] mx-auto px-6 md:px-[6%]">
        <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.26em] uppercase text-[#C5A253] mb-4">
              JOURNAL
            </p>
            <h2 className="font-serif text-[clamp(2.6rem,4.6vw,4.2rem)] leading-[0.98] tracking-[-0.025em]">
              Latest <em className="text-[#77736B]">insights.</em>
            </h2>
          </div>
          <Link
            href="/insights"
            className="inline-flex items-center gap-3 pb-1.5 border-b border-[#C5A253] text-[10px] font-semibold tracking-[0.22em] uppercase text-[#171716] hover:text-[#C5A253] transition-colors self-start md:self-end"
          >
            READ THE JOURNAL
            <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {articles.slice(0, 3).map((article) => {
            const a = article.data
            return (
              <article key={article.slug} className="group space-y-4">
                <Link
                  href={`/insights/${article.slug}`}
                  className="editorial-image-wrap relative block h-[260px] bg-[#090A0B]"
                >
                  <Image
                    src={a.image}
                    alt={a.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </Link>
                <p className="text-[9px] tracking-[0.22em] uppercase text-[#C5A253] font-semibold">
                  {a.category} · {a.readTime}
                </p>
                <Link href={`/insights/${article.slug}`} className="block">
                  <h3 className="font-serif text-2xl md:text-3xl text-[#171716] group-hover:text-[#C5A253] transition-colors leading-tight">
                    {a.title}
                  </h3>
                </Link>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function HomeConsultation() {
  return (
    <section
      id="consultation"
      className="bg-[#090A0B] text-[#F4F0E8] py-28 md:py-36 border-t border-[#E6D7B2]/12"
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-[6%] grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
        <div className="lg:col-span-5 space-y-6">
          <p className="text-[10px] font-semibold tracking-[0.26em] uppercase text-[#C5A253]">
            PRIVATE CONSULTATION
          </p>
          <h2 className="font-serif text-[clamp(2.6rem,4.6vw,4.2rem)] leading-[0.98] tracking-[-0.025em]">
            YOUR NEXT CHAPTER
            <br />
            <em className="text-[#E6D7B2]">STARTS WITH AN ADDRESS.</em>
          </h2>
          <p className="text-[14px] text-[#77736B] leading-relaxed max-w-md">
            Speak with our Dubai advisory desk for confidential off-market access or to arrange a
            private viewing.
          </p>
          <div className="pt-4 space-y-1.5 text-[13px] text-[#E6D7B2]/75">
            <p>{BRAND.address}</p>
            <p>{BRAND.phone}</p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <EnquiryForm theme="dark" compact />
        </div>
      </div>
    </section>
  )
}

export function HomePageFooter() {
  return <Footer />
}
