'use client'

import { useLanguage } from '@/context/LanguageContext'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { getNewsHero } from '@/lib/sanity'
import { EMPTY_STRING } from '@/lib/constants'

interface NewsArticle {
  _id: string
  title: string
  titleEs?: string
  category?: string
  categoryEs?: string
  date: string
  description?: string
  descriptionEs?: string
  imageUrl?: string
  externalUrl?: string
}

interface HeroData {
  heroImageUrl?: string
  heroTitle?: string
  heroTitleEs?: string
  subTitle?: string
  subTitleEs?: string
}

export function NewsPage({ articles }: { articles: NewsArticle[] }) {
  const { language } = useLanguage()
  const isEs = language === 'es'
  const formatDate = (iso: string): string =>
  new Date(iso).toLocaleDateString(isEs ? 'es-ES' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
  const [hero, setHero] = useState<HeroData | null>(null)

  useEffect(() => {
    getNewsHero().then(setHero).catch(console.error)
  }, [])

  if(!hero) return null

  const heroTitle = isEs && hero?.heroTitleEs ? hero.heroTitleEs : hero?.heroTitle
  const subTitle = isEs && hero?.subTitleEs ? hero.subTitleEs : hero?.subTitle

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[42vh] sm:h-[49vh] md:h-[56vh] lg:h-[70vh] overflow-hidden">
        <div className="absolute inset-0 transition-opacity duration-1000 bg-azul-marino opacity-100 w-full">
          <Image
            src={hero.heroImageUrl ?? EMPTY_STRING}
            alt="newsHero"
            fill
            className="object-cover"
            priority={true}
          />
          <div className="absolute inset-0 bg-opacity-50" />
        </div>
        <div className="relative h-full flex flex-col items-center justify-center text-center px-6 md:px-12 z-10">
          <h1 className="font-montserrat font-bold text-4xl md:text-6xl lg:text-7xl text-white mb-4 max-w-4xl leading-tight">
            {heroTitle}
          </h1>
          <p className="font-open-sans text-lg md:text-xl text-gray-200 max-w-2xl">
            {subTitle}
          </p>
        </div>
      </section>

      {/* News Grid */}
      <section className="py-16 md:py-24 bg-gris-neutro">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <h2 className="font-montserrat font-bold text-4xl text-azul-marino mb-12 text-center">
            {isEs ? 'Últimas Noticias' : 'Latest News'}
          </h2>

          {articles.length === 0 ? (
            <p className="font-open-sans text-gray-500 text-center">
              {isEs ? 'Pronto publicaremos noticias.' : 'News will be published soon.'}
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {articles.map((article) => {
                const title = isEs && article.titleEs ? article.titleEs : article.title
                const category = isEs && article.categoryEs ? article.categoryEs : article.category

                const CardInner = (
                  <>
                    {/* Image */}
                    <div className="relative w-full h-48 bg-gris-neutro">
                      {article.imageUrl && (
                        <Image
                          src={article.imageUrl}
                          alt={title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform"
                        />
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      {category && (
                        <p className="text-naranja-icc font-montserrat font-bold text-xs mb-2 uppercase">
                          {category}
                        </p>
                      )}

                      <h3 className="font-montserrat font-bold text-xl text-azul-marino mb-3 group-hover:text-naranja-icc transition-colors">
                        {title}
                      </h3>

                      <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                        <p className="text-gray-500 text-xs">{formatDate(article.date)}</p>
                        {article.externalUrl && (
                          <span className="text-naranja-icc font-montserrat font-bold text-sm group-hover:translate-x-1 transition-transform inline-block">
                            {isEs ? 'Leer Más' : 'Read More'} →
                          </span>
                        )}
                      </div>
                    </div>
                  </>
                )

                return article.externalUrl ? (
                  <a
                    key={article._id}
                    href={article.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow block"
                  >
                    {CardInner}
                  </a>
                ) : (
                  <div
                    key={article._id}
                    className="group bg-white rounded-lg shadow-md overflow-hidden"
                  >
                    {CardInner}
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}