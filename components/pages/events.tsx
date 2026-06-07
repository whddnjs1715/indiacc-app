'use client'

import { useLanguage } from '@/context/LanguageContext'
import Image from 'next/image'
// import { Events } from '@/components/sections/Events'

export function EventsPage() {
  const { t } = useLanguage()

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[42vh] sm:h-[49vh] md:h-[56vh] lg:h-[70vh] overflow-hidden -mt-32">
        <div
            key={'index'}
            className={`absolute inset-0 transition-opacity duration-1000 bg-azul-marino opacity-100 w-full`}
        >
            <Image
                src={'https://www.amchamspain.com/data/webp/4721-0086r-ret2467-42c5dc0112109daa8df34e8193c3a29d.webp'}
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
            {t('events.logo')}
          </h1>
        </div>
      </section>

      {/* Events List */}
      {/* <Events /> */}

      {/* Calendar View (optional) */}
      <section className="py-16 md:py-24 bg-gris-neutro">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <h2 className="font-montserrat font-bold text-4xl text-azul-marino mb-12">
            Event Calendar
          </h2>
          {/* Calendar component */}
        </div>
      </section>
    </div>
  )
}