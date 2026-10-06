'use client'

import { useLanguage } from '@/context/LanguageContext'
import Image from 'next/image'

interface MemberLogo {
  _id: string
  name: string
  url?: string
  logoUrl?: string
}

export function MembersSection({ memberLogos }: { memberLogos: MemberLogo[] }) {
  const { language } = useLanguage()

  return (
    <section className="pb-16 md:pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* New Members - Sliding Marquee */}
        <div className=''>
          <h3 className="font-montserrat font-bold text-3xl md:text-4xl text-azul-marino mb-10 text-center">
            {language === 'es' ? 'Nuevos Miembros' : 'New Members'}
          </h3>

          <div className="relative overflow-hidden">
            {/* Fade edges */}
            <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

            {/* Track (logos duplicated for seamless loop) */}
            <div className="flex items-center gap-16 animate-marquee">
              {[...memberLogos, ...memberLogos].map((logo, index) => (
                <a
                  key={index}
                  href={logo.url ?? '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative h-12 w-32 flex-shrink-0 grayscale hover:grayscale-0 transition-all opacity-70 hover:opacity-100"
                >
                  {logo.logoUrl && (
                    <Image src={logo.logoUrl} alt={logo.name} fill className="object-contain" />
                  )}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}