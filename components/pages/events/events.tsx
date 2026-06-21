'use client'

import { useLanguage } from '@/context/LanguageContext'
import Image from 'next/image'
import { SimpleCalendar } from './SimpleCalendar'
import { EventGrid } from './EventGrid'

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

export function EventsPage({ events }: { events: EventItem[] }) {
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
              Events Intro
            </h2>
            <div className="font-open-sans text-base md:text-lg leading-relaxed">
              <p className="mb-4 text-black">
                Events Intro TextEvents IntroEvents IntroEvents IntroEvents IntroEvents Intro
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Calendar Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <SimpleCalendar />
        </div>
      </section>

      {/* Events Grid */}
      <EventGrid events={events} />
    </div>
  )
}