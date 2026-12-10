import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown, ArrowUpRight, Compass, KeyRound, Layers, ShieldCheck } from 'lucide-react'
import { Footer, Header } from '@/components/site/chrome'
import { EnquiryForm } from '@/components/site/enquiry-form'
import { EditPropertyItem, HomePropertyEdit } from '@/components/site/home-property-edit'
import { UcMonogram } from '@/components/site/uc-monogram'
import { cms } from '@/lib/cms'
import { BRAND } from '@/lib/site-data'

type Property = Awaited<ReturnType<typeof cms.getEntries<'properties'>>>[number]
type Community = Awaited<ReturnType<typeof cms.getEntries<'communities'>>>[number]
type Project = Awaited<ReturnType<typeof cms.getEntries<'projects'>>>[number]
type JournalEntry = Awaited<ReturnType<typeof cms.getEntries<'journal'>>>[number]

function SectionTag({ number, label }: { number: string; label: string }) {
  return (
    <div className="flex items-center gap-4 text-[10px] font-semibold tracking-[0.26em] uppercase text-[#C5A253]">
      <span>{number}</span>
      <span className="w-8 h-px bg-[#C5A253]/60" />
      <span>{label}</span>
    </div>
  )
}

export function HomeHero() {
  return (
    <section
      className="relative min-h-[100svh] flex flex-col justify-between bg-[#090A0B] text-[#F4F0E8] overflow-hidden"
      aria-label="Urban Class Properties introduction"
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
        <div className="absolute inset-0 bg-gradient-to-b from-[#090A0B]/70 via-[#090A0B]/45 to-[#090A0B]/90" />
      </div>

      <Header dark />

      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-6 md:px-[6%] pt-32 pb-16 md:pt-36 md:pb-24 my-auto">
        <div className="max-w-4xl">
          <p className="animate-editorial-up text-[10px] font-semibold tracking-[0.3em] uppercase text-[#C5A253] mb-6">
            {BRAND.tagline}
          </p>
          <h1 className="animate-editorial-up-delay-1 font-serif text-[clamp(3.4rem,7.8vw,7.4rem)] leading-[0.92] tracking-[-0.03em] text-[#F4F0E8]">
            THE ADDRESS
            <br />
            <em className="font-light text-[#E6D7B2]">OF DISTINCTION.</em>
          </h1>
          <p className="animate-editorial-up-delay-2 mt-8 max-w-lg text-[15px] leading-[1.85] text-[#E6D7B2]/85">
            Discover a world of exceptional residences, extraordinary architecture and opportunities that
            define the art of elevated living.
          </p>

          <div className="animate-editorial-up-delay-2 mt-10 flex flex-wrap items-center gap-5">
            <Link
              href="/buy"
              className="inline-flex items-center gap-5 px-8 py-4 bg-[#C5A253] text-[#090A0B] text-[10px] font-semibold tracking-[0.22em] uppercase hover:bg-[#D6B66A] transition-colors"
            >
              EXPLORE COLLECTION
              <ArrowUpRight size={16} />
            </Link>
            <Link
              href="#consultation"
              className="inline-flex items-center gap-5 px-8 py-4 border border-[#E6D7B2]/45 text-[#F4F0E8] text-[10px] font-semibold tracking-[0.22em] uppercase hover:border-[#C5A253] hover:text-[#C5A253] transition-colors"
            >
              SPEAK WITH AN ADVISOR
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </div>

      <div className="relative z-10 border-t border-[#E6D7B2]/15">
        <div className="max-w-[1600px] mx-auto px-6 md:px-[6%] py-5 flex items-center justify-between text-[9px] tracking-[0.24em] uppercase text-[#E6D7B2]/75">
          <span>DUBAI, UNITED ARAB EMIRATES</span>
          <a
            href="#introduction"
            className="inline-flex items-center gap-2.5 text-[#C5A253] hover:text-[#F4F0E8] transition-colors"
          >
            SCROLL TO EXPLORE
            <ArrowDown size={13} />
          </a>
          <span className="hidden sm:inline">{BRAND.creativeDirection}</span>
        </div>
      </div>
    </section>
  )
}

