'use client'

import { useLanguage } from '@/context/LanguageContext'
import Image from 'next/image'

export function MembersPage() {
  const { t } = useLanguage()

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[42vh] sm:h-[49vh] md:h-[56vh] lg:h-[70vh] overflow-hidden -mt-32">
        <div
            key={'index'}
            className={`absolute inset-0 transition-opacity duration-1000 bg-azul-marino opacity-100 w-full`}
        >
            <Image
                src={'https://www.amchamspain.com/data/webp/t5frj-wee6o670-555f68b2ac20d469f812b9dec9407d8e.webp'}
                alt='aboutSectionImg'
                fill
                className="object-cover"
                priority={true}
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-opacity-50" />
        </div>
        {/* Content */}
        <div className="relative h-full flex flex-col items-center justify-center text-center px-6 md:px-12 z-10">
          <h1 className="font-montserrat font-bold text-4xl md:text-6xl lg:text-7xl text-white mb-4 max-w-4xl leading-tight">
            {t('members.logo')}
          </h1>
        </div>
      </section>

      {/* Filter & Search */}
      <section className="py-12 bg-gris-neutro border-b border-gray-300">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <input
            type="search"
            placeholder="Search members..."
            className="w-full md:w-1/3 px-4 py-3 border border-gray-300 rounded-lg"
          />
        </div>
      </section>

      {/* Members Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {/* Member cards */}
          </div>
        </div>
      </section>

      {/* Join CTA */}
      <section className="py-16 md:py-24 bg-azul-marino text-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="font-montserrat font-bold text-4xl mb-4">
            Ready to Join?
          </h2>
          <button className="px-8 py-3 bg-naranja-icc text-white font-montserrat font-bold rounded hover:bg-opacity-90">
            Become a Member
          </button>
        </div>
      </section>
    </div>
  )
}