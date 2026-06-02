'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useLanguage } from '@/context/LanguageContext'

export function Header() {
  const { t } = useLanguage()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="sticky top-0 z-40 bg-white border-b-4 border-naranja-icc shadow-sm">
      <nav className="flex items-center justify-between px-12 py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
        <div className="w-12 h-12 bg-azul-marino rounded-full flex items-center justify-center text-white font-bold">
            IC
        </div>
        <div>
            <div className="font-montserrat font-bold text-lg text-azul-marino">
            {t('logo.name')}
            </div>
            <div className="text-xs text-naranja-icc font-open-sans">
            {t('logo.sub')}
            </div>
        </div>
        </Link>

        {/* desktop navigation */}
        <ul className="hidden md:flex items-center gap-0 list-none">
          <li>
            <Link href="/" className="block px-4 py-6 text-sm font-medium text-azul-marino hover:text-naranja-icc">
              {t('nav.home')}
            </Link>
          </li>
          <li>
            <Link href="/about" className="block px-4 py-6 text-sm font-medium text-azul-marino hover:text-naranja-icc">
              {t('nav.about')}
            </Link>
          </li>
          <li>
            <Link href="/members" className="block px-4 py-6 text-sm font-medium text-azul-marino hover:text-naranja-icc">
              {t('nav.members')}
            </Link>
          </li>
          <li>
            <Link href="/events" className="block px-4 py-6 text-sm font-medium text-azul-marino hover:text-naranja-icc">
              {t('nav.events')}
            </Link>
          </li>
          <li>
            <a href="/membership" className="block px-4 py-6 text-sm font-medium text-azul-marino hover:text-naranja-icc">
              {t('nav.membership')}
            </a>
          </li>
        </ul>

        {/* Mobile menu button*/}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden flex flex-col gap-1 p-2"
        >
          <span className={`w-6 h-0.5 bg-azul-marino transition-all ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
          <span className={`w-6 h-0.5 bg-azul-marino ${mobileMenuOpen ? 'opacity-0' : ''}`}></span>
          <span className={`w-6 h-0.5 bg-azul-marino transition-all ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
        </button>
      </nav>

      {/* Mobile */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 p-4">
          <Link href="/" className="block px-4 py-2 text-sm text-azul-marino hover:text-naranja-icc">
            {t('nav.home')}
          </Link>
          <Link href="/about" className="block px-4 py-2 text-sm text-azul-marino hover:text-naranja-icc">
            {t('nav.about')}
          </Link>
          <Link href="/members" className="block px-4 py-2 text-sm text-azul-marino hover:text-naranja-icc">
            {t('nav.members')}
          </Link>
          <Link href="/events" className="block px-4 py-2 text-sm text-azul-marino hover:text-naranja-icc">
            {t('nav.events')}
          </Link>
          <Link href="/membership" className="block px-4 py-2 text-sm text-azul-marino hover:text-naranja-icc">
            {t('nav.membership')}
          </Link>
        </div>
      )}
    </div>
  )
}