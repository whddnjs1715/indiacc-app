
import { useLanguage } from '@/context/LanguageContext'
import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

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

export function EventGrid({ events }: { events: EventItem[] }) {
  const { language } = useLanguage()
  const [showPast, setShowPast] = useState(false)
  const isEs = language === 'es'

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const upcoming = events
    .filter((e) => new Date(e.date) >= today)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())

  const past = events
    .filter((e) => new Date(e.date) < today)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  const list = showPast ? past : upcoming

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase()

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        {/* Tabs */}
        <div className="flex items-center gap-6 mb-12">
          <button
            onClick={() => setShowPast(false)}
            className={`pb-2 font-montserrat font-bold text-2xl md:text-3xl transition-colors relative ${
              !showPast ? 'text-azul-marino' : 'text-gray-400 hover:text-azul-marino'
            }`}
          >
            {isEs ? 'Próximos eventos' : 'Upcoming events'}
            {!showPast && <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-azul-marino" />}
          </button>
          <span className="text-gray-300 text-2xl">|</span>
          <button
            onClick={() => setShowPast(true)}
            className={`pb-2 font-montserrat font-bold text-2xl md:text-3xl transition-colors relative ${
              showPast ? 'text-azul-marino' : 'text-gray-400 hover:text-azul-marino'
            }`}
          >
            {isEs ? 'Eventos pasados' : 'Past events'}
            {showPast && <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-azul-marino" />}
          </button>
        </div>

        {/* Grid */}
        {list.length === 0 ? (
          <p className="font-open-sans text-gray-500 text-lg py-8">
            {isEs ? 'Pronto publicaremos nuevos eventos.' : 'Soon we will publish new events.'}
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {list.map((event) => {
              const title = isEs && event.titleEs ? event.titleEs : event.title
              return (
                <Link
                  key={event._id}
                  href={`/events/${event.slug}`}
                  className="group relative h-80 rounded-sm overflow-hidden block"
                >
                  {/* Background image */}
                  {event.imageUrl ? (
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                      style={{ backgroundImage: `url(${event.imageUrl})` }}
                    />
                  ) : (
                    <div className="absolute inset-0 bg-azul-marino" />
                  )}

                  {/* Dark gradient overlay (always, stronger on hover) */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-colors group-hover:from-black/90" />

                  {/* Orange highlight border on hover */}
                  <div className="absolute inset-0 border-0 group-hover:border-4 group-hover:border-naranja-icc transition-all duration-300" />

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    {/* Date badge */}
                    <span className="inline-block bg-naranja-icc text-white text-xs font-montserrat font-bold px-3 py-1 mb-3">
                      {formatDate(event.date)}
                    </span>

                    {/* Title */}
                    <h3 className="font-montserrat font-bold text-xl md:text-2xl text-white leading-tight">
                      {title}
                    </h3>

                    {/* Location */}
                    {event.location && (
                      <p className="font-open-sans text-sm text-gray-200 mt-2">
                        📍 {event.location}
                      </p>
                    )}
                  </div>
                </Link>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
} 