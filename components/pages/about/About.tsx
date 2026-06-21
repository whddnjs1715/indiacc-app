'use client'

import { useLanguage } from '@/context/LanguageContext'
import Image from 'next/image'
import { useState } from 'react'

export function AboutPage() {
  const { t } = useLanguage()

  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[42vh] sm:h-[49vh] md:h-[56vh] lg:h-[70vh] overflow-hidden -mt-32">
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
            backgroundImage: 'url(https://www.amchamspain.com/data/webp/2048x1142312-168df971fc8934d0c321df354605d1a6.webp)',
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
              About IndSpain Chamber
            </h2>
            <div className="font-open-sans text-base md:text-lg leading-relaxed">
              <p className="mb-4 text-black">
                IndSpain Chamber's main aim is to work to improve the competitiveness, productivity and internationalization of the Spanish and Indian economies.
              </p>
              <p className="mb-4 text-black">
                The Chamber carries out a crucial role in company networking between both countries. The wide range of events that the Chamber periodically organizes allows its partners to share information, grow more connected with other companies, and have access to high-ranking representatives of both local and national governments.
              </p>
              <p className="mb-4 text-black">
                We are committed to fostering strong business relationships and creating opportunities for growth and collaboration between India and Spain.
              </p>
              <p className="mb-4 text-black">
                Our mission is to be the bridge that connects businesses, entrepreneurs, and organizations in both countries, facilitating trade, investment, and cultural exchange.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}