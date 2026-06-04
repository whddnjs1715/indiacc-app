'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'

export function MainPage() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      title: 'Connecting India & Spain',
      subtitle: 'Building bridges for trade and investment',
      image: 'https://indospanishcc.org/wp-content/uploads/2022/07/Christmas-lunch-2018_9.jpg',
    },
    {
      title: 'Global Network',
      subtitle: 'Join thousands of business leaders',
      image: 'https://indospanishcc.org/wp-content/uploads/2022/07/Christmas-lunch-2018_9.jpg',
    },
    {
      title: 'Opportunities Await',
      subtitle: 'Expand your business across continents',
      image: 'https://indospanishcc.org/wp-content/uploads/2022/07/Christmas-lunch-2018_9.jpg',
    },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 10000)
    return () => clearInterval(interval)
  }, [slides.length])

    // Hero Section, Three Pillars, About, Stats, Events, Committees, Members, Newsletter 등
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[60vh] sm:h-[70vh] md:h-[80vh] lg:h-screen overflow-hidden -mt-32">
        {/* Slides */}
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              className="object-cover"
              priority={index === 0}
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-opacity-50" />
          </div>
        ))}

        {/* Content */}
        <div className="relative h-full flex flex-col items-center justify-center text-center px-6 md:px-12 z-10">
          <h1 className="font-montserrat font-bold text-4xl md:text-6xl lg:text-7xl text-white mb-4 max-w-4xl leading-tight">
            {slides[currentSlide].title}
          </h1>
          <p className="font-open-sans text-lg md:text-2xl text-gray-200 mb-8 max-w-2xl">
            {slides[currentSlide].subtitle}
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
    </div>
  )
}