import nodemailer from 'nodemailer';

const DEFAULT_RECIPIENTS = [
  'ashiqur.shuvo.rahman@gmail.com',
  'hashtore.contact@gmail.com',
];

export const PHONE_REGEX = /^\+?[0-9\s()\-]{10,20}$/;
export const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
export const ID_REGEX = /^[a-zA-Z0-9_\-]{4,128}$/;

export interface AppointmentEmailPayload {
  appointmentId: string;
  patientName: string;
  phone: string;
  preferredDate: string;
  message: string;
  language: 'bn' | 'en';
}

export interface EmailSendResult {
  delivered: boolean;
  configured: boolean;
  provider?: string;
}

export type ParsedAppointmentRequest =
  | { kind: 'honeypot' }
  | { kind: 'invalid'; error: string }
  | { kind: 'valid'; data: AppointmentEmailPayload };

export function parseAppointmentBody(rawBody: unknown): ParsedAppointmentRequest {
  if (!rawBody || typeof rawBody !== 'object') {
    return { kind: 'invalid', error: 'Invalid request body' };
  }

  const body = rawBody as Record<string, unknown>;

  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return { kind: 'honeypot' };
  }

  const appointmentId =
    typeof body.appointmentId === 'string' && ID_REGEX.test(body.appointmentId)
      ? body.appointmentId.trim()
      : `apt_${Date.now().toString(36)}`;
  const patientName = typeof body.name === 'string' ? body.name.trim() : '';
  const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
  const preferredDate =
    typeof body.preferredDate === 'string' ? body.preferredDate.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  const language: 'bn' | 'en' = body.language === 'en' ? 'en' : 'bn';

  if (
    patientName.length < 2 ||
    patientName.length > 120 ||
    !PHONE_REGEX.test(phone) ||
    !DATE_REGEX.test(preferredDate) ||
    message.length < 5 ||
    message.length > 2000
  ) {
    return { kind: 'invalid', error: 'Invalid appointment details' };
  }

  return {
    kind: 'valid',
    data: {
      appointmentId,
      patientName,
      phone,
      preferredDate,
      message,
      language,
    },
  };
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

function buildAppointmentEmailHtml(
  data: AppointmentEmailPayload & { submittedAt: string }
): string {
  const escapedId = escapeHtml(data.appointmentId);
  const escapedName = escapeHtml(data.patientName);
  const escapedPhone = escapeHtml(data.phone);
  const sanitizedPhoneHref = encodeURIComponent(data.phone.replace(/\s+/g, ''));
  const escapedDate = escapeHtml(data.preferredDate);
  const escapedMessage = escapeHtml(data.message).replace(/\r?\n/g, '<br />');
  const escapedLang = data.language === 'en' ? 'English' : 'Bengali (বাংলা)';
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

export async function sendAppointmentEmail(
  payload: AppointmentEmailPayload
): Promise<EmailSendResult> {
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
