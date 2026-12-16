import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight, Mail, MapPin, MessageCircle } from 'lucide-react'
import { CardImageSlider } from '@/components/site/card-image-slider'
import { Shell } from '@/components/site/chrome'
import { Intro } from '@/components/site/discovery'
import { EnquiryForm } from '@/components/site/enquiry-form'
import { PropertySearch } from '@/components/site/property-search'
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
  'cookie-policy': 'Cookie Policy',
  disclaimer: 'Website Disclaimer',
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

const ABOUT_PILLARS = [
  { num: '01', title: 'Understand.', text: 'Listening carefully to your lifestyle, architectural preferences, and long-term horizon before presenting a single option.' },
  { num: '02', title: 'Curate.', text: 'Filtering the market to residences with enduring proportion, natural light, and strong neighbourhood fundamentals.' },
  { num: '03', title: 'Advise.', text: 'Providing candid, market-led perspective on pricing, masterplan evolution, and developer delivery records.' },
  { num: '04', title: 'Deliver.', text: 'Managing private viewings, negotiation, and transfer coordination with discretion from first conversation to handover.' },
]

export default async function SectionPage({
  params,
  searchParams,
}: {
  params: Promise<{ section: string }>
  searchParams: Promise<{ type?: string; location?: string; status?: string }>
}) {
  const { section } = await params
  const query = await searchParams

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

    const initialType = query.type || ''
    const initialLocation = query.location || ''
    const initialFiltered = allPublished.filter(
      (p) =>
        (!initialType || p.data.type.toLowerCase() === initialType.toLowerCase()) &&
        (!initialLocation || p.data.location.toLowerCase().includes(initialLocation.toLowerCase()))
    )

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
                ? 'A curated collection of waterfront villas, architectural penthouses, townhouses, and private residences across Dubai.'
                : 'Turnkey villas and full-floor residences available for long-term private leasing.'
            }
          />
          <PropertySearch
            initialCategory={category}
            initialItems={initialFiltered.slice(0, 6)}
            initialTotal={initialFiltered.length}
            initialFacets={facets}
            initialType={initialType}
            initialLocation={initialLocation}
          />
        </div>
      </Shell>
    )
  }

  if (section === 'off-plan') {
    const allProjects = (await cms.getEntries('projects')).filter((e) => e.data.status === 'published')
    const filterLoc = (query.location || '').toLowerCase()
    const filterStatus = (query.status || '').toLowerCase()
    const projects = allProjects.filter((proj) => {
      if (filterLoc && !proj.data.location.toLowerCase().includes(filterLoc)) return false
      if (filterStatus === 'new-launches' && proj.data.projectStatus && proj.data.projectStatus !== 'New Launch') {
        return false
      }
      if (filterStatus === 'featured' && proj.data.projectStatus && proj.data.projectStatus !== 'Featured') {
        return false
      }
      return true
    })

    return (
      <Shell>
        <div className="max-w-[1600px] mx-auto px-6 md:px-[6%] pb-20">
          <Intro
            eyebrow="OFF-PLAN PROJECTS"
            title={
              <>
                The future, <em className="text-[#77736B]">well placed.</em>
              </>
            }
            description="Selected architectural developments across Dubai’s premier waterfront and master-planned districts."
          />

          <div className="pt-12 divide-y divide-[#111111]/12" id="developers">
            {projects.length === 0 ? (
              <div className="py-16 text-center space-y-4">
                <h2 className="font-serif text-3xl text-[#111111]">No matching developments found.</h2>
                <Link
                  href="/off-plan"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#111111] text-white text-[10px] font-semibold tracking-[0.2em] uppercase"
                >
                  VIEW ALL DEVELOPMENTS <ArrowUpRight size={14} />
                </Link>
              </div>
            ) : (
              projects.map((project, index) => {
                const p = project.data
                const reversed = index % 2 === 1
                return (
                  <article
                    key={project.slug}
                    className="py-12 first:pt-0 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
                  >
                    <div
                      className={`relative h-[300px] md:h-[400px] lg:col-span-6 bg-[#111111] ${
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
                        <span>{p.completion}</span>
                      </div>
                      <Link href={`/off-plan/${project.slug}`} className="block group">
                        <h2 className="font-serif text-3xl md:text-4xl text-[#111111] group-hover:text-[#C5A253] transition-colors">
                          {p.title}
                        </h2>
                      </Link>
                      <p className="text-[14px] text-[#77736B] leading-relaxed">{p.description}</p>
                      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#111111]/12 text-[12px]">
                        <div>
                          <span className="block text-[9px] tracking-[0.2em] uppercase text-[#77736B]">
                            DEVELOPER
                          </span>
                          <span className="font-medium text-[#111111]">{p.developer}</span>
                        </div>
                        <div>
                          <span className="block text-[9px] tracking-[0.2em] uppercase text-[#77736B]">
                            STARTING PRICE
                          </span>
                          <span className="font-serif text-xl text-[#111111]">{p.price}</span>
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
                          className="inline-flex items-center gap-3 px-6 py-3.5 bg-[#111111] text-white text-[10px] font-semibold tracking-[0.2em] uppercase hover:bg-[#C5A253] hover:text-[#111111] transition-colors"
                        >
                          EXPLORE DEVELOPMENT <ArrowUpRight size={15} />
                        </Link>
                      </div>
                    </div>
                  </article>
                )
              })
            )}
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

          <div className="pt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            {publishedCommunities.map((community) => {
              const count = publishedProperties.filter((p) =>
                p.data.location.toLowerCase().includes(community.data.title.toLowerCase())
              ).length
              return (
                <article
                  key={community.slug}
                  className="group bg-white border border-[#111111]/10 hover:border-[#C5A253]/60 transition-colors"
                >
                  <Link
                    href={`/communities/${community.slug}`}
                    className="editorial-image-wrap relative block h-[300px] md:h-[340px] bg-[#111111]"
                  >
                    <Image
                      src={community.data.image}
                      alt={community.data.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 48vw"
                      className="object-cover"
                    />
                    {count > 0 && (
                      <span className="pointer-events-none absolute top-4 left-4 z-10 px-3 py-1.5 bg-[#111111]/90 text-white text-[9px] tracking-[0.2em] uppercase font-semibold">
                        {count} {count === 1 ? 'Residence' : 'Residences'}
                      </span>
                    )}
                  </Link>
                  <div className="p-6 md:p-7 flex items-start justify-between gap-4">
                    <div className="space-y-2">
                      <p className="text-[10px] tracking-[0.22em] uppercase text-[#C5A253] font-semibold">
                        {community.data.location}
                      </p>
                      <Link href={`/communities/${community.slug}`}>
                        <h2 className="font-serif text-3xl text-[#111111] group-hover:text-[#C5A253] transition-colors">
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
                      className="shrink-0 w-10 h-10 border border-[#111111]/15 flex items-center justify-center group-hover:bg-[#111111] group-hover:text-white transition-colors"
                    >
                      <ArrowUpRight size={16} />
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
        {/* 01 Hero */}
        <div className="max-w-[1600px] mx-auto px-6 md:px-[6%] pb-20">
          <Intro
            eyebrow="ABOUT URBAN CLASS"
            title={
              <>
                DEFINED BY <em className="text-[#77736B]">DISTINCTION.</em>
              </>
            }
            description="An independent Dubai real estate advisory built on architectural judgement, discretion, and long-term client relationships."
          />

          {/* 02 Our Story */}
          <div className="py-16 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center border-b border-[#111111]/12">
            <div className="lg:col-span-6 relative h-[380px] md:h-[500px] bg-[#111111]">
              <Image
                src="/images/advisory-lounge.jpg"
                alt="Urban Class Properties private client lounge"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="lg:col-span-6 space-y-5">
              <p className="text-[10px] tracking-[0.24em] uppercase text-[#C5A253] font-semibold">
                OUR STORY
              </p>
              <h2 className="font-serif text-4xl md:text-5xl text-[#171716] leading-tight">
                MORE THAN PROPERTY.
                <br />
                <em className="text-[#77736B]">A PERSPECTIVE.</em>
              </h2>
              <p className="text-[15px] text-[#77736B] leading-[1.9]">
                Urban Class Properties was established to offer a considered alternative to high-volume
                property portals. We represent buyers, tenants, and sellers across Dubai’s coastal islands
                and master-planned estates with measured, objective counsel.
              </p>
              <p className="text-[15px] text-[#77736B] leading-[1.9]">
                Every mandate begins with architectural scrutiny—natural light, proportion, orientation,
                and enduring neighbourhood fundamentals—ensuring our clients step into addresses of real
                substance.
              </p>
            </div>
          </div>

          {/* 03 Our Philosophy & 04 Our Approach */}
          <div id="approach" className="py-24 border-b border-[#171716]/12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-14 items-end">
              <div className="lg:col-span-7">
                <p className="text-[10px] tracking-[0.24em] uppercase text-[#C5A253] font-semibold mb-3">
                  OUR APPROACH
                </p>
                <h2 className="font-serif text-4xl md:text-5xl text-[#171716]">
                  Four pillars of <em className="text-[#77736B]">private advisory.</em>
                </h2>
              </div>
              <p className="lg:col-span-5 text-[14px] text-[#77736B] leading-relaxed">
                Exceptional property selection, personalised service, clear market understanding, and
                lasting client relationships.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {ABOUT_PILLARS.map((pillar) => (
                <div key={pillar.num} className="p-8 bg-white border border-[#171716]/10 space-y-4">
                  <span className="font-serif text-3xl text-[#C5A253] block">{pillar.num}.</span>
                  <h3 className="font-serif text-3xl text-[#171716]">{pillar.title}</h3>
                  <p className="text-[13px] text-[#77736B] leading-relaxed">{pillar.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 05 Team Preview */}
          <div className="py-24 border-b border-[#171716]/12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <p className="text-[10px] tracking-[0.24em] uppercase text-[#C5A253] font-semibold mb-3">
                  OUR TEAM
                </p>
                <h2 className="font-serif text-4xl md:text-5xl text-[#171716]">
                  Senior <em className="text-[#77736B]">advisors.</em>
                </h2>
              </div>
              <Link
                href="/team"
                className="inline-flex items-center gap-3 pb-1.5 border-b border-[#C5A253] text-[10px] font-semibold tracking-[0.2em] uppercase"
              >
                VIEW FULL DIRECTORY <ArrowUpRight size={14} />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {TEAM_MEMBERS.map((m) => (
                <Link key={m.slug} href={`/team/${m.slug}`} className="group space-y-4">
                  <div className="editorial-image-wrap relative h-72 bg-[#090A0B]">
                    <Image src={m.image} alt={m.name} fill sizes="25vw" className="object-cover" />
                  </div>
                  <div>
                    <p className="text-[9px] tracking-[0.2em] uppercase text-[#C5A253] font-semibold">
                      {m.role}
                    </p>
                    <h3 className="font-serif text-2xl text-[#171716] group-hover:text-[#C5A253] mt-1">
                      {m.name}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* 06 Commitment & 07 Contact CTA */}
          <div className="mt-20 bg-[#090A0B] text-[#F4F0E8] p-10 md:p-16 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
            <div className="space-y-4 max-w-2xl">
              <p className="text-[10px] tracking-[0.24em] uppercase text-[#C5A253] font-semibold">
                OUR COMMITMENT
              </p>
              <h2 className="font-serif text-4xl md:text-5xl">
                EXCELLENCE IN <em className="text-[#E6D7B2]">EVERY ADDRESS.</em>
              </h2>
              <p className="text-[14px] text-[#77736B] leading-relaxed">
                Speak with our Dubai private office to discuss your acquisition, leasing, or off-plan
                requirements in confidence.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-4 px-8 py-4 bg-[#C5A253] text-[#090A0B] text-[10px] font-semibold tracking-[0.22em] uppercase shrink-0 self-start lg:self-center"
            >
              START A CONVERSATION <ArrowUpRight size={15} />
            </Link>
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

          <div className="pt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            {TEAM_MEMBERS.map((member) => (
              <article
                key={member.slug}
                className="bg-white border border-[#111111]/10 hover:border-[#C5A253]/60 transition-colors"
              >
                <Link
                  href={`/team/${member.slug}`}
                  className="editorial-image-wrap relative block h-[300px] md:h-[340px] bg-[#111111]"
                >
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 48vw"
                    className="object-cover"
                  />
                </Link>
                <div className="p-7 space-y-3">
                  <p className="text-[10px] tracking-[0.22em] uppercase text-[#C5A253] font-semibold">
                    {member.role}
                  </p>
                  <Link href={`/team/${member.slug}`} className="block group">
                    <h2 className="font-serif text-3xl text-[#111111] group-hover:text-[#C5A253] transition-colors">
                      {member.name}
                    </h2>
                  </Link>
                  <p className="text-[12px] text-[#111111]/75 font-medium">
                    Focus: {member.specialty} · Languages: {member.languages.join(', ')}
                  </p>
                  <p className="text-[14px] text-[#77736B] leading-relaxed">{member.bio}</p>
                  <div className="pt-4 border-t border-[#111111]/10 flex flex-wrap items-center gap-6 text-[10px] tracking-[0.18em] uppercase font-semibold">
                    <Link
                      href={`/team/${member.slug}`}
                      className="inline-flex items-center gap-2 text-[#111111] hover:text-[#C5A253] transition-colors"
                    >
                      VIEW PROFILE <ArrowUpRight size={14} className="text-[#C5A253]" />
                    </Link>
                    <a
                      href={`mailto:${member.email}`}
                      className="inline-flex items-center gap-2 text-[#77736B] hover:text-[#111111] transition-colors"
                    >
                      <Mail size={14} className="text-[#C5A253]" /> Email
                    </a>
                    <a
                      href={getWhatsAppUrl(`Hello ${member.name}, I would like to arrange a consultation.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[#77736B] hover:text-[#111111] transition-colors"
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
                LET&apos;S START A <em className="text-[#77736B]">CONVERSATION.</em>
              </>
            }
            description="Whether you are exploring Dubai’s property market, seeking an exceptional residence or considering your next investment, our team is here to assist."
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
                <p className="text-[#171716] font-medium flex items-start gap-2">
                  <MapPin size={16} className="text-[#C5A253] mt-0.5 shrink-0" />
                  <span>{BRAND.address}</span>
                </p>
                <p>Telephone: {BRAND.phone}</p>
                <p>Email: {BRAND.email}</p>
                <p>Business Hours: Monday – Saturday, 09:00 – 19:00 GST</p>
                <div className="pt-3 border-t border-[#171716]/12">
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(BRAND.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#171716] hover:text-[#C5A253]"
                  >
                    OPEN OFFICE IN GOOGLE MAPS <ArrowUpRight size={14} />
                  </a>
                </div>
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

  if (
    section === 'privacy-policy' ||
    section === 'terms' ||
    section === 'cookie-policy' ||
    section === 'disclaimer'
  ) {
    const legalContent: Record<
      string,
      { eyebrow: string; title: string; effective: string; sections: { heading: string; body: string }[] }
    > = {
      'privacy-policy': {
        eyebrow: 'LEGAL / PRIVACY POLICY',
        title: 'Privacy Policy.',
        effective: 'Effective Date: December 2026',
        sections: [
          {
            heading: '1. Introduction',
            body: 'Urban Class Properties respects client confidentiality and is committed to protecting personal information collected through this website in accordance with applicable UAE and Dubai data protection standards.',
          },
          {
            heading: '2. Information We Collect',
            body: 'We collect personal information you voluntarily submit through enquiry forms—including your full name, email address, telephone number, property preferences, and message—as well as essential technical session data required for site functionality.',
          },
          {
            heading: '3. Cookies & Tracking Technologies',
            body: 'Essential cookies support core functionality such as shortlist persistence and consent state. Optional analytics or marketing cookies are activated only where you have provided explicit consent via our cookie preference controls.',
          },
          {
            heading: '4. How Information Is Used & Shared',
            body: 'Submitted details are used strictly to respond to property enquiries, arrange private viewings, and provide requested advisory services. We do not sell personal data to third parties. Information may be shared with authorised service providers or regulatory bodies where required by UAE law.',
          },
          {
            heading: '5. Storage, Retention & Your Rights',
            body: 'Personal data is stored with appropriate technical and organisational safeguards and retained only for as long as necessary to fulfil advisory purposes or legal obligations. You may request access, correction, or deletion of your personal data at any time.',
          },
          {
            heading: '6. Contact & Policy Updates',
            body: `For privacy requests or questions regarding updates to this policy, please contact ${BRAND.email}. Note: This legal template should be reviewed by an authorised legal representative prior to final regulatory publication.`,
          },
        ],
      },
      terms: {
        eyebrow: 'LEGAL / TERMS & CONDITIONS',
        title: 'Terms & Conditions.',
        effective: 'Effective Date: December 2026',
        sections: [
          {
            heading: '1. Acceptance & Website Usage',
            body: 'By accessing this website, you agree to use its content solely for lawful personal or prospective property evaluation purposes and not to reproduce, scrape, or redistribute materials without written consent.',
          },
          {
            heading: '2. Property Information, Photographs & Pricing',
            body: 'All property descriptions, architectural specifications, floor areas, photographs, and guide prices are presented for informational purposes only and remain subject to change, prior sale or lease, and formal contract documentation.',
          },
          {
            heading: '3. Intellectual Property',
            body: 'All Urban Class Properties branding, the UC monogram, editorial copy, and curated visual assets remain the intellectual property of Urban Class Properties or its respective licensors.',
          },
          {
            heading: '4. Limitation of Liability & Third-Party Links',
            body: 'Urban Class Properties makes no warranty regarding uninterrupted availability or third-party external websites linked from this platform and shall not be liable for indirect losses arising from reliance on indicative listing content.',
          },
          {
            heading: '5. Governing Law & Jurisdiction',
            body: `These terms are governed by the applicable laws of the Emirate of Dubai and the United Arab Emirates. Questions may be directed to ${BRAND.email}.`,
          },
        ],
      },
      'cookie-policy': {
        eyebrow: 'LEGAL / COOKIE POLICY',
        title: 'Cookie Policy.',
        effective: 'Effective Date: December 2026',
        sections: [
          {
            heading: '1. What Cookies Are',
            body: 'Cookies and local storage entries are small files placed on your device to preserve preferences, remember shortlisted residences, and support reliable website performance.',
          },
          {
            heading: '2. Categories of Cookies',
            body: 'Essential cookies are required for core navigation, shortlist storage, and recording your consent choice. Analytics and marketing cookies remain inactive unless explicitly accepted through our cookie preferences banner.',
          },
          {
            heading: '3. Managing Preferences',
            body: `You can adjust or withdraw non-essential cookie consent at any time via your browser settings or by clearing site data. For assistance, contact ${BRAND.email}.`,
          },
        ],
      },
      disclaimer: {
        eyebrow: 'LEGAL / WEBSITE DISCLAIMER',
        title: 'Website Disclaimer.',
        effective: 'Effective Date: December 2026',
        sections: [
          {
            heading: '1. General Information Only',
            body: 'Content published on the Urban Class Properties website—including market insights, community guides, and property briefs—is provided for general informational purposes and does not constitute financial, tax, or legal advice.',
          },
          {
            heading: '2. Indicative Pricing, Availability & Off-Plan Schedules',
            body: 'Guide prices, completion dates, and off-plan payment schedules are indicative and subject to developer updates, Dubai Land Department registration, and executed sale and purchase agreements.',
          },
          {
            heading: '3. No Guarantee of Returns',
            body: `Real estate values and rental yields fluctuate with market conditions; no representation or guarantee of future capital appreciation or investment return is implied. Enquiries may be directed to ${BRAND.email}.`,
          },
        ],
      },
    }

    const doc = legalContent[section]
    return (
      <Shell>
        <div className="max-w-4xl mx-auto px-6 py-16 md:py-24 space-y-10">
          <Intro eyebrow={doc.eyebrow} title={doc.title} description={doc.effective} />

          <div className="p-5 bg-white border border-[#171716]/12 text-[12px] text-[#77736B] leading-relaxed">
            <strong className="text-[#171716] uppercase tracking-[0.14em] text-[10px] mr-2">
              Legal Notice:
            </strong>
            This document is a structured legal template and should be reviewed and approved by Urban Class
            Properties&apos; authorised legal representative prior to formal publication.
          </div>

          <nav aria-label="Table of contents" className="border-y border-[#171716]/12 py-5">
            <p className="text-[9px] tracking-[0.22em] uppercase text-[#C5A253] font-semibold mb-3">
              CONTENTS
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[13px] text-[#171716]">
              {doc.sections.map((s) => {
                const id = s.heading.toLowerCase().replace(/[^a-z0-9]+/g, '-')
                return (
                  <li key={id}>
                    <a href={`#${id}`} className="hover:text-[#C5A253] transition-colors">
                      {s.heading}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="space-y-8 pt-2">
            {doc.sections.map((s) => {
              const id = s.heading.toLowerCase().replace(/[^a-z0-9]+/g, '-')
              return (
                <section id={id} key={s.heading} className="space-y-3 pb-6 border-b border-[#171716]/10 scroll-mt-28">
                  <h2 className="font-serif text-2xl md:text-3xl text-[#171716]">{s.heading}</h2>
                  <p className="text-[15px] text-[#77736B] leading-[1.9]">{s.body}</p>
                </section>
              )
            })}
          </div>
        </div>
      </Shell>
    )
  }

  notFound()
}
