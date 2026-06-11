'use client'

import { useLanguage } from '@/context/LanguageContext'
import Image from 'next/image'

export function NewsPage() {
  const { language } = useLanguage()

  const newsArticles = [
    {
      id: 1,
      titleEn: 'New Trade Agreement Signed',
      titleEs: 'Se Firma Nuevo Acuerdo Comercial',
      descriptionEn: 'India and Spain announce a historic trade agreement to boost bilateral commerce and investment opportunities.',
      descriptionEs: 'India y España anuncian un histórico acuerdo comercial para impulsar el comercio bilateral y las oportunidades de inversión.',
      dateEn: 'June 10, 2024',
      dateEs: '10 de junio de 2024',
      image: 'https://via.placeholder.com/400x300?text=News1',
      category: 'Trade',
      categoryEs: 'Comercio',
    },
    {
      id: 2,
      titleEn: 'Chamber Hosts Tech Summit',
      titleEs: 'La Cámara Organiza Cumbre Tecnológica',
      descriptionEn: 'Leading tech companies from both countries gather to discuss innovation and digital transformation.',
      descriptionEs: 'Las principales empresas tecnológicas de ambos países se reúnen para discutir innovación y transformación digital.',
      dateEn: 'June 5, 2024',
      dateEs: '5 de junio de 2024',
      image: 'https://via.placeholder.com/400x300?text=News2',
      category: 'Technology',
      categoryEs: 'Tecnología',
    },
    {
      id: 3,
      titleEn: 'Cultural Exchange Program Launched',
      titleEs: 'Se Lanza Programa de Intercambio Cultural',
      descriptionEn: 'New initiative to promote cultural understanding and artistic collaboration between India and Spain.',
      descriptionEs: 'Nueva iniciativa para promover la comprensión cultural y la colaboración artística entre India y España.',
      dateEn: 'May 28, 2024',
      dateEs: '28 de mayo de 2024',
      image: 'https://via.placeholder.com/400x300?text=News3',
      category: 'Culture',
      categoryEs: 'Cultura',
    },
    {
      id: 4,
      titleEn: 'Business Networking Event Success',
      titleEs: 'Éxito del Evento de Networking Empresarial',
      descriptionEn: 'Over 200 business professionals attended our networking event, fostering new partnerships.',
      descriptionEs: 'Más de 200 profesionales empresariales asistieron a nuestro evento de networking, fomentando nuevas asociaciones.',
      dateEn: 'May 20, 2024',
      dateEs: '20 de mayo de 2024',
      image: 'https://via.placeholder.com/400x300?text=News4',
      category: 'Events',
      categoryEs: 'Eventos',
    },
    {
      id: 5,
      titleEn: 'Investment Opportunities in IT Sector',
      titleEs: 'Oportunidades de Inversión en el Sector TI',
      descriptionEn: 'Exploring lucrative investment opportunities in India\'s booming IT and software industry.',
      descriptionEs: 'Explorando oportunidades de inversión lucrativas en la floreciente industria de TI y software de India.',
      dateEn: 'May 15, 2024',
      dateEs: '15 de mayo de 2024',
      image: 'https://via.placeholder.com/400x300?text=News5',
      category: 'Investment',
      categoryEs: 'Inversión',
    },
    {
      id: 6,
      titleEn: 'Member Spotlight: Success Stories',
      titleEs: 'Enfoque en Miembros: Historias de Éxito',
      descriptionEn: 'Celebrating our members\' achievements and their contributions to Indo-Spanish relations.',
      descriptionEs: 'Celebrando los logros de nuestros miembros y sus contribuciones a las relaciones Indo-Españolas.',
      dateEn: 'May 10, 2024',
      dateEs: '10 de mayo de 2024',
      image: 'https://via.placeholder.com/400x300?text=News6',
      category: 'Members',
      categoryEs: 'Miembros',
    },
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[42vh] sm:h-[49vh] md:h-[56vh] lg:h-[70vh] overflow-hidden -mt-32">
        <div className="absolute inset-0 transition-opacity duration-1000 bg-azul-marino opacity-100 w-full">
          {/* <Image
            src="https://www.amchamspain.com/data/webp/advocacy-ret2923-b694dd717820137c2b068053b8e450f3.webp"
            alt="newsHero"
            fill
            className="object-cover"
            priority={true}
          /> */}
          <div className="absolute inset-0 bg-opacity-50" />
        </div>
        <div className="relative h-full flex flex-col items-center justify-center text-center px-6 md:px-12 z-10">
          <h1 className="font-montserrat font-bold text-4xl md:text-6xl lg:text-7xl text-white mb-4 max-w-4xl leading-tight">
            {language === 'es' ? 'Noticias' : 'News'}
          </h1>
          <p className="font-open-sans text-lg md:text-xl text-gray-200 max-w-2xl">
            {language === 'es'
              ? 'Manténgase actualizado con las últimas noticias e información'
              : 'Stay updated with the latest news and information'}
          </p>
        </div>
      </section>

      {/* Featured Article */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <h2 className="font-montserrat font-bold text-4xl text-azul-marino mb-12">
            {language === 'es' ? 'Artículo Destacado' : 'Featured Article'}
          </h2>

          {newsArticles[0] && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-gris-neutro rounded-lg overflow-hidden shadow-lg">
              <div className="relative h-64 md:h-full">
                {/* <Image
                  src={newsArticles[0].image}
                  alt={language === 'es' ? newsArticles[0].titleEs : newsArticles[0].titleEn}
                  fill
                  className="object-cover"
                /> */}
              </div>
              <div className="p-8 flex flex-col justify-center">
                <p className="text-naranja-icc font-montserrat font-bold text-sm mb-2">
                  {language === 'es' ? newsArticles[0].categoryEs : newsArticles[0].category}
                </p>
                <h3 className="font-montserrat font-bold text-3xl text-azul-marino mb-4">
                  {language === 'es' ? newsArticles[0].titleEs : newsArticles[0].titleEn}
                </h3>
                <p className="font-open-sans text-gray-700 text-lg leading-relaxed mb-6">
                  {language === 'es' ? newsArticles[0].descriptionEs : newsArticles[0].descriptionEn}
                </p>
                <p className="text-gray-500 text-sm">
                  {language === 'es' ? newsArticles[0].dateEs : newsArticles[0].dateEn}
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* News Grid */}
      <section className="py-16 md:py-24 bg-gris-neutro">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <h2 className="font-montserrat font-bold text-4xl text-azul-marino mb-12 text-center">
            {language === 'es' ? 'Últimas Noticias' : 'Latest News'}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {newsArticles.slice(1).map((article) => (
              <div
                key={article.id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
              >
                {/* Image */}
                <div className="relative w-full h-48">
                  {/* <Image
                    src={article.image}
                    alt={language === 'es' ? article.titleEs : article.titleEn}
                    fill
                    className="object-cover hover:scale-105 transition-transform"
                  /> */}
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Category */}
                  <p className="text-naranja-icc font-montserrat font-bold text-xs mb-2 uppercase">
                    {language === 'es' ? article.categoryEs : article.category}
                  </p>

                  {/* Title */}
                  <h3 className="font-montserrat font-bold text-xl text-azul-marino mb-3">
                    {language === 'es' ? article.titleEs : article.titleEn}
                  </h3>

                  {/* Description */}
                  <p className="font-open-sans text-gray-700 text-sm leading-relaxed mb-4 line-clamp-2">
                    {language === 'es' ? article.descriptionEs : article.descriptionEn}
                  </p>

                  {/* Date */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <p className="text-gray-500 text-xs">
                      {language === 'es' ? article.dateEs : article.dateEn}
                    </p>
                    <button className="text-naranja-icc font-montserrat font-bold hover:text-verde-icc transition-colors">
                      {language === 'es' ? 'Leer Más' : 'Read More'} →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
          <h2 className="font-montserrat font-bold text-4xl text-azul-marino mb-6">
            {language === 'es' ? 'Suscríbase a Nuestro Boletín' : 'Subscribe to Our Newsletter'}
          </h2>
          <p className="font-open-sans text-gray-700 text-lg mb-8">
            {language === 'es'
              ? 'Reciba las últimas noticias e información sobre oportunidades comerciales directamente en su bandeja de entrada.'
              : 'Get the latest news and business opportunities delivered directly to your inbox.'}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <input
              type="email"
              placeholder={language === 'es' ? 'Tu correo electrónico' : 'Your email'}
              className="flex-1 max-w-md px-6 py-3 border-2 border-gray-300 rounded focus:outline-none focus:border-naranja-icc"
            />
            <button className="px-8 py-3 bg-naranja-icc text-white font-montserrat font-bold rounded hover:bg-opacity-90 transition-all">
              {language === 'es' ? 'Suscribirse' : 'Subscribe'}
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}