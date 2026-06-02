'use client'

import { useLanguage } from '@/context/LanguageContext'
import { useState } from 'react'

export function TopBar() {
  const { language, t, switchLanguage } = useLanguage()
  const [dropdownOpen, setDropdownOpen] = useState(false)

  return (
    <div className="bg-azul-marino text-white text-sm py-2 px-12">
      <div className="flex justify-between items-center">
        {/* Contact, Resources, FAQ */}
        <div className="flex gap-5">
          <a href="#" className="hover:text-naranja-icc">
            {t('topbar.contact')}
          </a>
          <a href="#" className="hover:text-naranja-icc">
            {t('topbar.resources')}
          </a>
          <a href="#" className="hover:text-naranja-icc">
            {t('topbar.faq')}
          </a>
        </div>

        {/* Social media / language select */}
        <div className="flex items-center gap-4">
          {/* Social media */}
          <div className="flex gap-3">
            <a href="#" title="LinkedIn" className="hover:text-naranja-icc transition-colors">
              in
            </a>
            <a href="#" title="Twitter" className="hover:text-naranja-icc transition-colors">
              𝕏
            </a>
            <a href="#" title="Instagram" className="hover:text-naranja-icc transition-colors">
              ◻
            </a>
            <a href="#" title="YouTube" className="hover:text-naranja-icc transition-colors">
              ▶
            </a>
          </div>

          {/* line */}
          <div className="w-px h-4 bg-white opacity-20" />

          {/* language dropdown */}
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="px-3 py-1 text-xs font-semibold rounded text-white bg-naranja-icc bg-opacity-20 border border-naranja-icc border-opacity-45 hover:bg-opacity-35"
            >
              {language === 'en' ? 'EN' : 'ES'} ▼
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 mt-1 bg-azul-marino border border-naranja-icc rounded z-50 min-w-32 shadow-lg">
                <button
                  onClick={() => {
                    switchLanguage('en')
                    setDropdownOpen(false)
                  }}
                  className="w-full flex items-center gap-2 px-4 py-2 text-sm hover:bg-naranja-icc hover:bg-opacity-20"
                >
                  English
                </button>
                <button
                  onClick={() => {
                    switchLanguage('es')
                    setDropdownOpen(false)
                  }}
                  className="w-full flex items-center gap-2 px-4 py-2 text-sm hover:bg-naranja-icc hover:bg-opacity-20"
                >
                  Español
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}