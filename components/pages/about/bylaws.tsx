'use client'

import { useLanguage } from '@/context/LanguageContext'
import Image from 'next/image'

export function BylawsPage() {
  const { language } = useLanguage()

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[42vh] sm:h-[49vh] md:h-[56vh] lg:h-[70vh] overflow-hidden -mt-32">
        <div className="absolute inset-0 transition-opacity duration-1000 bg-azul-marino opacity-100 w-full">
          <Image
            src="https://www.amchamspain.com/data/webp/advocacy-ret2923-b694dd717820137c2b068053b8e450f3.webp"
            alt="bylawsHero"
            fill
            className="object-cover"
            priority={true}
          />
          <div className="absolute inset-0 bg-opacity-50" />
        </div>
        <div className="relative h-full flex flex-col items-center justify-center text-center px-6 md:px-12 z-10">
          <h1 className="font-montserrat font-bold text-4xl md:text-6xl lg:text-7xl text-white mb-4 max-w-4xl leading-tight">
            {language === 'es' ? 'Estatutos' : 'Bylaws'}
          </h1>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <div className="space-y-12">
            
            {/* Section 1 */}
            <div>
              <h2 className="font-montserrat font-bold text-3xl text-naranja-icc mb-6">
                {language === 'es' ? '1. Propósito y Objetivos' : '1. Purpose and Objectives'}
              </h2>
              <p className="font-open-sans text-gray-700 leading-relaxed text-lg">
                {language === 'es'
                  ? 'La Cámara Indo-Española está constituida con el propósito de promover el comercio, la inversión y las relaciones culturales entre India y España. Nuestros objetivos incluyen facilitar conexiones empresariales y fomentar el entendimiento mutuo.'
                  : 'The Indo-Spain Chamber is established with the purpose of promoting trade, investment, and cultural relations between India and Spain. Our objectives include facilitating business connections and fostering mutual understanding.'}
              </p>
            </div>

            {/* Section 2 */}
            <div>
              <h2 className="font-montserrat font-bold text-3xl text-verde-icc mb-6">
                {language === 'es' ? '2. Membresía' : '2. Membership'}
              </h2>
              <p className="font-open-sans text-gray-700 leading-relaxed text-lg">
                {language === 'es'
                  ? 'La membresía está abierta a empresas, profesionales e individuos que apoyan los objetivos de la Cámara. Los miembros tienen acceso a eventos exclusivos, oportunidades de networking y recursos comerciales.'
                  : 'Membership is open to companies, professionals, and individuals who support the Chamber\'s objectives. Members have access to exclusive events, networking opportunities, and business resources.'}
              </p>
            </div>

            {/* Section 3 */}
            <div>
              <h2 className="font-montserrat font-bold text-3xl text-azul-marino mb-6">
                {language === 'es' ? '3. Gobierno y Administración' : '3. Governance and Administration'}
              </h2>
              <p className="font-open-sans text-gray-700 leading-relaxed text-lg">
                {language === 'es'
                  ? 'La Cámara está dirigida por una Junta Directiva elegida democráticamente. Las decisiones se toman en asambleas generales anuales o cuando sea necesario. Todos los miembros tienen voz en los asuntos de la organización.'
                  : 'The Chamber is governed by a democratically elected Board of Directors. Decisions are made at annual general assemblies or when necessary. All members have a voice in organizational matters.'}
              </p>
            </div>

            {/* Section 4 */}
            <div>
              <h2 className="font-montserrat font-bold text-3xl text-naranja-icc mb-6">
                {language === 'es' ? '4. Financiamiento y Cuotas' : '4. Financing and Fees'}
              </h2>
              <p className="font-open-sans text-gray-700 leading-relaxed text-lg">
                {language === 'es'
                  ? 'Las operaciones de la Cámara se financian a través de cuotas de membresía, patrocinios y eventos. Todas las finanzas se manejan de manera transparente y se reportan anualmente a los miembros.'
                  : 'The Chamber\'s operations are financed through membership fees, sponsorships, and events. All finances are handled transparently and reported annually to members.'}
              </p>
            </div>

            {/* Download Button */}
            <div className="mt-12 text-center">
              <a
                href="/documents/bylaws.pdf"
                download
                className="inline-block px-8 py-3 bg-naranja-icc text-white font-montserrat font-bold rounded hover:bg-opacity-90 transition-all"
              >
                {language === 'es' ? 'Descargar Estatutos Completos' : 'Download Full Bylaws'}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}