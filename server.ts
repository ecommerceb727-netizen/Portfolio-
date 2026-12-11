import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface ContactPayload {
  name: string;
  email: string;
  businessName?: string;
  websiteType: string;
  message: string;
}

function getDeliveryConfig() {
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const contactToEmail = process.env.CONTACT_TO_EMAIL?.trim();
  const contactFromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() || 'MAHAM Portfolio <onboarding@resend.dev>';
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();

  if (resendApiKey && contactToEmail) {
    return {
      configured: true as const,
      provider: 'resend' as const,
      resendApiKey,
      contactToEmail,
      contactFromEmail,
    };
  }

  if (webhookUrl) {
    return {
      configured: true as const,
      provider: 'webhook' as const,
      webhookUrl,
    };
  }

  return {
    configured: false as const,
    provider: null,
  };
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '100kb' }));

  app.get('/api/contact/status', (_req: Request, res: Response) => {
    const config = getDeliveryConfig();
    res.json({
      configured: config.configured,
      provider: config.provider,
    });
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    const body = req.body as Partial<ContactPayload> | undefined;

    const name = typeof body?.name === 'string' ? body.name.trim() : '';
    const email = typeof body?.email === 'string' ? body.email.trim() : '';
    const businessName =
      typeof body?.businessName === 'string' ? body.businessName.trim() : '';
    const websiteType =
      typeof body?.websiteType === 'string' ? body.websiteType.trim() : '';
    const message = typeof body?.message === 'string' ? body.message.trim() : '';

    if (name.length < 2 || name.length > 120) {
      res.status(400).json({
        ok: false,
        message: 'Please provide your full name (at least 2 characters).',
      });
      return;
    }

    if (!isValidEmail(email) || email.length > 180) {
      res.status(400).json({
        ok: false,
        message: 'Please enter a valid email address.',
      });
      return;
    }

    if (!websiteType || websiteType.length > 120) {
      res.status(400).json({
        ok: false,
        message: 'Please select a website type.',
      });
      return;
    }

    if (message.length < 10 || message.length > 4000) {
      res.status(400).json({
        ok: false,
        message: 'Please include project details (at least 10 characters).',
      });
      return;
    }

    const config = getDeliveryConfig();

    if (!config.configured) {
      res.status(503).json({
        ok: false,
        setupRequired: true,
        message:
          'Message delivery is not connected yet. Configure RESEND_API_KEY and CONTACT_TO_EMAIL (or CONTACT_WEBHOOK_URL) in environment variables to enable live form submissions.',
      });
      return;
    }

    try {
      if (config.provider === 'resend') {
        const subject = `New Website Inquiry: ${websiteType} — ${name}`;
        const textBody = [
          `Name: ${name}`,
          `Email: ${email}`,
          `Business Name: ${businessName || 'Not provided'}`,
          `Website Type: ${websiteType}`,
          '',
          'Project Details:',
          message,
        ].join('\n');

        const resendResponse = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${config.resendApiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: config.contactFromEmail,
            to: [config.contactToEmail],
            reply_to: email,
            subject,
            text: textBody,
          }),
        });

        if (!resendResponse.ok) {
          const errorText = await resendResponse.text();
          console.error('Resend API error:', resendResponse.status, errorText);
          res.status(502).json({
            ok: false,
            message:
              'The email delivery service returned an error. Please verify your Resend API configuration or reach out directly via email or WhatsApp.',
          });
          return;
        }

        res.json({
          ok: true,
          provider: 'resend',
          message: 'Your inquiry has been delivered directly to Maham.',
        });
        return;
      }

      if (config.provider === 'webhook') {
        const webhookResponse = await fetch(config.webhookUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name,
            email,
            businessName: businessName || 'Not provided',
            websiteType,
            message,
            submittedAt: new Date().toISOString(),
            source: 'maham web designer 24-j',
          }),
        });

        if (!webhookResponse.ok) {
          console.error('Webhook delivery error:', webhookResponse.status);
          res.status(502).json({
            ok: false,
            message:
              'The configured webhook endpoint could not accept the submission. Please try again or use a direct contact channel.',
          });
          return;
        }

        res.json({
          ok: true,
          provider: 'webhook',
          message: 'Your inquiry has been submitted successfully.',
        });
        return;
      }
    } catch (error) {
      console.error('Contact submission error:', error);
      res.status(500).json({
        ok: false,
        message: 'A network error occurred while delivering your inquiry.',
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
      const indexPath = path.join(distDir, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Application build not found.');
      }
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
