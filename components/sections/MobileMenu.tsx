'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useLanguage } from '@/context/LanguageContext'

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const { t, language } = useLanguage()
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null)

  if (!isOpen) return null

  const toggleMenu = (menu: string) => {
    setExpandedMenu(expandedMenu === menu ? null : menu)
  }

  const MenuLink = ({ href, label }: { href: string; label: string }) => (
    <Link
      href={href}
      onClick={onClose}
      className="text-lg sm:text-lg md:text-xl md:text-5xl font-montserrat font-bold text-white hover:text-naranja-icc transition-colors"
    >
      {label}
    </Link>
  )

  const MenuButton = ({ label, submenu, children }: { label: string; submenu: string; children: React.ReactNode }) => {
    const isActive = expandedMenu === submenu

    return (
      <div>
        <button
          onClick={() => toggleMenu(submenu)}
          className={`text-xl sm:text-2xl md:text-3xl font-montserrat font-bold w-full transition-colors ${
            isActive ? 'text-naranja-icc' : 'text-white hover:text-naranja-icc'
          }`}
        >
          {label}
        </button>

        {/* Submenu */}
        {isActive && (
          <div className="mt-6 space-y-4 text-center flex flex-col gap-4 w-full">
            {children}
          </div>
        )}
      </div>
    )
  }

  return (
    <>
      {/* Full Screen Menu Overlay */}
      <div className="fixed inset-0 top-[120px] sm:top-[150px] lg:top-[180px] z-30 overflow-y-auto backdrop-blur-xl" style={{
        backgroundImage: 'linear-gradient(to bottom, rgba(0, 0, 0, 0) 62%, rgba(36, 43, 47, 0.3)), linear-gradient(to bottom, rgba(55, 70, 81, 0.7), rgba(55, 70, 81, 0.7))'
      }}>
        
        <div className="relative h-full flex flex-col justify-center items-center px-6 md:px-12 py-20">
          {/* Navigation Links */}
          <ul className="space-y-8 text-center w-full">
            
            {/* Home */}
            <li>
              <Link 
                href="/" 
                onClick={onClose}
                className="text-xl sm:text-2xl md:text-3xl font-montserrat font-bold text-white hover:text-naranja-icc transition-colors"
              >
                {language === 'es' ? 'Inicio' : 'Home'}
              </Link>
            </li>

            {/* About ICC with Submenu */}
            <li>
              <MenuButton label={language === 'es' ? 'Acerca de ICC' : 'About ICC'} submenu="about">
                <MenuLink href="/about/about-us" label={language === 'es' ? 'Sobre nosotros' : 'About us'} />
                <MenuLink href="/about/indo-spanish-ties" label={language === 'es' ? 'Vínculos Indo-Españoles' : 'Indo-spanish Ties'} />
                <a 
                  href="/pdfform.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block px-5 py-3 text-azul-marino hover:bg-gris-neutro hover:text-naranja-icc transition-colors font-open-sans text-sm whitespace-nowrap"
                >
                  {language === 'es' ? 'Estatutos' : 'Bylaws'}
                </a>
                <MenuLink href="/about/board-members" label={language === 'es' ? 'Junta Directiva y Equipo' : 'Board Members & Team'} />
                <MenuLink href="/about/honorary-commissioners" label={language === 'es' ? 'Comisionados Honorarios' : 'Honorary commissioners'} />
              </MenuButton>
            </li>

            {/* Events with Submenu */}
            <li>
              <MenuButton label={language === 'es' ? 'Eventos' : 'Events'} submenu="events">
                <MenuLink href="/events" label={language === 'es' ? 'Eventos' : 'Events'} />
              </MenuButton>
            </li>

            {/* Members with Submenu */}
            <li>
              <MenuButton label={language === 'es' ? 'Miembros' : 'Members'} submenu="members">
                <MenuLink href="/members/membership" label={language === 'es' ? 'Membresía' : 'Membership'} />
                <MenuLink href="/members/becomemember" label={language === 'es' ? 'Convertirse en Miembro' : 'Become a Member'} />
                <MenuLink href="/members/memberlist" label={language === 'es' ? 'Lista de Socios' : 'Member List'} />
              </MenuButton>
            </li>

            {/* News with Submenu */}
            <li>
              <MenuButton label={language === 'es' ? 'Noticias' : 'News'} submenu="news">
                <MenuLink href="/news" label={language === 'es' ? 'Noticias' : 'News'} />
              </MenuButton>
            </li>

            {/* Contact with Submenu */}
            <li>
              <MenuButton label={language === 'es' ? 'Contacto' : 'Contact'} submenu="contact">
                <MenuLink href="/contact" label={language === 'es' ? 'Formulario de Contacto' : 'Contact Form'} />
              </MenuButton>
            </li>

          </ul>

          {/* Divider */}
          <div className="w-full h-0.5 bg-white bg-opacity-20 my-16" />

          {/* Social Links */}
          <div className="flex items-center gap-6 justify-center mb-12">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" 
              className="text-2xl text-white hover:text-naranja-icc transition-colors">
              ◻
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
              className="text-2xl text-white hover:text-naranja-icc transition-colors">
              in
            </a>
          </div>

          {/* Footer Info */}
          <div className="absolute bottom-8 left-0 right-0 text-center text-sm text-white text-opacity-70">
            <p>© 2026 IndSpain Chamber</p>
          </div>
        </div>
      </div>

      {/* Body overflow hidden */}
      <style jsx global>{`
        body {
          overflow: hidden;
        }
      `}</style>
    </>
  )
}