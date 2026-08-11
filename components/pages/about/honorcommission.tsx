'use client'

import { useLanguage } from '@/context/LanguageContext'
import Image from 'next/image'
import { useState } from 'react'
import { EMPTY_STRING } from '@/lib/constants'

interface BoardMember {
  _id: string
  name: string
  position?: string
  positionEs?: string
  company?: string
  companyPosition?: string
  bio?: string
  bioEs?: string
  email?: string
  imageUrl?: string
}

function MemberCard({ member, reverse }: { member: BoardMember; reverse: boolean }) {
  const { language } = useLanguage()
  const [expanded, setExpanded] = useState(false)
  const isEs = language === 'es'

  const position = isEs && member.positionEs ? member.positionEs : member.position
  const bio = isEs && member.bioEs ? member.bioEs : member.bio

  return (
    <div
      className={`grid grid-cols-1 gap-8 items-start ${
        reverse ? 'md:grid-cols-[1fr_16rem]' : 'md:grid-cols-[16rem_1fr]'
      }`}
    >
      {/* Image */}
      <div className={`relative w-full h-72 ${reverse ? 'md:order-2' : 'md:order-1'}`}>
        {member.imageUrl ? (
          <Image src={member.imageUrl} alt={member.name} fill className="object-cover" />
        ) : (
          <div className="w-full h-full bg-gris-neutro" />
        )}
      </div>

      {/* Text */}
      <div className={reverse ? 'md:order-1 md:text-right' : 'md:order-2'}>
        <h2 className="font-montserrat font-bold text-3xl md:text-4xl text-azul-marino pb-3 border-b-2 border-azul-marino">
          {member.name}
        </h2>

        {position && (
          <p className="font-montserrat font-bold text-xs uppercase tracking-widest text-azul-marino mt-4 mb-3">
            {position}
          </p>
        )}

        {(member.company || member.companyPosition) && (
          <p className="font-open-sans text-sm text-naranja-icc mb-4">
            {member.companyPosition}
            {member.companyPosition && member.company ? ', ' : EMPTY_STRING}
            {member.company}
          </p>
        )}

        {bio && (
          <>
            <p className={`font-open-sans text-gray-700 leading-relaxed ${expanded ? EMPTY_STRING : 'line-clamp-3'}`}>
              {bio}
            </p>

            {member.email && expanded && (
              <a href={`mailto:${member.email}`} className="block text-naranja-icc text-sm mt-2 hover:underline">
                {member.email}
              </a>
            )}

            <button
              onClick={() => setExpanded(!expanded)}
              className={`mt-4 w-10 h-10 border border-gray-300 flex items-center justify-center hover:border-naranja-icc hover:text-naranja-icc transition-colors text-gray-500 ${reverse ? 'md:ml-auto' : EMPTY_STRING}`}
              aria-label={expanded ? 'Show less' : 'Show more'}
            >
              <span className={`inline-block transition-transform ${expanded ? 'rotate-180' : EMPTY_STRING}`}>v</span>
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export function HonoraryCommissionersPage({ members }: { members: BoardMember[] }) {
  const { language } = useLanguage()

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[42vh] sm:h-[49vh] md:h-[56vh] lg:h-[70vh] overflow-hidden">
        <div className="absolute inset-0 transition-opacity duration-1000 bg-azul-marino opacity-100 w-full">
          <Image
            src="https://www.amchamspain.com/data/webp/advocacy-ret2923-b694dd717820137c2b068053b8e450f3.webp"
            alt="tiesHero"
            fill
            className="object-cover"
            priority={true}
          />
          <div className="absolute inset-0 bg-opacity-50" />
        </div>
        <div className="relative h-full flex flex-col items-center justify-center text-center px-6 md:px-12 z-10">
          <h1 className="font-montserrat font-bold text-4xl md:text-6xl lg:text-7xl text-white mb-4 max-w-4xl leading-tight">
            {language === 'es' ? 'Comisionados Honorarios' : 'Honorary Commissioners'}
          </h1>
        </div>
      </section>

            {/* Members List */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
        <div className="space-y-20">
          {members.map((member, index) => (
            <MemberCard key={member._id} member={member} reverse={index % 2 === 1} />
          ))}
        </div>
      </section>
    </div>
  )
}