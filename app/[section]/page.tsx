import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react'
import { Shell } from '@/components/site/chrome'
import { Intro } from '@/components/site/discovery'
import { EnquiryForm } from '@/components/site/enquiry-form'
import { PropertySearch } from '@/components/site/property-search'
import { UcMonogram } from '@/components/site/uc-monogram'
import { cms } from '@/lib/cms'
import { BRAND, TEAM_MEMBERS, getWhatsAppUrl } from '@/lib/site-data'

const SECTION_TITLES: Record<string, string> = {
  buy: 'Buy Properties in Dubai',
  rent: 'Rent Luxury Residences in Dubai',
  'off-plan': 'Off-Plan Developments in Dubai',
  communities: 'Dubai Communities & Destinations',
  about: 'About Urban Class Properties',
  team: 'Our Advisory Team',
  contact: 'Contact & Private Consultation',
  'privacy-policy': 'Privacy Policy',
  terms: 'Terms & Conditions',
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ section: string }>
}): Promise<Metadata> {
  const { section } = await params
  const title = SECTION_TITLES[section]
  if (!title) return {}
  return { title }
}

export default async function SectionPage({
  params,
}: {
  params: Promise<{ section: string }>
}) {
  const { section } = await params

  if (section === 'buy' || section === 'rent') {
    const category = section === 'buy' ? 'Buy' : 'Rent'
    const allPublished = (await cms.getEntries('properties')).filter(
      (p) => p.data.status === 'published' && p.data.category === category
    )
    const facets = {
      locations: Array.from(new Set(allPublished.map((p) => p.data.location))).sort(),
      types: Array.from(new Set(allPublished.map((p) => p.data.type))).sort(),
      developers: Array.from(
        new Set(allPublished.map((p) => p.data.developer).filter((d): d is string => Boolean(d)))
      ).sort(),
    }

    return (
      <Shell>
        <div className="max-w-[1600px] mx-auto px-6 md:px-[6%] pb-24">
          <Intro
            eyebrow={`PORTFOLIO / ${category.toUpperCase()}`}
            title={
              category === 'Buy' ? (
                <>
                  Residences to <em className="text-[#77736B]">acquire.</em>
                </>
              ) : (
                <>
                  Residences to <em className="text-[#77736B]">inhabit.</em>
                </>
              )
            }
            description={
              category === 'Buy'
                ? 'A curated collection of waterfront villas, architectural penthouses, and private residences across Dubai.'
                : 'Turnkey villas and full-floor residences available for long-term private leasing.'
            }
          />
          <PropertySearch
            initialCategory={category}
            initialItems={allPublished.slice(0, 6)}
            initialTotal={allPublished.length}
            initialFacets={facets}
          />
        </div>
      </Shell>
    )
  }

  if (section === 'off-plan') {
    const projects = (await cms.getEntries('projects')).filter((e) => e.data.status === 'published')
    return (
      <Shell>
        <div className="max-w-[1600px] mx-auto px-6 md:px-[6%] pb-28">
          <Intro
            eyebrow="OFF-PLAN PROJECTS"
            title={
              <>
                The future, <em className="text-[#77736B]">well placed.</em>
              </>
            }
            description="Selected architectural developments across Dubai’s premier waterfront and master-planned districts."
          />

          <div className="pt-16 space-y-16">
            {projects.map((project, index) => {
              const p = project.data
              const reversed = index % 2 === 1
              return (
                <article
                  key={project.slug}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-16 border-b border-[#090A0B]/12"
                >
                  <Link
                    href={`/off-plan/${project.slug}`}
                    className={`editorial-image-wrap relative block h-[320px] md:h-[440px] lg:col-span-7 bg-[#E6D7B2]/30 ${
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
                    <div className="flex items-center justify-between text-[10px] tracking-[0.22em] uppercase text-[#C5A253] font-semibold">
                      <span>{p.location}</span>
                      <span>{p.completion}</span>
                    </div>
                    <Link href={`/off-plan/${project.slug}`} className="block group">
                      <h2 className="font-serif text-4xl text-[#090A0B] group-hover:text-[#C5A253] transition-colors">
                        {p.title}
                      </h2>
                    </Link>
                    <p className="text-[14px] text-[#77736B] leading-relaxed">{p.description}</p>
                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#090A0B]/12 text-[12px]">
                      <div>
                        <span className="block text-[9px] tracking-[0.2em] uppercase text-[#77736B]">
                          DEVELOPER
                        </span>
                        <span className="font-medium">{p.developer}</span>
                      </div>
                      <div>
                        <span className="block text-[9px] tracking-[0.2em] uppercase text-[#77736B]">
                          STARTING PRICE
                        </span>
                        <span className="font-serif text-xl">{p.price}</span>
                      </div>
                      <div>
                        <span className="block text-[9px] tracking-[0.2em] uppercase text-[#77736B]">
                          PAYMENT PLAN
                        </span>
                        <span>{p.payment}</span>
                      </div>
                      <div>
                        <span className="block text-[9px] tracking-[0.2em] uppercase text-[#77736B]">
                          PROPERTY TYPE
                        </span>
                        <span>{p.type || 'Residences'}</span>
                      </div>
                    </div>
                    <div className="pt-2">
                      <Link
                        href={`/off-plan/${project.slug}`}
                        className="inline-flex items-center gap-4 px-6 py-3.5 bg-[#090A0B] text-[#F4F0E8] text-[10px] font-semibold tracking-[0.2em] uppercase hover:bg-[#C5A253] hover:text-[#090A0B] transition-colors"
                      >
                        EXPLORE DEVELOPMENT <ArrowUpRight size={15} />
                      </Link>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </Shell>
    )
  }

  if (section === 'communities') {
    const [communities, properties] = await Promise.all([
      cms.getEntries('communities'),
      cms.getEntries('properties'),
    ])
    const publishedCommunities = communities.filter((c) => c.data.status === 'published')
    const publishedProperties = properties.filter((p) => p.data.status === 'published')

    return (
      <Shell>
        <div className="max-w-[1600px] mx-auto px-6 md:px-[6%] pb-28">
          <Intro
            eyebrow="COMMUNITIES"
            title={
              <>
                Destinations of <em className="text-[#77736B]">distinction.</em>
              </>
            }
            description="Explore the coastal islands, golf estates, and urban districts that define Dubai’s residential landscape."
          />

          <div className="pt-14 grid grid-cols-1 md:grid-cols-2 gap-10">
            {publishedCommunities.map((community) => {
              const count = publishedProperties.filter((p) =>
                p.data.location.toLowerCase().includes(community.data.title.toLowerCase())
              ).length
              return (
                <article key={community.slug} className="group border-b border-[#090A0B]/12 pb-10">
                  <Link
                    href={`/communities/${community.slug}`}
                    className="editorial-image-wrap relative block h-[320px] md:h-[380px] bg-[#090A0B]"
                  >
                    <Image
                      src={community.data.image}
                      alt={community.data.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 48vw"
                      className="object-cover"
                    />
                    {count > 0 && (
                      <span className="absolute top-4 left-4 px-3 py-1.5 bg-[#090A0B]/85 text-[#E6D7B2] text-[9px] tracking-[0.2em] uppercase">
                        {count} {count === 1 ? 'Residence' : 'Residences'}
                      </span>
                    )}
                  </Link>
                  <div className="pt-6 flex items-start justify-between gap-4">
                    <div className="space-y-2">
                      <p className="text-[10px] tracking-[0.22em] uppercase text-[#C5A253] font-semibold">
                        {community.data.location}
                      </p>
                      <Link href={`/communities/${community.slug}`}>
                        <h2 className="font-serif text-3xl text-[#090A0B] group-hover:text-[#C5A253] transition-colors">
                          {community.data.title}
                        </h2>
                      </Link>
                      <p className="text-[13px] text-[#77736B] leading-relaxed max-w-lg">
                        {community.data.description}
                      </p>
                    </div>
                    <Link
                      href={`/communities/${community.slug}`}
                      aria-label={`Explore ${community.data.title}`}
                      className="shrink-0 w-11 h-11 border border-[#090A0B]/20 flex items-center justify-center group-hover:bg-[#090A0B] group-hover:text-[#F4F0E8] transition-colors"
                    >
                      <ArrowUpRight size={17} />
                    </Link>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </Shell>
    )
  }

  if (section === 'about') {
    return (
      <Shell>
        <div className="max-w-[1600px] mx-auto px-6 md:px-[6%] pb-28">
          <Intro
            eyebrow="ABOUT URBAN CLASS"
            title={
              <>
                Beyond property.
                <br />
                <em className="text-[#77736B]">A class above.</em>
              </>
            }
            description="An independent Dubai real estate advisory built on architectural judgement, discretion, and long-term client relationships."
          />

          <div className="pt-16 grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
            <div className="lg:col-span-6 relative h-[420px] md:h-[580px] bg-[#090A0B]">
              <Image
                src="/images/advisory-lounge.jpg"
                alt="Urban Class Properties private client lounge"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="lg:col-span-6 space-y-6 relative">
              <div className="opacity-10 pointer-events-none mb-4">
                <UcMonogram className="w-16 h-16" strokeColor="#C5A253" textColor="#090A0B" />
              </div>
              <p className="text-[10px] tracking-[0.24em] uppercase text-[#C5A253] font-semibold">
                OUR PERSPECTIVE
              </p>
              <h2 className="font-serif text-4xl md:text-5xl text-[#090A0B] leading-tight">
                Private wealth standards for residential real estate.
              </h2>
              <p className="text-[15px] text-[#77736B] leading-[1.9]">
                Urban Class Properties was established to offer an alternative to transactional property
                portals. We represent buyers, tenants, and sellers across Dubai’s most established coastal
                and master-planned communities with measured, objective advice.
              </p>
              <p className="text-[15px] text-[#77736B] leading-[1.9]">
                Every property mandate begins with architectural scrutiny: natural light, proportion,
                orientation, and enduring neighbourhood fundamentals. Whether sourcing a primary residence
                or allocating capital into a boutique off-plan development, our counsel remains personal
                from first conversation to handover.
              </p>
              <div className="pt-4 flex flex-wrap gap-6">
                <Link
                  href="/team"
                  className="inline-flex items-center gap-4 px-7 py-4 bg-[#090A0B] text-[#F4F0E8] text-[10px] font-semibold tracking-[0.2em] uppercase hover:bg-[#C5A253] hover:text-[#090A0B] transition-colors"
                >
                  MEET OUR TEAM <ArrowUpRight size={15} />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-4 px-7 py-4 border border-[#090A0B]/25 text-[10px] font-semibold tracking-[0.2em] uppercase hover:border-[#C5A253] transition-colors"
                >
                  ARRANGE A CONSULTATION <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Shell>
    )
  }

  if (section === 'team') {
    return (
      <Shell>
        <div className="max-w-[1600px] mx-auto px-6 md:px-[6%] pb-28">
          <Intro
            eyebrow="OUR TEAM"
            title={
              <>
                Advisors with <em className="text-[#77736B]">perspective.</em>
              </>
            }
            description="Senior specialists combining architectural literacy, market intelligence, and discreet client representation in Dubai."
          />

          <div className="pt-16 grid grid-cols-1 md:grid-cols-2 gap-12">
            {TEAM_MEMBERS.map((member) => (
              <article key={member.slug} className="border-b border-[#090A0B]/12 pb-12 space-y-6">
                <div className="editorial-image-wrap relative h-[320px] md:h-[380px] bg-[#090A0B]">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 48vw"
                    className="object-cover"
                  />
                </div>
                <div className="space-y-3">
                  <p className="text-[10px] tracking-[0.22em] uppercase text-[#C5A253] font-semibold">
                    {member.role}
                  </p>
                  <h2 className="font-serif text-3xl text-[#090A0B]">{member.name}</h2>
                  <p className="text-[12px] text-[#090A0B]/70 font-medium">
                    Focus: {member.specialty} · Languages: {member.languages.join(', ')}
                  </p>
                  <p className="text-[14px] text-[#77736B] leading-relaxed">{member.bio}</p>
                  <div className="pt-3 flex flex-wrap gap-5 text-[10px] tracking-[0.18em] uppercase font-semibold">
                    <a
                      href={`mailto:${member.email}`}
                      className="inline-flex items-center gap-2 text-[#090A0B] hover:text-[#C5A253]"
                    >
                      <Mail size={14} className="text-[#C5A253]" /> Email Advisor
                    </a>
                    <a
                      href={getWhatsAppUrl(`Hello ${member.name}, I would like to arrange a consultation.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[#090A0B] hover:text-[#C5A253]"
                    >
                      <MessageCircle size={14} className="text-[#C5A253]" /> WhatsApp
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Shell>
    )
  }

  if (section === 'contact') {
    return (
      <Shell>
        <div className="max-w-[1600px] mx-auto px-6 md:px-[6%] pb-28">
          <Intro
            eyebrow="CONTACT"
            title={
              <>
                Let&apos;s discuss <em className="text-[#77736B]">your next move.</em>
              </>
            }
            description="Whether acquiring, leasing, or positioning an exceptional residence, every engagement begins with a confidential conversation."
          />

          <div className="pt-16 grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
            <div className="lg:col-span-5 space-y-8">
              <div className="relative h-[300px] bg-[#090A0B]">
                <Image
                  src="/images/advisory-lounge.jpg"
                  alt="Urban Class Properties DIFC office"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="space-y-4 text-[14px] text-[#77736B]">
                <p className="text-[10px] tracking-[0.22em] uppercase text-[#C5A253] font-semibold">
                  DIFC PRIVATE OFFICE
                </p>
                <p className="text-[#090A0B] font-medium">{BRAND.address}</p>
                <p>Telephone: {BRAND.phone}</p>
                <p>Email: {BRAND.email}</p>
                <p className="text-[12px] pt-2 border-t border-[#090A0B]/12">{BRAND.reraNote}</p>
              </div>
            </div>

            <div className="lg:col-span-7 bg-[#090A0B] text-[#F4F0E8] p-8 md:p-12">
              <p className="text-[10px] tracking-[0.24em] uppercase text-[#C5A253] font-semibold mb-3">
                PRIVATE ENQUIRY
              </p>
              <h2 className="font-serif text-3xl md:text-4xl mb-8">Arrange a consultation</h2>
              <EnquiryForm theme="dark" />
            </div>
          </div>
        </div>
      </Shell>
    )
  }

  if (section === 'privacy-policy' || section === 'terms') {
    const isPrivacy = section === 'privacy-policy'
    return (
      <Shell>
        <div className="max-w-4xl mx-auto px-6 py-20 space-y-8">
          <Intro
            eyebrow={isPrivacy ? 'PRIVACY POLICY' : 'TERMS & CONDITIONS'}
            title={isPrivacy ? 'Privacy Policy.' : 'Terms & Conditions.'}
            description="Urban Class Properties — Dubai, United Arab Emirates."
          />
          <div className="space-y-5 text-[15px] text-[#77736B] leading-[1.9]">
            <p>
              {isPrivacy
                ? 'Urban Class Properties respects client confidentiality and processes personal contact details solely for responding to property enquiries, arranging private viewings, and fulfilling advisory mandates in accordance with applicable UAE data protection standards.'
                : 'Property details, floor areas, guide prices, and off-plan payment schedules presented on this website are provided for informational purposes and remain subject to formal contract documentation, developer terms, and Dubai Land Department registration.'}
            </p>
            <p>
              For any questions regarding these terms or your data rights, please contact{' '}
              <a href={`mailto:${BRAND.email}`} className="text-[#090A0B] underline underline-offset-4">
                {BRAND.email}
              </a>
              .
            </p>
          </div>
        </div>
      </Shell>
    )
  }

  notFound()
}
