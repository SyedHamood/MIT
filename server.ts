import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';
import { Resend } from 'resend';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// In AI Studio preview environment, Node server must strictly run on port 3000 (Nginx proxies 8080 -> 3000)
const PORT = 3000;

// Security and Content Isolation Headers
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

app.use(express.json({ limit: '64kb' }));

// Serve static assets directly for high-performance image delivery
app.use('/assets', express.static(path.resolve(__dirname, 'public/assets')));
app.use('/src/assets', express.static(path.resolve(__dirname, 'src/assets')));

// In-memory rate limiter for verification code requests (protect against spam & brute force)
const verificationRateLimit = new Map<string, { count: number; firstAttempt: number }>();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_ATTEMPTS_PER_WINDOW = 5;

// API route to send verification code email
app.post('/api/send-verification-code', async (req, res) => {
  const { email, code, name } = req.body;

  if (!email || typeof email !== 'string' || !code || typeof code !== 'string') {
    return res.status(400).json({ success: false, error: 'Valid email and verification code are required.' });
  }

  const cleanEmail = String(email).trim().toLowerCase();
  const cleanCode = String(code).trim();

  // Strict format checks
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(cleanEmail) || cleanEmail.length > 128) {
    return res.status(400).json({ success: false, error: 'Invalid email address format.' });
  }

  if (!/^\d{6}$/.test(cleanCode)) {
    return res.status(400).json({ success: false, error: 'Verification code must be exactly 6 digits.' });
  }

  // Rate limit check based on IP + Email
  const clientIdentifier = `${req.ip || 'unknown'}_${cleanEmail}`;
  const now = Date.now();
  const existingLimiter = verificationRateLimit.get(clientIdentifier);

  if (existingLimiter) {
    if (now - existingLimiter.firstAttempt < RATE_LIMIT_WINDOW_MS) {
      if (existingLimiter.count >= MAX_ATTEMPTS_PER_WINDOW) {
        return res.status(429).json({ 
          success: false, 
          error: 'Too many verification code requests. Please wait a few minutes before trying again.' 
        });
      }
      existingLimiter.count++;
    } else {
      verificationRateLimit.set(clientIdentifier, { count: 1, firstAttempt: now });
    }
  } else {
    verificationRateLimit.set(clientIdentifier, { count: 1, firstAttempt: now });
  }

  const recipientName = name && typeof name === 'string' ? String(name).slice(0, 80).trim() : 'Valued Client';

  console.log(`[Email Dispatch] Preparing verification email for: ${cleanEmail}`);

  let sent = false;
  let deliveryMethod = 'none';
  let deliveryError = null;

  // Method 1: Resend API if RESEND_API_KEY is configured
  if (process.env.RESEND_API_KEY) {
    try {
      const resend = new Resend(process.env.RESEND_API_KEY);
      const fromEmail = process.env.RESEND_FROM_EMAIL || 'Modern Integrated <onboarding@resend.dev>';
      await resend.emails.send({
        from: fromEmail,
        to: [cleanEmail],
        subject: `Your Security Verification Code: ${code} - Modern Integrated Trading`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background-color: #f7f6f2; border: 1px solid #dedcd3;">
            <div style="border-bottom: 2px solid #c2593f; padding-bottom: 12px; margin-bottom: 20px;">
              <h2 style="color: #141518; margin: 0; font-size: 20px;">Modern Integrated Trading</h2>
              <span style="color: #c2593f; font-size: 11px; text-transform: uppercase; font-weight: bold; letter-spacing: 1px;">Security Verification</span>
            </div>
            <p style="color: #141518; font-size: 14px;">Dear ${recipientName},</p>
            <p style="color: #57595d; font-size: 13px; line-height: 1.6;">
              Please use the 6-digit confirmation code below to verify your email address and activate your system account:
            </p>
            <div style="margin: 24px 0; padding: 18px; background-color: #141518; text-align: center; border-radius: 2px;">
              <span style="font-family: monospace; font-size: 32px; letter-spacing: 8px; font-weight: bold; color: #f7f6f2;">${code}</span>
            </div>
            <p style="color: #78766f; font-size: 12px; line-height: 1.5;">
              This code will expire in 10 minutes. If you did not initiate this registration, please disregard this notice.
            </p>
            <div style="margin-top: 24px; padding-top: 16px; border-top: 1px solid #dedcd3; font-size: 11px; color: #a3a199;">
              Modern Integrated Trading • Muscat, Sultanate of Oman • Commercial Refrigeration & Technical Services
            </div>
          </div>
        `
      });
      sent = true;
      deliveryMethod = 'resend';
      console.log(`[Email Dispatch] Sent email successfully via Resend to ${cleanEmail}`);
    } catch (err: any) {
      console.error('[Email Dispatch] Resend delivery error:', err);
      deliveryError = err?.message || 'Resend error';
    }
  }

  // Method 2: SMTP / Nodemailer (e.g. Gmail App Password, Brevo, SendGrid, Outlook SMTP)
  if (!sent && process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    try {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT) || 587,
        secure: Number(process.env.SMTP_PORT) === 465,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      await transporter.sendMail({
        from: process.env.SMTP_FROM || `"Modern Integrated Trading" <${process.env.SMTP_USER}>`,
        to: cleanEmail,
        subject: `Your Security Verification Code: ${code} - Modern Integrated Trading`,
        text: `Your verification code is: ${code}. It expires in 10 minutes.`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background-color: #f7f6f2; border: 1px solid #dedcd3;">
            <div style="border-bottom: 2px solid #c2593f; padding-bottom: 12px; margin-bottom: 20px;">
              <h2 style="color: #141518; margin: 0; font-size: 20px;">Modern Integrated Trading</h2>
              <span style="color: #c2593f; font-size: 11px; text-transform: uppercase; font-weight: bold; letter-spacing: 1px;">Security Verification</span>
            </div>
            <p style="color: #141518; font-size: 14px;">Dear ${recipientName},</p>
            <p style="color: #57595d; font-size: 13px; line-height: 1.6;">
              Please use the 6-digit confirmation code below to verify your email address and activate your system account:
            </p>
            <div style="margin: 24px 0; padding: 18px; background-color: #141518; text-align: center; border-radius: 2px;">
              <span style="font-family: monospace; font-size: 32px; letter-spacing: 8px; font-weight: bold; color: #f7f6f2;">${code}</span>
            </div>
            <p style="color: #78766f; font-size: 12px; line-height: 1.5;">
              This code will expire in 10 minutes. If you did not initiate this registration, please disregard this notice.
            </p>
            <div style="margin-top: 24px; padding-top: 16px; border-top: 1px solid #dedcd3; font-size: 11px; color: #a3a199;">
              Modern Integrated Trading • Muscat, Sultanate of Oman • Commercial Refrigeration & Technical Services
            </div>
          </div>
        `
      });

      sent = true;
      deliveryMethod = 'smtp';
      console.log(`[Email Dispatch] Sent email successfully via SMTP to ${cleanEmail}`);
    } catch (err: any) {
      console.error('[Email Dispatch] SMTP delivery error:', err);
      deliveryError = err?.message || 'SMTP error';
    }
  }

  return res.json({
    success: true,
    sent,
    deliveryMethod,
    deliveryError,
    recipient: cleanEmail,
    message: sent 
      ? `A verification code was dispatched to ${cleanEmail}. Please check your inbox and spam folder.`
      : `Verification request processed for ${cleanEmail}.`
  });
});

// Setup Vite middleware in dev, or serve static dist in production
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on port ${PORT}`);
  });

  server.on('error', (err: any) => {
    console.error(`[Server Error]`, err);
  });
}

startServer();
