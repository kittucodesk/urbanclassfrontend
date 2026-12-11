import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight, Check, MapPin, MessageCircle } from 'lucide-react'
import { Shell } from '@/components/site/chrome'
import { Intro, PropertyCard } from '@/components/site/discovery'
import { EnquiryForm } from '@/components/site/enquiry-form'
import { PropertyGallery } from '@/components/site/property-gallery'
import { ShortlistButton } from '@/components/site/shortlist-provider'
import { cms } from '@/lib/cms'
import { getWhatsAppUrl } from '@/lib/site-data'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ section: string; slug: string }>
}): Promise<Metadata> {
  const { section, slug } = await params
  if (section === 'property') {
    const entry = await cms.getEntry('properties', slug)
    if (entry) {
      return {
        title: entry.data.title,
        description: entry.data.description,
        openGraph: { title: entry.data.title, description: entry.data.description, images: [entry.data.image] },
      }
    }
  }
  if (section === 'communities') {
    const entry = await cms.getEntry('communities', slug)
    if (entry) {
      return {
        title: `${entry.data.title} — Dubai Community Guide`,
        description: entry.data.description,
        openGraph: { title: entry.data.title, description: entry.data.description, images: [entry.data.image] },
      }
    }
  }
  if (section === 'off-plan') {
    const entry = await cms.getEntry('projects', slug)
    if (entry) {
      return {
        title: `${entry.data.title} — Off-Plan Development`,
        description: entry.data.description,
        openGraph: { title: entry.data.title, description: entry.data.description, images: [entry.data.image] },
      }
    }
  }
  return {}
}

