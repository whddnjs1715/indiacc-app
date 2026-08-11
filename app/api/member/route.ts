import { Resend } from 'resend'
import { NextResponse } from 'next/server'
import { EMPTY_STRING } from '@/lib/constants'

const resend = new Resend(process.env.RESEND_API_KEY)
const CHAMBER_EMAIL = process.env.RESEND_SEND_EMAIL ?? EMPTY_STRING
const FROM_EMAIL = 'ICC in Spain <onboarding@resend.dev>'

interface MemberFormData {
  membershipType: string
  company: string
  name: string
  role: string
  phone: string
  email: string
  city: string
  zip: string
  address: string
  companyPhone: string
  website: string
  description: string
  sector: string
  howFound: string
  interests: string
  acceptBylaws: boolean
}

const MEMBERSHIP_LABELS: Record<string, string> = {
  'above-50m': 'Companies with turnover above €50 million — Fee €1,200',
  'below-50m': 'Companies with turnover below €50 million — Fee €900',
  'individual': 'Individuals and institutions — Fee €600',
}

export async function POST(request: Request) {
  try {
    if (!CHAMBER_EMAIL) {
      console.error('RESEND_SEND_EMAIL is not set')
      return NextResponse.json(
        { success: false, error: 'Server configuration error' },
        { status: 500 }
      )
    }

    const data: MemberFormData = await request.json()

    if (!data.name || !data.email || !data.company || !data.membershipType) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const result1 = await resend.emails.send({
      from: FROM_EMAIL,
      to: CHAMBER_EMAIL,
      replyTo: data.email,
      subject: `[Member Registration] ${data.company} - ${data.name}`,
      html: `
        <h2>New member registration</h2>
        <table cellpadding="6" style="border-collapse: collapse;">
          <tr><td><strong>Membership Type</strong></td><td>${MEMBERSHIP_LABELS[data.membershipType] ?? data.membershipType}</td></tr>
          <tr><td><strong>Company</strong></td><td>${data.company}</td></tr>
          <tr><td><strong>Name</strong></td><td>${data.name}</td></tr>
          <tr><td><strong>Role</strong></td><td>${data.role || '-'}</td></tr>
          <tr><td><strong>Phone</strong></td><td>${data.phone || '-'}</td></tr>
          <tr><td><strong>Email</strong></td><td>${data.email}</td></tr>
          <tr><td><strong>City</strong></td><td>${data.city || '-'}</td></tr>
          <tr><td><strong>Zip Code</strong></td><td>${data.zip || '-'}</td></tr>
          <tr><td><strong>Address</strong></td><td>${data.address || '-'}</td></tr>
          <tr><td><strong>Company Phone</strong></td><td>${data.companyPhone || '-'}</td></tr>
          <tr><td><strong>Website</strong></td><td>${data.website || '-'}</td></tr>
          <tr><td><strong>Sector</strong></td><td>${data.sector || '-'}</td></tr>
          <tr><td><strong>Accepted Bylaws</strong></td><td>${data.acceptBylaws ? 'Yes' : 'No'}</td></tr>
        </table>
        <h3>Company description</h3>
        <p style="white-space: pre-line;">${data.description || '-'}</p>
        <h3>How did they find out about the Chamber</h3>
        <p style="white-space: pre-line;">${data.howFound || '-'}</p>
        <h3>Activities/services of interest</h3>
        <p style="white-space: pre-line;">${data.interests || '-'}</p>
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
      subject: 'We have received your membership registration - ICC in Spain',
      html: `
        <h2>Thank you for your registration, ${data.name}!</h2>
        <p>We have received your membership application for <strong>${data.company}</strong> and will contact you shortly.</p>
        <p>Please remember to download, sign and return the Membership Agreement.</p>
        <br />
        <p>Best regards,<br/>Indian Chamber of Commerce in Spain</p>
      `,
    })

    if (result2.error) {
      console.error('Confirmation email failed:', result2.error)
    //   return NextResponse.json(
    //     { success: false, error: result2.error.message },
    //     { status: 500 }
    //   )
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Member registration error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to send email' },
      { status: 500 }
    )
  }
}