'use client'

import { useLanguage } from '@/context/LanguageContext'

export function TopBar() {
  const { t, language, switchLanguage } = useLanguage()

  return (
    <div className="sticky bg-azul-marino text-white py-3 border-b border-gray-300">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        
        {/* Left: Social Links */}
        <div className="flex items-center gap-4">
        </div>

        {/* Right: Button + Language Switcher */}
        <div className="flex items-center gap-4 md:gap-6">
            {/* Social Media Links */}
            <div className="hidden md:flex items-center gap-3">
                <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-naranja-icc transition-colors text-lg"
                    title="Instagram"
                >
                    ◻
                </a>
                <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-naranja-icc transition-colors text-lg"
                    title="LinkedIn"
                >
                    in
                </a>
            </div>

          {/* Become a Member Button */}
             <a href="/members/becomemember"
                className="ml-3 px-6 py-2 bg-naranja-icc text-white font-montserrat font-bold rounded hover:bg-opacity-90 transition-all"
              >
                {t('topbar.btn')}
              </a>

          {/* Language Switcher */}
          <div className="flex items-center gap-2 border-l border-gray-400 pl-4">
            <button
                onClick={() => {
                    switchLanguage('en')
                }}
              className={`text-sm font-montserrat font-bold transition-colors ${
                language === 'en' ? 'text-naranja-icc' : 'text-white hover:text-naranja-icc'
              }`}
            >
              EN
            </button>
            <span className="text-gray-400">|</span>
            <button
                onClick={() => {
                    switchLanguage('es')
                }}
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
  )
}