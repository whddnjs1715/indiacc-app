'use client'

import { useLanguage } from '@/context/LanguageContext'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { getSpainIndiaDotImg } from '@/lib/sanity'
import { EMPTY_STRING } from '@/lib/constants'

export function IndoSpanishTiesPage() {
  const { language } = useLanguage()
  const [bgImage, setBgImage] = useState<string | null>(null)

  useEffect(() => {
    getSpainIndiaDotImg().then((docs) => {
      if (docs.length > 0) {
        setBgImage(docs[0].imageUrl)
      }
    })
  }, [])

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[42vh] sm:h-[49vh] md:h-[56vh] lg:h-[70vh] overflow-hidden">
        <div className="absolute inset-0 transition-opacity duration-1000 bg-azul-marino opacity-100 w-full">
          <Image
            src="https://www.amchamspain.com/data/webp/advocacy-ret2923-b694dd717820137c2b068053b8e450f3.webp"
            alt="tiesHero"
            fill
            className="object-cover"
            priority={true}
          />
          <div className="absolute inset-0 bg-opacity-50" />
        </div>
        <div className="relative h-full flex flex-col items-center justify-center text-center px-6 md:px-12 z-10">
          <h1 className="font-montserrat font-bold text-4xl md:text-6xl lg:text-7xl text-white mb-4 max-w-4xl leading-tight">
            {language === 'es' ? 'Vínculos Indo-Españoles' : 'Indo-Spanish Ties'}
          </h1>
        </div>
      </section>

      {/* Text Section */}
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
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-montserrat text-4xl md:text-5xl mb-6 text-black">
              Bilateral relationship
            </h2>
            <div className="font-open-sans text-base md:text-lg leading-relaxed">
              <p className="mb-4 text-black">
                India and Spain established diplomatic relations in 1956, followed in 1958
                by the opening of Spain's resident embassy in New Delhi. The relationship has since
                been reinforced through key milestones such as the 2012 Royal Visit to India and, most
                recently, the Spain-India Dual Year in 2026 — marking the 70th anniversary of bilateral
                relations and structured around three strategic pillars: Culture, Tourism and Artificial
                Intelligence.
              </p>
              <p className="mb-4 text-black">
                At the same time, Indian companies are showing a growing interest in expanding into
                Europe, a market where Spain offers a privileged geographical position and serves as an
                ideal gateway.
                ICC was created to accelerate this connection, turning potential opportunities into real
                partnerships with high mutual benefits.
              </p>
              {/* Strategic Sectors */}
              <h3 className="font-montserrat font-bold text-xl md:text-2xl text-azul-marino mt-8 mb-4">
                Strategic Sectors
              </h3>
              <p className="mb-4 text-black">
                We focus on key high-impact global sectors, including:
              </p>
              <ul className="space-y-2 text-black">
                <li className="flex items-center justify-center gap-2">
                  <span className="text-naranja-icc">●</span> Technology & AI
                </li>
                <li className="flex items-center justify-center gap-2">
                  <span className="text-naranja-icc">●</span> International Trade
                </li>
                <li className="flex items-center justify-center gap-2">
                  <span className="text-naranja-icc">●</span> Energy & Sustainability
                </li>
                <li className="flex items-center justify-center gap-2">
                  <span className="text-naranja-icc">●</span> Infrastructure
                </li>
                <li className="flex items-center justify-center gap-2">
                  <span className="text-naranja-icc">●</span> Startups & Innovation
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}