export function HomeIntroduction() {
  return (
    <section
      id="introduction"
      className="relative bg-[#F4F0E8] text-[#090A0B] py-24 md:py-36 overflow-hidden"
    >
      {/* Subtle UC monogram watermark */}
      <div
        className="pointer-events-none select-none absolute -right-12 top-16 opacity-[0.06]"
        aria-hidden="true"
      >
        <UcMonogram className="w-[340px] h-[340px]" strokeColor="#C5A253" textColor="#C5A253" />
      </div>

      <div className="relative max-w-[1600px] mx-auto px-6 md:px-[6%]">
        <SectionTag number="02" label="THE ADVISORY" />

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-7">
            <h2 className="font-serif text-[clamp(2.8rem,5.4vw,5.2rem)] leading-[0.98] tracking-[-0.025em] text-[#090A0B]">
              Some addresses are found.
              <br />
              <em className="text-[#77736B]">Others are chosen.</em>
            </h2>
            <p className="mt-8 max-w-xl text-[15px] leading-[1.9] text-[#77736B]">
              Urban Class Properties is an independent Dubai real estate advisory built for clients who
              value architectural pedigree, discretion, and considered counsel. From private waterfront
              villas to sky-high penthouses and off-plan allocations, we connect discerning principals with
              residences of enduring substance.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-8">
              <Link
                href="/about"
                className="inline-flex items-center gap-4 pb-2 border-b border-[#C5A253] text-[10px] font-semibold tracking-[0.22em] uppercase text-[#090A0B] hover:text-[#C5A253] transition-colors"
              >
                OUR PHILOSOPHY
                <ArrowUpRight size={15} />
              </Link>
              <Link
                href="/team"
                className="inline-flex items-center gap-3 text-[10px] font-semibold tracking-[0.22em] uppercase text-[#77736B] hover:text-[#090A0B] transition-colors"
              >
                MEET THE ADVISORS
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="editorial-image-wrap relative h-[380px] md:h-[480px] bg-[#E6D7B2]/40">
              <Image
                src="/editorial-interior.png"
                alt="Architectural travertine living space in Dubai"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <p className="mt-4 text-[10px] tracking-[0.22em] uppercase text-[#77736B]">
              ARCHITECTURAL PROPORTION · PRIVATE REPRESENTATION
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export function HomeCollection({
  properties,
  projects,
}: {
  properties: Property[]
  projects: Project[]
}) {
  const editItems: EditPropertyItem[] = [
    ...properties.map((p) => ({
      slug: p.slug,
      href: `/property/${p.slug}`,
      title: p.data.title,
      location: p.data.location,
      type: p.data.type,
      price: p.data.price,
      bedrooms: p.data.bedrooms,
      bathrooms: p.data.bathrooms,
      size: p.data.size,
      statusLabel: p.data.collectionTag || `${p.data.category} · ${p.data.type}`,
      collectionTag: p.data.collectionTag || 'Featured Residence',
      featured: Boolean(p.data.featured),
      image: p.data.image,
      isOffPlan: false,
    })),
    ...projects.slice(0, 2).map((proj) => ({
      slug: proj.slug,
      href: `/off-plan/${proj.slug}`,
      title: proj.data.title,
      location: proj.data.location,
      type: proj.data.type || 'Off-Plan Development',
      price: proj.data.price,
      statusLabel: `Off-Plan · ${proj.data.completion}`,
      collectionTag: 'Off-Plan Opportunity',
      featured: false,
      image: proj.data.image,
      isOffPlan: true,
    })),
  ]

  return (
    <section className="bg-[#090A0B] text-[#F4F0E8] py-24 md:py-36 border-t border-[#E6D7B2]/10">
      <div className="max-w-[1600px] mx-auto px-6 md:px-[6%]">
        <SectionTag number="03" label="CURATED PORTFOLIO" />

        <div className="mt-8 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="font-serif text-[clamp(2.8rem,5vw,4.8rem)] leading-[0.98] tracking-[-0.025em]">
              THE PROPERTY <em className="text-[#E6D7B2]">EDIT.</em>
            </h2>
            <p className="mt-4 text-[14px] text-[#77736B] max-w-md">
              A considered collection of exceptional residences across Dubai’s most sought-after enclaves.
            </p>
          </div>
          <Link
            href="/buy"
            className="inline-flex items-center gap-4 pb-2 border-b border-[#C5A253] text-[10px] font-semibold tracking-[0.22em] uppercase text-[#F4F0E8] hover:text-[#C5A253] transition-colors self-start md:self-end"
          >
            VIEW FULL COLLECTION
            <ArrowUpRight size={15} />
          </Link>
        </div>

        <HomePropertyEdit items={editItems} />
      </div>
    </section>
  )
}

export function HomeDestinations({
  communities,
  properties,
}: {
  communities: Community[]
  properties: Property[]
}) {
  if (!communities.length) return null

  const getCountForCommunity = (title: string) =>
    properties.filter((p) => p.data.location.toLowerCase().includes(title.toLowerCase())).length

  return (
    <section className="bg-[#F4F0E8] text-[#090A0B] py-24 md:py-36">
      <div className="max-w-[1600px] mx-auto px-6 md:px-[6%]">
        <SectionTag number="04" label="DESTINATIONS OF DISTINCTION" />

        <div className="mt-8 mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <h2 className="font-serif text-[clamp(2.8rem,5vw,4.8rem)] leading-[0.98] tracking-[-0.025em] max-w-2xl">
            Addresses defined by <em className="text-[#77736B]">character &amp; place.</em>
          </h2>
          <Link
            href="/communities"
            className="inline-flex items-center gap-4 pb-2 border-b border-[#C5A253] text-[10px] font-semibold tracking-[0.22em] uppercase text-[#090A0B] hover:text-[#C5A253] transition-colors self-start md:self-end"
          >
            EXPLORE ALL COMMUNITIES
            <ArrowUpRight size={15} />
          </Link>
        </div>

        {/* Asymmetric destination showcase */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          {communities.slice(0, 6).map((community, idx) => {
            const count = getCountForCommunity(community.data.title)
            const spanClass =
              idx === 0
                ? 'lg:col-span-7'
                : idx === 1
                ? 'lg:col-span-5'
                : idx === 2
                ? 'lg:col-span-5'
                : idx === 3
                ? 'lg:col-span-7'
                : 'lg:col-span-6'

            const heightClass = idx < 2 ? 'h-[360px] md:h-[460px]' : 'h-[320px] md:h-[380px]'

            return (
              <Link
                key={community.slug}
                href={`/communities/${community.slug}`}
                className={`group relative block overflow-hidden bg-[#090A0B] ${spanClass} ${heightClass}`}
              >
                <Image
                  src={community.data.image}
                  alt={community.data.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090A0B]/90 via-[#090A0B]/30 to-transparent" />
                <div className="absolute inset-0 p-7 md:p-9 flex flex-col justify-between text-[#F4F0E8]">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] tracking-[0.22em] uppercase text-[#C5A253] font-semibold">
                      {community.data.location}
                    </span>
                    {count > 0 && (
                      <span className="px-3 py-1 border border-[#E6D7B2]/30 text-[9px] tracking-[0.18em] uppercase text-[#E6D7B2]">
                        {count} {count === 1 ? 'Residence' : 'Residences'}
                      </span>
                    )}
                  </div>
                  <div>
                    <h3 className="font-serif text-3xl md:text-4xl text-[#F4F0E8] mb-2">
                      {community.data.title}
                    </h3>
                    <p className="text-[13px] text-[#E6D7B2]/80 line-clamp-2 max-w-md">
                      {community.data.tagline || community.data.description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase text-[#C5A253] font-semibold">
                      DISCOVER AREA <ArrowUpRight size={13} />
                    </span>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function HomeOffPlan({ projects }: { projects: Project[] }) {
  if (!projects.length) return null

  return (
    <section className="bg-[#090A0B] text-[#F4F0E8] py-24 md:py-36 border-t border-[#E6D7B2]/10">
      <div className="max-w-[1600px] mx-auto px-6 md:px-[6%]">
        <SectionTag number="05" label="OFF-PLAN OPPORTUNITIES" />

        <div className="mt-8 mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="font-serif text-[clamp(2.8rem,5vw,4.8rem)] leading-[0.98] tracking-[-0.025em]">
              THE FUTURE, <em className="text-[#E6D7B2]">WELL PLACED.</em>
            </h2>
            <p className="mt-4 text-[14px] text-[#77736B] max-w-lg">
              Direct allocations in architecturally significant developments across Dubai’s waterfront and
              master-planned districts.
            </p>
          </div>
          <Link
            href="/off-plan"
            className="inline-flex items-center gap-4 pb-2 border-b border-[#C5A253] text-[10px] font-semibold tracking-[0.22em] uppercase text-[#F4F0E8] hover:text-[#C5A253] transition-colors self-start md:self-end"
          >
            ALL OFF-PLAN PROJECTS
            <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="space-y-12">
          {projects.slice(0, 3).map((project, index) => {
            const p = project.data
            const reversed = index % 2 === 1
            return (
              <article
                key={project.slug}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center border-t border-[#E6D7B2]/15 pt-12"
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

                <div className={`lg:col-span-5 space-y-6 ${reversed ? 'lg:order-1' : ''}`}>
                  <div className="flex items-center justify-between text-[10px] tracking-[0.22em] uppercase text-[#C5A253] font-semibold">
                    <span>{p.location}</span>
                    <span>{p.completion}</span>
                  </div>
                  <Link href={`/off-plan/${project.slug}`} className="block group">
                    <h3 className="font-serif text-3xl md:text-4xl text-[#F4F0E8] group-hover:text-[#E6D7B2] transition-colors">
                      {p.title}
                    </h3>
                  </Link>
                  <p className="text-[14px] text-[#77736B] leading-relaxed">{p.description}</p>

                  <div className="grid grid-cols-2 gap-y-5 gap-x-6 pt-4 border-t border-[#E6D7B2]/15 text-[12px]">
                    <div>
                      <span className="block text-[9px] tracking-[0.2em] uppercase text-[#77736B] mb-1">
                        DEVELOPER
                      </span>
                      <span className="text-[#F4F0E8] font-medium">{p.developer}</span>
                    </div>
                    <div>
                      <span className="block text-[9px] tracking-[0.2em] uppercase text-[#77736B] mb-1">
                        STARTING FROM
                      </span>
                      <span className="font-serif text-xl text-[#E6D7B2]">{p.price}</span>
                    </div>
                    <div>
                      <span className="block text-[9px] tracking-[0.2em] uppercase text-[#77736B] mb-1">
                        RESIDENCE TYPE
                      </span>
                      <span className="text-[#F4F0E8]">{p.type || 'Luxury Residences'}</span>
                    </div>
                    <div>
                      <span className="block text-[9px] tracking-[0.2em] uppercase text-[#77736B] mb-1">
                        PAYMENT PLAN
                      </span>
                      <span className="text-[#F4F0E8]">{p.payment}</span>
                    </div>
                  </div>

                  <div className="pt-2">
                    <Link
                      href={`/off-plan/${project.slug}`}
                      className="inline-flex items-center gap-4 px-6 py-3.5 border border-[#C5A253]/60 text-[10px] font-semibold tracking-[0.22em] uppercase text-[#F4F0E8] hover:bg-[#C5A253] hover:text-[#090A0B] transition-colors"
                    >
                      VIEW DEVELOPMENT
                      <ArrowUpRight size={15} />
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

const DIFFERENCE_POINTS = [
  {
    num: '01',
    title: 'Curated Property Selection',
    body: 'Every residence we present is evaluated for architectural proportion, natural light, orientation, and long-term desirability rather than volume.',
    icon: Layers,
  },
  {
    num: '02',
    title: 'Personalised Property Advisory',
    body: 'Dedicated senior advisors tailor each search or mandate around your family rhythm, privacy requirements, and timeline.',
    icon: KeyRound,
  },
  {
    num: '03',
    title: 'Market-Led Insights',
    body: 'Clear, objective analysis grounded in Dubai Land Department transactions, masterplan infrastructure, and developer delivery records.',
    icon: Compass,
  },
  {
    num: '04',
    title: 'End-to-End Client Support',
    body: 'From private viewings and negotiation to escrow coordination, transfer formalities, and post-handover settling in.',
    icon: ShieldCheck,
  },
]

export function HomeDifference() {
  return (
    <section className="bg-[#F4F0E8] text-[#090A0B] py-24 md:py-36">
      <div className="max-w-[1600px] mx-auto px-6 md:px-[6%]">
        <SectionTag number="06" label="THE URBAN CLASS DIFFERENCE" />

        <div className="mt-8 mb-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <h2 className="lg:col-span-8 font-serif text-[clamp(2.8rem,5vw,4.8rem)] leading-[0.98] tracking-[-0.025em]">
            EXPERIENCE <em className="text-[#77736B]">BEYOND EXPECTATION.</em>
          </h2>
          <p className="lg:col-span-4 text-[14px] text-[#77736B] leading-relaxed">
            Private wealth standards applied to residential real estate—measured, transparent, and
            unhurried.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 divide-y divide-[#090A0B]/12 border-y border-[#090A0B]/12">
            {DIFFERENCE_POINTS.map((point) => {
              const Icon = point.icon
              return (
                <div key={point.num} className="py-8 grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
                  <div className="sm:col-span-2 flex items-center gap-3 text-[#C5A253]">
                    <span className="font-serif text-2xl">{point.num}.</span>
                    <Icon size={16} strokeWidth={1.5} />
                  </div>
                  <div className="sm:col-span-10 space-y-2">
                    <h3 className="font-serif text-2xl md:text-3xl text-[#090A0B]">{point.title}</h3>
                    <p className="text-[14px] text-[#77736B] leading-relaxed">{point.body}</p>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="lg:col-span-5">
            <div className="editorial-image-wrap relative h-[400px] md:h-[520px] bg-[#090A0B]">
              <Image
                src="/images/advisory-lounge.jpg"
                alt="Urban Class Properties private client advisory lounge in Dubai"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <p className="mt-4 text-[10px] tracking-[0.22em] uppercase text-[#77736B]">
              PRIVATE CLIENT ADVISORY · DIFC, DUBAI
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export function HomeSignatureExperience() {
  return (
    <section className="relative min-h-[580px] md:min-h-[680px] flex items-center bg-[#090A0B] text-[#F4F0E8] overflow-hidden">
      <Image
        src="/home-dubai-evening.png"
        alt="Dubai waterfront architecture at twilight"
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#090A0B]/92 via-[#090A0B]/65 to-[#090A0B]/35" />

      <div className="relative z-10 max-w-[1600px] mx-auto w-full px-6 md:px-[6%] py-24">
        <SectionTag number="07" label="SIGNATURE EXPERIENCE" />
        <h2 className="mt-8 font-serif text-[clamp(2.8rem,6vw,5.6rem)] leading-[0.96] tracking-[-0.025em] max-w-4xl">
          YOUR NEXT CHAPTER
          <br />
          <em className="text-[#E6D7B2]">STARTS WITH AN ADDRESS.</em>
        </h2>
        <p className="mt-6 max-w-md text-[15px] text-[#E6D7B2]/80 leading-relaxed">
          Whether acquiring a coastal sanctuary or placing a signature residence on the market, every
          engagement begins with a quiet conversation.
        </p>
        <div className="mt-10">
          <Link
            href="/buy"
            className="inline-flex items-center gap-5 px-8 py-4 bg-[#F4F0E8] text-[#090A0B] text-[10px] font-semibold tracking-[0.22em] uppercase hover:bg-[#C5A253] transition-colors"
          >
            LET&apos;S FIND YOUR PROPERTY
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}

export function HomeJournal({ articles }: { articles: JournalEntry[] }) {
  if (!articles.length) return null

  return (
    <section className="bg-[#F4F0E8] text-[#090A0B] py-24 md:py-36">
      <div className="max-w-[1600px] mx-auto px-6 md:px-[6%]">
        <SectionTag number="08" label="INSIGHTS & JOURNAL" />

        <div className="mt-8 mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="font-serif text-[clamp(2.8rem,5vw,4.8rem)] leading-[0.98] tracking-[-0.025em]">
              THE URBAN CLASS <em className="text-[#77736B]">JOURNAL.</em>
            </h2>
            <p className="mt-4 text-[14px] text-[#77736B] max-w-md">
              Perspectives on Dubai architecture, prime market intelligence, and life across the city’s
              leading neighbourhoods.
            </p>
          </div>
          <Link
            href="/insights"
            className="inline-flex items-center gap-4 pb-2 border-b border-[#C5A253] text-[10px] font-semibold tracking-[0.22em] uppercase text-[#090A0B] hover:text-[#C5A253] transition-colors self-start md:self-end"
          >
            READ ALL INSIGHTS
            <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {articles.slice(0, 3).map((article, idx) => {
            const a = article.data
            const isLead = idx === 0
            return (
              <article
                key={article.slug}
                className={isLead ? 'lg:col-span-6' : 'lg:col-span-3'}
              >
                <Link
                  href={`/insights/${article.slug}`}
                  className={`editorial-image-wrap relative block bg-[#E6D7B2]/40 ${
                    isLead ? 'h-[320px] md:h-[400px]' : 'h-[240px] md:h-[260px]'
                  }`}
                >
                  <Image
                    src={a.image}
                    alt={a.title}
                    fill
                    sizes={isLead ? '(max-width: 1024px) 100vw, 50vw' : '(max-width: 1024px) 100vw, 25vw'}
                    className="object-cover"
                  />
                </Link>
                <div className="pt-5 space-y-3">
                  <div className="flex items-center gap-3 text-[9px] tracking-[0.22em] uppercase text-[#C5A253] font-semibold">
                    <span>{a.category}</span>
                    <span className="text-[#77736B]">·</span>
                    <span className="text-[#77736B]">{a.readTime}</span>
                  </div>
                  <Link href={`/insights/${article.slug}`} className="block group">
                    <h3
                      className={`font-serif text-[#090A0B] group-hover:text-[#C5A253] transition-colors leading-tight ${
                        isLead ? 'text-3xl md:text-4xl' : 'text-2xl'
                      }`}
                    >
                      {a.title}
                    </h3>
                  </Link>
                  <p className="text-[13px] text-[#77736B] line-clamp-3 leading-relaxed">
                    {a.description}
                  </p>
                  <p className="pt-1 text-[10px] tracking-[0.18em] uppercase text-[#090A0B]/70">
                    {a.publishedAt} · {a.author}
                  </p>
                </div>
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
      className="bg-[#090A0B] text-[#F4F0E8] py-24 md:py-36 border-t border-[#E6D7B2]/15"
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-[6%]">
        <SectionTag number="09" label="PRIVATE CONSULTATION" />

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          <div className="lg:col-span-5 space-y-6">
            <h2 className="font-serif text-[clamp(2.8rem,5vw,4.6rem)] leading-[0.98] tracking-[-0.025em]">
              YOUR NEXT CHAPTER
              <br />
              <em className="text-[#E6D7B2]">STARTS WITH AN ADDRESS.</em>
            </h2>
            <p className="text-[14px] text-[#77736B] leading-relaxed max-w-md">
              Share your criteria with our Dubai advisory team for confidential off-market access,
              private viewings, or portfolio guidance.
            </p>
            <div className="pt-6 border-t border-[#E6D7B2]/15 space-y-3 text-[13px] text-[#E6D7B2]/80">
              <p className="text-[10px] tracking-[0.22em] uppercase text-[#C5A253] font-semibold">
                DIFC PRIVATE OFFICE
              </p>
              <p>{BRAND.address}</p>
              <p>{BRAND.phone}</p>
              <p>{BRAND.email}</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm theme="dark" />
          </div>
        </div>
      </div>
    </section>
  )
}

export function HomePageFooter() {
  return <Footer />
}
