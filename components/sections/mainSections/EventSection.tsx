'use client'

import { useLanguage } from '@/context/LanguageContext'
import Link from 'next/link'
import { useState } from 'react'

interface EventItem {
  _id: string
  date: string
  type?: string
  typeEs?: string
  title: string
  titleEs?: string
  location?: string
  slug: string
}

export function EventSection({ events }: { events: EventItem[] }) {
  const { language } = useLanguage()
  const [showPast, setShowPast] = useState(false)

  // const events: EventItem[] = [
  //   { id: 1, date: '2026-07-08', type: 'Networking', title: 'Young Leaders Breakfast', location: 'Madrid', slug: 'young-leaders-breakfast' },
  //   { id: 2, date: '2026-06-24', type: 'Committee', title: 'Digital Economy & Tech Committee', location: 'Barcelona', slug: 'digital-economy-tech' },
  //   { id: 3, date: '2026-06-12', type: 'Annual Summit', title: 'India–Spain Economic Forum 2026', location: 'Hotel Ritz, Madrid', slug: 'economic-forum-2026' },
  //   { id: 4, date: '2026-05-07', type: 'Committee', title: 'Industry, Energy and Competitiveness Committee Meeting', location: 'Kyndryl headquarters, Madrid', slug: 'industry-energy' },
  //   { id: 5, date: '2026-04-23', type: 'Committee', title: 'People, Talent and Corporate Culture Committee Meeting', location: 'Madrid, Madrid', slug: 'people-talent' },
  //   { id: 6, date: '2026-04-16', type: 'Assembly', title: 'Board of Directors – General Assembly', location: 'Barcelona', slug: 'general-assembly' },
  //   { id: 7, date: '2026-04-15', type: 'YLN', title: 'AmChamYLN: The Strategy is People', location: 'Madrid', slug: 'strategy-is-people' },
  // ]

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const upcoming = events
    .filter((e) => new Date(e.date) >= today)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())

  const past = events
    .filter((e) => new Date(e.date) < today)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  const list = showPast ? past : upcoming

  const formatDate = (iso: string) => {
    const d = new Date(iso)
    return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
  }

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        {/* Tabs */}
        <div className="flex items-center gap-6 mb-12 border-b border-gris-neutro">
          <button
            onClick={() => setShowPast(false)}
            className={`pb-4 font-montserrat font-bold text-2xl md:text-3xl transition-colors relative ${
              !showPast ? 'text-azul-marino' : 'text-gray-400 hover:text-azul-marino'
            }`}
          >
            {language === 'es' ? 'Próximos eventos' : 'Upcoming events'}
            {!showPast && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-azul-marino" />}
          </button>
          <span className="text-gray-300 text-2xl pb-4">|</span>
          <button
            onClick={() => setShowPast(true)}
            className={`pb-4 font-montserrat font-bold text-2xl md:text-3xl transition-colors relative ${
              showPast ? 'text-azul-marino' : 'text-gray-400 hover:text-azul-marino'
            }`}
          >
            {language === 'es' ? 'Eventos pasados' : 'Past events'}
            {showPast && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-azul-marino" />}
          </button>
        </div>

        {/* Event Rows */}
        {list.length === 0 ? (
          <p className="font-open-sans text-gray-500 text-lg py-8">
            {language === 'es' ? 'Pronto publicaremos nuevos eventos.' : 'Soon we will publish new events.'}
          </p>
        ) : (
          <div>
            {list.map((event, index) => (
              <Link
                key={event._id}
                href={`/events/${event.slug}`}
                className={`group grid grid-cols-1 md:grid-cols-[1fr_auto] gap-2 md:gap-8 items-center px-6 py-6 transition-colors border-b border-gris-neutro hover:bg-gris-neutro hover:bg-opacity-40`}
              >
                {/* Title */}
                <h3 className={`font-montserrat font-bold text-lg md:text-xl transition-colors text-azul-marino group-hover:text-naranja-icc`}>
                  {event.title}
                </h3>

                {/* Date + Location */}
                <div className={`font-open-sans text-sm md:text-right text-gray-500`}>
                  <div>{formatDate(event.date)}</div>
                  <div>{event.location}</div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Go to events */}
        <div className="flex justify-end mt-10">
          <Link
            href="/events"
            className="font-montserrat font-bold text-azul-marino hover:text-naranja-icc transition-colors inline-flex items-center gap-2 group"
          >
            {language === 'es' ? 'Ir a eventos' : 'Go to events'}
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}