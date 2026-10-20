import { Resend } from 'resend'
import { NextResponse } from 'next/server'

const CHAMBER_EMAIL = process.env.RESEND_SEND_EMAIL
const FROM_EMAIL = 'ICC in Spain <onboarding@resend.dev>'
const MAX_ATTENDEES = 4

interface EventRegistrationData {
  eventTitle: string
  eventDate: string
  name: string
  company: string
  role: string
  email: string
  phone: string
  attendees: number
  message: string
}

const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

export async function POST(request: Request) {
  try {
    const apiKey = process.env.RESEND_API_KEY
    if (!apiKey || !CHAMBER_EMAIL) {
      console.error('Missing RESEND_API_KEY or RESEND_SEND_EMAIL')
      return NextResponse.json(
        { success: false, error: 'Server configuration error' },
        { status: 500 }
      )
    }

    const resend = new Resend(apiKey)
    const data: EventRegistrationData = await request.json()

    // Required field validation
    if (!data.name || !data.company || !data.role || !data.email || !data.phone) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Headcount validation (Even if bypassed in the browser, it is blocked again on the server.)
    const attendees = Number(data.attendees)
    if (!Number.isInteger(attendees) || attendees < 1 || attendees > MAX_ATTENDEES) {
      return NextResponse.json(
        { success: false, error: `Attendees must be between 1 and ${MAX_ATTENDEES}` },
        { status: 400 }
      )
    }

    const eventTitle = escapeHtml(data.eventTitle)
    const eventDate = new Date(data.eventDate).toLocaleDateString('en-GB', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })
    const name = escapeHtml(data.name)
    const company = escapeHtml(data.company)
    const role = escapeHtml(data.role)
    const email = escapeHtml(data.email)
    const phone = escapeHtml(data.phone)
    const message = escapeHtml(data.message || '')

    const result1 = await resend.emails.send({
      from: FROM_EMAIL,
      to: CHAMBER_EMAIL,
      replyTo: data.email,
      subject: `[Event Registration] ${data.eventTitle} - ${data.name} (${attendees})`,
      html: `
        <h2>New event registration</h2>
        <p><strong>Event:</strong> ${eventTitle}<br/>
           <strong>Date:</strong> ${eventDate}</p>
        <table cellpadding="6" style="border-collapse: collapse;">
          <tr><td><strong>Name</strong></td><td>${name}</td></tr>
          <tr><td><strong>Company</strong></td><td>${company}</td></tr>
          <tr><td><strong>Role</strong></td><td>${role}</td></tr>
          <tr><td><strong>Email</strong></td><td>${email}</td></tr>
          <tr><td><strong>Phone</strong></td><td>${phone}</td></tr>
          <tr><td><strong>Number of attendees</strong></td><td>${attendees}</td></tr>
        </table>
        <h3>Message</h3>
        <p style="white-space: pre-line;">${message || '-'}</p>
      `,
    })

    if (result1.error) {
      console.error('Chamber email failed:', result1.error)
      return NextResponse.json(
        { success: false, error: result1.error.message },
        { status: 500 }
      )
    }

    const result2 = await resend.emails.send({
      from: FROM_EMAIL,
      to: data.email,
      subject: `We received your registration - ${data.eventTitle}`,
      html: `
        <h2>Thank you for registering, ${name}!</h2>
        <p>We have received your registration for <strong>${eventTitle}</strong>
           on ${eventDate}.</p>
        <p>Number of attendees: <strong>${attendees}</strong></p>
        <p>We will contact you shortly to confirm your place.</p>
        <br />
        <p>Best regards,<br/>Indian Chamber of Commerce in Spain</p>
      `,
    })

    if (result2.error) {
      console.warn('Confirmation email failed (non-critical):', result2.error.message)
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Event registration error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to send email' },
      { status: 500 }
    )
  }
}