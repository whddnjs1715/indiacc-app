'use client'

import { useLanguage } from '@/context/LanguageContext'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { EMPTY_STRING } from '@/lib/constants'

interface AgendaItem {
  time?: string
  title?: string
  speaker?: string
  description?: string
}

interface EventDetailProps {
  event: {
    title: string
    titleEs?: string
    date: string
    startTime?: string
    endTime?: string
    type?: string
    typeEs?: string
    location?: string
    description?: string
    descriptionEs?: string
    imageUrl?: string
    signupUrl?: string
    agenda?: AgendaItem[]
  }
}

const MAX_ATTENDEES = 4

const INPUT_CLASS =
  'w-full px-4 py-3 border-2 border-gray-300 rounded bg-white focus:outline-none focus:border-naranja-icc transition-colors'
const LABEL_CLASS = 'block font-montserrat font-bold text-azul-marino mb-2 text-sm'

function Countdown({ target }: { target: string }) {
  const { language } = useLanguage()
  const [left, setLeft] = useState<{ d: number; h: number; m: number; s: number } | null>(null)

  useEffect(() => {
    const tick = () => {
      const diff = new Date(target).getTime() - Date.now()
      if (diff <= 0) {
        setLeft(null)
        return
      }
      setLeft({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff / 3600000) % 24),
        m: Math.floor((diff / 60000) % 60),
        s: Math.floor((diff / 1000) % 60),
      })
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [target])

  if (!left) return null

  const labels = language === 'es'
    ? { d: 'Días', h: 'Horas', m: 'Min', s: 'Seg' }
    : { d: 'Days', h: 'Hours', m: 'Min', s: 'Sec' }

  const units = [
    { v: left.d, l: labels.d },
    { v: left.h, l: labels.h },
    { v: left.m, l: labels.m },
    { v: left.s, l: labels.s },
  ]

  return (
    <div className="flex gap-4">
      {units.map((u, i) => (
        <div key={i} className="text-center">
          <div className="font-montserrat font-bold text-3xl md:text-4xl text-azul-marino">
            {u.v}
          </div>
          <div className="font-open-sans text-xs uppercase text-gray-500">{u.l}</div>
        </div>
      ))}
    </div>
  )
}

function EventRegistrationForm({
  eventTitle,
  eventDate,
}: {
  eventTitle: string
  eventDate: string
}) {
  const { language } = useLanguage()
  const isEs = language === 'es'

  const [formData, setFormData] = useState({
    name: EMPTY_STRING,
    company: EMPTY_STRING,
    role: EMPTY_STRING,
    email: EMPTY_STRING,
    phone: EMPTY_STRING,
    attendees: '1',
    message: EMPTY_STRING,
  })
  const [loading, setLoading] = useState<boolean>(false)
  const [submitted, setSubmitted] = useState<boolean>(false)
  const [error, setError] = useState<boolean>(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(false)

    try {
      const res = await fetch('/api/event-registration', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          attendees: Number(formData.attendees),
          eventTitle,
          eventDate,
        }),
      })

      const data = await res.json()

      if (data.success) {
        setSubmitted(true)
      } else {
        setError(true)
      }
    } catch {
      setError(true)
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <div className="mt-6 bg-green-100 border border-green-400 text-green-700 px-6 py-5 rounded text-center">
        <p className="font-montserrat font-bold text-lg">
          {isEs ? '¡Registro enviado exitosamente!' : 'Registration sent successfully!'}
        </p>
        <p className="font-open-sans text-sm mt-2">
          {isEs
            ? 'Hemos enviado una confirmación a tu correo. Nos pondremos en contacto pronto.'
            : "We've sent a confirmation to your email. We'll contact you soon."}
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 pt-6 border-t border-gray-300 space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className={LABEL_CLASS}>
            {isEs ? 'Nombre' : 'Name'} <span className="text-naranja-icc">*</span>
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <label className={LABEL_CLASS}>
            {isEs ? 'Nombre de la empresa' : 'Company name'}{' '}
            <span className="text-naranja-icc">*</span>
          </label>
          <input
            type="text"
            name="company"
            value={formData.company}
            onChange={handleChange}
            required
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <label className={LABEL_CLASS}>
            {isEs ? 'Cargo en la empresa' : 'Role in the company'}{' '}
            <span className="text-naranja-icc">*</span>
          </label>
          <input
            type="text"
            name="role"
            value={formData.role}
            onChange={handleChange}
            required
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <label className={LABEL_CLASS}>
            {isEs ? 'Correo electrónico' : 'Email'} <span className="text-naranja-icc">*</span>
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <label className={LABEL_CLASS}>
            {isEs ? 'Teléfono' : 'Phone number'} <span className="text-naranja-icc">*</span>
          </label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <label className={LABEL_CLASS}>
            {isEs
              ? `Número de asistentes (máx. ${MAX_ATTENDEES} por registro)`
              : `Number of attendees (max. ${MAX_ATTENDEES} per registration)`}{' '}
            <span className="text-naranja-icc">*</span>
          </label>
          <select
            name="attendees"
            value={formData.attendees}
            onChange={handleChange}
            required
            className={INPUT_CLASS}
          >
            {Array.from({ length: MAX_ATTENDEES }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className={LABEL_CLASS}>{isEs ? 'Mensaje' : 'Message'}</label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={4}
          className={`${INPUT_CLASS} resize-none`}
        />
      </div>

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

      <button
        type="submit"
        disabled={loading}
        className="w-full md:w-auto px-10 py-3 bg-naranja-icc text-white font-montserrat font-bold rounded hover:bg-opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading
          ? isEs
            ? 'Enviando...'
            : 'Sending...'
          : isEs
            ? 'Enviar registro'
            : 'Send registration'}
      </button>
    </form>
  )
}

