'use client'

import { useState, useEffect } from 'react'
import { useLanguage } from '@/context/LanguageContext'
import { getHeroSlides, urlFor } from '@/lib/sanity'
import Image from 'next/image'

interface Slide {
  title: string
  titleEs: string
  subtitle: string
  subtitleEs: string
  image: any
}

export function HeroSection() {
  const { language } = useLanguage()
  const [currentSlide, setCurrentSlide] = useState(0)
  const [slides, setSlides] = useState<Slide[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchSlides = async () => {
      try {
        const data = await getHeroSlides()
        if (data?.slides) {
          setSlides(data.slides)
        }
      } catch (error) {
        console.error('Failed to fetch hero slides:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchSlides()
  }, [])

  useEffect(() => {
    if (slides.length === 0) return

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 10000)

    return () => clearInterval(interval)
  }, [slides.length])

  if (loading || slides.length === 0) {
    return <div className="h-[70vh] bg-gray-200" />
  }

  const currentSlideData = slides[currentSlide]
  const title = language === 'es' ? currentSlideData.titleEs : currentSlideData.title
  const subtitle = language === 'es' ? currentSlideData.subtitleEs : currentSlideData.subtitle

  return (
     <section className="relative h-[42vh] sm:h-[49vh] md:h-[56vh] lg:h-[70vh] overflow-hidden -mt-32">
        {/* Slides */}
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 bg-azul-marino ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {
              slide.image ? 
              <Image
                src={urlFor(slide.image).url()}
                alt={slide.title}
                fill
                className="object-cover"
                priority={index === 0}
              /> : ''
            }
            {/* Overlay */}
            <div className="absolute inset-0 bg-opacity-50" />
          </div>
        ))}
    
        {/* Content */}
        <div className="relative h-full flex flex-col items-center justify-center text-center px-6 md:px-12 z-10">
          <h1 className="font-montserrat font-bold text-4xl md:text-6xl lg:text-7xl text-white mb-4 max-w-4xl leading-tight">
            {title}
          </h1>
          <p className="font-open-sans text-lg md:text-2xl text-gray-200 mb-8 max-w-2xl">
            {subtitle}
          </p>
          <button className="px-8 py-3 md:px-12 md:py-4 bg-naranja-icc text-white font-montserrat font-bold rounded hover:bg-opacity-90 transition-all text-lg">
            Get Started
          </button>
        </div>
    
        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentSlide
                  ? 'bg-naranja-icc w-8'
                  : 'bg-white bg-opacity-50 hover:bg-opacity-75'
              }`}
            />
          ))}
        </div>
      </section>
  )
}