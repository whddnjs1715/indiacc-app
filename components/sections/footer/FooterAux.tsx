'use client'

import { useLanguage } from '@/context/LanguageContext'

export function FooterAux() {
  const { t } = useLanguage()

  return (
    <div className="bg-white text-gray-400 border-t border-gray-100 py-6">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <span className="text-xs md:text-sm">
            {t('footer.copyright')}
          </span>
          <div className="flex gap-6 text-xs md:text-sm">
            <a href="#" className="hover:text-naranja-icc transition-colors">{t('footer.legal')}</a>
            <a href="#" className="hover:text-naranja-icc transition-colors">{t('footer.privacy')}</a>
            <a href="#" className="hover:text-naranja-icc transition-colors">{t('footer.cookies')}</a>
            <a href="#" className="hover:text-naranja-icc transition-colors">{t('footer.ethics')}</a>
          </div>
        </div>
      </div>
    </div>
  )
}