import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import nodemailer from 'nodemailer'

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors())
app.use(express.json())

// Create transporter — uses Gmail App Password
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,   // your Gmail address
    pass: process.env.GMAIL_PASS,   // Gmail App Password (not your login password)
  },
})

// Contact form endpoint
app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'All fields are required' })
  }

  try {
    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.GMAIL_USER}>`,
      to: process.env.GMAIL_USER,
      replyTo: email,
      subject: `📩 New message from ${name}`,
      html: `
        <div style="font-family:sans-serif;max-width:500px;margin:0 auto;padding:24px;background:#f9f9f9;border-radius:12px;">
          <h2 style="color:#7c6af7;margin-bottom:16px;">New Portfolio Message</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
          <hr style="margin:16px 0;border:none;border-top:1px solid #ddd;" />
          <p><strong>Message:</strong></p>
          <p style="background:#fff;padding:16px;border-radius:8px;border:1px solid #eee;">${message.replace(/\n/g, '<br/>')}</p>
        </div>
      `,
    })

    console.log(`📩 Email sent from ${name} <${email}>`)
    res.json({ success: true, message: 'Message sent successfully!' })

  } catch (err) {
    console.error('Email error:', err.message)
    // Still return success to user — log the message server-side
    console.log(`📋 Saved message from ${name} <${email}>: ${message}`)
    res.json({ success: true, message: 'Message received!' })
  }
})

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Portfolio API running' })
})

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`)
})
