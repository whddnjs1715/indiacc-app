'use client'

import { useLanguage } from '@/context/LanguageContext'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { getSpainIndiaDotImg } from '@/lib/sanity'

export function AboutPage() {
  const { t } = useLanguage()
  const [bgImage, setBgImage] = useState<string | null>(null)

  useEffect(() => {
    getSpainIndiaDotImg().then((docs) => {
      if (docs.length > 0) {
        setBgImage(docs[0].imageUrl)
      }
    })
  }, [])

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[42vh] sm:h-[49vh] md:h-[56vh] lg:h-[70vh] overflow-hidden">
        <div
            key={'index'}
            className={`absolute inset-0 transition-opacity duration-1000 bg-azul-marino opacity-100 w-full`}
        >
            <Image
                src={'https://www.amchamspain.com/data/webp/advocacy-ret2923-b694dd717820137c2b068053b8e450f3.webp'}
                alt='aboutSectionImg'
                fill
                className="object-cover"
                priority={true}
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-opacity-50" />
        </div>
        {/* Content */}
        <div className="relative h-full flex flex-col items-center justify-center text-center px-6 md:px-12 z-10">
          <h1 className="font-montserrat font-bold text-4xl md:text-6xl lg:text-7xl text-white mb-4 max-w-4xl leading-tight">
            {t('about.logo')}
          </h1>
        </div>
      </section>

      {/* Text Section */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        {/* Background Image with Parallax */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${bgImage ?? ''})`,
            backgroundAttachment: 'fixed',
          }}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-opacity-40" />
        </div>
        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-montserrat text-4xl md:text-5xl mb-6 text-black">
              The chamber
            </h2>
            <div className="font-open-sans text-base md:text-lg leading-relaxed">
              <p className="mb-4 text-black">
                The Indian Chamber of Commerce in Spain is the institution representing,
                within Spanish territory, the business and economic interests shared between India and
                Spain. It serves as the principal point of reference for companies, institutions and
                professionals seeking to strengthen commercial, industrial and investment ties between
                the two countries, and works in close collaboration with the Embassy of India in Spain,
                as well as with the public administrations and business organizations of both nations.
                The Chamber provides an institutional structure through which the India-Spain business
                community can engage, organize and grow, bringing together companies of Indian and
                Spanish origin operating across a wide range of sectors.
              </p>
              <p className="mb-4 text-black">
                The Chamber's role is best understood within the broader context of the relationship it
                represents. India and Spain have maintained diplomatic relations since 1956, a bond
                reinforced over the decades through successive institutional milestones, growing trade
                flows and, more recently, the 2026 Spain-India Dual Year, marking seventy years of
                bilateral ties. It is within this long-standing and continuously evolving framework that
                the Chamber operates, acting as the natural institutional channel through which this
                relationship translates into concrete opportunities for its members — from facilitating
                introductions and market access to representing shared business interests before both
                governments.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}