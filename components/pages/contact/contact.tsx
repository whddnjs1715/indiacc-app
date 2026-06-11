'use client'

import { useLanguage } from '@/context/LanguageContext'
import Image from 'next/image'
import { useState } from 'react'

export function ContactPage() {
  const { language } = useLanguage()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // 여기서 API 호출 또는 이메일 전송
    console.log('Form submitted:', formData)
    setSubmitted(true)
    
    // 3초 후 폼 초기화
    setTimeout(() => {
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
      setSubmitted(false)
    }, 3000)
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[42vh] sm:h-[49vh] md:h-[56vh] lg:h-[70vh] overflow-hidden -mt-32">
        <div className="absolute inset-0 transition-opacity duration-1000 bg-azul-marino opacity-100 w-full">
          <Image
            src="https://www.amchamspain.com/data/webp/advocacy-ret2923-b694dd717820137c2b068053b8e450f3.webp"
            alt="contactHero"
            fill
            className="object-cover"
            priority={true}
          />
          <div className="absolute inset-0 bg-opacity-50" />
        </div>
        <div className="relative h-full flex flex-col items-center justify-center text-center px-6 md:px-12 z-10">
          <h1 className="font-montserrat font-bold text-4xl md:text-6xl lg:text-7xl text-white mb-4 max-w-4xl leading-tight">
            {language === 'es' ? 'Contacto' : 'Contact Us'}
          </h1>
          <p className="font-open-sans text-lg md:text-xl text-gray-200 max-w-2xl">
            {language === 'es'
              ? 'Nos gustaría saber de ti. Ponte en contacto con nosotros hoy'
              : 'We\'d love to hear from you. Get in touch with us today'}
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
                  <div className="w-12 h-12 bg-naranja-icc rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-xl">📍</span>
                  </div>
                  <div>
                    <h3 className="font-montserrat font-bold text-lg text-azul-marino mb-2">
                      {language === 'es' ? 'Dirección' : 'Address'}
                    </h3>
                    <p className="font-open-sans text-gray-700">
                      {language === 'es'
                        ? 'Calle de la Cámara 123, Madrid 28001, España'
                        : '123 Chamber Street, Madrid 28001, Spain'}
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-verde-icc rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-xl">📞</span>
                  </div>
                  <div>
                    <h3 className="font-montserrat font-bold text-lg text-azul-marino mb-2">
                      {language === 'es' ? 'Teléfono' : 'Phone'}
                    </h3>
                    <p className="font-open-sans text-gray-700">+34 91 123 4567</p>
                    <p className="font-open-sans text-gray-700">+34 91 765 4321</p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-azul-marino rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-xl">✉️</span>
                  </div>
                  <div>
                    <h3 className="font-montserrat font-bold text-lg text-azul-marino mb-2">
                      {language === 'es' ? 'Correo Electrónico' : 'Email'}
                    </h3>
                    <p className="font-open-sans text-gray-700">info@indospaincc.org</p>
                    <p className="font-open-sans text-gray-700">events@indospaincc.org</p>
                  </div>
                </div>

                {/* Office Hours */}
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-naranja-icc rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-xl">🕐</span>
                  </div>
                  <div>
                    <h3 className="font-montserrat font-bold text-lg text-azul-marino mb-2">
                      {language === 'es' ? 'Horario de Oficina' : 'Office Hours'}
                    </h3>
                    <p className="font-open-sans text-gray-700">
                      {language === 'es' ? 'Lunes - Viernes' : 'Monday - Friday'}
                    </p>
                    <p className="font-open-sans text-gray-700">9:00 AM - 6:00 PM</p>
                  </div>
                </div>

                {/* Social Links */}
                <div>
                  <h3 className="font-montserrat font-bold text-lg text-azul-marino mb-4">
                    {language === 'es' ? 'Síguenos' : 'Follow Us'}
                  </h3>
                  <div className="flex gap-4">
                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-naranja-icc rounded-full flex items-center justify-center text-white hover:bg-opacity-90 transition-all"
                    >
                      📷
                    </a>
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-azul-marino rounded-full flex items-center justify-center text-white hover:bg-opacity-90 transition-all"
                    >
                      in
                    </a>
                    <a
                      href="https://facebook.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-verde-icc rounded-full flex items-center justify-center text-white hover:bg-opacity-90 transition-all"
                    >
                      f
                    </a>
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
                <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded text-center">
                  <p className="font-montserrat font-bold">
                    {language === 'es' ? '¡Mensaje enviado exitosamente!' : 'Message sent successfully!'}
                  </p>
                  <p className="font-open-sans text-sm mt-2">
                    {language === 'es'
                      ? 'Nos pondremos en contacto pronto.'
                      : 'We\'ll get back to you soon.'}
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

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full px-8 py-3 bg-naranja-icc text-white font-montserrat font-bold rounded hover:bg-opacity-90 transition-all text-lg"
                  >
                    {language === 'es' ? 'Enviar Mensaje' : 'Send Message'}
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
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3120.8248937433623!2d-3.7037902!3d40.4168!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDI1JzAxLjEiTiAzwrc0MicxMC4yIlc!5e0!3m2!1sen!2ses!4v1234567890"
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

      {/* FAQ Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <h2 className="font-montserrat font-bold text-4xl text-azul-marino mb-12 text-center">
            {language === 'es' ? 'Preguntas Frecuentes' : 'Frequently Asked Questions'}
          </h2>

          <div className="space-y-6">
            
            {/* FAQ Item 1 */}
            <div className="bg-gris-neutro rounded-lg p-6">
              <h3 className="font-montserrat font-bold text-lg text-azul-marino mb-2">
                {language === 'es'
                  ? '¿Cómo puedo convertirme en miembro?'
                  : 'How can I become a member?'}
              </h3>
              <p className="font-open-sans text-gray-700">
                {language === 'es'
                  ? 'Puedes solicitar membresía completando nuestro formulario en línea o contactándonos directamente. Nuestro equipo te guiará a través del proceso.'
                  : 'You can apply for membership by completing our online form or contacting us directly. Our team will guide you through the process.'}
              </p>
            </div>

            {/* FAQ Item 2 */}
            <div className="bg-gris-neutro rounded-lg p-6">
              <h3 className="font-montserrat font-bold text-lg text-azul-marino mb-2">
                {language === 'es'
                  ? '¿Cuál es el costo de la membresía?'
                  : 'What is the membership cost?'}
              </h3>
              <p className="font-open-sans text-gray-700">
                {language === 'es'
                  ? 'Las cuotas de membresía varían según el tipo de miembro. Contáctanos para obtener detalles específicos sobre precios.'
                  : 'Membership fees vary depending on membership type. Contact us for specific pricing details.'}
              </p>
            </div>

            {/* FAQ Item 3 */}
            <div className="bg-gris-neutro rounded-lg p-6">
              <h3 className="font-montserrat font-bold text-lg text-azul-marino mb-2">
                {language === 'es'
                  ? '¿Con qué frecuencia se organizan eventos?'
                  : 'How often are events organized?'}
              </h3>
              <p className="font-open-sans text-gray-700">
                {language === 'es'
                  ? 'Organizamos eventos regularmente, incluyendo conferencias, networking y seminarios. Consulta nuestro calendario de eventos para más información.'
                  : 'We organize events regularly, including conferences, networking, and seminars. Check our events calendar for more information.'}
              </p>
            </div>

          </div>
        </div>
      </section>
    </div>
  )
}