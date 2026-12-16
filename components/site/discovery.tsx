import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { CardImageSlider } from '@/components/site/card-image-slider'
import { ShortlistButton } from '@/components/site/shortlist-provider'
import { cms } from '@/lib/cms'

export type PropertyEntry = Awaited<ReturnType<typeof cms.getEntries<'properties'>>>[number]

export function Intro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: React.ReactNode
  description: string
}) {
  return (
    <div className="pt-12 pb-10 md:pt-16 md:pb-12 border-b border-[#111111]/12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
      <div>
        <p className="flex items-center gap-3 text-[10px] font-semibold tracking-[0.22em] uppercase text-[#77736B] mb-4">
          <Link href="/" className="hover:text-[#111111] transition-colors">
            HOME
          </Link>
          <span className="text-[#C5A253]">/</span>
          <span className="text-[#111111]">{eyebrow}</span>
        </p>
        <h1 className="font-serif text-[clamp(2.4rem,4.4vw,4rem)] leading-[1.0] tracking-[-0.02em] text-[#111111]">
          {title}
        </h1>
      </div>
      <div className="max-w-sm space-y-3 pb-1">
        <span className="block w-10 h-px bg-[#C5A253]" />
        <p className="text-[14px] text-[#77736B] leading-[1.75]">{description}</p>
      </div>
    </div>
  )
}

export function PropertyCard({
  property,
  layout = 'grid',
}: {
  property: PropertyEntry
  index?: number
  layout?: 'grid' | 'list'
}) {
  const p = property.data
  const galleryImages = [p.image, ...(p.gallery || [])]

  if (layout === 'list') {
    return (
      <article className="bg-white border border-[#111111]/10 hover:border-[#C5A253]/60 transition-colors grid grid-cols-1 md:grid-cols-12 items-stretch">
        <div className="relative md:col-span-5 h-[260px] md:h-auto min-h-[260px] bg-[#111111]">
          <CardImageSlider
            images={galleryImages}
            alt={itemAlt(p.title, p.location)}
            href={`/property/${property.slug}`}
            sizes="(max-width: 768px) 100vw, 40vw"
          />
          <span className="absolute top-4 left-4 z-20 px-3 py-1.5 bg-[#111111]/90 text-white text-[9px] tracking-[0.18em] uppercase font-semibold pointer-events-none">
            {p.category === 'Buy' ? 'For Sale' : 'For Rent'} · {p.type}
          </span>
          <ShortlistButton
            slug={property.slug}
            className="absolute top-4 right-4 z-20 w-9 h-9 bg-white/95 text-[#111111] flex items-center justify-center hover:bg-[#111111] hover:text-white transition-colors"
          />
        </div>

        <div className="md:col-span-7 p-6 md:p-8 flex flex-col justify-between gap-5">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
            <div>
              <p className="text-[10px] tracking-[0.22em] uppercase text-[#C5A253] font-semibold mb-1.5">
                {p.location}
              </p>
              <Link href={`/property/${property.slug}`} className="group">
                <h3 className="font-serif text-3xl text-[#111111] group-hover:text-[#C5A253] transition-colors">
                  {p.title}
                </h3>
              </Link>
            </div>
            <p className="font-serif text-2xl text-[#111111] whitespace-nowrap">{p.price}</p>
          </div>

          <p className="text-[13px] text-[#77736B] leading-relaxed line-clamp-2">{p.description}</p>

          <div className="pt-4 border-t border-[#111111]/10 flex flex-wrap items-center justify-between gap-4 text-[12px] text-[#77736B]">
            <span>
              {p.bedrooms} Beds · {p.bathrooms} Baths · {p.size}
            </span>
            <Link
              href={`/property/${property.slug}`}
              className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#111111] hover:text-[#C5A253] transition-colors"
            >
              VIEW DETAILS <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </article>
    )
  }

  return (
    <article className="bg-white border border-[#111111]/10 hover:border-[#C5A253]/60 transition-colors flex flex-col justify-between">
      <div className="relative h-[300px] md:h-[360px] bg-[#111111]">
        <CardImageSlider
          images={galleryImages}
          alt={itemAlt(p.title, p.location)}
          href={`/property/${property.slug}`}
          sizes="(max-width: 768px) 100vw, 48vw"
        />
        <span className="absolute top-4 left-4 z-20 px-3 py-1.5 bg-[#111111]/90 text-white text-[9px] tracking-[0.18em] uppercase font-semibold pointer-events-none">
          {p.category === 'Buy' ? 'For Sale' : 'For Rent'} · {p.type}
        </span>
        <ShortlistButton
          slug={property.slug}
          className="absolute top-4 right-4 z-20 w-9 h-9 bg-white/95 text-[#111111] flex items-center justify-center hover:bg-[#111111] hover:text-white transition-colors"
        />
      </div>

      <div className="p-6 md:p-7 flex-1 flex flex-col justify-between gap-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] tracking-[0.22em] uppercase text-[#C5A253] font-semibold mb-1.5">
              {p.location}
            </p>
            <Link href={`/property/${property.slug}`} className="group">
              <h3 className="font-serif text-2xl md:text-3xl text-[#111111] group-hover:text-[#C5A253] transition-colors leading-tight">
                {p.title}
              </h3>
            </Link>
          </div>
          <p className="font-serif text-xl md:text-2xl text-[#111111] whitespace-nowrap">{p.price}</p>
        </div>

        <div className="pt-4 border-t border-[#111111]/10 flex items-center justify-between gap-4 text-[12px] text-[#77736B]">
          <span>
            {p.bedrooms} Beds · {p.bathrooms} Baths · {p.size}
          </span>
          <Link
            href={`/property/${property.slug}`}
            className="inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.18em] uppercase text-[#111111] hover:text-[#C5A253] transition-colors shrink-0"
          >
            VIEW <ArrowUpRight size={13} />
          </Link>
        </div>
      </div>
    </article>
  )
}

function itemAlt(title: string, location: string) {
  return `${title} in ${location}`
}
