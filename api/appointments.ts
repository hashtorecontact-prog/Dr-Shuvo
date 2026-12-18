import type { IncomingMessage, ServerResponse } from 'node:http';
import {
  parseAppointmentBody,
  sendAppointmentEmail,
} from './_appointmentMailer.ts';

interface VercelRequest extends IncomingMessage {
  body?: unknown;
}

interface VercelResponse extends ServerResponse {
  status: (statusCode: number) => VercelResponse;
  json: (body: unknown) => void;
}

function sendJson(res: VercelResponse, code: number, payload: unknown) {
  if (typeof res.status === 'function' && typeof res.json === 'function') {
    res.status(code).json(payload);
    return;
  }
  res.statusCode = code;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

async function readJsonBody(req: VercelRequest): Promise<unknown> {
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === 'string') {
      try {
        return JSON.parse(req.body);
      } catch {
        return null;
      }
    }
    return req.body;
  }

  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  if (chunks.length === 0) return null;
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    return null;
  }
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    sendJson(res, 405, { ok: false, error: 'Method not allowed' });
    return;
  }

  const rawBody = await readJsonBody(req);
  const parsed = parseAppointmentBody(rawBody);

  if (parsed.kind === 'honeypot') {
    sendJson(res, 200, { ok: true });
    return;
  }

  if (parsed.kind === 'invalid') {
    sendJson(res, 400, { ok: false, error: parsed.error });
    return;
  }

  try {
    const result = await sendAppointmentEmail(parsed.data);

    if (!result.configured) {
      sendJson(res, 500, {
        ok: false,
        appointmentId: parsed.data.appointmentId,
        emailDelivered: false,
        mailConfigured: false,
        error:
          'SMTP_USER / SMTP_PASS (or RESEND_API_KEY) environment variables are not configured in this deployment.',
      });
      return;
    }

    sendJson(res, 200, {
      ok: true,
      appointmentId: parsed.data.appointmentId,
      emailDelivered: result.delivered,
      mailConfigured: true,
    });
  } catch (error) {
    console.error('[Vercel /api/appointments] Email delivery failed:', error);
    sendJson(res, 502, {
      ok: false,
      appointmentId: parsed.data.appointmentId,
      emailDelivered: false,
      error: 'Email delivery failed',
    });
  }
}
