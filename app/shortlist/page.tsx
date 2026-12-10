import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Shell } from '@/components/site/chrome'
import { Intro } from '@/components/site/discovery'
import { ShortlistGrid } from '@/components/site/shortlist-grid'
import { cms } from '@/lib/cms'

export const metadata: Metadata = {
  title: 'Your Shortlist',
  description: 'Review your saved residences and request a private viewing with Urban Class Properties.',
}

export default async function ShortlistPage() {
  const properties = (await cms.getEntries('properties')).filter((p) => p.data.status === 'published')

  return (
    <Shell>
      <div className="max-w-[1600px] mx-auto px-6 md:px-[6%] pb-28">
        <Intro
          eyebrow="SHORTLIST"
          title={
            <>
              Selected <em className="text-[#77736B]">residences.</em>
            </>
          }
          description="Your curated shortlist of Dubai properties. Share your selection with an advisor to arrange private viewings."
        />

        <ShortlistGrid allProperties={properties} />

        <div className="mt-16 pt-10 border-t border-[#090A0B]/12 flex flex-wrap items-center justify-between gap-6">
          <p className="text-[14px] text-[#77736B]">
            Ready to arrange private viewings for your shortlisted residences?
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 px-7 py-4 bg-[#090A0B] text-[#F4F0E8] text-[10px] font-semibold tracking-[0.2em] uppercase hover:bg-[#C5A253] hover:text-[#090A0B] transition-colors"
          >
            SPEAK WITH AN ADVISOR <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </Shell>
  )
}
