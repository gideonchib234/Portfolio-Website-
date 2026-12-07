import type { VercelRequest, VercelResponse } from '@vercel/node'
import sendgrid from '@sendgrid/mail'

// Ensure SENDGRID_API_KEY and CONTACT_TO_EMAIL are set in Vercel environment variables.
sendgrid.setApiKey(process.env.SENDGRID_API_KEY || '')

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const frontendOrigin = process.env.FRONTEND_ORIGIN
  const origin = req.headers.origin

  if (frontendOrigin && origin === frontendOrigin) {
    res.setHeader('Access-Control-Allow-Origin', frontendOrigin)
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
    res.setHeader('Vary', 'Origin')
  }

  if (req.method === 'OPTIONS') {
    if (frontendOrigin && origin !== frontendOrigin) return res.status(403).end()
    return res.status(204).end()
  }

  if (frontendOrigin && origin && origin !== frontendOrigin) {
    return res.status(403).json({ error: 'Origin not allowed' })
  }

  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  const { name, email, message } = req.body || {}
  if (!name || !email || !message) return res.status(400).json({ error: 'Missing fields' })

  const toEmail = process.env.CONTACT_TO_EMAIL || 'gideonchib234@gmail.com'
  const fromEmail = process.env.SENDGRID_FROM_EMAIL || `no-reply@${process.env.VERCEL_URL || 'example.com'}`

  try {
    await sendgrid.send({
      to: toEmail,
      from: fromEmail,
      subject: `Website contact from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      html: `<p><strong>Name:</strong> ${name}</p><p><strong>Email:</strong> ${email}</p><p>${message}</p>`,
    })

    return res.status(200).json({ message: 'Message sent' })
  } catch (err: any) {
    console.error('SendGrid error', err?.response?.body || err)
    return res.status(500).json({ error: 'Failed to send message' })
  }
}
