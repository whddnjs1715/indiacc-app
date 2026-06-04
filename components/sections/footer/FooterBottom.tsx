'use client'

import { useLanguage } from '@/context/LanguageContext'

export function FooterBottom() {
  const { t } = useLanguage()

  return (
    <div className="bg-white text-white py-12 border-t border-gray-700">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-12">
          
          {/* The Chamber */}
          <div>
            <h5 className="font-montserrat font-bold text-xs tracking-widest text-naranja-icc uppercase mb-6">
              {t('footer.col1')}
            </h5>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-gray-400 hover:text-naranja-icc transition-colors">{t('footer.f1a')}</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-naranja-icc transition-colors">{t('footer.f1b')}</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-naranja-icc transition-colors">{t('footer.f1c')}</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-naranja-icc transition-colors">{t('footer.f1d')}</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-naranja-icc transition-colors">{t('footer.f1e')}</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-naranja-icc transition-colors">{t('footer.f1f')}</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h5 className="font-montserrat font-bold text-xs tracking-widest text-naranja-icc uppercase mb-6">
              {t('footer.col2')}
            </h5>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-gray-400 hover:text-naranja-icc transition-colors">{t('footer.f2a')}</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-naranja-icc transition-colors">{t('footer.f2b')}</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-naranja-icc transition-colors">{t('footer.f2c')}</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-naranja-icc transition-colors">{t('footer.f2d')}</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-naranja-icc transition-colors">{t('footer.f2e')}</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-naranja-icc transition-colors">{t('footer.f2f')}</a></li>
            </ul>
          </div>

          {/* Offices */}
          <div>
            <h5 className="font-montserrat font-bold text-xs tracking-widest text-naranja-icc uppercase mb-6">
              {t('footer.col3')}
            </h5>
            <div className="text-sm text-gray-400 leading-relaxed space-y-6">
              <div>
                <div className="font-montserrat font-semibold text-white text-xs mb-2">Madrid</div>
                <div className="text-xs">C/ Serrano 41, 4ª planta</div>
                <div className="text-xs">28001 Madrid, Spain</div>
                <a href="tel:+34911234567" className="text-xs text-naranja-icc hover:text-white transition-colors">+34 91 123 4567</a>
              </div>
              <div>
                <div className="font-montserrat font-semibold text-white text-xs mb-2">Mumbai</div>
                <div className="text-xs">Nariman Point, 14th Floor</div>
                <div className="text-xs">Mumbai 400 021, India</div>
                <a href="tel:+912267890123" className="text-xs text-naranja-icc hover:text-white transition-colors">+91 22 6789 0123</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}