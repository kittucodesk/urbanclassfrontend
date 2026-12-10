import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Bath, BedDouble, Expand } from 'lucide-react'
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
    <div className="pt-14 pb-10 md:pt-20 md:pb-14 border-b border-[#171716]/12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
      <div>
        <p className="flex items-center gap-3 text-[10px] font-semibold tracking-[0.22em] uppercase text-[#77736B] mb-5">
          <Link href="/" className="hover:text-[#171716] transition-colors">
            HOME
          </Link>
          <span className="text-[#C5A253]">/</span>
          <span className="text-[#171716]">{eyebrow}</span>
        </p>
        <h1 className="font-serif text-[clamp(2.8rem,6vw,5.8rem)] leading-[0.95] tracking-[-0.03em] text-[#171716]">
          {title}
        </h1>
      </div>
      <div className="max-w-sm space-y-4 pb-1">
        <span className="block w-10 h-px bg-[#C5A253]" />
        <p className="text-[14px] text-[#77736B] leading-[1.8]">{description}</p>
      </div>
    </div>
  )
}

export function PropertyCard({
  property,
  index = 0,
  layout = 'grid',
}: {
  property: PropertyEntry
  index?: number
  layout?: 'grid' | 'list'
}) {
  const p = property.data

  if (layout === 'list') {
    return (
      <article className="grid grid-cols-1 md:grid-cols-12 gap-8 py-8 border-b border-[#171716]/12 items-center">
        <div className="relative md:col-span-5 h-[260px] md:h-[280px] bg-[#E8DFD0]">
          <Link href={`/property/${property.slug}`} className="editorial-image-wrap relative block w-full h-full">
            <Image
              src={p.image}
              alt={itemAlt(p.title, p.location)}
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover"
            />
          </Link>
          <span className="absolute top-4 left-4 px-3 py-1.5 bg-[#090A0B]/85 text-[#F4F0E8] text-[9px] tracking-[0.18em] uppercase font-semibold pointer-events-none">
            {p.collectionTag || p.type}
          </span>
          <ShortlistButton
            slug={property.slug}
            className="absolute top-4 right-4 w-9 h-9 bg-[#F4F0E8]/90 text-[#171716] flex items-center justify-center hover:bg-[#090A0B] hover:text-[#F4F0E8]"
          />
        </div>

        <div className="md:col-span-7 flex flex-col justify-between gap-5">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
            <div>
              <p className="text-[10px] tracking-[0.22em] uppercase text-[#C5A253] font-semibold mb-2">
                {p.location} · {p.category} · {p.type}
              </p>
              <Link href={`/property/${property.slug}`} className="group">
                <h3 className="font-serif text-3xl text-[#171716] group-hover:text-[#C5A253] transition-colors">
                  {p.title}
                </h3>
              </Link>
            </div>
            <p className="font-serif text-2xl text-[#171716] whitespace-nowrap">{p.price}</p>
          </div>

          <p className="text-[13px] text-[#77736B] leading-relaxed line-clamp-2">{p.description}</p>

          <div className="pt-4 border-t border-[#171716]/10 flex flex-wrap items-center gap-6 text-[11px] text-[#77736B]">
            <span className="inline-flex items-center gap-2 text-[#171716]">
              <BedDouble size={15} className="text-[#C5A253]" /> {p.bedrooms} Beds
            </span>
            <span className="inline-flex items-center gap-2 text-[#171716]">
              <Bath size={15} className="text-[#C5A253]" /> {p.bathrooms} Baths
            </span>
            <span className="inline-flex items-center gap-2 text-[#171716]">
              <Expand size={15} className="text-[#C5A253]" /> {p.size}
            </span>
            <Link
              href={`/property/${property.slug}`}
              className="sm:ml-auto inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#171716] hover:text-[#C5A253] transition-colors"
            >
              VIEW DETAILS <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </article>
    )
  }

  return (
    <article className={index % 2 === 1 ? 'md:mt-14' : ''}>
      <div className="relative h-[320px] md:h-[420px] bg-[#E8DFD0]">
        <Link href={`/property/${property.slug}`} className="editorial-image-wrap relative block w-full h-full">
          <Image
            src={p.image}
            alt={itemAlt(p.title, p.location)}
            fill
            sizes="(max-width: 768px) 100vw, 48vw"
            className="object-cover"
          />
        </Link>
        <span className="absolute top-4 left-4 px-3.5 py-2 bg-[#F4F0E8]/95 text-[#171716] text-[9px] tracking-[0.18em] uppercase font-semibold pointer-events-none">
          {p.collectionTag || p.type}
        </span>
        <ShortlistButton
          slug={property.slug}
          className="absolute top-4 right-4 w-10 h-10 bg-[#F4F0E8]/95 text-[#171716] flex items-center justify-center hover:bg-[#090A0B] hover:text-[#F4F0E8]"
        />
        <Link
          href={`/property/${property.slug}`}
          aria-label={`View ${p.title}`}
          className="absolute bottom-4 right-4 w-10 h-10 bg-[#171716] text-[#F4F0E8] flex items-center justify-center transition-colors hover:bg-[#C5A253] hover:text-[#090A0B]"
        >
          <ArrowUpRight size={17} />
        </Link>
      </div>

      <div className="pt-5 flex items-end justify-between gap-4">
        <div>
          <p className="text-[10px] tracking-[0.22em] uppercase text-[#C5A253] font-semibold mb-1.5">
            {p.location} · {p.category} · {p.type}
          </p>
          <Link href={`/property/${property.slug}`} className="group">
            <h3 className="font-serif text-3xl text-[#171716] group-hover:text-[#C5A253] transition-colors leading-tight">
              {p.title}
            </h3>
          </Link>
        </div>
        <p className="font-serif text-2xl text-[#171716] whitespace-nowrap">{p.price}</p>
      </div>

      <div className="mt-4 pt-4 border-t border-[#171716]/12 flex flex-wrap items-center gap-5 text-[11px] text-[#77736B]">
        <span className="inline-flex items-center gap-1.5 text-[#171716]">
          <BedDouble size={14} className="text-[#C5A253]" /> {p.bedrooms} Beds
        </span>
        <span className="inline-flex items-center gap-1.5 text-[#171716]">
          <Bath size={14} className="text-[#C5A253]" /> {p.bathrooms} Baths
        </span>
        <span className="inline-flex items-center gap-1.5 text-[#171716]">
          <Expand size={14} className="text-[#C5A253]" /> {p.size}
        </span>
        <Link
          href={`/property/${property.slug}`}
          className="ml-auto inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.18em] uppercase text-[#171716] hover:text-[#C5A253] transition-colors"
        >
          VIEW DETAILS <ArrowUpRight size={13} />
        </Link>
      </div>
    </article>
  )
}

function itemAlt(title: string, location: string) {
  return `${title} in ${location}`
}
