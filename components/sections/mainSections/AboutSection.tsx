'use client'

import { useLanguage } from '@/context/LanguageContext'
import { useEffect, useState } from 'react'
import { getSpainIndiaDotImg } from '@/lib/sanity'
import { getAboutSection } from '@/lib/sanity'
import { EMPTY_STRING } from '@/lib/constants'

interface Paragraph {
  text?: string
  textEs?: string
}

interface AboutData {
  title: string
  titleEs?: string
  paragraphs?: Paragraph[]
  backgroundImageUrl?: string
  videoUrl?: string
}

export function AboutSection() {
  const { t } = useLanguage()
  const { language } = useLanguage()
  const [isExpanded, setIsExpanded] = useState(false)
  const isEs = language === 'es'
  const [bgImage, setBgImage] = useState<string | null>(null)
  const [data, setData] = useState<AboutData | null>(null)

  useEffect(() => {
    getSpainIndiaDotImg().then((docs) => {
      if (docs.length > 0) {
        setBgImage(docs[0].imageUrl)
      }
    })
    getAboutSection().then((info) => {
      console.log('info', info)
      setData(info)
    }).catch(console.error)
  }, [])

  if (!data) return null

  const title = isEs && data.titleEs ? data.titleEs : data.title
  const paragraphs = data.paragraphs ?? []
  const visibleParagraphs = isExpanded ? paragraphs : paragraphs.slice(0, 2)
  const hasMore = paragraphs.length > 2
  const hasVideo = Boolean(data.videoUrl)

  return (
    <section className="relative py-16 md:py-24 overflow-hidden">
      {/* Background Image with Parallax */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${bgImage ?? EMPTY_STRING})`,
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
              {title}
            </h2>

            {/* Description with See More */}
            {/* Paragraphs */}
            <div className="font-open-sans text-base md:text-lg leading-relaxed">
              {visibleParagraphs.map((para, index) => {
                const text = isEs && para.textEs ? para.textEs : para.text
                return (
                  <p key={index} className="mb-4 text-black">
                    {text}
                  </p>
                )
              })}
            </div>

            {/* See More Button */}
            {hasMore && (
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="mt-6 inline-flex items-center gap-2 text-naranja-icc hover:text-white transition-colors font-montserrat font-bold text-sm uppercase tracking-widest"
              >
                {isExpanded ? (isEs ? 'Ver menos' : 'See less') : (isEs ? 'Ver más' : 'See more')}
                <span className={`transition-transform ${isExpanded ? 'rotate-180' : EMPTY_STRING}`}>
                  ▼
                </span>
              </button>
            )}
          </div>

          {/* Right - Video (only if videoUrl exists) */}
          {hasVideo && (
            <div className="relative">
              <div className="relative aspect-video bg-black rounded-lg overflow-hidden shadow-xl hover:shadow-2xl transition-shadow">
                <iframe
                  src={data.videoUrl}
                  className="absolute inset-0 w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}