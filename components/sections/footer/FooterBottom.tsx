'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useLanguage } from '@/context/LanguageContext'
import { getContactPage } from '@/lib/sanity'
import { useState, useEffect } from 'react'

interface ContactData {
  heroImageUrl?: string
  heroTitle?: string
  heroTitleEs?: string
  subTitle?: string
  subTitleEs?: string
  address?: string
  addressEs?: string
  phone1?: string
  phone2?: string
  email?: string
  officeHoursDays?: string
  officeHoursDaysEs?: string
  officeHoursTime?: string
  mapEmbedUrl?: string
}

export function FooterBottom() {
  const { t, language } = useLanguage()
  const isEs = language === 'es'
  const [data, setData] = useState<ContactData | null>(null)

  useEffect(() => {
    getContactPage().then(setData).catch(console.error)
  }, [])

  const address = isEs && data?.addressEs ? data.addressEs : data?.address
  const phone = data?.phone1
  const email = data?.email

  if(!data) return null

  return (
    <div className="bg-azul-marino text-white py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Col 1: Chamber + Logo + Madrid Office */}
          <div>
            <Image
              src="/LOGO_ICC.svg"
              alt="IndSpain Chamber"
              width={60}
              height={60}
              className="mb-4"
            />
            <h4 className="font-montserrat font-bold text-base mb-4">
              ICC in Spain
            </h4>
          </div>

          {/* Col 2: New Delhi Office */}
          <div>
            <h4 className="font-montserrat font-bold text-base mb-4">
              {language === 'es' ? 'España' : 'Spain'}
            </h4>
            <div className="text-sm text-gray-300 leading-relaxed space-y-1">
              <p className="font-montserrat font-semibold text-white">Madrid</p>
              <p>{address}</p>
              <a href="tel:+34911234567" className="block text-naranja-icc hover:text-white transition-colors">
                {phone}
              </a>
              <a href="mailto:indiacc2024@gmail.com" className="block text-naranja-icc hover:text-white transition-colors">
                {email}
              </a>
            </div>
          </div>

          {/* Col 3: Menu */}
          <div>
            <h4 className="font-montserrat font-bold text-base mb-4">
              {language === 'es' ? 'Menú' : 'Menu'}
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/about/about-us" className="text-gray-300 hover:text-naranja-icc transition-colors">
                  {language === 'es' ? 'Acerca de ICC' : 'About ICC'}
                </Link>
              </li>
              <li>
                <Link href="/events" className="text-gray-300 hover:text-naranja-icc transition-colors">
                  {language === 'es' ? 'Eventos' : 'Events'}
                </Link>
              </li>
              <li>
                <Link href="/members/membership" className="text-gray-300 hover:text-naranja-icc transition-colors">
                  {language === 'es' ? 'Miembros' : 'Members'}
                </Link>
              </li>
              <li>
                <Link href="/news" className="text-gray-300 hover:text-naranja-icc transition-colors">
                  {language === 'es' ? 'Noticias' : 'News'}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-naranja-icc transition-colors">
                  {language === 'es' ? 'Contacto' : 'Contact'}
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Social Media + Powered by TCS */}
          <div>
            <h4 className="font-montserrat font-bold text-base mb-4">
              {language === 'es' ? 'Nuestras redes sociales' : 'Our Social Media'}
            </h4>
            <div className="flex items-center gap-4 mb-8">
              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/company/indiacces/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-naranja-icc transition-colors"
                aria-label="LinkedIn"
              >
                <svg className="w-6 h-6 fill-current" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg">
                  <path d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z" />
                </svg>
              </a>
              {/* Instagram */}
              <a
                href="https://www.instagram.com/indiacc.es?igsh=MTdqNTE4OTZ3NDhmeg=="
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-naranja-icc transition-colors"
                aria-label="Instagram"
              >
                <svg className="w-6 h-6 fill-current" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg">
                  <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" />
                </svg>
              </a>
            </div>

            {/* Powered by TCS */}
            <h6 className="font-montserrat font-semibold text-xs text-gray-400 mb-2">
              Powered by
            </h6>
            <a href="https://www.amchamspain.com/en/" target="_blank" rel="noopener noreferrer">
              INDCHAMSPAIN
              {/* <Image
                src="/tcs-logo.png"
                alt="TCS"
                width={120}
                height={46}
                className="opacity-90 hover:opacity-100 transition-opacity"
              /> */}
            </a>
          </div>

        </div>
      </div>
    </div>
  )
}