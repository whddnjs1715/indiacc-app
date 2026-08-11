'use client'

import { useLanguage } from '@/context/LanguageContext'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { getMembersListHero } from '@/lib/sanity'
import { EMPTY_STRING } from '@/lib/constants'

interface Company {
  name: string
  url?: string
}

interface Sector {
  id: string
  labelEn: string
  labelEs: string
  companies: Company[]
}

interface MemberCompany {
  _id: string
  name: string
  sector: string
  url?: string
  logoUrl?: string
}

interface HeroData {
  heroImageUrl?: string
  heroTitle?: string
  heroTitleEs?: string
}

// 섹터 라벨 매핑 (스키마 value → 표시명)
const SECTOR_LABELS: Record<string, { en: string; es: string }> = {
  construction: { en: 'Construction', es: 'Construcción' },
  energy: { en: 'Energy', es: 'Energía' },
  entertainment: { en: 'Entertainment', es: 'Entretenimiento' },
  pharma: { en: 'Pharma & Medical', es: 'Farma y Médico' },
  retail: { en: 'Retail', es: 'Gran Consumo' },
  it: { en: 'IT / Telecommunications', es: 'IT / Telecomunicaciones' },
  industry: { en: 'Industry', es: 'Industria' },
  realestate: { en: 'Real Estate', es: 'Inmobiliaria' },
  institutions: { en: 'Institutions', es: 'Instituciones' },
  professional: { en: 'Professional Services', es: 'Servicios Profesionales' },
  other: { en: 'Other', es: 'Otros' },
}

export function MembersListPage({ companies }: { companies: MemberCompany[] }) {
  const { language } = useLanguage()
  const isEs = language === 'es'
  const [activeSector, setActiveSector] = useState<string | null>(null) // null = See All
  const sectors = Array.from(new Set(companies.map((c) => c.sector)))

  const displayed = activeSector
    ? companies.filter((c) => c.sector === activeSector)
    : companies
  const [hero, setHero] = useState<HeroData | null>(null)

  useEffect(() => {
    getMembersListHero().then(setHero).catch(console.error)
  }, [])

  if(!hero) return null

  const heroTitle = isEs && hero?.heroTitleEs ? hero.heroTitleEs : hero?.heroTitle

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[42vh] sm:h-[49vh] md:h-[56vh] lg:h-[70vh] overflow-hidden">
        <div className="absolute inset-0 transition-opacity duration-1000 bg-azul-marino opacity-100 w-full">
          <div className="absolute inset-0 bg-black bg-opacity-40" />
          <Image
            src={hero.heroImageUrl ?? EMPTY_STRING}
            alt="membersHero"
            fill
            className="object-cover"
            priority={true}
          />
        </div>
        <div className="relative h-full flex flex-col items-center justify-center text-center px-6 md:px-12 z-10">
          <h1 className="font-montserrat font-bold text-4xl md:text-6xl lg:text-7xl text-white mb-4 max-w-4xl leading-tight">
            {heroTitle}
          </h1>
        </div>
      </section>

      {/* Members List */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {/* See All */}
          <button
            onClick={() => setActiveSector(null)}
            className={`font-montserrat text-sm mb-10 transition-colors ${
              activeSector === null
                ? 'text-naranja-icc font-bold'
                : 'text-gray-500 hover:text-naranja-icc'
            }`}
          >
            {isEs ? 'Ver Todos' : 'See All'}
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-12">
            {/* Left: Sectors */}
            <div>
              <ul className="space-y-4">
                {sectors.map((sectorId) => (
                  <li key={sectorId}>
                    <button
                      onClick={() => setActiveSector(sectorId)}
                      className={`font-montserrat text-left transition-colors text-lg ${
                        activeSector === sectorId
                          ? 'text-naranja-icc font-bold'
                          : 'text-azul-marino hover:text-naranja-icc'
                      }`}
                    >
                      {SECTOR_LABELS[sectorId]
                        ? isEs
                          ? SECTOR_LABELS[sectorId].es
                          : SECTOR_LABELS[sectorId].en
                        : sectorId}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Companies */}
            <div className="lg:border-l lg:border-gris-neutro lg:pl-12">
              {displayed.length === 0 ? (
                <p className="text-gray-500">{isEs ? 'No hay socios.' : 'No partners.'}</p>
              ) : (
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-4">
                  {displayed.map((company) => (
                    <li key={company._id} className="flex items-start gap-3">
                      <span className="text-naranja-icc mt-1.5 text-xs">●</span>
                      {company.url ? (
                        <a
                          href={company.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-open-sans text-azul-marino hover:text-naranja-icc transition-colors"
                        >
                          {company.name}
                        </a>
                      ) : (
                        <span className="font-open-sans text-azul-marino">{company.name}</span>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}