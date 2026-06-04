'use client'

import Link from 'next/link'
import { useLanguage } from '@/context/LanguageContext'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { MobileMenu } from './MobileMenu'

export function Header() {
  const { t, language, switchLanguage } = useLanguage()
  const [langDropdownOpen, setLangDropdownOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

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
        className={`sticky top-0 z-40 transition-all ${menuOpen ? 'backdrop-blur-xl' : ''}`}
        style={
          menuOpen 
            ? {
                backgroundImage: 'linear-gradient(to bottom, rgba(0, 0, 0, 0) 62%, rgba(36, 43, 47, 0.3)), linear-gradient(to bottom, rgba(55, 70, 81, 0.7), rgba(55, 70, 81, 0.7))'
              }
            : isScrolled 
              ? { background: 'white' }
              : {}
        }
      >
        <nav className={`flex items-center justify-between pl-11 pr-6 md:pr-12 pb-4 ${
          menuOpen ? 'pt-12' : isScrolled ? 'pt-5' : 'pt-12'
        }`}>
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 flex-shrink-0">
            <Image 
              src="/indspain-india-logo.png" 
              alt="IndSpain Chamber" 
              width={60} 
              height={60}
            />
            <div>
              <div className={`font-montserrat font-bold text-sm sm:text-base md:text-lg ${
                !isScrolled || menuOpen ? 'text-white' : 'text-azul-marino'
              }`}>
                {t('logo.name')}
              </div>
              <div className={`text-xs font-open-sans hidden md:block ${
                !isScrolled || menuOpen ? 'text-white' : 'text-naranja-icc'
              }`}>
                {t('logo.sub')}
              </div>
            </div>
          </Link>

          {/* Right Side - Social Media, Language, Menu */}
          <div className="flex items-center gap-4 md:gap-6">
            {/* Social Media Links */}
            <div className="hidden md:flex items-center gap-3">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" 
                  className={`hover:text-naranja-icc transition-colors text-lg ${
                    !isScrolled || menuOpen ? 'text-white' : 'text-azul-marino'
                  }`}>
                  ◻
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
                className={`hover:text-naranja-icc transition-colors text-lg ${
                  !isScrolled || menuOpen ? 'text-white' : 'text-azul-marino'
                }`}>
                in
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer"
                className={`hover:text-naranja-icc transition-colors text-lg ${
                  !isScrolled || menuOpen ? 'text-white' : 'text-azul-marino'
                }`}>
                ▶
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"
                className={`hover:text-naranja-icc transition-colors text-lg ${
                  !isScrolled || menuOpen ? 'text-white' : 'text-azul-marino'
                }`}>
                𝕏
              </a>
            </div>

            {/* Divider */}
            <div className="hidden md:block w-px h-5 bg-gray-300" />

            {/* Language Dropdown */}
            <div className="relative">
              <button
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="px-3 py-1.5 text-xs font-semibold rounded text-white bg-naranja-icc bg-opacity-20 border border-naranja-icc border-opacity-45 hover:bg-opacity-35 transition-colors flex items-center gap-1 cursor-pointer"
              >
                {language === 'en' ? 'EN' : 'ES'}
                <span className={`text-xs transition-transform ${langDropdownOpen ? 'rotate-180' : ''}`}>▼</span>
              </button>

              {langDropdownOpen && (
                <div className="absolute right-0 mt-2 bg-white border border-naranja-icc rounded shadow-lg z-50 min-w-32">
                  <button
                    onClick={() => {
                      switchLanguage('en')
                      setLangDropdownOpen(false)
                    }}
                    className="w-full flex items-center gap-2 px-4 py-2 text-sm text-azul-marino hover:bg-gray-100 first:rounded-t last:rounded-b transition-colors"
                  >
                    English
                  </button>
                  <button
                    onClick={() => {
                      switchLanguage('es')
                      setLangDropdownOpen(false)
                    }}
                    className="w-full flex items-center gap-2 px-4 py-2 text-sm text-azul-marino hover:bg-gray-100 first:rounded-t last:rounded-b transition-colors"
                  >
                    Español
                  </button>
                </div>
              )}
            </div>

            {/* Menu Button */}
           <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex flex-col items-center gap-1 py-1 px-2 cursor-pointer"
              aria-label="Menu"
            >
              <div className="flex flex-col gap-1">
                <span className={`w-6 h-0.5 transition-all duration-300 origin-center ${
                  !isScrolled || menuOpen ? 'bg-white' : 'bg-azul-marino'
                } ${
                  menuOpen ? 'rotate-45 translate-y-2' : ''
                }`}></span>
                <span className={`w-6 h-0.5 transition-all duration-300 ${
                  !isScrolled || menuOpen ? 'bg-white' : 'bg-azul-marino'
                } ${
                  menuOpen ? 'opacity-0' : ''
                }`}></span>
                <span className={`w-6 h-0.5 transition-all duration-300 origin-center ${
                  !isScrolled || menuOpen ? 'bg-white' : 'bg-azul-marino'
                } ${
                  menuOpen ? '-rotate-45 -translate-y-1' : ''
                }`}></span>
              </div>
              <span className={`text-xs font-bold tracking-widest ${
                !isScrolled || menuOpen ? 'text-white' : 'text-azul-marino'
              }`}>
                {menuOpen ? 'CERRAR' : 'MENU'}
              </span>
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu Component */}
      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}