export function EventDetail({ event }: EventDetailProps) {
  const { language } = useLanguage()
  const isEs = language === 'es'
  const [showForm, setShowForm] = useState(false)
  const title = isEs && event.titleEs ? event.titleEs : event.title
  const description = isEs && event.descriptionEs ? event.descriptionEs : event.description
  const type = isEs && event.typeEs ? event.typeEs : event.type

  const formattedDate = new Date(event.date).toLocaleDateString(isEs ? 'es-ES' : 'en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  const timeRange = event.startTime
    ? `${event.startTime}${event.endTime ? ` – ${event.endTime}` : EMPTY_STRING}`
    : null

  const isUpcoming = new Date(event.date).getTime() > Date.now()

  return (
    <div>
      {/* Feature Image */}
      {event.imageUrl && (
        <div className="relative w-full h-64 md:h-96 lg:h-[28rem]">
          <Image src={event.imageUrl} alt={title} fill className="object-cover" priority />
        </div>
      )}

      <div className="max-w-4xl mx-auto px-6 md:px-12 py-12">
        {/* Back link */}
        <Link
          href="/events"
          className="text-naranja-icc font-montserrat font-bold hover:text-azul-marino transition-colors inline-flex items-center gap-2 mb-8"
        >
          ← {isEs ? 'Volver a eventos' : 'Back to events'}
        </Link>

        {/* Date / Time / Location bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-y border-gris-neutro py-6 mb-8">
          <div>
            <span className="font-montserrat font-bold text-xs uppercase text-naranja-icc">
              {isEs ? 'Fecha' : 'Date'}
            </span>
            <p className="font-open-sans text-azul-marino mt-1 capitalize">{formattedDate}</p>
          </div>
          {timeRange && (
            <div>
              <span className="font-montserrat font-bold text-xs uppercase text-naranja-icc">
                {isEs ? 'Hora' : 'Time'}
              </span>
              <p className="font-open-sans text-azul-marino mt-1">{timeRange}</p>
            </div>
          )}
          {event.location && (
            <div>
              <span className="font-montserrat font-bold text-xs uppercase text-naranja-icc">
                {isEs ? 'Ubicación' : 'Location'}
              </span>
              <p className="font-open-sans text-azul-marino mt-1">{event.location}</p>
            </div>
          )}
        </div>

        {/* Type */}
        {type && (
          <p className="font-open-sans text-sm text-gray-500 mb-2">
            <span className="text-naranja-icc font-bold">{type}</span>
          </p>
        )}

        {/* Title */}
        <h1 className="font-montserrat font-bold text-3xl md:text-5xl text-azul-marino mb-8">
          {title}
        </h1>

        {/* Countdown + Reserve (only upcoming) */}
        {isUpcoming && (
          <div className="bg-gris-neutro rounded-lg p-6 mb-10">
            <div className="flex flex-col sm:flex-row sm:items-center gap-6">
              <Countdown target={event.date} />
              <button
                type="button"
                onClick={() => setShowForm((prev) => !prev)}
                aria-expanded={showForm}
                className="px-8 py-3 bg-naranja-icc text-white font-montserrat font-bold rounded hover:bg-opacity-90 transition-all whitespace-nowrap sm:ml-auto text-center"
              >
                {showForm
                  ? isEs
                    ? 'Cerrar formulario'
                    : 'Close form'
                  : isEs
                    ? 'Reservar mi plaza'
                    : 'Reserve my place'}
              </button>
            </div>
            {showForm && <EventRegistrationForm eventTitle={title} eventDate={event.date} />}
        </div>
        )}

        {/* Description */}
        {description && (
          <div className="font-open-sans text-gray-700 text-lg leading-relaxed mb-12">
            {description}
          </div>
        )}

        {/* Agenda */}
        {event.agenda && event.agenda.length > 0 && (
          <div>
            <h2 className="font-montserrat font-bold text-2xl md:text-3xl text-azul-marino mb-8">
              {isEs ? 'Programa del evento' : 'Event schedule'}
            </h2>
            <div className="space-y-6">
              {event.agenda.map((item, i) => (
                <div key={i} className="border-l-4 border-azul-marino pl-5">
                  {item.time && (
                    <span className="font-montserrat font-bold text-azul-marino block mb-1">
                      {item.time}
                    </span>
                  )}
                  {item.title && (
                    <span className="font-montserrat font-bold text-lg text-gray-800 block">
                      {item.title}
                    </span>
                  )}
                  {item.speaker && (
                    <span className="font-open-sans italic text-gray-500 block mt-1">
                      {item.speaker}
                    </span>
                  )}
                  {item.description && (
                    <p className="font-open-sans text-gray-600 mt-2">{item.description}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}