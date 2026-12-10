import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Shell } from '@/components/site/chrome'
import { UcMonogram } from '@/components/site/uc-monogram'

export default function NotFound() {
  return (
    <Shell>
      <div className="max-w-3xl mx-auto px-6 py-28 text-center space-y-6">
        <div className="flex justify-center">
          <UcMonogram className="w-14 h-14" strokeColor="#C5A253" textColor="#090A0B" />
        </div>
        <p className="text-[10px] font-semibold tracking-[0.26em] uppercase text-[#C5A253]">
          404 · PAGE NOT FOUND
        </p>
        <h1 className="font-serif text-5xl md:text-6xl text-[#090A0B]">
          This address could not <em className="text-[#77736B]">be found.</em>
        </h1>
        <p className="text-[15px] text-[#77736B] max-w-md mx-auto leading-relaxed">
          The page or residence you are looking for may have been moved or is no longer available.
        </p>
        <div className="pt-4 flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-3 px-7 py-4 bg-[#090A0B] text-[#F4F0E8] text-[10px] font-semibold tracking-[0.2em] uppercase hover:bg-[#C5A253] hover:text-[#090A0B] transition-colors"
          >
            RETURN HOME <ArrowUpRight size={15} />
          </Link>
          <Link
            href="/buy"
            className="inline-flex items-center gap-3 px-7 py-4 border border-[#090A0B]/25 text-[10px] font-semibold tracking-[0.2em] uppercase"
          >
            EXPLORE COLLECTION <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </Shell>
  )
}
