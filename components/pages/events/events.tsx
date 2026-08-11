'use client'

import { useLanguage } from '@/context/LanguageContext'
import Image from 'next/image'
import { EventGrid } from './EventGrid'
import { useEffect, useState } from 'react'
import { EMPTY_STRING } from '@/lib/constants'
import { getEventsPageHero } from '@/lib/sanity'

interface EventItem {
  _id: string
  date: string
  type?: string
  typeEs?: string
  title: string
  titleEs?: string
  location?: string
  slug: string
  imageUrl?: string
}

interface HeroData {
  heroImageUrl?: string
  heroTitle?: string
  heroTitleEs?: string
}

export function EventsPage({ events }: { events: EventItem[] }) {
  const { t } = useLanguage()  
  const { language } = useLanguage()
  const isEs = language === 'es'
  const [hero, setHero] = useState<HeroData | null>(null)

  useEffect(() => {
    getEventsPageHero().then(setHero).catch(console.error)
  }, [])

  if(!hero) return null

  const heroTitle = isEs && hero?.heroTitleEs ? hero.heroTitleEs : hero?.heroTitle

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[42vh] sm:h-[49vh] md:h-[56vh] lg:h-[70vh] overflow-hidden">
        <div
            key={'index'}
            className={`absolute inset-0 transition-opacity duration-1000 bg-azul-marino opacity-100 w-full`}
        >
            <Image
                src={hero.heroImageUrl ?? EMPTY_STRING}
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

      {/* Events Grid */}
      <EventGrid events={events} />
    </div>
  )
}