import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import nodemailer from 'nodemailer';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DEFAULT_RECIPIENTS = [
  'ashiqur.shuvo.rahman@gmail.com',
  'hashtore.contact@gmail.com',
];

const PHONE_REGEX = /^\+?[0-9\s()\-]{10,20}$/;
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const ID_REGEX = /^[a-zA-Z0-9_\-]{4,128}$/;

interface RateLimitBucket {
  count: number;
  resetAt: number;
}

const rateLimitMap = new Map<string, RateLimitBucket>();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 15;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const bucket = rateLimitMap.get(ip);
  if (!bucket || now > bucket.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  bucket.count += 1;
  return bucket.count > RATE_LIMIT_MAX;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeHeaderText(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function getRecipients(): string[] {
  const raw = process.env.APPOINTMENT_EMAIL_TO;
  if (!raw || !raw.trim()) {
    return DEFAULT_RECIPIENTS;
  }
  const parsed = raw
    .split(',')
    .map((email) => email.trim())
    .filter((email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email));
  return parsed.length > 0 ? parsed : DEFAULT_RECIPIENTS;
}

function formatDhakaTimestamp(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: 'Asia/Dhaka',
    }).format(new Date());
  } catch {
    return new Date().toISOString();
  }
}

function buildAppointmentEmailHtml(data: {
  appointmentId: string;
  patientName: string;
  phone: string;
  preferredDate: string;
  message: string;
  language: string;
  submittedAt: string;
}): string {
  const escapedId = escapeHtml(data.appointmentId);
  const escapedName = escapeHtml(data.patientName);
  const escapedPhone = escapeHtml(data.phone);
  const sanitizedPhoneHref = encodeURIComponent(data.phone.replace(/\s+/g, ''));
  const escapedDate = escapeHtml(data.preferredDate);
  const escapedMessage = escapeHtml(data.message).replace(/\r?\n/g, '<br />');
  const escapedLang =
    data.language === 'en' ? 'English' : 'Bengali (বাংলা)';
  const escapedTime = escapeHtml(data.submittedAt);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Appointment Request</title>
</head>
<body style="margin:0;padding:0;background-color:#F6F8FB;font-family:'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#172B4D;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F6F8FB;padding:28px 14px;">
    <tr>
      <td align="center">
        <table role="presentation" width="620" cellspacing="0" cellpadding="0" style="max-width:620px;width:100%;background-color:#FFFFFF;border-radius:14px;overflow:hidden;border:1px solid #DCE6F2;">
          <tr>
            <td style="background:linear-gradient(135deg,#0B2D5C 0%,#1769D2 100%);padding:24px 28px;color:#FFFFFF;">
              <p style="margin:0;font-size:12px;font-weight:600;letter-spacing:0.6px;text-transform:uppercase;color:#CFE4FF;">
                Ashik Orthopedic, Sports Injury &amp; Pain Clinic
              </p>
              <h1 style="margin:8px 0 4px;font-size:21px;line-height:1.3;font-weight:700;color:#FFFFFF;">
                New Patient Appointment Request
              </h1>
              <p style="margin:0;font-size:13px;color:#EAF4FF;">
                Dr. Md. Ashiqur Rahman Shuvo · Chamber Serial &amp; Consultation Inquiry
              </p>
            </td>
          </tr>

          <tr>
            <td style="padding:24px 28px 12px;">
              <p style="margin:0 0 16px;font-size:14px;line-height:1.6;color:#172B4D;">
                A patient has submitted a new appointment request through the clinic website. All submitted details are summarized below:
              </p>

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;border:1px solid #DCE6F2;border-radius:10px;overflow:hidden;font-size:14px;">
                <tr style="background-color:#F6F8FB;">
                  <td style="width:36%;padding:12px 14px;font-weight:600;color:#0B2D5C;border-bottom:1px solid #E5EDF6;vertical-align:top;">
                    Reference ID
                  </td>
                  <td style="padding:12px 14px;color:#172B4D;border-bottom:1px solid #E5EDF6;font-family:Consolas,Monaco,monospace;font-size:13px;">
                    ${escapedId}
                  </td>
                </tr>
                <tr style="background-color:#FFFFFF;">
                  <td style="padding:12px 14px;font-weight:600;color:#0B2D5C;border-bottom:1px solid #E5EDF6;vertical-align:top;">
                    Patient Name
                  </td>
                  <td style="padding:12px 14px;font-weight:700;color:#0B2D5C;border-bottom:1px solid #E5EDF6;">
                    ${escapedName}
                  </td>
                </tr>
                <tr style="background-color:#F6F8FB;">
                  <td style="padding:12px 14px;font-weight:600;color:#0B2D5C;border-bottom:1px solid #E5EDF6;vertical-align:top;">
                    Phone Number
                  </td>
                  <td style="padding:12px 14px;border-bottom:1px solid #E5EDF6;">
                    <a href="tel:${sanitizedPhoneHref}" style="color:#1769D2;font-weight:700;text-decoration:none;">
                      ${escapedPhone}
                    </a>
                  </td>
                </tr>
                <tr style="background-color:#FFFFFF;">
                  <td style="padding:12px 14px;font-weight:600;color:#0B2D5C;border-bottom:1px solid #E5EDF6;vertical-align:top;">
                    Preferred Date
                  </td>
                  <td style="padding:12px 14px;font-weight:600;color:#172B4D;border-bottom:1px solid #E5EDF6;">
                    ${escapedDate}
                  </td>
                </tr>
                <tr style="background-color:#F6F8FB;">
                  <td style="padding:12px 14px;font-weight:600;color:#0B2D5C;border-bottom:1px solid #E5EDF6;vertical-align:top;">
                    Symptoms / Concern
                  </td>
                  <td style="padding:12px 14px;line-height:1.55;color:#172B4D;border-bottom:1px solid #E5EDF6;">
                    ${escapedMessage}
                  </td>
                </tr>
                <tr style="background-color:#FFFFFF;">
                  <td style="padding:12px 14px;font-weight:600;color:#0B2D5C;border-bottom:1px solid #E5EDF6;vertical-align:top;">
                    Form Language
                  </td>
                  <td style="padding:12px 14px;color:#172B4D;border-bottom:1px solid #E5EDF6;">
                    ${escapedLang}
                  </td>
                </tr>
                <tr style="background-color:#F6F8FB;">
                  <td style="padding:12px 14px;font-weight:600;color:#0B2D5C;vertical-align:top;">
                    Submitted At (Dhaka)
                  </td>
                  <td style="padding:12px 14px;color:#172B4D;">
                    ${escapedTime}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <tr>
            <td style="padding:12px 28px 24px;">
              <div style="background-color:#EAF4FF;border-left:4px solid #1769D2;border-radius:8px;padding:12px 14px;font-size:13px;line-height:1.55;color:#0B2D5C;">
                <strong>Action Required:</strong> Please call the patient at
                <a href="tel:${sanitizedPhoneHref}" style="color:#1769D2;font-weight:700;text-decoration:none;">${escapedPhone}</a>
                to confirm the serial and chamber schedule (Sat, Mon, Wed &amp; Thu · 6:00 PM – 10:00 PM, 19/1 Rankin Street, Wari, Dhaka-1203).
              </div>
            </td>
          </tr>

          <tr>
            <td style="background-color:#F6F8FB;border-top:1px solid #E5EDF6;padding:14px 28px;font-size:12px;color:#5E6E85;text-align:center;">
              Sent automatically from Ashik Orthopedic, Sports Injury &amp; Pain Clinic Appointment Portal
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

async function sendAppointmentEmail(payload: {
  appointmentId: string;
  patientName: string;
  phone: string;
  preferredDate: string;
  message: string;
  language: string;
}): Promise<{ delivered: boolean; configured: boolean; provider?: string }> {
  const recipients = getRecipients();
  const submittedAt = formatDhakaTimestamp();
  const safeName = sanitizeHeaderText(payload.patientName);
  const safeDate = sanitizeHeaderText(payload.preferredDate);

  const subject = `New Appointment Inquiry: ${safeName} (${safeDate}) — Ashik Orthopedic Clinic`;
  const html = buildAppointmentEmailHtml({
    ...payload,
    submittedAt,
  });

  const text = [
    'Ashik Orthopedic, Sports Injury & Pain Clinic — New Appointment Inquiry',
    '========================================================================',
    `Reference ID     : ${payload.appointmentId}`,
    `Patient Name     : ${payload.patientName}`,
    `Phone Number     : ${payload.phone}`,
    `Preferred Date   : ${payload.preferredDate}`,
    `Symptoms/Concern : ${payload.message}`,
    `Form Language    : ${payload.language === 'en' ? 'English' : 'Bengali (বাংলা)'}`,
    `Submitted At     : ${submittedAt}`,
    '',
    'Please call the patient to confirm the appointment serial.',
  ].join('\n');

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  if (resendApiKey) {
    const fromAddress =
      process.env.RESEND_FROM_EMAIL?.trim() ||
      'Ashik Orthopedic Clinic <onboarding@resend.dev>';
    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromAddress,
        to: recipients,
        subject,
        html,
        text,
      }),
    });

    if (!resendRes.ok) {
      const errBody = await resendRes.text();
      throw new Error(`Resend API error (${resendRes.status}): ${errBody}`);
    }

    return { delivered: true, configured: true, provider: 'resend' };
  }

  const smtpHost = process.env.SMTP_HOST?.trim() || 'smtp.gmail.com';
  const smtpUser = process.env.SMTP_USER?.trim();
  const rawSmtpPass = process.env.SMTP_PASS?.trim();
  const smtpPass =
    smtpHost.includes('gmail.com') && rawSmtpPass
      ? rawSmtpPass.replace(/\s+/g, '')
      : rawSmtpPass;

  if (smtpUser && smtpPass) {
    const smtpPort = Number(process.env.SMTP_PORT || 465);
    const smtpSecure =
      process.env.SMTP_SECURE !== undefined
        ? process.env.SMTP_SECURE === 'true'
        : smtpPort === 465;

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const fromHeader =
      process.env.SMTP_FROM?.trim() ||
      `Ashik Orthopedic Clinic <${smtpUser}>`;

    await transporter.sendMail({
      from: fromHeader,
      to: recipients.join(', '),
      subject,
      text,
      html,
    });

    return { delivered: true, configured: true, provider: 'smtp' };
  }

  return { delivered: false, configured: false };
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT || 3000);
  const isProd = process.env.NODE_ENV === 'production';

  app.set('trust proxy', 1);
  app.use(express.json({ limit: '32kb' }));

  app.post('/api/appointments', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Too many requests. Please try again in a few minutes.',
      });
      return;
    }

    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ ok: false, error: 'Invalid request body' });
      return;
    }

    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      res.status(200).json({ ok: true });
      return;
    }

    const appointmentId =
      typeof body.appointmentId === 'string' && ID_REGEX.test(body.appointmentId)
        ? body.appointmentId.trim()
        : `apt_${Date.now().toString(36)}`;
    const patientName =
      typeof body.name === 'string' ? body.name.trim() : '';
    const phone =
      typeof body.phone === 'string' ? body.phone.trim() : '';
    const preferredDate =
      typeof body.preferredDate === 'string' ? body.preferredDate.trim() : '';
    const message =
      typeof body.message === 'string' ? body.message.trim() : '';
    const language = body.language === 'en' ? 'en' : 'bn';

    if (
      patientName.length < 2 ||
      patientName.length > 120 ||
      !PHONE_REGEX.test(phone) ||
      !DATE_REGEX.test(preferredDate) ||
      message.length < 5 ||
      message.length > 2000
    ) {
      res.status(400).json({ ok: false, error: 'Invalid appointment details' });
      return;
    }

    try {
      const result = await sendAppointmentEmail({
        appointmentId,
        patientName,
        phone,
        preferredDate,
        message,
        language,
      });

      if (!result.configured) {
        console.info(
          `[Appointments] Stored inquiry ${appointmentId}. Configure SMTP_USER & SMTP_PASS (or RESEND_API_KEY) to send emails.`
        );
      }

      res.status(200).json({
        ok: true,
        appointmentId,
        emailDelivered: result.delivered,
        mailConfigured: result.configured,
      });
    } catch (error) {
      console.error('[Appointments] Email delivery failed:', error);
      res.status(502).json({
        ok: false,
        appointmentId,
        emailDelivered: false,
        error: 'Email delivery failed',
      });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (req: Request, res: Response) => {
      const cleanReq = req.path.replace(/^\/+|\/+$/g, '');
      const prerenderedPath = cleanReq
        ? path.resolve(distDir, cleanReq, 'index.html')
        : path.resolve(distDir, 'index.html');
      if (
        prerenderedPath.startsWith(distDir + path.sep) &&
        fs.existsSync(prerenderedPath)
      ) {
        res.sendFile(prerenderedPath);
        return;
      }
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${port}`);
  });
}

void startServer();
