'use client'

import { useLanguage } from '@/context/LanguageContext'
import Link from 'next/link'

export function EventSection() {
  const { t } = useLanguage()

  const events = [
    {
      id: 1,
      day: '12',
      month: 'Jun',
      category: 'Annual Summit',
      title: 'India–Spain Economic Forum 2026',
      description: 'The premier annual gathering of business leaders, diplomats, and policymakers from India and Spain exploring new opportunities.',
      location: 'Hotel Ritz, Madrid',
      bgGradient: 'from-naranja-icc to-orange-600',
    },
    {
      id: 2,
      day: '24',
      month: 'Jun',
      category: 'Committee',
      title: 'Digital Economy & Tech Committee',
      description: 'Quarterly roundtable on digital transformation and tech investment opportunities.',
      location: 'Barcelona',
      bgGradient: 'from-azul-marino to-blue-700',
    },
    {
      id: 3,
      day: '08',
      month: 'Jul',
      category: 'Networking',
      title: 'Young Leaders Breakfast',
      description: 'Monthly gathering for emerging executives and entrepreneurs from both communities.',
      location: 'Madrid',
      bgGradient: 'from-verde-icc to-green-700',
    },
  ]

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-4">
              <div className="h-0.5 w-8 bg-naranja-icc"></div>
              <span className="font-montserrat font-bold text-sm uppercase tracking-wider text-naranja-icc">
                What's On
              </span>
            </div>
            
            {/* Title */}
            <h2 className="font-montserrat font-bold text-4xl md:text-5xl text-azul-marino">
              Upcoming Events
            </h2>
          </div>

          {/* All Events Link */}
          <Link 
            href="/events" 
            className="font-montserrat font-bold text-naranja-icc hover:text-azul-marino transition-colors inline-flex items-center gap-2 group"
          >
            All Events
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {events.map((event) => (
            <a
              key={event.id}
              href="#"
              className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all hover:-translate-y-2"
            >
              
              {/* Event Image Card */}
              <div className="relative h-48 md:h-56 bg-gradient-to-br overflow-hidden"
                style={{
                  backgroundImage: `linear-gradient(135deg, var(--tw-gradient-stops))`,
                }}
              >
                {/* Gradient Background */}
                <div 
                  className={`absolute inset-0 bg-gradient-to-br ${event.bgGradient}`}
                />

                {/* Date Badge */}
                <div className="absolute top-4 right-4 bg-white rounded-lg p-3 shadow-lg text-center font-montserrat font-bold">
                  <span className="block text-xl md:text-2xl text-azul-marino">{event.day}</span>
                  <span className="block text-xs uppercase text-naranja-icc">{event.month}</span>
                </div>
              </div>

              {/* Event Card Body */}
              <div className="p-6 md:p-7">
                
                {/* Category */}
                <div className="inline-block mb-3">
                  <span className="text-xs uppercase font-montserrat font-bold text-naranja-icc tracking-wider">
                    {event.category}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-montserrat font-bold text-lg md:text-xl text-azul-marino mb-3 group-hover:text-naranja-icc transition-colors line-clamp-2">
                  {event.title}
                </h3>

                {/* Description */}
                <p className="font-open-sans text-sm md:text-base text-gray-600 mb-4 line-clamp-3">
                  {event.description}
                </p>

                {/* Location */}
                <div className="flex items-center gap-2 text-gray-700 font-open-sans text-sm">
                  <span>📍</span>
                  <span>{event.location}</span>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center mt-12">
          <a 
            className="px-8 py-3 md:px-12 md:py-4 bg-naranja-icc text-white font-montserrat font-bold rounded hover:bg-opacity-90 transition-all text-lg"
            href="/events"
          >
            View All Events
          </a>
        </div>
      </div>
    </section>
  )
}