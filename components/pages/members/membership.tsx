'use client'

import { useLanguage } from '@/context/LanguageContext'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { getSpainIndiaDotImg } from '@/lib/sanity'
import { EMPTY_STRING } from '@/lib/constants'

export function Membership() {
  const { language } = useLanguage()
  const isEs = language === 'es'
  const [bgImage, setBgImage] = useState<string | null>(null)

  useEffect(() => {
    getSpainIndiaDotImg().then((docs) => {
      if (docs.length > 0) {
        setBgImage(docs[0].imageUrl)
      }
    })
  }, [])

  const benefits = [
    {
      image: 'https://indospanishcc.org/wp-content/uploads/2022/07/8.jpeg',
      title: isEs ? 'Acceso a una red empresarial estratégica' : 'Access to a strategic business network',
      desc: isEs
        ? 'Conecta con empresas, inversores e instituciones activas en el corredor India-España.'
        : 'Connect with companies, investors, and institutions active in the India-Spain corridor.',
    },
    {
      image: 'https://indospanishcc.org/wp-content/uploads/2022/07/8.jpeg',
      title: isEs ? 'Oportunidades de negocio' : 'Business opportunities',
      desc: isEs
        ? 'Identifica sinergias, alianzas y proyectos en ambos mercados.'
        : 'Identify synergies, partnerships and projects in both markets.',
    },
    {
      image: 'https://indospanishcc.org/wp-content/uploads/2022/07/8.jpeg',
      title: isEs ? 'Networking de alto nivel' : 'High-level networking',
      desc: isEs
        ? 'Participa en eventos exclusivos, reuniones institucionales y foros sectoriales.'
        : 'Participate in exclusive events, institutional meetings and sector-specific forums.',
    },
    {
      image: 'https://indospanishcc.org/wp-content/uploads/2022/07/8.jpeg',
      title: isEs ? 'Información y conocimiento' : 'Information and knowledge',
      desc: isEs
        ? 'Accede a sesiones con expertos en fiscalidad, inversión, comercio internacional y regulación.'
        : 'Access sessions with experts in taxation, investment, international trade and regulation.',
    },
    {
      image: 'https://indospanishcc.org/wp-content/uploads/2022/07/8.jpeg',
      title: isEs ? 'Visibilidad y posicionamiento' : 'Visibility and positioning',
      desc: isEs
        ? 'Refuerza la presencia de tu empresa en un entorno institucional y empresarial relevante.'
        : "Strengthen your company's presence within a relevant institutional and business environment.",
    },
    {
      image: 'https://indospanishcc.org/wp-content/uploads/2022/07/8.jpeg',
      title: isEs ? 'Representación institucional' : 'Institutional representation',
      desc: isEs
        ? 'Forma parte de una voz colectiva que dialoga con administraciones, organizaciones y actores clave.'
        : 'Be part of a collective voice engaging with administrations, organizations and key stakeholders.',
    },
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[42vh] sm:h-[49vh] md:h-[56vh] lg:h-[70vh] overflow-hidden">
        <div className="absolute inset-0 transition-opacity duration-1000 bg-azul-marino opacity-100 w-full">
          {/* Overlay */}
          <div className="absolute inset-0 bg-black bg-opacity-50" />
          <Image
            src="/membersbanner_bg.jpeg"
            alt="membershipHero"
            fill
            className="object-cover"
            priority={true}
          />
        </div>
        {/* Content */}
        <div className="relative h-full flex flex-col items-center justify-center text-center px-6 md:px-12 z-10">
          <h1 className="font-montserrat font-bold text-4xl md:text-6xl lg:text-7xl text-white mb-4 max-w-4xl leading-tight">
            {language === 'es' ? 'Membresía' : 'Membership'}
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
              Benefits
            </h2>
            <div className="font-open-sans text-base md:text-lg leading-relaxed">
              <p className="mb-4 text-black">
                Membership in the Indian Chamber of Commerce in Spain gives
                companies direct access to the leading platform for business relations between India and
                Spain. Members benefit from the Chamber's institutional standing and its close
                collaboration with the Embassy of India in Spain, public administrations, and business
                organizations on both sides, gaining a privileged channel to identify commercial
                opportunities, connect with an established community of Spanish and Indian companies,
                and stay informed on matters relevant to bilateral trade.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <h2 className="font-montserrat font-bold text-4xl md:text-5xl text-black text-center mb-16">
            {isEs ? 'Por qué ser miembro' : 'Why Become a Member'}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 mx-auto mb-5 relative">
                  <Image
                    src={benefit.image}
                    alt={benefit.title}
                    fill
                    className="object-contain"
                  />
                </div>
                <h3 className="font-montserrat font-bold text-xl text-black mb-3">
                  {benefit.title}
                </h3>
                <p className="font-open-sans text-gray-600 leading-relaxed">
                  {benefit.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>  
    </div>
  )
}