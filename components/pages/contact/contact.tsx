'use client'

import { useLanguage } from '@/context/LanguageContext'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { EMPTY_STRING } from '@/lib/constants'
import { getContactPage } from '@/lib/sanity'

interface ContactData {
  heroImageUrl?: string
  heroTitle?: string
  heroTitleEs?: string
  subTitle?: string
  subTitleEs?: string
  address?: string
  addressEs?: string
  phone1?: string
  phone2?: string
  email?: string
  officeHoursDays?: string
  officeHoursDaysEs?: string
  officeHoursTime?: string
  mapEmbedUrl?: string
}

export function ContactPage() {
  const { language } = useLanguage()
  const [formData, setFormData] = useState({
    name: EMPTY_STRING,
    email: EMPTY_STRING,
    phone: EMPTY_STRING,
    subject: EMPTY_STRING,
    message: EMPTY_STRING,
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)
  const isEs = language === 'es'
  const [data, setData] = useState<ContactData | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(false)
    
    setSubmitted(true)
    
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const data = await res.json()

      if (data.success) {
        setSubmitted(true)
        // reload after 3seconds
        setTimeout(() => {
          setFormData({ name: EMPTY_STRING, email: EMPTY_STRING, phone: EMPTY_STRING, subject: EMPTY_STRING, message: EMPTY_STRING })
          setSubmitted(false)
        }, 3000)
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
    getContactPage().then(setData).catch(console.error)
  }, [])

  const heroTitle = isEs && data?.heroTitleEs ? data.heroTitleEs : data?.heroTitle
  const subTitle = isEs && data?.subTitleEs ? data.subTitleEs : data?.subTitle
  const address = isEs && data?.addressEs ? data.addressEs : data?.address
  const officeHoursDays = isEs && data?.officeHoursDaysEs ? data.officeHoursDaysEs : data?.officeHoursDays

  if(!data) return null

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[42vh] sm:h-[49vh] md:h-[56vh] lg:h-[70vh] overflow-hidden">
        <div className="absolute inset-0 transition-opacity duration-1000 bg-azul-marino opacity-100 w-full">
          <Image
            src={data.heroImageUrl ?? EMPTY_STRING}
            alt="contactHero"
            fill
            className="object-cover"
            priority={true}
          />
          <div className="absolute inset-0 bg-opacity-50" />
        </div>
        <div className="relative h-full flex flex-col items-center justify-center text-center px-6 md:px-12 z-10">
          <h1 className="font-montserrat font-bold text-4xl md:text-6xl lg:text-7xl text-white mb-4 max-w-4xl leading-tight">
            {heroTitle ?? EMPTY_STRING}
          </h1>
          <p className="font-open-sans text-lg md:text-xl text-gray-200 max-w-2xl">
            {subTitle ?? EMPTY_STRING}
          </p>
        </div>
      </section>

      {/* Contact Info + Form */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Contact Information */}
            <div>
              <h2 className="font-montserrat font-bold text-4xl text-azul-marino mb-8">
                {language === 'es' ? 'Información de Contacto' : 'Contact Information'}
              </h2>

              <div className="space-y-8">
                
                {/* Address */}
                <div className="flex gap-4">
                  <div>
                    <h3 className="font-montserrat font-bold text-lg text-azul-marino mb-2">
                      {language === 'es' ? 'Dirección' : 'Address'}
                    </h3>
                    <p className="font-open-sans text-gray-700">
                      {address ?? EMPTY_STRING}
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex gap-4">
                  <div>
                    <h3 className="font-montserrat font-bold text-lg text-azul-marino mb-2">
                      {language === 'es' ? 'Teléfono' : 'Phone'}
                    </h3>
                    <p className="font-open-sans text-gray-700">{data.phone1 ?? EMPTY_STRING}</p>
                    <p className="font-open-sans text-gray-700">{data.phone2 ?? EMPTY_STRING}</p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-4">
                  <div>
                    <h3 className="font-montserrat font-bold text-lg text-azul-marino mb-2">
                      {language === 'es' ? 'Correo Electrónico' : 'Email'}
                    </h3>
                    <p className="font-open-sans text-gray-700">{data.email ?? EMPTY_STRING}</p>
                  </div>
                </div>

                {/* Office Hours */}
                <div className="flex gap-4">
                  <div>
                    <h3 className="font-montserrat font-bold text-lg text-azul-marino mb-2">
                      {language === 'es' ? 'Horario de Oficina' : 'Office Hours'}
                    </h3>
                    <p className="font-open-sans text-gray-700">
                      {officeHoursDays}
                    </p>
                    <p className="font-open-sans text-gray-700">{data.officeHoursTime ?? EMPTY_STRING}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-gris-neutro rounded-lg p-8 md:p-12">
              <h2 className="font-montserrat font-bold text-4xl text-azul-marino mb-8">
                {language === 'es' ? 'Envíanos un Mensaje' : 'Send us a Message'}
              </h2>

              {submitted ? (
              /* Success message */
                <div className="bg-green-100 border border-green-400 text-green-700 px-6 py-5 rounded text-center">
                  <p className="font-montserrat font-bold text-lg">
                    {language === 'es' ? '¡Mensaje enviado exitosamente!' : 'Message sent successfully!'}
                  </p>
                  <p className="font-open-sans text-sm mt-2">
                    {language === 'es'
                      ? 'Hemos enviado una confirmación a tu correo. Nos pondremos en contacto pronto.'
                      : "We've sent a confirmation to your email. We'll get back to you soon."}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  {/* Name */}
                  <div>
                    <label className="font-montserrat font-bold text-azul-marino block mb-2">
                      {language === 'es' ? 'Nombre' : 'Full Name'}
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded focus:outline-none focus:border-naranja-icc transition-colors"
                      placeholder={language === 'es' ? 'Tu nombre' : 'Your name'}
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="font-montserrat font-bold text-azul-marino block mb-2">
                      {language === 'es' ? 'Correo Electrónico' : 'Email'}
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded focus:outline-none focus:border-naranja-icc transition-colors"
                      placeholder={language === 'es' ? 'tu@email.com' : 'your@email.com'}
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="font-montserrat font-bold text-azul-marino block mb-2">
                      {language === 'es' ? 'Teléfono' : 'Phone'}
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded focus:outline-none focus:border-naranja-icc transition-colors"
                      placeholder={language === 'es' ? '+34 XXX XXX XXX' : '+34 XXX XXX XXX'}
                    />
                  </div>

                  {/* Subject */}
                  <div>
                    <label className="font-montserrat font-bold text-azul-marino block mb-2">
                      {language === 'es' ? 'Asunto' : 'Subject'}
                    </label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded focus:outline-none focus:border-naranja-icc transition-colors"
                    >
                      <option value="">
                        {language === 'es' ? 'Selecciona un asunto' : 'Select a subject'}
                      </option>
                      <option value="general">
                        {language === 'es' ? 'Consulta General' : 'General Inquiry'}
                      </option>
                      <option value="membership">
                        {language === 'es' ? 'Membresía' : 'Membership'}
                      </option>
                      <option value="events">
                        {language === 'es' ? 'Eventos' : 'Events'}
                      </option>
                      <option value="partnership">
                        {language === 'es' ? 'Asociación' : 'Partnership'}
                      </option>
                      <option value="other">
                        {language === 'es' ? 'Otro' : 'Other'}
                      </option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="font-montserrat font-bold text-azul-marino block mb-2">
                      {language === 'es' ? 'Mensaje' : 'Message'}
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded focus:outline-none focus:border-naranja-icc transition-colors resize-none"
                      placeholder={language === 'es' ? 'Tu mensaje aquí...' : 'Your message here...'}
                    />
                  </div>

                   {/* Error message */}
                  {error && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded text-center">
                      <p className="font-montserrat font-bold text-sm">
                        {language === 'es' ? 'Error al enviar el mensaje' : 'Failed to send message'}
                      </p>
                      <p className="font-open-sans text-xs mt-1">
                        {language === 'es'
                          ? 'Por favor, inténtalo de nuevo o escríbenos directamente.'
                          : 'Please try again or email us directly.'}
                      </p>
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full px-8 py-3 bg-naranja-icc text-white font-montserrat font-bold rounded hover:bg-opacity-90 transition-all text-lg"
                  >
                    {loading
                    ? (language === 'es' ? 'Enviando...' : 'Sending...')
                    : (language === 'es' ? 'Enviar Mensaje' : 'Send Message')}
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* Map Section (Optional) */}
      <section className="py-16 md:py-24 bg-gris-neutro">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <h2 className="font-montserrat font-bold text-4xl text-azul-marino mb-12 text-center">
            {language === 'es' ? 'Ubicación' : 'Location'}
          </h2>
          
          <div className="w-full h-96 rounded-lg overflow-hidden shadow-lg">
            <iframe 
              src={data.mapEmbedUrl ?? "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3035.3883149880153!2d-3.677010425558124!3d40.46667355260062!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd42293afa947e43%3A0x49d2a181f4aa4faf!2sAv.%20de%20P%C3%ADo%20XII%2C%2030%2C%20Chamart%C3%ADn%2C%2028016%20Madrid!5e0!3m2!1sen!2ses!4v1782724508571!5m2!1sen!2ses"}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

    </div>
  )
}