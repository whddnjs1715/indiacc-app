import { Resend } from 'resend'
import { NextResponse } from 'next/server'
import { EMPTY_STRING } from '@/lib/constants'

const resend = new Resend(process.env.RESEND_API_KEY)

// Receive email
const CHAMBER_EMAIL = process.env.RESEND_SEND_EMAIL ?? EMPTY_STRING

// Send email
const FROM_EMAIL = 'ICC in Spain <onboarding@resend.dev>'

interface ContactFormData {
  name: string
  email: string
  phone: string
  subject: string
  message: string
}

export async function POST(request: Request) {
  try {
    const { name, email, phone, subject, message }: ContactFormData =
      await request.json()

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      )
    }

    await resend.emails.send({
      from: FROM_EMAIL,
      to: CHAMBER_EMAIL,
      replyTo: email, 
      subject: `[Contact Form] ${subject} - ${name}`,
      html: `
        <h2>New contact form submission</h2>
        <table cellpadding="6" style="border-collapse: collapse;">
          <tr><td><strong>Name</strong></td><td>${name}</td></tr>
          <tr><td><strong>Email</strong></td><td>${email}</td></tr>
          <tr><td><strong>Phone</strong></td><td>${phone || '-'}</td></tr>
          <tr><td><strong>Subject</strong></td><td>${subject}</td></tr>
        </table>
        <h3>Message</h3>
        <p style="white-space: pre-line;">${message}</p>
      `,
    })

    await resend.emails.send({
      from: FROM_EMAIL,
      to: email,
      subject: 'We have received your message - ICC in Spain',
      html: `
        <h2>Thank you for contacting us, ${name}!</h2>
        <p>We have received your message and will get back to you as soon as possible.</p>
        <hr />
        <p><strong>Your message:</strong></p>
        <p style="white-space: pre-line;">${message}</p>
        <br />
        <p>Best regards,<br/>Indian Chamber of Commerce in Spain</p>
      `,
    })

    await resend.emails.send({
      from: FROM_EMAIL,
      to: email,
      subject: 'We have received your message - ICC in Spain',
      html: `
        <h2>Thank you for contacting us, ${name}!</h2>
        <p>We have received your message and will get back to you as soon as possible.</p>
        <hr />
        <p><strong>Your message:</strong></p>
        <p style="white-space: pre-line;">${message}</p>
        <br />
        <p>Best regards,<br/>Indian Chamber of Commerce in Spain</p>
      `,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Contact email error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to send email' },
      { status: 500 }
    )
  }
}