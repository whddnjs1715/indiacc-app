'use client'

import { useLanguage } from '@/context/LanguageContext'
import Image from 'next/image'

export function MembersSection() {
  const { language } = useLanguage()

  const stats = [
    { number: '11', label: language === 'es' ? 'Comités' : 'Committees' },
    { number: '107', label: language === 'es' ? 'Años en España' : 'Years in Spain' },
    { number: '200+', label: language === 'es' ? 'Impactos en prensa al año' : 'Press impacts per year' },
  ]

  const memberLogos = [
    { name: 'Lockheed Martin', src: 'https://www.amchamspain.com/data/webp/jose-martin-ramirez-c-45sjajsjarq-unsplash502-71d90cf653271537fb492cacb774a7b0.webp' },
    { name: 'KPMG', src: 'https://www.amchamspain.com/data/webp/jose-martin-ramirez-c-45sjajsjarq-unsplash502-71d90cf653271537fb492cacb774a7b0.webp' },
    { name: 'EPAM', src: 'https://www.amchamspain.com/data/webp/jose-martin-ramirez-c-45sjajsjarq-unsplash502-71d90cf653271537fb492cacb774a7b0.webp' },
    { name: 'Falcon Rappaport', src: 'https://www.amchamspain.com/data/webp/jose-martin-ramirez-c-45sjajsjarq-unsplash502-71d90cf653271537fb492cacb774a7b0.webp' },
    { name: 'Orience', src: 'https://www.amchamspain.com/data/webp/jose-martin-ramirez-c-45sjajsjarq-unsplash502-71d90cf653271537fb492cacb774a7b0.webp' },
    { name: 'Arriva', src: 'https://www.amchamspain.com/data/webp/jose-martin-ramirez-c-45sjajsjarq-unsplash502-71d90cf653271537fb492cacb774a7b0.webp' },
  ]

  return (
    <section className="pb-16 md:pb-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">

        {/* In Figures */}
        {/* <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20"> */}

          {/* Left: Image */}
          {/* <div>
            <h2 className="font-montserrat font-bold text-4xl md:text-5xl text-azul-marino mb-8 leading-tight">
              {language === 'es' ? 'ICC en cifras' : 'ICC in figures'}
            </h2>
            <div className="relative w-full h-72 md:h-96 rounded-lg overflow-hidden grayscale">
              <Image
                src="https://www.amchamspain.com/data/webp/jose-martin-ramirez-c-45sjajsjarq-unsplash502-71d90cf653271537fb492cacb774a7b0.webp"
                alt="ICC in figures"
                fill
                className="object-cover"
              />
            </div>
          </div> */}

          {/* Right: Stats */}
          {/* <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-gris-neutro">
            {stats.map((stat, index) => (
              <div key={index} className="px-6 py-8 text-center sm:text-left">
                <div className="font-montserrat font-bold text-5xl md:text-6xl text-naranja-icc mb-3">
                  {stat.number}
                </div>
                <div className="font-open-sans text-gray-600 text-sm md:text-base">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div> */}

        {/* New Members - Sliding Marquee */}
        <div>
          <h3 className="font-montserrat font-bold text-3xl md:text-4xl text-azul-marino mb-10">
            {language === 'es' ? 'Nuevos Miembros' : 'New Members'}
          </h3>

          <div className="relative overflow-hidden">
            {/* Fade edges */}
            <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

            {/* Track (logos duplicated for seamless loop) */}
            <div className="flex items-center gap-16 animate-marquee">
              {[...memberLogos, ...memberLogos].map((logo, index) => (
                <div
                  key={index}
                  className="relative h-12 w-32 flex-shrink-0 grayscale hover:grayscale-0 transition-all opacity-70 hover:opacity-100"
                >
                  <Image
                    src={logo.src}
                    alt={logo.name}
                    fill
                    className="object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}