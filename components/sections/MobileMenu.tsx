'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { useLanguage } from '@/context/LanguageContext'
import { getDocumentsByCategory } from '@/lib/sanity'
import { EMPTY_STRING } from '@/lib/constants'

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
}

interface DownloadDoc {
  _id: string
  title: string
  titleEs?: string
  file: { asset: { url: string } }
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const { t, language } = useLanguage()
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null)
  const [headerHeight, setHeaderHeight] = useState<number>(80)
  const [bylawsUrl, setBylawsUrl] = useState<string | null>(null)

  useEffect(() => {
    const updateHeight = (): void => {
      const header = document.getElementById('site-header')
      if (header) setHeaderHeight(header.offsetHeight)
    }
    updateHeight()
    window.addEventListener('resize', updateHeight)
    return () => window.removeEventListener('resize', updateHeight)
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) {
      setExpandedMenu(null)
    }
  }, [isOpen])

  useEffect(() => {
    getDocumentsByCategory('bylaws')
      .then((docs: DownloadDoc[]) => {
        if (docs.length > 0) setBylawsUrl(docs[0].file.asset.url)
      })
      .catch(console.error)
  }, [])

  if (!isOpen) return null

  const toggleMenu = (menu: string) => {
    setExpandedMenu(expandedMenu === menu ? null : menu)
  }

  const MenuLink = ({ href, label }: { href: string; label: string }) => (
    <Link
      href={href}
      onClick={onClose}
      className="text-lg sm:text-lg md:text-xl md:text-5xl font-montserrat font-bold text-naranja-icc hover:text-white transition-colors"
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
          className={`text-xl sm:text-2xl md:text-3xl font-montserrat font-bold w-full transition-colors text-white ${
            isActive ? EMPTY_STRING : 'hover:text-naranja-icc'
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
      <div
        className="fixed inset-x-0 bottom-0 z-30 overflow-y-auto backdrop-blur-xl"
        style={{
          top: `${headerHeight}px`,
          backgroundImage:
            'linear-gradient(to bottom, rgba(0, 0, 0, 0) 62%, rgba(36, 43, 47, 0.3)), linear-gradient(to bottom, rgba(55, 70, 81, 0.7), rgba(55, 70, 81, 0.7))',
        }}
      >
        
        <div className="relative h-full flex flex-col items-center px-6 md:px-12 py-20">
          {/* Navigation Links */}
          <ul className="space-y-8 text-center w-full">
            {/* About ICC with Submenu */}
            <li>
              <MenuButton label={language === 'es' ? 'Acerca de ICC' : 'About ICC'} submenu="about">
                <MenuLink href="/about/about-us" label={language === 'es' ? 'Sobre nosotros' : 'About us'} />
                <MenuLink href="/about/indo-spanish-ties" label={language === 'es' ? 'Vínculos Indo-Españoles' : 'Indo-spanish Ties'} />
                <Link 
                  href={bylawsUrl ?? '/bylaws.pdf'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg sm:text-lg md:text-xl md:text-5xl font-montserrat font-bold text-naranja-icc hover:text-white transition-colors"
                >
                  {language === 'es' ? 'Estatutos' : 'Bylaws'}
                </Link>
                <MenuLink href="/about/board-members" label={language === 'es' ? 'Junta Directiva y Equipo' : 'Board Members & Team'} />
                <MenuLink href="/about/honorary-commissioners" label={language === 'es' ? 'Comisionados Honorarios' : 'Honorary commissioners'} />
                <div className="w-1/2 mx-auto h-0.5 bg-white bg-opacity-20 my-6" />
              </MenuButton>
            </li>

            {/* Events with Submenu */}
            <li>
              <button
                className={`text-xl sm:text-2xl md:text-3xl font-montserrat font-bold w-full transition-colors ${
                  expandedMenu === "events" ? 'text-white' : 'text-white hover:text-naranja-icc'
                }`}
              >
                <a href="/events">
                  {language === 'es' ? 'Eventos' : 'Events'}
                </a>
              </button> 
            </li>

            {/* Members with Submenu */}
            <li>
              <MenuButton label={language === 'es' ? 'Miembros' : 'Members'} submenu="members">
                <MenuLink href="/members/membership" label={language === 'es' ? 'Membresía' : 'Membership'} />
                <MenuLink href="/members/becomemember" label={language === 'es' ? 'Convertirse en Miembro' : 'Become a Member'} />
                <MenuLink href="/members/memberlist" label={language === 'es' ? 'Lista de Socios' : 'Member List'} />
                <div className="w-1/2 mx-auto h-0.5 bg-white bg-opacity-20 my-6" />
              </MenuButton>
            </li>

            {/* News with Submenu */}
            <li>
              <button
                className={`text-xl sm:text-2xl md:text-3xl font-montserrat font-bold w-full transition-colors ${
                  expandedMenu === "news" ? 'text-white' : 'text-white hover:text-naranja-icc'
                }`}
              >
                <a href="/news">
                  {language === 'es' ? 'Noticias' : 'News'}
                </a>
              </button>              
            </li>

            {/* Contact with Submenu */}
            <li>
              <button
                className={`text-xl sm:text-2xl md:text-3xl font-montserrat font-bold w-full transition-colors ${
                  expandedMenu === "contact" ? 'text-white' : 'text-white hover:text-naranja-icc'
                }`}
              >
                <a href="/contact">
                  {language === 'es' ? 'Contacto' : 'Contact'}
                </a>
              </button>               
            </li>

          </ul>

          {/* Divider */}
          <div className="w-full h-0.5 bg-white bg-opacity-20 my-16" />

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