export default async function DetailPage({
  params,
}: {
  params: Promise<{ section: string; slug: string }>
}) {
  const { section, slug } = await params

  if (section === 'property') {
    const property = await cms.getEntry('properties', slug)
    if (!property || property.data.status !== 'published') notFound()
    const p = property.data
    const gallery = p.gallery?.length ? p.gallery : [p.image]
    const amenities = p.amenities?.length
      ? p.amenities
      : ['Private Outdoor Terrace', 'Architectural Lighting', 'Dedicated Parking', '24-Hour Security']

    // Phase 6: Similar properties must strictly match Buy/Rent category and prioritise matching type/location
    const similar = (await cms.getEntries('properties'))
      .filter(
        (item) =>
          item.slug !== slug &&
          item.data.status === 'published' &&
          item.data.category === p.category
      )
      .sort((a, b) => {
        const scoreA =
          (a.data.type === p.type ? 2 : 0) +
          (a.data.location === p.location ? 1 : 0)
        const scoreB =
          (b.data.type === p.type ? 2 : 0) +
          (b.data.location === p.location ? 1 : 0)
        return scoreB - scoreA
      })
      .slice(0, 2)

    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'RealEstateListing',
      name: p.title,
      description: p.description,
      image: p.image,
      address: {
        '@type': 'PostalAddress',
        addressLocality: p.location,
        addressCountry: 'AE',
      },
    }

    const agentHref = p.agentSlug ? `/team/${p.agentSlug}` : '/team/tariq-al-mansoor'

    return (
      <Shell>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <div className="max-w-[1600px] mx-auto px-6 md:px-[6%] pb-28">
          <Intro
            eyebrow={`${p.category.toUpperCase()} / ${p.type.toUpperCase()}`}
            title={
              <>
                {p.title}
                <em className="text-[#C5A253]">.</em>
              </>
            }
            description={p.location}
          />

          <div className="pt-8 flex flex-wrap items-center justify-between gap-4">
            <span className="text-[10px] tracking-[0.22em] uppercase text-[#77736B]">
              REF: {p.referenceNumber || `UCP-${slug.slice(0, 6).toUpperCase()}`} ·{' '}
              {p.completionStatus || 'Ready'}
            </span>
            <ShortlistButton
              slug={property.slug}
              showLabel
              className="px-4 py-2.5 border border-[#171716]/20 hover:border-[#C5A253]"
            />
          </div>

          <div className="pt-6">
            <PropertyGallery images={gallery} title={p.title} />
          </div>

          <div className="pt-14 grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
            <div className="lg:col-span-7 space-y-12">
              <div className="space-y-5">
                <p className="text-[10px] tracking-[0.24em] uppercase text-[#C5A253] font-semibold">
                  ARCHITECTURAL OVERVIEW
                </p>
                <h2 className="font-serif text-4xl md:text-5xl text-[#171716] leading-tight">
                  {p.collectionTag || 'A considered residence'} in {p.location}.
                </h2>
                <p className="text-[15px] text-[#77736B] leading-[1.9]">{p.description}</p>
                {property.body && (
                  <div className="text-[15px] text-[#77736B] leading-[1.9] space-y-4 whitespace-pre-line">
                    {property.body}
                  </div>
                )}
              </div>

              <div className="pt-8 border-t border-[#171716]/12">
                <p className="text-[10px] tracking-[0.24em] uppercase text-[#C5A253] font-semibold mb-6">
                  RESIDENCE SPECIFICATIONS
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-8 gap-x-6">
                  <div>
                    <span className="font-serif text-3xl text-[#171716] block">{p.bedrooms}</span>
                    <span className="text-[9px] tracking-[0.2em] uppercase text-[#77736B] font-semibold">
                      BEDROOMS
                    </span>
                  </div>
                  <div>
                    <span className="font-serif text-3xl text-[#171716] block">{p.bathrooms}</span>
                    <span className="text-[9px] tracking-[0.2em] uppercase text-[#77736B] font-semibold">
                      BATHROOMS
                    </span>
                  </div>
                  <div>
                    <span className="font-serif text-3xl text-[#171716] block">{p.size}</span>
                    <span className="text-[9px] tracking-[0.2em] uppercase text-[#77736B] font-semibold">
                      BUILT-UP AREA
                    </span>
                  </div>
                  {p.plotArea && (
                    <div>
                      <span className="font-serif text-2xl text-[#171716] block">{p.plotArea}</span>
                      <span className="text-[9px] tracking-[0.2em] uppercase text-[#77736B] font-semibold">
                        PLOT AREA
                      </span>
                    </div>
                  )}
                  <div>
                    <span className="font-serif text-2xl text-[#171716] block">{p.type}</span>
                    <span className="text-[9px] tracking-[0.2em] uppercase text-[#77736B] font-semibold">
                      PROPERTY TYPE
                    </span>
                  </div>
                  <div>
                    <span className="font-serif text-2xl text-[#171716] block">
                      {p.furnishing || 'Unfurnished'}
                    </span>
                    <span className="text-[9px] tracking-[0.2em] uppercase text-[#77736B] font-semibold">
                      FURNISHING
                    </span>
                  </div>
                  {p.developer && (
                    <div>
                      <span className="font-serif text-2xl text-[#171716] block">{p.developer}</span>
                      <span className="text-[9px] tracking-[0.2em] uppercase text-[#77736B] font-semibold">
                        DEVELOPER
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-8 border-t border-[#171716]/12">
                <p className="text-[10px] tracking-[0.24em] uppercase text-[#C5A253] font-semibold mb-6">
                  AMENITIES &amp; FACILITIES
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {amenities.map((amenity) => (
                    <div
                      key={amenity}
                      className="flex items-center gap-3 py-2.5 border-b border-[#171716]/8 text-[13px] text-[#171716]"
                    >
                      <Check size={14} className="text-[#C5A253] shrink-0" />
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                <div className="p-7 border border-[#171716]/12 bg-white space-y-3">
                  <p className="text-[10px] tracking-[0.22em] uppercase text-[#C5A253] font-semibold">
                    FLOOR PLANS
                  </p>
                  <h3 className="font-serif text-2xl text-[#171716]">Architectural Layouts</h3>
                  <p className="text-[13px] text-[#77736B] leading-relaxed">
                    Detailed CAD floor plans and room schedules are available on private request.
                  </p>
                  <a
                    href={getWhatsAppUrl(`Hello Urban Class Properties, please share the floor plans for ${p.title}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 pt-2 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#171716] hover:text-[#C5A253]"
                  >
                    REQUEST FLOOR PLAN <ArrowUpRight size={14} />
                  </a>
                </div>

                <div className="p-7 border border-[#171716]/12 bg-white space-y-3">
                  <p className="text-[10px] tracking-[0.22em] uppercase text-[#C5A253] font-semibold">
                    LOCATION &amp; MAP
                  </p>
                  <h3 className="font-serif text-2xl text-[#171716] flex items-center gap-2">
                    <MapPin size={18} className="text-[#C5A253]" />
                    {p.location}
                  </h3>
                  <p className="text-[13px] text-[#77736B] leading-relaxed">
                    Situated within one of Dubai’s premier residential enclaves.
                  </p>
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(p.location)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 pt-2 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#171716] hover:text-[#C5A253]"
                  >
                    OPEN IN GOOGLE MAPS <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </div>

            <aside className="lg:col-span-5 lg:sticky lg:top-28 space-y-8">
              <div className="bg-[#090A0B] text-[#F4F0E8] p-8 md:p-10 space-y-6">
                <div>
                  <p className="text-[10px] tracking-[0.24em] uppercase text-[#C5A253] font-semibold mb-2">
                    GUIDE PRICE
                  </p>
                  <p className="font-serif text-4xl text-[#F4F0E8]">{p.price}</p>
                </div>

                <div className="pt-5 border-t border-[#E6D7B2]/15 flex items-center justify-between gap-4">
                  <Link href={agentHref} className="group">
                    <p className="text-[9px] tracking-[0.2em] uppercase text-[#77736B]">
                      LEAD PRIVATE ADVISOR
                    </p>
                    <p className="font-serif text-2xl text-[#E6D7B2] group-hover:text-[#C5A253] mt-1">
                      {p.agentName || 'Tariq Al Mansoor'}
                    </p>
                    <p className="text-[11px] text-[#77736B]">
                      {p.agentRole || 'Managing Partner — Private Client Advisory'}
                    </p>
                  </Link>
                  <a
                    href={getWhatsAppUrl(`Hello, I would like to arrange a private viewing of ${p.title}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Message advisor on WhatsApp"
                    className="w-11 h-11 border border-[#C5A253]/50 flex items-center justify-center text-[#C5A253] hover:bg-[#C5A253] hover:text-[#090A0B] transition-colors shrink-0"
                  >
                    <MessageCircle size={18} />
                  </a>
                </div>

                <div className="pt-4 border-t border-[#E6D7B2]/15">
                  <EnquiryForm
                    theme="dark"
                    compact
                    defaultInterest={p.category === 'Buy' ? 'Acquiring a Residence' : 'Leasing a Residence'}
                    defaultLocation={p.location}
                    propertySlug={property.slug}
                    propertyTitle={p.title}
                  />
                </div>
              </div>
            </aside>
          </div>

          {similar.length > 0 && (
            <div className="mt-24 pt-16 border-t border-[#171716]/12">
              <p className="text-[10px] tracking-[0.24em] uppercase text-[#C5A253] font-semibold mb-3">
                SIMILAR {p.category.toUpperCase()} RESIDENCES
              </p>
              <h2 className="font-serif text-4xl md:text-5xl text-[#171716] mb-12">
                Continue <em className="text-[#77736B]">exploring.</em>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {similar.map((item, i) => (
                  <PropertyCard key={item.slug} property={item} index={i} />
                ))}
              </div>
            </div>
          )}
        </div>
      </Shell>
    )
  }

  if (section === 'communities') {
    const entry = await cms.getEntry('communities', slug)
    if (!entry || entry.data.status !== 'published') notFound()
    const c = entry.data

    const [allProperties, allProjects, allCommunities] = await Promise.all([
      cms.getEntries('properties'),
      cms.getEntries('projects'),
      cms.getEntries('communities'),
    ])

    const communityProperties = allProperties.filter(
      (p) =>
        p.data.status === 'published' &&
        p.data.location.toLowerCase().includes(c.title.toLowerCase())
    )
    const saleProperties = communityProperties.filter((p) => p.data.category === 'Buy')
    const rentProperties = communityProperties.filter((p) => p.data.category === 'Rent')
    const communityProjects = allProjects.filter(
      (proj) =>
        proj.data.status === 'published' &&
        proj.data.location.toLowerCase().includes(c.title.toLowerCase())
    )
    const relatedCommunities = allCommunities
      .filter((item) => item.slug !== slug && item.data.status === 'published')
      .slice(0, 2)

    return (
      <Shell>
        <div className="max-w-[1600px] mx-auto px-6 md:px-[6%] pb-28">
          <Intro
            eyebrow="COMMUNITY GUIDE"
            title={
              <>
                {c.title}
                <em className="text-[#C5A253]">.</em>
              </>
            }
            description={c.location}
          />

          <div className="pt-10">
            <PropertyGallery images={[c.image]} title={c.title} />
          </div>

          <div className="pt-14 grid grid-cols-1 lg:grid-cols-12 gap-14">
            <div className="lg:col-span-7 space-y-6">
              <p className="text-[10px] tracking-[0.24em] uppercase text-[#C5A253] font-semibold">
                NEIGHBOURHOOD PROFILE
              </p>
              <h2 className="font-serif text-4xl text-[#171716]">
                {c.tagline || `Living in ${c.title}`}
              </h2>
              <p className="text-[15px] text-[#77736B] leading-[1.9]">{c.description}</p>
              {entry.body && (
                <p className="text-[15px] text-[#77736B] leading-[1.9] whitespace-pre-line">{entry.body}</p>
              )}

              <div className="pt-4">
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(`${c.title}, Dubai`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#171716] hover:text-[#C5A253]"
                >
                  <MapPin size={14} className="text-[#C5A253]" />
                  VIEW {c.title.toUpperCase()} ON GOOGLE MAPS <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            <aside className="lg:col-span-5 bg-[#090A0B] text-[#F4F0E8] p-8 md:p-10 space-y-6 self-start">
              <p className="text-[10px] tracking-[0.24em] uppercase text-[#C5A253] font-semibold">
                COMMUNITY HIGHLIGHTS
              </p>
              <p className="font-serif text-2xl text-[#E6D7B2]">{c.highlights}</p>
              {c.architecturalStyle && (
                <div className="pt-4 border-t border-[#E6D7B2]/15">
                  <span className="block text-[9px] tracking-[0.2em] uppercase text-[#77736B] mb-1">
                    ARCHITECTURE
                  </span>
                  <span className="text-[13px] text-[#F4F0E8]">{c.architecturalStyle}</span>
                </div>
              )}
              {c.lifestyle && (
                <div className="pt-4 border-t border-[#E6D7B2]/15">
                  <span className="block text-[9px] tracking-[0.2em] uppercase text-[#77736B] mb-1">
                    LIFESTYLE
                  </span>
                  <span className="text-[13px] text-[#F4F0E8]">{c.lifestyle}</span>
                </div>
              )}
              <Link
                href="/contact"
                className="mt-4 inline-flex items-center gap-4 px-6 py-4 bg-[#C5A253] text-[#090A0B] text-[10px] font-semibold tracking-[0.2em] uppercase"
              >
                ARRANGE A COMMUNITY TOUR <ArrowUpRight size={15} />
              </Link>
            </aside>
          </div>

          {saleProperties.length > 0 && (
            <div className="mt-24 pt-16 border-t border-[#171716]/12">
              <p className="text-[10px] tracking-[0.24em] uppercase text-[#C5A253] font-semibold mb-3">
                FOR SALE
              </p>
              <h2 className="font-serif text-4xl text-[#171716] mb-12">
                Properties for sale in <em className="text-[#77736B]">{c.title}.</em>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {saleProperties.map((p, i) => (
                  <PropertyCard key={p.slug} property={p} index={i} />
                ))}
              </div>
            </div>
          )}

          {rentProperties.length > 0 && (
            <div className="mt-20 pt-16 border-t border-[#171716]/12">
              <p className="text-[10px] tracking-[0.24em] uppercase text-[#C5A253] font-semibold mb-3">
                FOR RENT
              </p>
              <h2 className="font-serif text-4xl text-[#171716] mb-12">
                Residences to lease in <em className="text-[#77736B]">{c.title}.</em>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {rentProperties.map((p, i) => (
                  <PropertyCard key={p.slug} property={p} index={i} />
                ))}
              </div>
            </div>
          )}

          {communityProjects.length > 0 && (
            <div className="mt-20 pt-16 border-t border-[#171716]/12">
              <p className="text-[10px] tracking-[0.24em] uppercase text-[#C5A253] font-semibold mb-3">
                OFF-PLAN IN {c.title.toUpperCase()}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-8">
                {communityProjects.map((proj) => (
                  <Link
                    key={proj.slug}
                    href={`/off-plan/${proj.slug}`}
                    className="group border border-[#171716]/12 bg-white p-6 flex items-center justify-between gap-6 hover:border-[#C5A253] transition-colors"
                  >
                    <div>
                      <p className="text-[9px] tracking-[0.2em] uppercase text-[#C5A253] font-semibold">
                        {proj.data.developer} · {proj.data.completion}
                      </p>
                      <h3 className="font-serif text-2xl text-[#171716] group-hover:text-[#C5A253] mt-1">
                        {proj.data.title}
                      </h3>
                      <p className="text-[13px] text-[#77736B] mt-1">{proj.data.price}</p>
                    </div>
                    <ArrowUpRight size={18} className="text-[#C5A253] shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {relatedCommunities.length > 0 && (
            <div className="mt-24 pt-16 border-t border-[#171716]/12">
              <p className="text-[10px] tracking-[0.24em] uppercase text-[#C5A253] font-semibold mb-3">
                RELATED COMMUNITIES
              </p>
              <h2 className="font-serif text-4xl text-[#171716] mb-10">
                Explore neighbouring <em className="text-[#77736B]">destinations.</em>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {relatedCommunities.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/communities/${rel.slug}`}
                    className="group relative block h-[280px] overflow-hidden bg-[#090A0B]"
                  >
                    <Image
                      src={rel.data.image}
                      alt={rel.data.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090A0B]/85 via-[#090A0B]/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-[#F4F0E8]">
                      <h3 className="font-serif text-3xl">{rel.data.title}</h3>
                      <p className="text-[12px] text-[#E6D7B2]/80 mt-1">{rel.data.location}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </Shell>
    )
  }

  if (section === 'off-plan') {
    const entry = await cms.getEntry('projects', slug)
    if (!entry || entry.data.status !== 'published') notFound()
    const p = entry.data
    const gallery = p.gallery?.length ? p.gallery : [p.image]
    const amenities = p.amenities?.length ? p.amenities : ['Private Residents Amenities', 'Dedicated Concierge']

    const relatedProjects = (await cms.getEntries('projects'))
      .filter((item) => item.slug !== slug && item.data.status === 'published')
      .slice(0, 2)

    return (
      <Shell>
        <div className="max-w-[1600px] mx-auto px-6 md:px-[6%] pb-28">
          <Intro
            eyebrow="OFF-PLAN DEVELOPMENT"
            title={
              <>
                {p.title}
                <em className="text-[#C5A253]">.</em>
              </>
            }
            description={p.location}
          />

          <div className="pt-10">
            <PropertyGallery images={gallery} title={p.title} />
          </div>

          <div className="pt-14 grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
            <div className="lg:col-span-7 space-y-10">
              <div className="space-y-4">
                <p className="text-[10px] tracking-[0.24em] uppercase text-[#C5A253] font-semibold">
                  DEVELOPMENT OVERVIEW
                </p>
                <h2 className="font-serif text-4xl text-[#171716]">
                  {p.type || 'Architectural Residences'} by {p.developer}
                </h2>
                <p className="text-[15px] text-[#77736B] leading-[1.9]">{p.description}</p>
                {entry.body && (
                  <p className="text-[15px] text-[#77736B] leading-[1.9] whitespace-pre-line">{entry.body}</p>
                )}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-6 border-t border-[#171716]/12">
                <div>
                  <span className="block text-[9px] tracking-[0.2em] uppercase text-[#77736B]">DEVELOPER</span>
                  <span className="font-serif text-2xl text-[#171716]">{p.developer}</span>
                </div>
                <div>
                  <span className="block text-[9px] tracking-[0.2em] uppercase text-[#77736B]">COMPLETION</span>
                  <span className="font-serif text-2xl text-[#171716]">{p.completion}</span>
                </div>
                <div>
                  <span className="block text-[9px] tracking-[0.2em] uppercase text-[#77736B]">PAYMENT PLAN</span>
                  <span className="font-serif text-2xl text-[#171716]">{p.payment}</span>
                </div>
              </div>

              <div className="pt-6 border-t border-[#171716]/12">
                <p className="text-[10px] tracking-[0.24em] uppercase text-[#C5A253] font-semibold mb-5">
                  DEVELOPMENT AMENITIES
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {amenities.map((a) => (
                    <div key={a} className="flex items-center gap-3 text-[13px] py-2 border-b border-[#171716]/8">
                      <Check size={14} className="text-[#C5A253]" />
                      <span>{a}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                <div className="p-7 border border-[#171716]/12 bg-white space-y-3">
                  <p className="text-[10px] tracking-[0.22em] uppercase text-[#C5A253] font-semibold">
                    FLOOR PLANS &amp; BROCHURE
                  </p>
                  <h3 className="font-serif text-2xl text-[#171716]">Unit Layouts</h3>
                  <p className="text-[13px] text-[#77736B] leading-relaxed">
                    Request available floor plans, stack orientations, and current unit availability.
                  </p>
                  <a
                    href={getWhatsAppUrl(`Hello Urban Class Properties, please share floor plans for ${p.title}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 pt-2 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#171716] hover:text-[#C5A253]"
                  >
                    REQUEST FLOOR PLANS <ArrowUpRight size={14} />
                  </a>
                </div>

                <div className="p-7 border border-[#171716]/12 bg-white space-y-3">
                  <p className="text-[10px] tracking-[0.22em] uppercase text-[#C5A253] font-semibold">
                    LOCATION &amp; MAP
                  </p>
                  <h3 className="font-serif text-2xl text-[#171716] flex items-center gap-2">
                    <MapPin size={18} className="text-[#C5A253]" />
                    {p.location}
                  </h3>
                  <p className="text-[13px] text-[#77736B] leading-relaxed">
                    Explore the surrounding masterplan and coastal connectivity.
                  </p>
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(p.location)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 pt-2 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#171716] hover:text-[#C5A253]"
                  >
                    OPEN IN GOOGLE MAPS <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </div>

            <aside className="lg:col-span-5 lg:sticky lg:top-28 bg-[#090A0B] text-[#F4F0E8] p-8 md:p-10 space-y-6">
              <div>
                <p className="text-[10px] tracking-[0.24em] uppercase text-[#C5A253] font-semibold mb-2">
                  STARTING FROM
                </p>
                <p className="font-serif text-4xl text-[#F4F0E8]">{p.price}</p>
              </div>

              <div className="pt-4 border-t border-[#E6D7B2]/15">
                <EnquiryForm
                  theme="dark"
                  compact
                  defaultInterest="Off-Plan Allocation"
                  defaultLocation={p.location}
                  propertySlug={entry.slug}
                  propertyTitle={p.title}
                />
              </div>
            </aside>
          </div>

          {relatedProjects.length > 0 && (
            <div className="mt-24 pt-16 border-t border-[#171716]/12">
              <p className="text-[10px] tracking-[0.24em] uppercase text-[#C5A253] font-semibold mb-3">
                RELATED DEVELOPMENTS
              </p>
              <h2 className="font-serif text-4xl text-[#171716] mb-10">
                Further off-plan <em className="text-[#77736B]">opportunities.</em>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {relatedProjects.map((proj) => (
                  <Link
                    key={proj.slug}
                    href={`/off-plan/${proj.slug}`}
                    className="group space-y-4"
                  >
                    <div className="editorial-image-wrap relative h-[280px] bg-[#090A0B]">
                      <Image
                        src={proj.data.image}
                        alt={proj.data.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                    <p className="text-[10px] tracking-[0.22em] uppercase text-[#C5A253] font-semibold">
                      {proj.data.location} · {proj.data.completion}
                    </p>
                    <h3 className="font-serif text-3xl text-[#171716] group-hover:text-[#C5A253]">
                      {proj.data.title}
                    </h3>
                    <p className="text-[13px] text-[#77736B]">{proj.data.price}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </Shell>
    )
  }

  notFound()
}
