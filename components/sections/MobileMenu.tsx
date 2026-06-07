'use client'

import Link from 'next/link'
import { useLanguage } from '@/context/LanguageContext'

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const { t } = useLanguage()

  if (!isOpen) return null

  return (
    <>
      {/* Full Screen Menu Overlay */}
      <div className="fixed inset-0 top-[120px] z-30 overflow-y-auto backdrop-blur-xl" style={{
        backgroundImage: 'linear-gradient(to bottom, rgba(0, 0, 0, 0) 62%, rgba(36, 43, 47, 0.3)), linear-gradient(to bottom, rgba(55, 70, 81, 0.7), rgba(55, 70, 81, 0.7))'
      }}>
        
        <div className="relative h-full flex flex-col justify-center items-center px-6 md:px-12 py-20">
          {/* Navigation Links */}
          <ul className="space-y-8 text-center w-full">
            <li>
              <Link 
                href="/" 
                onClick={onClose}
                className="text-4xl md:text-5xl font-montserrat font-bold text-white hover:text-naranja-icc transition-colors"
              >
                {t('nav.home')}
              </Link>
            </li>
            <li>
              <Link 
                href="/about-us" 
                onClick={onClose}
                className="text-4xl md:text-5xl font-montserrat font-bold text-white hover:text-naranja-icc transition-colors"
              >
                {t('nav.about')}
              </Link>
            </li>
            <li>
              <Link 
                href="/members" 
                onClick={onClose}
                className="text-4xl md:text-5xl font-montserrat font-bold text-white hover:text-naranja-icc transition-colors"
              >
                {t('nav.members')}
              </Link>
            </li>
            <li>
              <Link 
                href="/events" 
                onClick={onClose}
                className="text-4xl md:text-5xl font-montserrat font-bold text-white hover:text-naranja-icc transition-colors"
              >
                {t('nav.events')}
              </Link>
            </li>
            <li>
              <Link 
                href="/membership" 
                onClick={onClose}
                className="text-4xl md:text-5xl font-montserrat font-bold text-white hover:text-naranja-icc transition-colors"
              >
                {t('nav.membership')}
              </Link>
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
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer"
              className="text-2xl text-white hover:text-naranja-icc transition-colors">
              ▶
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"
              className="text-2xl text-white hover:text-naranja-icc transition-colors">
              𝕏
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