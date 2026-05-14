import 'server-only'
import nodemailer from 'nodemailer'
import { cookies } from 'next/headers'

function getTransporter() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  })
}

export async function sendVerificationCode(email: string) {
  const code = String(Math.floor(100000 + Math.random() * 900000))

  const cookieStore = await cookies()
  cookieStore.set('email_code', JSON.stringify({ code, email }), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 300,
    sameSite: 'lax',
    path: '/',
  })

  try {
    const transporter = getTransporter()
    await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to: email,
      subject: 'Login Verification Code',
      text: `Your verification code is: ${code}\n\nThis code will expire in 5 minutes.`,
      html: `<p>Your verification code is: <strong>${code}</strong></p><p>This code will expire in 5 minutes.</p>`,
    })
  } catch {
    // Fallback for development: log the code to console
    console.log(`[DEV] Verification code for ${email}: ${code}`)
  }
}

export async function verifyEmailCode(input: string, email: string): Promise<boolean> {
  const cookieStore = await cookies()
  const stored = cookieStore.get('email_code')?.value
  if (!stored) return false

  try {
    const { code, email: storedEmail } = JSON.parse(stored)
    if (input.trim() !== code || email !== storedEmail) return false

    cookieStore.delete('email_code')
    return true
  } catch {
    return false
  }
}
