import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Mail, MessageCircle } from 'lucide-react'
import { Shell } from '@/components/site/chrome'
import { PropertyCard } from '@/components/site/discovery'
import { EnquiryForm } from '@/components/site/enquiry-form'
import { cms } from '@/lib/cms'
import { TEAM_MEMBERS, getWhatsAppUrl } from '@/lib/site-data'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const member = TEAM_MEMBERS.find((m) => m.slug === slug)
  if (!member) return {}
  return {
    title: `${member.name} — ${member.role}`,
    description: member.bio,
  }
}

export default async function TeamMemberPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const member = TEAM_MEMBERS.find((m) => m.slug === slug)
  if (!member) notFound()

  const listedProperties = (await cms.getEntries('properties')).filter(
    (p) =>
      p.data.status === 'published' &&
      (p.data.agentSlug === member.slug || p.data.agentName === member.name)
  )

  return (
    <Shell>
      <div className="max-w-[1600px] mx-auto px-6 md:px-[6%] pb-28">
        <div className="pt-12 pb-10 border-b border-[#171716]/12">
          <Link
            href="/team"
            className="inline-flex items-center gap-2 text-[10px] tracking-[0.22em] uppercase text-[#77736B] hover:text-[#171716] mb-8"
          >
            <ArrowLeft size={14} /> ALL ADVISORS
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 relative h-[380px] md:h-[460px] bg-[#090A0B]">
              <Image
                src={member.image}
                alt={member.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>

            <div className="lg:col-span-7 space-y-6">
              <p className="text-[10px] tracking-[0.24em] uppercase text-[#C5A253] font-semibold">
                {member.role}
              </p>
              <h1 className="font-serif text-[clamp(2.6rem,5vw,4.5rem)] leading-[0.98] text-[#171716]">
                {member.name}
              </h1>
              <p className="text-[15px] text-[#77736B] leading-[1.9] max-w-2xl">{member.bio}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#171716]/12">
                <div>
                  <span className="block text-[9px] tracking-[0.2em] uppercase text-[#77736B] mb-1">
                    SPECIALISATIONS
                  </span>
                  <span className="text-[13px] text-[#171716] font-medium">{member.specialty}</span>
                </div>
                <div>
                  <span className="block text-[9px] tracking-[0.2em] uppercase text-[#77736B] mb-1">
                    LANGUAGES
                  </span>
                  <span className="text-[13px] text-[#171716] font-medium">
                    {member.languages.join(', ')}
                  </span>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap gap-4">
                <a
                  href={`mailto:${member.email}`}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#171716] text-[#F4F0E8] text-[10px] font-semibold tracking-[0.2em] uppercase hover:bg-[#C5A253] hover:text-[#090A0B] transition-colors"
                >
                  <Mail size={14} /> EMAIL {member.name.split(' ')[0].toUpperCase()}
                </a>
                <a
                  href={getWhatsAppUrl(`Hello ${member.name}, I would like to arrange a consultation.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-[#171716]/25 text-[10px] font-semibold tracking-[0.2em] uppercase hover:border-[#C5A253]"
                >
                  <MessageCircle size={14} className="text-[#C5A253]" /> WHATSAPP
                </a>
              </div>
            </div>
          </div>
        </div>

        {listedProperties.length > 0 && (
          <div className="pt-16 pb-20 border-b border-[#171716]/12">
            <p className="text-[10px] tracking-[0.24em] uppercase text-[#C5A253] font-semibold mb-3">
              PORTFOLIO MANDATES
            </p>
            <h2 className="font-serif text-4xl text-[#171716] mb-12">
              Residences represented by <em className="text-[#77736B]">{member.name}.</em>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {listedProperties.map((p, idx) => (
                <PropertyCard key={p.slug} property={p} index={idx} />
              ))}
            </div>
          </div>
        )}

        <div className="pt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-[10px] tracking-[0.24em] uppercase text-[#C5A253] font-semibold">
              DIRECT CONSULTATION
            </p>
            <h2 className="font-serif text-4xl text-[#171716]">
              Connect with {member.name}.
            </h2>
            <p className="text-[14px] text-[#77736B] leading-relaxed">
              Share your property requirements for confidential advisory or to arrange a private viewing.
            </p>
          </div>
          <div className="lg:col-span-7 bg-[#090A0B] text-[#F4F0E8] p-8 md:p-10">
            <EnquiryForm theme="dark" />
          </div>
        </div>
      </div>
    </Shell>
  )
}
