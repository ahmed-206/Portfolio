import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export async function POST(req: NextRequest) {
  try {
    const { name, email, message } = await req.json()

    // Server-side validation
    if (!name || !email || !message) {
      return NextResponse.json({ error: 'All fields are required.' }, { status: 400 })
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: 'Invalid email address.' }, { status: 400 })
    }
    if (name.trim().length < 2) {
      return NextResponse.json({ error: 'Name must be at least 2 characters.' }, { status: 400 })
    }
    if (message.trim().length < 10) {
      return NextResponse.json({ error: 'Message must be at least 10 characters.' }, { status: 400 })
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    })

    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.GMAIL_USER}>`,
      to: process.env.GMAIL_USER,
      replyTo: email,
      subject: `📬 New message from ${name} — Portfolio`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background:#0f0f1a; color:#fff; border-radius:12px; overflow:hidden;">
          <div style="background: linear-gradient(135deg,#00d4ff,#0066cc); padding:28px 32px;">
            <h1 style="margin:0; font-size:22px; color:#fff;">📬 New Contact Message</h1>
            <p style="margin:6px 0 0; color:rgba(255,255,255,0.85); font-size:14px;">From your portfolio contact form</p>
          </div>
          <div style="padding:32px;">
            <table style="width:100%; border-collapse:collapse;">
              <tr>
                <td style="padding:10px 0; color:#00d4ff; font-weight:bold; width:90px;">Name</td>
                <td style="padding:10px 0; color:#e2e8f0;">${name}</td>
              </tr>
              <tr>
                <td style="padding:10px 0; color:#00d4ff; font-weight:bold;">Email</td>
                <td style="padding:10px 0; color:#e2e8f0;"><a href="mailto:${email}" style="color:#00d4ff;">${email}</a></td>
              </tr>
            </table>
            <div style="margin-top:20px; background:#1a1a2e; border-left:4px solid #00d4ff; border-radius:4px; padding:18px;">
              <p style="margin:0 0 8px; color:#00d4ff; font-weight:bold; font-size:13px;">MESSAGE</p>
              <p style="margin:0; color:#e2e8f0; line-height:1.7; white-space:pre-wrap;">${message}</p>
            </div>
          </div>
          <div style="padding:16px 32px; background:#0a0a16; text-align:center; color:#666; font-size:12px;">
            Sent from Ahmad's Portfolio • Reply directly to this email to respond
          </div>
        </div>
      `,
    })

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('[Contact API]', err)
    return NextResponse.json({ error: 'Failed to send message. Please try again.' }, { status: 500 })
  }
}
