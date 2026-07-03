'use client'

import Link from 'next/link'
import { useLanguage } from '@/context/LanguageContext'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { MobileMenu } from './MobileMenu'

export function Header() {
  const { t, language, switchLanguage } = useLanguage()
  const [menuOpen, setMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  function MenuLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="block px-5 py-3 text-azul-marino hover:bg-gris-neutro hover:text-naranja-icc transition-colors font-open-sans text-sm whitespace-nowrap"
    >
      {label}
    </Link>
  )
}

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <div 
        className={`sticky transition-all ${menuOpen ? 'backdrop-blur-xl' : ''}`}
        style={
          menuOpen 
            ? {
                backgroundImage: 'linear-gradient(to bottom, rgba(0, 0, 0, 0) 62%, rgba(36, 43, 47, 0.3)), linear-gradient(to bottom, rgba(55, 70, 81, 0.7), rgba(55, 70, 81, 0.7))'
              }
            : { background: 'white' }
        }
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <nav className={`flex items-center justify-between py-6`}>
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 flex-shrink-0">
              <Image 
                src="/Logo.jpg" 
                alt="IndSpain Chamber" 
                width={60} 
                height={60}
              />
              <div>
                <div className={`font-montserrat font-bold text-base sm:text-lg md:text-xl ${
                  menuOpen ? 'text-white' : 'text-azul-marino'
                }`}>
                  {t('logo.name')}
                </div>
                <div className={`text-sm font-open-sans hidden md:block ${
                  menuOpen ? 'text-white' : 'text-naranja-icc'
                }`}>
                  {t('logo.sub')}
                </div>
              </div>
            </Link>

            {/* Menu */}
            <div className="hidden lg:flex items-center gap-8">
              {/* About ICC - Dropdown */}
              <div className="relative group">
                <button className="font-montserrat font-bold text-sm sm:text-base md:text-lg text-azul-marino hover:text-naranja-icc transition-colors whitespace-nowrap flex items-center gap-1 cursor-pointer">
                  {language === 'es' ? 'Acerca de ICC' : 'About ICC'}
                </button>
                {/* Dropdown */}
                <div className="absolute left-0 top-full pt-3 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden">
                    <MenuLink href="/about/about-us" label={language === 'es' ? 'Sobre nosotros' : 'About us'} />
                    <MenuLink href="/about/indo-spanish-ties" label={language === 'es' ? 'Vínculos Indo-Españoles' : 'Indo-spanish Ties'} />
                    <a 
                      href="/bylaws.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block px-5 py-3 text-azul-marino hover:bg-gris-neutro hover:text-naranja-icc transition-colors font-open-sans text-sm whitespace-nowrap"
                    >
                      {language === 'es' ? 'Estatutos' : 'Bylaws'}
                    </a>
                    <MenuLink href="/about/board-members" label={language === 'es' ? 'Junta Directiva y Equipo' : 'Board Members & Team'} />
                    <MenuLink href="/about/honorary-commissioners" label={language === 'es' ? 'Comisionados Honorarios' : 'Honorary commissioners'} />
                  </div>
                </div>
              </div>

              {/* Events - Dropdown */}
              <div className="relative group">
                <button className="font-montserrat font-bold text-sm sm:text-base md:text-lg text-azul-marino hover:text-naranja-icc transition-colors whitespace-nowrap flex items-center gap-1 cursor-pointer">
                  {language === 'es' ? 'Eventos' : 'Events'}
                </button>

                {/* Dropdown */}
                <div className="absolute left-0 top-full pt-3 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden">
                    <MenuLink href="/events" label={language === 'es' ? 'Eventos' : 'Events'} />
                  </div>
                </div>
              </div>

              {/* Members - Dropdown */}
              <div className="relative group">
                <button className="font-montserrat font-bold text-sm sm:text-base md:text-lg text-azul-marino hover:text-naranja-icc transition-colors whitespace-nowrap flex items-center gap-1 cursor-pointer">
                  {language === 'es' ? 'Miembros' : 'Members'}
                  <i className="arrow_carrot-down inline-block text-xs transition-transform group-hover:rotate-180"></i>
                </button>

                {/* Dropdown */}
                <div className="absolute left-0 top-full pt-3 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden">
                    <MenuLink href="/members/membership" label={language === 'es' ? 'Membresía' : 'Membership'} />
                    <MenuLink href="/members/becomemember" label={language === 'es' ? 'Convertirse en Miembro' : 'Become a Member'} />
                    <MenuLink href="/members/memberlist" label={language === 'es' ? 'Lista de Socios' : 'Member List'} />
                  </div>
                </div>
              </div>

              {/* News - Dropdown */}
              <div className="relative group">
                <button className="font-montserrat font-bold text-sm sm:text-base md:text-lg text-azul-marino hover:text-naranja-icc transition-colors whitespace-nowrap flex items-center gap-1 cursor-pointer">
                  {language === 'es' ? 'Noticias' : 'News'}
                  <i className="arrow_carrot-down inline-block text-xs transition-transform group-hover:rotate-180"></i>
                </button>

                {/* Dropdown */}
                <div className="absolute left-0 top-full pt-3 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden">
                    <MenuLink href="/news" label={language === 'es' ? 'Noticias' : 'News'} />
                  </div>
                </div>
              </div>

              {/* Contact - Dropdown */}
              <div className="relative group">
                <button className="font-montserrat font-bold text-sm sm:text-base md:text-lg text-azul-marino hover:text-naranja-icc transition-colors whitespace-nowrap flex items-center gap-1 cursor-pointer">
                  {language === 'es' ? 'Contacto' : 'Contact'}
                  <i className="arrow_carrot-down inline-block text-xs transition-transform group-hover:rotate-180"></i>
                </button>

                {/* Dropdown */}
                <div className="absolute left-0 top-full pt-3 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden">
                    <MenuLink href="/contact" label={language === 'es' ? 'Formulario de Contacto' : 'Contact Form'} />
                  </div>
                </div>
              </div>
            </div>
            {/* Menu Button */}
            <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="lg:hidden flex flex-col items-center gap-1 py-1 px-2 cursor-pointer"
                aria-label="Menu"
              >
                <div className="flex flex-col gap-1">
                  <span className={`w-6 h-0.5 transition-all duration-300 origin-center ${
                    menuOpen ? 'bg-white' : 'bg-azul-marino'
                  } ${
                    menuOpen ? 'rotate-45 translate-y-2' : ''
                  }`}></span>
                  <span className={`w-6 h-0.5 transition-all duration-300 ${
                    menuOpen ? 'bg-white' : 'bg-azul-marino'
                  } ${
                    menuOpen ? 'opacity-0' : ''
                  }`}></span>
                  <span className={`w-6 h-0.5 transition-all duration-300 origin-center ${
                    menuOpen ? 'bg-white' : 'bg-azul-marino'
                  } ${
                    menuOpen ? '-rotate-45 -translate-y-1' : ''
                  }`}></span>
                </div>
                <span className={`text-xs font-bold tracking-widest ${
                  menuOpen ? 'text-white' : 'text-azul-marino'
                }`}>
                  {menuOpen ? 'CERRAR' : 'MENU'}
                </span>
              </button>
          </nav>
        </div>
      </div>

      {/* Mobile Menu Component */}
      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}