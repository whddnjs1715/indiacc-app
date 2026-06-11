'use client'

import { useLanguage } from '@/context/LanguageContext'
import { useEffect, useState } from 'react'
import Image from 'next/image'
import { getDocumentsByCategory } from '@/lib/sanity'

interface Document {
  _id: string
  title: string
  titleEs: string
  description: string
  descriptionEs: string
  category: string
  fileSize: string
  file: {
    asset: {
      url: string
    }
  }
}

export function Membership() {
  const { language } = useLanguage()
  const [documents, setDocuments] = useState<Document[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchDocuments = async () => {
      try {
        const docs = await getDocumentsByCategory('membership')
        console.log('docs', docs)
        setDocuments(docs)
      } catch (error) {
        console.error('Failed to fetch documents:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchDocuments()
  }, [])

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[42vh] sm:h-[49vh] md:h-[56vh] lg:h-[70vh] overflow-hidden -mt-32">
        <div className="absolute inset-0 transition-opacity duration-1000 bg-azul-marino opacity-100 w-full">
          <Image
            src="https://indospanishcc.org/wp-content/uploads/2022/07/8.jpeg"
            alt="membershipHero"
            fill
            className="object-cover"
            priority={true}
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-black bg-opacity-50" />
        </div>
        {/* Content */}
        <div className="relative h-full flex flex-col items-center justify-center text-center px-6 md:px-12 z-10">
          <h1 className="font-montserrat font-bold text-4xl md:text-6xl lg:text-7xl text-white mb-4 max-w-4xl leading-tight">
            {language === 'es' ? 'Membresía' : 'Membership'}
          </h1>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h2 className="font-montserrat font-bold text-3xl text-naranja-icc mb-4">
                {language === 'es' ? 'Nuestra Misión' : 'Our Mission'}
              </h2>
              <p className="font-open-sans text-gray-700 leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit...
              </p>
            </div>

            <div>
              <h2 className="font-montserrat font-bold text-3xl text-verde-icc mb-4">
                {language === 'es' ? 'Nuestra Visión' : 'Our Vision'}
              </h2>
              <p className="font-open-sans text-gray-700 leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit...
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ✅ PDF Downloads Section */}
      <section className="py-16 md:py-24 bg-gris-neutro">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <h2 className="font-montserrat font-bold text-4xl text-azul-marino mb-12 text-center">
            {language === 'es' ? 'Descargas Importantes' : 'Important Downloads'}
          </h2>

          {loading ? (
            <div className="text-center py-8">
              <p className="font-open-sans text-gray-600">
                {language === 'es' ? 'Cargando...' : 'Loading...'}
              </p>
            </div>
          ) : documents.length === 0 ? (
            <div className="text-center py-8">
              <p className="font-open-sans text-gray-600">
                {language === 'es' ? 'No hay documentos disponibles' : 'No documents available'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {documents.map((doc) => (
                <div
                  key={doc._id}
                  className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
                >
                  {/* Document Icon */}
                  <div className="mb-4">
                    <div className="w-12 h-12 bg-naranja-icc rounded-lg flex items-center justify-center">
                      <svg
                        className="w-6 h-6 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2H6a1 1 0 110-2h8V4H6v12a1 1 0 110 2H4a2 2 0 01-2-2V4z" />
                      </svg>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="font-montserrat font-bold text-xl mb-2">
                    {language === 'es' ? doc.titleEs : doc.title}
                  </h3>

                  {/* Description */}
                  <p className="font-open-sans text-gray-600 text-sm mb-4">
                    {language === 'es' ? doc.descriptionEs : doc.description}
                  </p>

                  {/* File Size */}
                  <p className="font-open-sans text-gray-500 text-xs mb-4">
                    📦 {doc.fileSize}
                  </p>

                  {/* Download Button */}
                  <a
                    href={doc.file.asset.url}
                    download
                    className="inline-block w-full px-4 py-2 bg-naranja-icc text-white font-montserrat font-bold rounded hover:bg-opacity-90 transition-all text-center"
                  >
                    {language === 'es' ? 'Descargar' : 'Download'}
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* History/Timeline */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <h2 className="font-montserrat font-bold text-4xl text-azul-marino mb-12 text-center">
            {language === 'es' ? 'Nuestro Viaje' : 'Our Journey'}
          </h2>
          {/* Timeline content */}
        </div>
      </section>

      {/* Team */}
      <section className="py-16 md:py-24 bg-gris-neutro">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <h2 className="font-montserrat font-bold text-4xl text-azul-marino mb-12 text-center">
            {language === 'es' ? 'Equipo de Liderazgo' : 'Leadership Team'}
          </h2>
          {/* Team members grid */}
        </div>
      </section>
    </div>
  )
}