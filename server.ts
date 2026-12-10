import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import nodemailer from 'nodemailer';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const RECIPIENT_EMAIL = process.env.CONTACT_TO_EMAIL?.trim() || 'info@claireaid.org';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type FormType = 'volunteer' | 'transfer_notice' | 'contact';

interface SubmitPayload {
  formType?: unknown;
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  track?: unknown;
  availability?: unknown;
  subject?: unknown;
  designation?: unknown;
  currency?: unknown;
  amount?: unknown;
  transferRef?: unknown;
  message?: unknown;
}

// Simple in-memory sliding-window rate limiter (10 submissions per 15 mins per IP)
const rateBuckets = new Map<string, number[]>();
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 10;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const existing = (rateBuckets.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (existing.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(ip, existing);
    return true;
  }
  existing.push(now);
  rateBuckets.set(ip, existing);
  if (rateBuckets.size > 1000) {
    for (const [key, stamps] of rateBuckets.entries()) {
      if (stamps.every((ts) => now - ts >= RATE_WINDOW_MS)) {
        rateBuckets.delete(key);
      }
    }
  }
  return false;
}

function cleanSingleLine(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\r\n]+/g, ' ').trim().slice(0, maxLen);
}

function cleanMultiLine(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildEmailContent(
  formType: FormType,
  body: SubmitPayload
): { subject: string; text: string; html: string; replyTo: string } | { error: string } {
  const name = cleanSingleLine(body.name, 120);
  const email = cleanSingleLine(body.email, 160);

  if (!name || !email || !EMAIL_REGEX.test(email)) {
    return { error: 'Please provide your name and a valid email address.' };
  }

  const rows: { label: string; value: string }[] = [
    { label: 'Submitted By', value: name },
    { label: 'Email Address', value: email },
  ];

  let subject = '';

  if (formType === 'volunteer') {
    const phone = cleanSingleLine(body.phone, 50);
    const track = cleanSingleLine(body.track, 120);
    const availability = cleanSingleLine(body.availability, 120);
    const notes = cleanMultiLine(body.message, 2000);
    if (!phone) {
      return { error: 'Please provide your phone or WhatsApp number.' };
    }
    subject = `[Claire Aid Website] Volunteer Registration — ${name}`;
    rows.push(
      { label: 'Phone / WhatsApp', value: phone },
      { label: 'Preferred Track', value: track || 'General Volunteering' },
      { label: 'Availability', value: availability || 'Flexible' }
    );
    if (notes) rows.push({ label: 'Experience / Notes', value: notes });
  } else if (formType === 'transfer_notice') {
    const currency = cleanSingleLine(body.currency, 10) || 'NGN';
    const amount = cleanSingleLine(String(body.amount ?? ''), 40);
    const designation = cleanSingleLine(body.designation, 120) || 'Greatest Community Need';
    const transferRef = cleanSingleLine(body.transferRef, 120);
    subject = `[Claire Aid Website] Donation Transfer Notice — ${name}`;
    rows.push(
      { label: 'Amount & Currency', value: `${currency} ${amount}`.trim() },
      { label: 'Program Designation', value: designation }
    );
    if (transferRef) rows.push({ label: 'Transfer Reference', value: transferRef });
  } else {
    const reqSubject = cleanSingleLine(body.subject, 140) || 'General Inquiry';
    const message = cleanMultiLine(body.message, 3000);
    if (!message) {
      return { error: 'Please enter your message.' };
    }
    subject = `[Claire Aid Website] ${reqSubject} — ${name}`;
    rows.push({ label: 'Subject', value: reqSubject }, { label: 'Message', value: message });
  }

  const text = rows.map((r) => `${r.label}: ${r.value}`).join('\n');
  const htmlRows = rows
    .map(
      (r) =>
        `<tr><td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;font-weight:600;color:#374151;vertical-align:top;width:180px;">${escapeHtml(
          r.label
        )}</td><td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;color:#111827;white-space:pre-wrap;">${escapeHtml(
          r.value
        )}</td></tr>`
    )
    .join('');

  const html = `
    <div style="font-family:system-ui,-apple-system,sans-serif;max-width:640px;margin:0 auto;color:#111312;">
      <h2 style="margin:0 0 12px;font-size:18px;color:#0B6E4F;">Claire Aid Foundation — Website Submission</h2>
      <table style="width:100%;border-collapse:collapse;border:1px solid #e5e7eb;border-radius:8px;overflow:hidden;">
        ${htmlRows}
      </table>
    </div>
  `;

  return { subject, text, html, replyTo: email };
}

async function sendViaEmailProvider(params: {
  subject: string;
  text: string;
  html: string;
  replyTo: string;
}): Promise<{ sent: boolean; provider?: string }> {
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();

  if (resendApiKey) {
    const fromAddress =
      process.env.EMAIL_FROM?.trim() || 'Claire Aid Website <onboarding@resend.dev>';
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [RECIPIENT_EMAIL],
        reply_to: params.replyTo,
        subject: params.subject,
        text: params.text,
        html: params.html,
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`Resend API error (${response.status}): ${errText}`);
    }
    return { sent: true, provider: 'resend' };
  }

  if (smtpHost && smtpUser && smtpPass) {
    const port = Number(process.env.SMTP_PORT) || 465;
    const secure = process.env.SMTP_SECURE !== 'false' && port === 465;
    const fromAddress = process.env.EMAIL_FROM?.trim() || smtpUser;

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port,
      secure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: fromAddress,
      to: RECIPIENT_EMAIL,
      replyTo: params.replyTo,
      subject: params.subject,
      text: params.text,
      html: params.html,
    });
    return { sent: true, provider: 'smtp' };
  }

  return { sent: false };
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '32kb' }));

  app.post('/api/submit', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Too many submissions. Please wait a few minutes and try again.',
      });
      return;
    }

    const body = (req.body || {}) as SubmitPayload;
    const formType = body.formType;
    if (formType !== 'volunteer' && formType !== 'transfer_notice' && formType !== 'contact') {
      res.status(400).json({ ok: false, error: 'Unsupported form type.' });
      return;
    }

    const built = buildEmailContent(formType, body);
    if ('error' in built) {
      res.status(400).json({ ok: false, error: built.error });
      return;
    }

    const mailtoUrl = `mailto:${RECIPIENT_EMAIL}?subject=${encodeURIComponent(
      built.subject
    )}&body=${encodeURIComponent(built.text)}`;

    try {
      const delivery = await sendViaEmailProvider(built);
      if (delivery.sent) {
        res.json({
          ok: true,
          delivered: true,
          recipient: RECIPIENT_EMAIL,
        });
        return;
      }

      res.json({
        ok: true,
        delivered: false,
        recipient: RECIPIENT_EMAIL,
        mailtoUrl,
      });
    } catch (error) {
      console.error('Email delivery error:', error instanceof Error ? error.message : error);
      res.status(502).json({
        ok: false,
        error: 'Email delivery failed on the server. Please use the direct email link below.',
        recipient: RECIPIENT_EMAIL,
        mailtoUrl,
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Claire Aid server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
