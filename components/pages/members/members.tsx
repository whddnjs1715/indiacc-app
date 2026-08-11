'use client'

import { useLanguage } from '@/context/LanguageContext'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { getDocumentsByCategory, getBecomeMemberHero } from '@/lib/sanity'
import { EMPTY_STRING } from '@/lib/constants'

interface DownloadDoc {
  _id: string
  title: string
  titleEs?: string
  file: { asset: { url: string } }
}

interface HeroData {
  heroImageUrl?: string
  heroTitle?: string
  heroTitleEs?: string
}

export function MembersPage() {
  const { t, language } = useLanguage()
  const isEs = language === 'es'
  const [membershipDocs, setMembershipDocs] = useState<DownloadDoc[]>([])
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)
  const [hero, setHero] = useState<HeroData | null>(null)

  const [formData, setFormData] = useState({
    membershipType: EMPTY_STRING,
    company: EMPTY_STRING,
    name: EMPTY_STRING,
    role: EMPTY_STRING,
    phone: EMPTY_STRING,
    email: EMPTY_STRING,
    city: EMPTY_STRING,
    zip: EMPTY_STRING,
    address: EMPTY_STRING,
    companyPhone: EMPTY_STRING,
    website: EMPTY_STRING,
    description: EMPTY_STRING,
    sector: EMPTY_STRING,
    howFound: EMPTY_STRING,
    interests: EMPTY_STRING,
    acceptBylaws: false,
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }))
  }

  const getFormUrl = (): string => {
    const langKey = isEs ? 'ES' : 'EN'
    const doc = membershipDocs.find((d) => d.title.toUpperCase().includes(langKey))

    if (doc?.file.asset.url) {

      const filename = isEs ? 'membership_form_es.pdf' : 'membership_form_en.pdf'
      return `${doc.file.asset.url}?dl=${filename}`
    }

    return isEs ? '/membership_form_es.pdf' : '/membership_form_en.pdf'
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(false)

    try {
      const res = await fetch('/api/member', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const data = await res.json()

      if (data.success) {
        setSubmitted(true)
        const link = document.createElement('a')
        link.href = getFormUrl()
        link.download = isEs ? 'membership_form_es.pdf' : 'membership_form_en.pdf'
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
      } else {
        setError(true)
      }
    } catch {
      setError(true)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getDocumentsByCategory('membership')
      .then(setMembershipDocs)
      .catch(console.error)

    getBecomeMemberHero().then(setHero).catch(console.error)
  }, [])

  if(!hero) return null

  const heroTitle = isEs && hero?.heroTitleEs ? hero.heroTitleEs : hero?.heroTitle

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[42vh] sm:h-[49vh] md:h-[56vh] lg:h-[70vh] overflow-hidden">
        <div
          key={'index'}
          className={`absolute inset-0 transition-opacity duration-1000 bg-azul-marino opacity-100 w-full`}
        >
          <Image
            src={hero.heroImageUrl ?? EMPTY_STRING}
            alt="aboutSectionImg"
            fill
            className="object-cover"
            priority={true}
          />
          <div className="absolute inset-0 bg-opacity-50" />
        </div>
        <div className="relative h-full flex flex-col items-center justify-center text-center px-6 md:px-12 z-10">
          <h1 className="font-montserrat font-bold text-4xl md:text-6xl lg:text-7xl text-white mb-4 max-w-4xl leading-tight">
            {heroTitle}
          </h1>
        </div>
      </section>

      {/* Registration Form */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <div className="text-center mb-8">
            <a
              href={getFormUrl()}
              download
              className="inline-flex items-center gap-2 px-8 py-3 border-2 border-naranja-icc text-naranja-icc font-montserrat font-bold rounded hover:bg-naranja-icc hover:text-white transition-all"
            >
              {isEs ? 'Descargar Acuerdo de Membresía' : 'Download Membership Agreement'}
            </a>    
          </div>

          <h2 className="font-montserrat font-bold text-3xl md:text-4xl text-azul-marino mb-10 text-center">
            {isEs ? 'Registro de Miembro' : 'Member Registration'}
          </h2>

          {submitted ? (
            /* 성공 메시지 */
            <div className="bg-green-100 border border-green-400 text-green-700 px-6 py-8 rounded text-center">
              <p className="font-montserrat font-bold text-lg">
                {isEs ? '¡Registro enviado exitosamente!' : 'Registration sent successfully!'}
              </p>
              <p className="font-open-sans text-sm mt-2">
                {isEs
                  ? 'Hemos recibido tu solicitud y el Acuerdo de Membresía se está descargando. Nos pondremos en contacto pronto.'
                  : "We've received your application and the Membership Agreement is downloading. We'll contact you soon."}
              </p>
            </div>
          ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
              {/* Type of membership */}
              <div>
                <label className="block font-montserrat font-bold text-azul-marino mb-2">
                  {isEs ? 'Tipo de membresía' : 'Type of membership'} <span className="text-naranja-icc">*</span>
                </label>
                <select
                  name="membershipType"
                  value={formData.membershipType}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded focus:outline-none focus:border-naranja-icc transition-colors"
                >
                  <option value="">{isEs ? 'Selecciona una opción' : 'Select an option'}</option>
                  <option value="above-50m">
                    {isEs
                      ? 'Empresas con facturación superior a 50 millones € — Cuota 1.200 €'
                      : 'Companies with turnover above €50 million — Fee €1,200'}
                  </option>
                  <option value="below-50m">
                    {isEs
                      ? 'Empresas con facturación inferior a 50 millones € — Cuota 900 €'
                      : 'Companies with turnover below €50 million — Fee €900'}
                  </option>
                  <option value="individual">
                    {isEs
                      ? 'Particulares e instituciones — Cuota 600 €'
                      : 'Individuals and institutions — Fee €600'}
                  </option>
                </select>
              </div>

              {/* Grid fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Field label={isEs ? 'Empresa' : 'Company'} name="company" value={formData.company} onChange={handleChange} required />
                <Field label={isEs ? 'Nombre y apellidos' : 'Name and surname'} name="name" value={formData.name} onChange={handleChange} required />
                <Field label={isEs ? 'Cargo' : 'Role'} name="role" value={formData.role} onChange={handleChange} required />
                <Field label={isEs ? 'Teléfono de contacto' : 'Telephone contact'} name="phone" value={formData.phone} onChange={handleChange} required />
                <Field label={isEs ? 'Correo electrónico' : 'Email'} name="email" type="email" value={formData.email} onChange={handleChange} required />
                <Field label={isEs ? 'Ciudad' : 'City'} name="city" value={formData.city} onChange={handleChange} required />
                <Field label={isEs ? 'Código postal' : 'Zip Code'} name="zip" value={formData.zip} onChange={handleChange} required />
                <Field label={isEs ? 'Teléfono de la empresa' : 'Company Phone Number'} name="companyPhone" value={formData.companyPhone} onChange={handleChange} />
              </div>

              {/* Full width: Address */}
              <Field label={isEs ? 'Dirección' : 'Address'} name="address" value={formData.address} onChange={handleChange} required />

              {/* Website */}
              <Field label={isEs ? 'Sitio web' : 'Website'} name="website" type="url" value={formData.website} onChange={handleChange} />

              {/* Company description */}
              <div>
                <label className="block font-montserrat font-bold text-azul-marino mb-2">
                  {isEs ? 'Descripción de la empresa' : 'Company description'} <span className="text-naranja-icc">*</span>
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={4}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded focus:outline-none focus:border-naranja-icc transition-colors resize-none"
                />
              </div>

              {/* Sector */}
              <Field label={isEs ? 'Sector' : 'Sector'} name="sector" value={formData.sector} onChange={handleChange} required />

              {/* How did you find out */}
              <div>
                <label className="block font-montserrat font-bold text-azul-marino mb-2">
                  {isEs ? '¿Cómo conociste la Cámara?' : 'How did you find out about the Chamber?'}
                </label>
                <textarea
                  name="howFound"
                  value={formData.howFound}
                  onChange={handleChange}
                  rows={2}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded focus:outline-none focus:border-naranja-icc transition-colors resize-none"
                />
              </div>

              {/* Interests */}
              <div>
                <label className="block font-montserrat font-bold text-azul-marino mb-2">
                  {isEs
                    ? '¿Qué actividad y/o servicio te interesa más?'
                    : 'Which activity and/or service interests you the most?'}
                </label>
                <textarea
                  name="interests"
                  value={formData.interests}
                  onChange={handleChange}
                  rows={2}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded focus:outline-none focus:border-naranja-icc transition-colors resize-none"
                />
              </div>

              {/* Bylaws checkbox */}
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="acceptBylaws"
                  name="acceptBylaws"
                  checked={formData.acceptBylaws}
                  onChange={handleChange}
                  required
                  className="mt-1 flex-shrink-0"
                />
                <label htmlFor="acceptBylaws" className="font-open-sans text-sm text-gray-600 leading-relaxed">
                  {isEs
                    ? 'He leído y acepto los Estatutos de la Cámara y entiendo que la membresía se renueva automáticamente al final de cada año natural. Si deseo darme de baja, lo notificaré por escrito a la atención del Director General antes de finales de diciembre de cualquier año, o seré responsable de la cuota del año siguiente.'
                    : "I have read and accept the Chamber of Association's Bylaws and understand that membership is automatically renewed at the end of each calendar year. If I wish to resign, I will notify the Chamber in writing, in the care of the General Director, before the end of December of any given year, or I will be responsible for the subscription for the following year."}
                </label>
              </div>

              {/* Error message */}
              {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded text-center">
                  <p className="font-montserrat font-bold text-sm">
                    {isEs ? 'Error al enviar el registro' : 'Failed to send registration'}
                  </p>
                  <p className="font-open-sans text-xs mt-1">
                    {isEs ? 'Por favor, inténtalo de nuevo.' : 'Please try again.'}
                  </p>
                </div>
              )}

              {/* Submit */}
              <div className="text-center pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="px-12 py-3 bg-naranja-icc text-white font-montserrat font-bold rounded hover:bg-opacity-90 transition-all text-lg"
                >
                  {loading
                    ? (isEs ? 'Enviando...' : 'Sending...')
                    : (isEs ? 'Registrar Miembro' : 'Register Member')}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  )
}

function Field({
  label,
  name,
  value,
  onChange,
  type = 'text',
  required = false,
}: {
  label: string
  name: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  type?: string
  required?: boolean
}) {
  return (
    <div>
      <label className="block font-montserrat font-bold text-azul-marino mb-2">
        {label} {required && <span className="text-naranja-icc">*</span>}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full px-4 py-3 border-2 border-gray-300 rounded focus:outline-none focus:border-naranja-icc transition-colors"
      />
    </div>
  )
}