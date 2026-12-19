import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  parseAppointmentBody,
  sendAppointmentEmail,
} from './api/_appointmentMailer.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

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

    const parsed = parseAppointmentBody(req.body);
    if (parsed.kind === 'honeypot') {
      res.status(200).json({ ok: true });
      return;
    }

    if (parsed.kind === 'invalid') {
      res.status(400).json({ ok: false, error: parsed.error });
      return;
    }

    try {
      const result = await sendAppointmentEmail(parsed.data);

      if (!result.configured) {
        console.info(
          `[Appointments] Stored inquiry ${parsed.data.appointmentId}. Configure SMTP_USER & SMTP_PASS (or RESEND_API_KEY) to send emails.`
        );
      }

      res.status(200).json({
        ok: true,
        appointmentId: parsed.data.appointmentId,
        emailDelivered: result.delivered,
        mailConfigured: result.configured,
      });
    } catch (error) {
      console.error('[Appointments] Email delivery failed:', error);
      res.status(502).json({
        ok: false,
        appointmentId: parsed.data.appointmentId,
        emailDelivered: false,
        error: 'Email delivery failed',
      });
    }
  });

  const staticDir = isProd
    ? path.resolve(__dirname, 'dist')
    : path.resolve(__dirname, 'public');

  app.get('/sitemap.xml', (_req: Request, res: Response) => {
    res.setHeader('Content-Type', 'application/xml; charset=UTF-8');
    res.sendFile(path.resolve(staticDir, 'sitemap.xml'));
  });
  app.get('/robots.txt', (_req: Request, res: Response) => {
    res.setHeader('Content-Type', 'text/plain; charset=UTF-8');
    res.sendFile(path.resolve(staticDir, 'robots.txt'));
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = staticDir;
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
