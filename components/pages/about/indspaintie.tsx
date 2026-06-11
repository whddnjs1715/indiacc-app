'use client'

import { useLanguage } from '@/context/LanguageContext'
import Image from 'next/image'

export function IndoSpanishTiesPage() {
  const { language } = useLanguage()

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[42vh] sm:h-[49vh] md:h-[56vh] lg:h-[70vh] overflow-hidden -mt-32">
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

      {/* Historical Relations */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <h2 className="font-montserrat font-bold text-4xl text-azul-marino mb-8 text-center">
            {language === 'es' ? 'Relaciones Históricas' : 'Historical Relations'}
          </h2>
          <p className="font-open-sans text-gray-700 leading-relaxed text-lg max-w-4xl mx-auto text-center mb-12">
            {language === 'es'
              ? 'India y España comparten una rica historia de contacto cultural, comercial y diplomático que se remonta siglos. Desde el intercambio de especias en la antigüedad hasta las asociaciones empresariales modernas, los dos países han mantenido vínculos significativos.'
              : 'India and Spain share a rich history of cultural, commercial, and diplomatic contact spanning centuries. From ancient spice trade exchanges to modern business partnerships, the two countries have maintained significant ties.'}
          </p>
        </div>
      </section>

      {/* Key Areas */}
      <section className="py-16 md:py-24 bg-gris-neutro">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <h2 className="font-montserrat font-bold text-4xl text-azul-marino mb-12 text-center">
            {language === 'es' ? 'Áreas Clave de Cooperación' : 'Key Areas of Cooperation'}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Trade */}
            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="w-16 h-16 bg-naranja-icc rounded-lg flex items-center justify-center mb-6">
                <span className="text-white text-3xl">📊</span>
              </div>
              <h3 className="font-montserrat font-bold text-2xl text-azul-marino mb-4">
                {language === 'es' ? 'Comercio' : 'Trade'}
              </h3>
              <p className="font-open-sans text-gray-700 leading-relaxed">
                {language === 'es'
                  ? 'Intercambio de bienes, servicios e inversiones entre ambas naciones.'
                  : 'Exchange of goods, services, and investments between both nations.'}
              </p>
            </div>

            {/* Culture */}
            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="w-16 h-16 bg-verde-icc rounded-lg flex items-center justify-center mb-6">
                <span className="text-white text-3xl">🎭</span>
              </div>
              <h3 className="font-montserrat font-bold text-2xl text-azul-marino mb-4">
                {language === 'es' ? 'Cultura' : 'Culture'}
              </h3>
              <p className="font-open-sans text-gray-700 leading-relaxed">
                {language === 'es'
                  ? 'Intercambio cultural, artes, literatura y educación.'
                  : 'Cultural exchange, arts, literature, and education.'}
              </p>
            </div>

            {/* Technology */}
            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="w-16 h-16 bg-azul-marino rounded-lg flex items-center justify-center mb-6">
                <span className="text-white text-3xl">💻</span>
              </div>
              <h3 className="font-montserrat font-bold text-2xl text-azul-marino mb-4">
                {language === 'es' ? 'Tecnología' : 'Technology'}
              </h3>
              <p className="font-open-sans text-gray-700 leading-relaxed">
                {language === 'es'
                  ? 'Colaboración en innovación, software e investigación.'
                  : 'Collaboration in innovation, software, and research.'}
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Future Vision */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
          <h2 className="font-montserrat font-bold text-4xl text-azul-marino mb-8">
            {language === 'es' ? 'Visión del Futuro' : 'Future Vision'}
          </h2>
          <p className="font-open-sans text-gray-700 leading-relaxed text-lg">
            {language === 'es'
              ? 'Vemos un futuro brillante para las relaciones Indo-Españolas, caracterizado por mayor cooperación comercial, intercambio cultural profundo, y asociaciones estratégicas que beneficien a ambas naciones y sus pueblos.'
              : 'We envision a bright future for Indo-Spanish relations, characterized by greater commercial cooperation, deep cultural exchange, and strategic partnerships that benefit both nations and their peoples.'}
          </p>
        </div>
      </section>
    </div>
  )
}