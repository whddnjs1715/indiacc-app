'use client'

import { useLanguage } from '@/context/LanguageContext'
import { useState } from 'react'
import Image from 'next/image'

export function AboutSection() {
  const { t } = useLanguage()
  const [isExpanded, setIsExpanded] = useState(false)

  return (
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* Left - Text Content */}
          <div className="text-white">
            <h2 className="font-montserrat text-4xl md:text-5xl mb-6 text-black">
              About IndSpain Chamber
            </h2>

            {/* Description with See More */}
            <div className={`font-open-sans text-base md:text-lg leading-relaxed overflow-hidden transition-all ${
              isExpanded ? 'max-h-full' : 'max-h-48'
            }`}>
              <p className="mb-4 text-black">
                IndSpain Chamber's main aim is to work to improve the competitiveness, productivity and internationalization of the Spanish and Indian economies.
              </p>
              <p className="mb-4 text-black">
                The Chamber carries out a crucial role in company networking between both countries. The wide range of events that the Chamber periodically organizes allows its partners to share information, grow more connected with other companies, and have access to high-ranking representatives of both local and national governments.
              </p>
              {isExpanded && (
                <>
                  <p className="mb-4 text-black">
                    We are committed to fostering strong business relationships and creating opportunities for growth and collaboration between India and Spain.
                  </p>
                  <p className="mb-4 text-black">
                    Our mission is to be the bridge that connects businesses, entrepreneurs, and organizations in both countries, facilitating trade, investment, and cultural exchange.
                  </p>
                </>
              )}
            </div>

            {/* See More Button */}
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="mt-6 inline-flex items-center gap-2 text-naranja-icc hover:text-white transition-colors font-montserrat font-bold text-sm uppercase tracking-widest"
            >
              {isExpanded ? 'Ver menos' : 'Ver más'}
              <span className={`transition-transform ${isExpanded ? 'rotate-180' : ''}`}>
                ▼
              </span>
            </button>
          </div>

          {/* Right - Video/Image */}
          <div className="relative">
            <div className="relative aspect-video bg-black rounded-lg overflow-hidden shadow-xl hover:shadow-2xl transition-shadow">
              {/* Video Thumbnail */}
              {/* <Image
                src="https://www.amchamspain.com/data/webp/thumbnail545-69ebe10a22036d026815bd0a6492f362.webp"
                alt="IndSpain Chamber"
                fill
                className="object-cover hover:opacity-80 transition-opacity cursor-pointer"
              /> */}
              
              {/* Play Button */}
              <button className="absolute inset-0 flex items-center justify-center group">
                <div className="w-16 h-16 bg-naranja-icc rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span className="text-white text-2xl ml-1">▶</span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}