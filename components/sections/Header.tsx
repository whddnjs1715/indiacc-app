'use client'

import Link from 'next/link'
import { useLanguage } from '@/context/LanguageContext'
import Image from 'next/image'
import { useState, useEffect, useRef } from 'react'
import { MobileMenu } from './MobileMenu'
import { getDocumentsByCategory } from '@/lib/sanity'
import { EMPTY_STRING } from '@/lib/constants'

interface DownloadDoc {
  _id: string
  title: string
  titleEs?: string
  file: { asset: { url: string } }
}

export function Header() {
  const { t, language, switchLanguage } = useLanguage()
  const [menuOpen, setMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [bylawsUrl, setBylawsUrl] = useState<string | null>(null)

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

  function NavDropdown({ label, children }: { label: string; children: React.ReactNode }) {
    const [open, setOpen] = useState(false)
    const ref = useRef<HTMLDivElement>(null)
  
    useEffect(() => {
      const close = (e: PointerEvent) => {
        if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
      }
      document.addEventListener('pointerdown', close)
      return () => document.removeEventListener('pointerdown', close)
    }, [])
  
    return (
      <div
        ref={ref}
        className="relative"
        onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(true)}
        onPointerLeave={(e) => e.pointerType === 'mouse' && setOpen(false)}
      >
        <button
          onClick={() => setOpen((v) => !v)}
          className="font-montserrat font-bold text-sm sm:text-base md:text-lg text-azul-marino hover:text-naranja-icc transition-colors whitespace-nowrap flex items-center gap-1 cursor-pointer"
        >
          {label}
        </button>
  
        <div
          className={`absolute left-0 top-full pt-3 w-56 transition-all duration-200 z-50 ${
            open ? 'opacity-100 visible' : 'opacity-0 invisible'
          }`}
        >
          <div className="bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden">
            {children}
          </div>
        </div>
      </div>
    )
  }

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    getDocumentsByCategory('bylaws')
      .then((docs: DownloadDoc[]) => {
        if (docs.length > 0) setBylawsUrl(docs[0].file.asset.url)
      })
      .catch(console.error)
  }, [])

  return (
    <>
      <div id="site-header" className="sticky top-0 z-50">
        {/* ===== TOP BAR ===== */}
        {!menuOpen && (
          <div className="bg-azul-marino text-white py-3 border-b border-gray-300">
            <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-end">
              <div className="flex items-center gap-4 md:gap-6">
                {/* Social Media Links */}
                <div className="hidden md:flex items-center gap-3">
                  <a
                    href="https://www.instagram.com/indiacc.es?igsh=MTdqNTE4OTZ3NDhmeg=="
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-naranja-icc transition-colors"
                    aria-label="Instagram"
                  >
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg">
                      <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" />
                    </svg>
                  </a>
                  <a
                    href="https://www.linkedin.com/company/indiacces/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-naranja-icc transition-colors"
                    aria-label="LinkedIn"
                  >
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg">
                      <path d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z" />
                    </svg>
                  </a>
                </div>

                {/* Become a Member Button */}
                <a
                  href="/members/becomemember"
                  className="px-6 py-2 bg-naranja-icc text-white font-montserrat font-bold rounded hover:bg-opacity-90 transition-all"
                >
                  {t('topbar.btn')}
                </a>

                {/* Language Switcher */}
                <div className="flex items-center gap-2 border-l border-gray-400 pl-4">
                  <button
                    onClick={() => switchLanguage('en')}
                    className={`text-sm font-montserrat font-bold transition-colors ${
                      language === 'en' ? 'text-naranja-icc' : 'text-white hover:text-naranja-icc'
                    }`}
                  >
                    EN
                  </button>
                  <span className="text-gray-400">|</span>
                  <button
                    onClick={() => switchLanguage('es')}
                    className={`text-sm font-montserrat font-bold transition-colors ${
                      language === 'es' ? 'text-naranja-icc' : 'text-white hover:text-naranja-icc'
                    }`}
                  >
                    ES
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      {/* ===== MAIN BAR ===== */}
        <div 
          className={`transition-all ${menuOpen ? 'backdrop-blur-xl' : EMPTY_STRING}`}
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
                  src="/LOGO_ICC.svg" 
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
                  {/* Dropdown */}
                  <NavDropdown label={language === 'es' ? 'Acerca de ICC' : 'About ICC'}>
                    <MenuLink href="/about/about-us" label={language === 'es' ? 'Sobre nosotros' : 'About us'} />
                    <MenuLink href="/about/indo-spanish-ties" label={language === 'es' ? 'Vínculos Indo-Españoles' : 'Indo-spanish Ties'} />
                    <a
                      href={bylawsUrl ?? '/bylaws.pdf'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block px-5 py-3 text-azul-marino hover:bg-gris-neutro hover:text-naranja-icc transition-colors font-open-sans text-sm whitespace-nowrap"
                    >
                      {language === 'es' ? 'Estatutos' : 'Bylaws'}
                    </a>
                    <MenuLink href="/about/board-members" label={language === 'es' ? 'Junta Directiva y Equipo' : 'Board Members & Team'} />
                    <MenuLink href="/about/honorary-commissioners" label={language === 'es' ? 'Comisionados Honorarios' : 'Honorary commissioners'} />
                  </NavDropdown>
                </div>

                {/* Events - Dropdown */}
                <div className="relative group">
                  <button className="font-montserrat font-bold text-sm sm:text-base md:text-lg text-azul-marino hover:text-naranja-icc transition-colors whitespace-nowrap flex items-center gap-1 cursor-pointer">
                    <a href="/events">
                      {language === 'es' ? 'Eventos' : 'Events'}
                    </a>
                  </button>
                </div>

                {/* Members - Dropdown */}
                <div className="relative group">
                  {/* Dropdown */}
                  <NavDropdown label={language === 'es' ? 'Miembros' : 'Members'}>
                    <MenuLink href="/members/membership" label={language === 'es' ? 'Membresía' : 'Membership'} />
                    <MenuLink href="/members/becomemember" label={language === 'es' ? 'Convertirse en Miembro' : 'Become a Member'} />
                    <MenuLink href="/members/memberlist" label={language === 'es' ? 'Lista de Socios' : 'Member List'} />
                  </NavDropdown>
                </div>

                {/* News - Dropdown */}
                <div className="relative group">
                  <button className="font-montserrat font-bold text-sm sm:text-base md:text-lg text-azul-marino hover:text-naranja-icc transition-colors whitespace-nowrap flex items-center gap-1 cursor-pointer">
                    <a href="/news">
                      {language === 'es' ? 'Noticias' : 'News'}
                      <i className="arrow_carrot-down inline-block text-xs transition-transform group-hover:rotate-180"></i>
                    </a>
                  </button>
                </div>

                {/* Contact - Dropdown */}
                <div className="relative group">
                  <button className="font-montserrat font-bold text-sm sm:text-base md:text-lg text-azul-marino hover:text-naranja-icc transition-colors whitespace-nowrap flex items-center gap-1 cursor-pointer">
                    <a href="/contact">
                      {language === 'es' ? 'Contacto' : 'Contact'}
                      <i className="arrow_carrot-down inline-block text-xs transition-transform group-hover:rotate-180"></i>
                    </a>
                  </button>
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
                      menuOpen ? 'rotate-45 translate-y-2' : EMPTY_STRING
                    }`}></span>
                    <span className={`w-6 h-0.5 transition-all duration-300 ${
                      menuOpen ? 'bg-white' : 'bg-azul-marino'
                    } ${
                      menuOpen ? 'opacity-0' : EMPTY_STRING
                    }`}></span>
                    <span className={`w-6 h-0.5 transition-all duration-300 origin-center ${
                      menuOpen ? 'bg-white' : 'bg-azul-marino'
                    } ${
                      menuOpen ? '-rotate-45 -translate-y-1' : EMPTY_STRING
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
      </div>

      {/* Mobile Menu Component */}
      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}