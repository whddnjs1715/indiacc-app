'use client'

import { useLanguage } from '@/context/LanguageContext'
import Image from 'next/image'

export function MembersSection() {
  const { t } = useLanguage()

  // 예시 회원 데이터
  const members = [
    { id: 1, name: 'Company 1', logo: 'https://via.placeholder.com/150?text=Company1' },
    { id: 2, name: 'Company 2', logo: 'https://via.placeholder.com/150?text=Company2' },
    { id: 3, name: 'Company 3', logo: 'https://via.placeholder.com/150?text=Company3' },
    { id: 4, name: 'Company 4', logo: 'https://via.placeholder.com/150?text=Company4' },
    { id: 5, name: 'Company 5', logo: 'https://via.placeholder.com/150?text=Company5' },
    { id: 6, name: 'Company 6', logo: 'https://via.placeholder.com/150?text=Company6' },
    { id: 7, name: 'Company 7', logo: 'https://via.placeholder.com/150?text=Company7' },
    { id: 8, name: 'Company 8', logo: 'https://via.placeholder.com/150?text=Company8' },
  ]

  return (
    <section className="relative py-16 md:py-24 overflow-hidden bg-gris-neutro">
      {/* Background Image with Parallax */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
        style={{
          backgroundImage: 'url(https://www.amchamspain.com/data/webp/2048x1142312-168df971fc8934d0c321df354605d1a6.webp)',
          backgroundAttachment: 'fixed',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="font-montserrat font-bold text-4xl md:text-5xl mb-4 text-azul-marino">
            Our Members
          </h2>
          <p className="font-open-sans text-lg text-gray-600 max-w-2xl mx-auto">
            Join a community of leading companies and organizations bridging India and Spain
          </p>
        </div>

        {/* Members Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
          {members.map((member) => (
            <div
              key={member.id}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 p-6 flex items-center justify-center hover:scale-105"
            >
              <div className="relative w-full h-32 flex items-center justify-center">
                {/* <Image
                  src={member.logo}
                  alt={member.name}
                  width={120}
                  height={120}
                  className="object-contain"
                /> */}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}