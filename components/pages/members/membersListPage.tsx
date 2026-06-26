'use client'

import { useLanguage } from '@/context/LanguageContext'
import Image from 'next/image'
import { useState } from 'react'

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

export function MembersListPage() {
  const { language } = useLanguage()
  const isEs = language === 'es'

  // 섹터 + 회사 데이터 (나중에 Sanity로 교체 가능)
  const sectors: Sector[] = [
    {
      id: 'construction',
      labelEn: 'Construction',
      labelEs: 'Construcción',
      companies: [
        { name: 'ABERTIS INFRAESTRUCTURAS', url: 'https://www.abertis.com' },
        { name: 'ACCIONA', url: 'https://www.acciona.es' },
        { name: 'ACS', url: 'https://www.grupoacs.com' },
        { name: 'AECOM', url: 'https://www.aecom.com' },
        { name: 'FERROVIAL', url: 'https://www.ferrovial.com' },
      ],
    },
    {
      id: 'energy',
      labelEn: 'Energy',
      labelEs: 'Energía',
      companies: [
        { name: 'IBERDROLA', url: 'https://www.iberdrola.es' },
        { name: 'REPSOL', url: 'https://www.repsol.com' },
      ],
    },
    {
      id: 'it',
      labelEn: 'IT / Telecommunications',
      labelEs: 'IT / Telecomunicaciones',
      companies: [
        { name: 'AMAZON WEB SERVICES', url: 'https://www.aws.amazon.com' },
        { name: 'GOOGLE', url: 'https://www.google.es' },
        { name: 'IBM', url: 'https://www.ibm.com/es' },
        { name: 'MICROSOFT', url: 'https://www.microsoft.com' },
      ],
    },
    {
      id: 'institutions',
      labelEn: 'Institutions',
      labelEs: 'Instituciones',
      companies: [
        { name: 'IE UNIVERSITY', url: 'https://www.ie.edu' },
        { name: 'IESE BUSINESS SCHOOL', url: 'https://www.iese.edu' },
      ],
    },
    {
      id: 'professional',
      labelEn: 'Professional Services',
      labelEs: 'Servicios Profesionales',
      companies: [
        { name: 'DELOITTE', url: 'https://www.deloitte.es' },
        { name: 'EY', url: 'https://www.ey.com' },
        { name: 'KPMG', url: 'https://www.kpmg.com' },
        { name: 'PRICEWATERHOUSE COOPERS', url: 'https://www.pwc.es' },
      ],
    },
  ]

  const [activeSector, setActiveSector] = useState<string | null>(null) // null = See All

  // 표시할 회사 목록 (전체 또는 선택 섹터)
  const displayedCompanies: Company[] = activeSector
    ? sectors.find((s) => s.id === activeSector)?.companies ?? []
    : sectors
        .flatMap((s) => s.companies)
        .sort((a, b) => a.name.localeCompare(b.name))

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[42vh] sm:h-[49vh] md:h-[56vh] lg:h-[70vh] overflow-hidden -mt-32">
        <div className="absolute inset-0 transition-opacity duration-1000 bg-azul-marino opacity-100 w-full">
          <Image
            src="https://www.amchamspain.com/data/webp/team1x166-89dd9735d73c65b4c9778816d9036fc8.webp"
            alt="membersHero"
            fill
            className="object-cover"
            priority={true}
          />
          <div className="absolute inset-0 bg-black bg-opacity-40" />
        </div>
        <div className="relative h-full flex flex-col items-center justify-center text-center px-6 md:px-12 z-10">
          <h1 className="font-montserrat font-bold text-4xl md:text-6xl lg:text-7xl text-white mb-4 max-w-4xl leading-tight">
            {isEs ? 'Lista de Socios' : 'List of Partners'}
          </h1>
        </div>
      </section>

      {/* Members List */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {/* See All */}
          {/* <button
            onClick={() => setActiveSector(null)}
            className={`font-montserrat text-sm mb-10 transition-colors ${
              activeSector === null
                ? 'text-naranja-icc font-bold underline'
                : 'text-gray-500 hover:text-naranja-icc underline'
            }`}
          >
            {isEs ? 'Ver Todos' : 'See All'}
          </button> */}

          <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-12">
            {/* Left: Sectors */}
            <div>
              <ul className="space-y-4">
                {sectors.map((sector) => (
                  <li key={sector.id}>
                    <button
                      onClick={() => setActiveSector(sector.id)}
                      className={`font-montserrat text-left transition-colors text-lg ${
                        activeSector === sector.id
                          ? 'text-naranja-icc font-bold'
                          : 'text-azul-marino hover:text-naranja-icc'
                      }`}
                    >
                      {isEs ? sector.labelEs : sector.labelEn}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Companies */}
            <div className="lg:border-l lg:border-gris-neutro lg:pl-12">
              {displayedCompanies.length === 0 ? (
                <p className="text-gray-500">{isEs ? 'No hay socios.' : 'No partners.'}</p>
              ) : (
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-4">
                  {displayedCompanies.map((company, index) => (
                    <li key={index} className="flex items-start gap-3">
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