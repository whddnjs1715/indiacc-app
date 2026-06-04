'use client'

import { useLanguage } from '@/context/LanguageContext'

export function FooterTop() {
  const { t } = useLanguage()

  return (
    <div className="bg-azul-marino text-white pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          
          {/* Newsletter */}
          <div>
            <h4 className="font-montserrat font-bold text-lg text-naranja-icc mb-4">
              {t('footer.newsletter')}
            </h4>
            <p className="text-sm text-gray-300 mb-4">
              {t('footer.newsletterDesc')}
            </p>
            <input 
              type="email" 
              placeholder="your@email.com"
              className="px-4 py-2 rounded text-sm text-azul-marino w-full md:w-64 focus:outline-none"
            />
          </div>

          {/* Social Media */}
          <div>
            <h4 className="font-montserrat font-bold text-sm text-naranja-icc uppercase tracking-widest mb-4">
              {t('footer.follow')}
            </h4>
            <div className="flex gap-3">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" 
                className="w-10 h-10 border border-gray-500 flex items-center justify-center text-sm hover:bg-naranja-icc hover:border-naranja-icc transition-colors rounded">
                ◻
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 border border-gray-500 flex items-center justify-center text-sm hover:bg-naranja-icc hover:border-naranja-icc transition-colors rounded">
                in
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 border border-gray-500 flex items-center justify-center text-sm hover:bg-naranja-icc hover:border-naranja-icc transition-colors rounded">
                ▶
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 border border-gray-500 flex items-center justify-center text-sm hover:bg-naranja-icc hover:border-naranja-icc transition-colors rounded">
                𝕏
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}