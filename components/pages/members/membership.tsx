'use client'

import { useLanguage } from '@/context/LanguageContext'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { getSpainIndiaDotImg } from '@/lib/sanity'
import { EMPTY_STRING } from '@/lib/constants'
import { getMembershipPage } from '@/lib/sanity'

interface Paragraph {
  text?: string
  textEs?: string
}

interface Benefit {
  iconUrl?: string
  title?: string
  titleEs?: string
  description?: string
  descriptionEs?: string
}

interface MembershipData {
  heroImageUrl?: string
  heroTitle?: string
  heroTitleEs?: string
  sectionTitle?: string
  sectionTitleEs?: string
  backgroundImageUrl?: string
  paragraphs?: Paragraph[]
  benefitsTitle?: string
  benefitsTitleEs?: string
  benefits?: Benefit[]
}

export function Membership() {
  const { language } = useLanguage()
  const isEs = language === 'es'
  const [bgImage, setBgImage] = useState<string | null>(null)
  const [data, setData] = useState<MembershipData | null>(null)

  useEffect(() => {
    getSpainIndiaDotImg().then((docs) => {
      if (docs.length > 0) {
        setBgImage(docs[0].imageUrl)
      }
    })
    getMembershipPage().then(setData).catch(console.error)
  }, [])

  if (!data) return null

  const heroTitle = isEs && data.heroTitleEs ? data.heroTitleEs : data.heroTitle
  const sectionTitle = isEs && data.sectionTitleEs ? data.sectionTitleEs : data.sectionTitle
  const benefitsTitle = isEs && data.benefitsTitleEs ? data.benefitsTitleEs : data.benefitsTitle
  const paragraphs = data.paragraphs ?? []
  const benefits = data.benefits ?? []

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[42vh] sm:h-[49vh] md:h-[56vh] lg:h-[70vh] overflow-hidden">
        <div className="absolute inset-0 transition-opacity duration-1000 bg-azul-marino opacity-100 w-full">
          {/* Overlay */}
          <div className="absolute inset-0 bg-black bg-opacity-50" />
          <Image
            src={data.heroImageUrl ?? EMPTY_STRING}
            alt="membershipHero"
            fill
            className="object-cover"
            priority={true}
          />
        </div>
        {/* Content */}
        <div className="relative h-full flex flex-col items-center justify-center text-center px-6 md:px-12 z-10">
          <h1 className="font-montserrat font-bold text-4xl md:text-6xl lg:text-7xl text-white mb-4 max-w-4xl leading-tight">
            {heroTitle ?? EMPTY_STRING}
          </h1>
        </div>
      </section>

      {/* Text Section */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        {/* Background Image with Parallax */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${bgImage ?? EMPTY_STRING})`,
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
              {sectionTitle ?? EMPTY_STRING}
            </h2>
            <div className="font-open-sans text-base md:text-lg leading-relaxed">
              {paragraphs.map((para, index) => {
                const text = isEs && para.textEs ? para.textEs : para.text
                return (
                  <p key={index} className="mb-4 text-black">
                    {text ?? EMPTY_STRING}
                  </p>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <h2 className="font-montserrat font-bold text-4xl md:text-5xl text-black text-center mb-16">
            {benefitsTitle ?? EMPTY_STRING}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
             {benefits.map((benefit, index) => {
              const title = isEs && benefit.titleEs ? benefit.titleEs : benefit.title
              const desc = isEs && benefit.descriptionEs ? benefit.descriptionEs : benefit.description
              return (
                <div key={index} className="text-center">
                  {benefit.iconUrl && (
                    <div className="w-16 h-16 mx-auto mb-5 relative">
                      <Image
                        src={benefit.iconUrl}
                        alt={title ?? ''}
                        fill
                        className="object-contain"
                      />
                    </div>
                  )}
                  <h3 className="font-montserrat font-bold text-xl text-black mb-3">
                    {title}
                  </h3>
                  <p className="font-open-sans text-gray-600 leading-relaxed">
                    {desc}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>  
    </div>
  )
}