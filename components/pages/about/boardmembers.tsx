'use client'

import { useLanguage } from '@/context/LanguageContext'
import Image from 'next/image'

export function BoardMembersPage() {
  const { language } = useLanguage()

  const boardMembers = [
    {
      id: 1,
      nameEn: 'John Smith',
      nameEs: 'Juan Smith',
      positionEn: 'President',
      positionEs: 'Presidente',
      image: 'https://via.placeholder.com/300x300?text=Member1',
    },
    {
      id: 2,
      nameEn: 'Maria Garcia',
      nameEs: 'María García',
      positionEn: 'Vice President',
      positionEs: 'Vicepresidenta',
      image: 'https://via.placeholder.com/300x300?text=Member2',
    },
    {
      id: 3,
      nameEn: 'David Lopez',
      nameEs: 'David López',
      positionEn: 'Treasurer',
      positionEs: 'Tesorero',
      image: 'https://via.placeholder.com/300x300?text=Member3',
    },
    {
      id: 4,
      nameEn: 'Elena Rodriguez',
      nameEs: 'Elena Rodríguez',
      positionEn: 'Secretary',
      positionEs: 'Secretaria',
      image: 'https://via.placeholder.com/300x300?text=Member4',
    },
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[42vh] sm:h-[49vh] md:h-[56vh] lg:h-[70vh] overflow-hidden -mt-32">
        <div className="absolute inset-0 transition-opacity duration-1000 bg-azul-marino opacity-100 w-full">
          {/* <Image
            src="https://www.amchamspain.com/data/webp/advocacy-ret2923-b694dd717820137c2b068053b8e450f3.webp"
            alt="boardHero"
            fill
            className="object-cover"
            priority={true}
          /> */}
          <div className="absolute inset-0 bg-opacity-50" />
        </div>
        <div className="relative h-full flex flex-col items-center justify-center text-center px-6 md:px-12 z-10">
          <h1 className="font-montserrat font-bold text-4xl md:text-6xl lg:text-7xl text-white mb-4 max-w-4xl leading-tight">
            {language === 'es' ? 'Junta Directiva y Equipo' : 'Board Members & Team'}
          </h1>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <h2 className="font-montserrat font-bold text-4xl text-azul-marino mb-6">
              {language === 'es' ? 'Liderazgo de la Cámara' : 'Chamber Leadership'}
            </h2>
            <p className="font-open-sans text-gray-700 text-lg max-w-3xl mx-auto leading-relaxed">
              {language === 'es'
                ? 'Nuestro equipo dedicado de líderes empresariales y profesionales trabaja incansablemente para promover la cooperación entre India y España.'
                : 'Our dedicated team of business leaders and professionals work tirelessly to promote cooperation between India and Spain.'}
            </p>
          </div>
        </div>
      </section>

      {/* Board Members Grid */}
      <section className="py-16 md:py-24 bg-gris-neutro">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <h2 className="font-montserrat font-bold text-4xl text-azul-marino mb-12 text-center">
            {language === 'es' ? 'Miembros de la Junta' : 'Board Members'}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {boardMembers.map((member) => (
              <div key={member.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative w-full h-64">
                  {/* <Image
                    src={member.image}
                    alt={language === 'es' ? member.nameEs : member.nameEn}
                    fill
                    className="object-cover"
                  /> */}
                </div>
                <div className="p-6 text-center">
                  <h3 className="font-montserrat font-bold text-xl mb-2">
                    {language === 'es' ? member.nameEs : member.nameEn}
                  </h3>
                  <p className="font-open-sans text-naranja-icc font-semibold">
                    {language === 'es' ? member.positionEs : member.positionEn}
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