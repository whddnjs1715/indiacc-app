'use client'

import { useLanguage } from '@/context/LanguageContext'
import Link from 'next/link'

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="bg-azul-marino text-white pt-16 pb-8">
      {/* Footer Grid */}
      <div className="max-w-7xl mx-auto px-12 mb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand Column */}
          <div>
            <div className="leading-tight mb-6">
              <div className="font-montserrat font-bold text-2xl text-white block">
                IndSpain Chamber
              </div>
              <div className="text-xs text-naranja-icc tracking-widest uppercase mt-1">
                {t('logo.sub')}
              </div>
            </div>
            <p className="text-sm text-gray-300 leading-relaxed mb-6 max-w-xs">
              {t('footer-about')}
            </p>
            <div className="flex gap-3">
              <a href="#" title="LinkedIn" className="w-9 h-9 border border-gray-500 flex items-center justify-center text-sm hover:bg-naranja-icc hover:border-naranja-icc transition-colors">
                in
              </a>
              <a href="#" title="Twitter" className="w-9 h-9 border border-gray-500 flex items-center justify-center text-sm hover:bg-naranja-icc hover:border-naranja-icc transition-colors">
                𝕏
              </a>
              <a href="#" title="Instagram" className="w-9 h-9 border border-gray-500 flex items-center justify-center text-sm hover:bg-naranja-icc hover:border-naranja-icc transition-colors">
                ◻
              </a>
              <a href="#" title="YouTube" className="w-9 h-9 border border-gray-500 flex items-center justify-center text-sm hover:bg-naranja-icc hover:border-naranja-icc transition-colors">
                ▶
              </a>
            </div>
          </div>

          {/* Column 1: The Chamber */}
          <div>
            <h5 className="font-montserrat font-bold text-xs tracking-widest text-naranja-icc uppercase mb-6">
              {t('footer-col1')}
            </h5>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-gray-400 hover:text-naranja-icc transition-colors">{t('footer-f1a')}</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-naranja-icc transition-colors">{t('footer-f1b')}</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-naranja-icc transition-colors">{t('footer-f1c')}</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-naranja-icc transition-colors">{t('footer-f1d')}</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-naranja-icc transition-colors">{t('footer-f1e')}</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-naranja-icc transition-colors">{t('footer-f1f')}</a></li>
            </ul>
          </div>

          {/* Column 2: Services */}
          <div>
            <h5 className="font-montserrat font-bold text-xs tracking-widest text-naranja-icc uppercase mb-6">
              {t('footer-col2')}
            </h5>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-gray-400 hover:text-naranja-icc transition-colors">{t('footer-f2a')}</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-naranja-icc transition-colors">{t('footer-f2b')}</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-naranja-icc transition-colors">{t('footer-f2c')}</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-naranja-icc transition-colors">{t('footer-f2d')}</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-naranja-icc transition-colors">{t('footer-f2e')}</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-naranja-icc transition-colors">{t('footer-f2f')}</a></li>
            </ul>
          </div>

          {/* Column 3: Offices */}
          <div>
            <h5 className="font-montserrat font-bold text-xs tracking-widest text-naranja-icc uppercase mb-6">
              {t('footer-col3')}
            </h5>
            <div className="text-sm text-gray-400 leading-relaxed space-y-6">
              <div>
                <div className="font-montserrat font-semibold text-white text-xs mb-2">Madrid</div>
                <div>C/ Serrano 41, 4ª planta</div>
                <div>28001 Madrid, Spain</div>
                <div>+34 91 123 4567</div>
              </div>
              <div>
                <div className="font-montserrat font-semibold text-white text-xs mb-2">Mumbai</div>
                <div>Nariman Point, 14th Floor</div>
                <div>Mumbai 400 021, India</div>
                <div>+91 22 6789 0123</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="border-t border-gray-700 px-12 py-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-gray-400">
          <span>{t('footer-copyright')}</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-naranja-icc transition-colors">{t('footer-legal')}</a>
            <a href="#" className="hover:text-naranja-icc transition-colors">{t('footer-privacy')}</a>
            <a href="#" className="hover:text-naranja-icc transition-colors">{t('footer-cookies')}</a>
            <a href="#" className="hover:text-naranja-icc transition-colors">{t('footer-ethics')}</a>
          </div>
        </div>
      </div>
    </footer>
  )
}