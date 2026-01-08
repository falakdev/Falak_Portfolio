import nodemailer from 'nodemailer'
import { NextResponse } from 'next/server'

type Body = {
  name?: string
  email?: string
  subject?: string
  message?: string
}

async function createTransporter() {
  if (process.env.SMTP_HOST && process.env.SMTP_USER) {
    const port = Number(process.env.SMTP_PORT || 587)
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: port === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })
  }

  // Fallback to Ethereal test account
  const testAccount = await nodemailer.createTestAccount()
  return nodemailer.createTransport({
    host: testAccount.smtp.host,
    port: testAccount.smtp.port,
    secure: testAccount.smtp.secure,
    auth: {
      user: testAccount.user,
      pass: testAccount.pass,
    },
  })
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Body
    const { name = 'Anonymous', email = '', subject = 'Portfolio Contact', message = '' } = body

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 })
    }

    const transporter = await createTransporter()

    const to = process.env.EMAIL_TO || process.env.SMTP_USER || 'no-reply@example.com'

    const info = await transporter.sendMail({
      from: `${name} <${email || 'no-reply@example.com'}>`,
      to,
      subject,
      text: `${message}\n\nFrom: ${name} <${email}>`,
    })

    // If using Ethereal, provide preview URL
    const previewUrl = (nodemailer as any).getTestMessageUrl
      ? (nodemailer as any).getTestMessageUrl(info)
      : null

    return NextResponse.json({ ok: true, previewUrl })
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || 'Server error' }, { status: 500 })
  }
}
