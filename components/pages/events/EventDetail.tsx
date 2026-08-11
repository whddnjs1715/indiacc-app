'use client'

import { useLanguage } from '@/context/LanguageContext'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { EMPTY_STRING } from '@/lib/constants'

interface AgendaItem {
  time?: string
  title?: string
  speaker?: string
  description?: string
}

interface EventDetailProps {
  event: {
    title: string
    titleEs?: string
    date: string
    startTime?: string
    endTime?: string
    type?: string
    typeEs?: string
    location?: string
    description?: string
    descriptionEs?: string
    imageUrl?: string
    signupUrl?: string
    agenda?: AgendaItem[]
  }
}

function Countdown({ target }: { target: string }) {
  const { language } = useLanguage()
  const [left, setLeft] = useState<{ d: number; h: number; m: number; s: number } | null>(null)

  useEffect(() => {
    const tick = () => {
      const diff = new Date(target).getTime() - Date.now()
      if (diff <= 0) {
        setLeft(null)
        return
      }
      setLeft({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff / 3600000) % 24),
        m: Math.floor((diff / 60000) % 60),
        s: Math.floor((diff / 1000) % 60),
      })
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [target])

  if (!left) return null

  const labels = language === 'es'
    ? { d: 'Días', h: 'Horas', m: 'Min', s: 'Seg' }
    : { d: 'Days', h: 'Hours', m: 'Min', s: 'Sec' }

  const units = [
    { v: left.d, l: labels.d },
    { v: left.h, l: labels.h },
    { v: left.m, l: labels.m },
    { v: left.s, l: labels.s },
  ]

  return (
    <div className="flex gap-4">
      {units.map((u, i) => (
        <div key={i} className="text-center">
          <div className="font-montserrat font-bold text-3xl md:text-4xl text-azul-marino">
            {u.v}
          </div>
          <div className="font-open-sans text-xs uppercase text-gray-500">{u.l}</div>
        </div>
      ))}
    </div>
  )
}

export function EventDetail({ event }: EventDetailProps) {
  const { language } = useLanguage()
  const isEs = language === 'es'

  const title = isEs && event.titleEs ? event.titleEs : event.title
  const description = isEs && event.descriptionEs ? event.descriptionEs : event.description
  const type = isEs && event.typeEs ? event.typeEs : event.type

  const formattedDate = new Date(event.date).toLocaleDateString(isEs ? 'es-ES' : 'en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  const timeRange = event.startTime
    ? `${event.startTime}${event.endTime ? ` – ${event.endTime}` : EMPTY_STRING}`
    : null

  const isUpcoming = new Date(event.date).getTime() > Date.now()

  return (
    <div>
      {/* Feature Image */}
      {event.imageUrl && (
        <div className="relative w-full h-64 md:h-96 lg:h-[28rem]">
          <Image src={event.imageUrl} alt={title} fill className="object-cover" priority />
        </div>
      )}

      <div className="max-w-4xl mx-auto px-6 md:px-12 py-12">
        {/* Back link */}
        <Link
          href="/events"
          className="text-naranja-icc font-montserrat font-bold hover:text-azul-marino transition-colors inline-flex items-center gap-2 mb-8"
        >
          ← {isEs ? 'Volver a eventos' : 'Back to events'}
        </Link>

        {/* Date / Time / Location bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-y border-gris-neutro py-6 mb-8">
          <div>
            <span className="font-montserrat font-bold text-xs uppercase text-naranja-icc">
              {isEs ? 'Fecha' : 'Date'}
            </span>
            <p className="font-open-sans text-azul-marino mt-1 capitalize">{formattedDate}</p>
          </div>
          {timeRange && (
            <div>
              <span className="font-montserrat font-bold text-xs uppercase text-naranja-icc">
                {isEs ? 'Hora' : 'Time'}
              </span>
              <p className="font-open-sans text-azul-marino mt-1">{timeRange}</p>
            </div>
          )}
          {event.location && (
            <div>
              <span className="font-montserrat font-bold text-xs uppercase text-naranja-icc">
                {isEs ? 'Ubicación' : 'Location'}
              </span>
              <p className="font-open-sans text-azul-marino mt-1">{event.location}</p>
            </div>
          )}
        </div>

        {/* Type */}
        {type && (
          <p className="font-open-sans text-sm text-gray-500 mb-2">
            {isEs ? 'En' : 'In'}{' '}
            <span className="text-naranja-icc font-bold">{type}</span>
          </p>
        )}

        {/* Title */}
        <h1 className="font-montserrat font-bold text-3xl md:text-5xl text-azul-marino mb-8">
          {title}
        </h1>

        {/* Countdown + Reserve (only upcoming) */}
        {isUpcoming && (
          <div className="flex flex-col sm:flex-row sm:items-center gap-6 bg-gris-neutro rounded-lg p-6 mb-10">
            <Countdown target={event.date} />
            {/* {event.signupUrl && (
              <a
                href={event.signupUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 bg-naranja-icc text-white font-montserrat font-bold rounded hover:bg-opacity-90 transition-all whitespace-nowrap sm:ml-auto text-center"
              >
                {isEs ? 'Reservar mi plaza' : 'Reserve my place'}
              </a>
            )} */}
          </div>
        )}

        {/* Description */}
        {description && (
          <div className="font-open-sans text-gray-700 text-lg leading-relaxed mb-12 whitespace-pre-line">
            {description}
          </div>
        )}

        {/* Agenda */}
        {event.agenda && event.agenda.length > 0 && (
          <div>
            <h2 className="font-montserrat font-bold text-2xl md:text-3xl text-azul-marino mb-8">
              {isEs ? 'Programa del evento' : 'Event schedule'}
            </h2>
            <div className="space-y-6">
              {event.agenda.map((item, i) => (
                <div key={i} className="border-l-4 border-azul-marino pl-5">
                  {item.time && (
                    <span className="font-montserrat font-bold text-azul-marino block mb-1">
                      {item.time}
                    </span>
                  )}
                  {item.title && (
                    <span className="font-montserrat font-bold text-lg text-gray-800 block">
                      {item.title}
                    </span>
                  )}
                  {item.speaker && (
                    <span className="font-open-sans italic text-gray-500 block mt-1">
                      {item.speaker}
                    </span>
                  )}
                  {item.description && (
                    <p className="font-open-sans text-gray-600 mt-2">{item.description}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}