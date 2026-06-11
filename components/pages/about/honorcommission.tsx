'use client'

import { useLanguage } from '@/context/LanguageContext'
import Image from 'next/image'

export function HonoraryCommissionersPage() {
  const { language } = useLanguage()

  const commissioners = [
    {
      id: 1,
      nameEn: 'Dr. Rajesh Kumar',
      nameEs: 'Dr. Rajesh Kumar',
      titleEn: 'Honorary Commissioner',
      titleEs: 'Comisionado Honorario',
      image: 'https://via.placeholder.com/300x300?text=Commissioner1',
    },
    {
      id: 2,
      nameEn: 'Señora Carmen Ruiz',
      nameEs: 'Señora Carmen Ruiz',
      titleEn: 'Honorary Commissioner',
      titleEs: 'Comisionada Honoraria',
      image: 'https://via.placeholder.com/300x300?text=Commissioner2',
    },
    {
      id: 3,
      nameEn: 'Mr. Arjun Singh',
      nameEs: 'Sr. Arjun Singh',
      titleEn: 'Honorary Commissioner',
      titleEs: 'Comisionado Honorario',
      image: 'https://via.placeholder.com/300x300?text=Commissioner3',
    },
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[42vh] sm:h-[49vh] md:h-[56vh] lg:h-[70vh] overflow-hidden -mt-32">
        <div className="absolute inset-0 transition-opacity duration-1000 bg-azul-marino opacity-100 w-full">
          {/* <Image
            src="https://www.amchamspain.com/data/webp/advocacy-ret2923-b694dd717820137c2b068053b8e450f3.webp"
            alt="commissionalHero"
            fill
            className="object-cover"
            priority={true}
          /> */}
          <div className="absolute inset-0 bg-opacity-50" />
        </div>
        <div className="relative h-full flex flex-col items-center justify-center text-center px-6 md:px-12 z-10">
          <h1 className="font-montserrat font-bold text-4xl md:text-6xl lg:text-7xl text-white mb-4 max-w-4xl leading-tight">
            {language === 'es' ? 'Comisionados Honorarios' : 'Honorary Commissioners'}
          </h1>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <h2 className="font-montserrat font-bold text-4xl text-azul-marino mb-6">
              {language === 'es' ? 'Distinguidos Líderes' : 'Distinguished Leaders'}
            </h2>
            <p className="font-open-sans text-gray-700 text-lg max-w-3xl mx-auto leading-relaxed">
              {language === 'es'
                ? 'Nuestros Comisionados Honorarios son destacadas personalidades que proporcionan asesoramiento estratégico y apoyo a la Cámara.'
                : 'Our Honorary Commissioners are distinguished personalities who provide strategic advice and support to the Chamber.'}
            </p>
          </div>
        </div>
      </section>

      {/* Commissioners Grid */}
      <section className="py-16 md:py-24 bg-gris-neutro">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {commissioners.map((commissioner) => (
              <div key={commissioner.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative w-full h-64">
                  {/* <Image
                    src={commissioner.image}
                    alt={language === 'es' ? commissioner.nameEs : commissioner.nameEn}
                    fill
                    className="object-cover"
                  /> */}
                </div>
                <div className="p-6 text-center">
                  <h3 className="font-montserrat font-bold text-xl mb-2">
                    {language === 'es' ? commissioner.nameEs : commissioner.nameEn}
                  </h3>
                  <p className="font-open-sans text-verde-icc font-semibold">
                    {language === 'es' ? commissioner.titleEs : commissioner.titleEn}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}