import nodemailer from 'nodemailer'
import dotenv from 'dotenv'
dotenv.config()

const isConfigured = process.env.EMAIL_USER && process.env.EMAIL_PASS

let transporter
if (isConfigured) {
  transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
  })
}

export default async function sendEmail({ to, subject, text, html }) {
  if (!isConfigured) {
    console.log('EMAIL (dev fallback) ->', { to, subject, text, html })
    return
  }
  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to,
    subject,
    text,
    html,
  })
}
