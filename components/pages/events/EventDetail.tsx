'use client'

import { useLanguage } from '@/context/LanguageContext'
import Image from 'next/image'
import Link from 'next/link'

interface EventDetailProps {
  event: {
    title: string
    titleEs?: string
    date: string
    type?: string
    typeEs?: string
    location?: string
    description?: string
    descriptionEs?: string
    imageUrl?: string
    signupUrl?: string
  }
}

export function EventDetail({ event }: EventDetailProps) {
  const { language } = useLanguage()
  const isEs = language === 'es'

  const title = isEs && event.titleEs ? event.titleEs : event.title
  const description = isEs && event.descriptionEs ? event.descriptionEs : event.description

  const formattedDate = new Date(event.date).toLocaleDateString(isEs ? 'es-ES' : 'en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return (
    <div className="max-w-4xl mx-auto px-6 md:px-12 py-16">
      <Link href="/events" className="text-naranja-icc font-montserrat font-bold hover:text-azul-marino transition-colors inline-flex items-center gap-2 mb-8">
        ← {isEs ? 'Volver a eventos' : 'Back to events'}
      </Link>

      <h1 className="font-montserrat font-bold text-4xl md:text-5xl text-azul-marino mt-2 mb-6">
        {title}
      </h1>

      <div className="flex flex-wrap gap-6 text-gray-600 font-open-sans mb-8">
        <span> {formattedDate}</span>
        {event.location && <span> {event.location}</span>}
      </div>

      {event.imageUrl && (
        <div className="relative w-full h-80 md:h-96 rounded-lg overflow-hidden mb-8">
          <Image src={event.imageUrl} alt={title} fill className="object-cover" />
        </div>
      )}

      {description && (
        <p className="font-open-sans text-gray-700 text-lg leading-relaxed mb-10 whitespace-pre-line">
          {description}
        </p>
      )}
    </div>
  )
}