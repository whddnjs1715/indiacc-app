'use client'

import { useLanguage } from '@/context/LanguageContext'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { getSpainIndiaDotImg } from '@/lib/sanity'
import { getAboutPage } from '@/lib/sanity'
import { EMPTY_STRING } from '@/lib/constants'

interface Paragraph {
  text?: string
  textEs?: string
}

interface AboutPageData {
  heroImageUrl?: string
  heroTitle: string
  heroTitleEs?: string
  sectionTitle?: string
  sectionTitleEs?: string
  backgroundImageUrl?: string
  paragraphs?: Paragraph[]
}

export function AboutPage() {
  const { t } = useLanguage() 
  const { language } = useLanguage()
  const isEs = language === 'es'
  const [data, setData] = useState<AboutPageData | null>(null)
  const [bgImage, setBgImage] = useState<string | null>(null)

  useEffect(() => {
    getSpainIndiaDotImg().then((docs) => {
      if (docs.length > 0) {
        setBgImage(docs[0].imageUrl)
      }
    })
    getAboutPage().then(setData).catch(console.error)
  }, [])

  if (!data) return null

  const heroTitle = isEs && data.heroTitleEs ? data.heroTitleEs : data.heroTitle
  const sectionTitle = isEs && data.sectionTitleEs ? data.sectionTitleEs : data.sectionTitle
  const paragraphs = data.paragraphs ?? []

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[42vh] sm:h-[49vh] md:h-[56vh] lg:h-[70vh] overflow-hidden">
        <div
            key={'index'}
            className={`absolute inset-0 transition-opacity duration-1000 bg-azul-marino opacity-100 w-full`}
        >
            <Image
                src={data.heroImageUrl ?? EMPTY_STRING}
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
            {heroTitle}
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
              {sectionTitle}
            </h2>
            <div className="font-open-sans text-base md:text-lg leading-relaxed">
              {paragraphs.map((para, index) => {
                const text = isEs && para.textEs ? para.textEs : para.text
                return (
                  <p key={index} className="mb-4 text-black">
                    {text}
                  </p>
                )
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}