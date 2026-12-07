import 'dotenv/config';
import fs from 'node:fs';
import http from 'node:http';
import { createRequire } from 'node:module';
import path from 'node:path';
import express from 'express';
import { createServer as createViteServer } from 'vite';
import { WebSocketServer } from 'ws';
import {
  AllowedChatModel,
  attachLiveTranslationWebSocket,
  ChatRolePreset,
  handleChatRequest,
  handleDecisionTriage,
  handleMapsGroundingRequest,
} from './server/gemini.ts';

const require = createRequire(import.meta.url);
const webpush = require('web-push') as typeof import('web-push');

interface StoredSubscription {
  endpoint: string;
  keys: {
    p256dh: string;
    auth: string;
  };
  language: string;
  createdAt: string;
}

const ROOT = process.cwd();
const VAPID_PATH = path.join(ROOT, '.vapid-keys.json');
const SUBS_PATH = path.join(ROOT, '.push-subscriptions.json');
const FIREBASE_CONFIG_PATH = path.join(ROOT, 'firebase-applet-config.json');

const ADMIN_EMAIL = 'jordigil2009@gmail.com';

function loadFirebaseApiKey(): string | null {
  try {
    if (fs.existsSync(FIREBASE_CONFIG_PATH)) {
      const parsed = JSON.parse(fs.readFileSync(FIREBASE_CONFIG_PATH, 'utf8')) as { apiKey?: string };
      return parsed.apiKey || null;
    }
  } catch (err) {
    console.error('Could not read firebase-applet-config.json:', err);
  }
  return null;
}

function getOrCreateVapidKeys(): { publicKey: string; privateKey: string } {
  if (process.env.VAPID_PUBLIC_KEY && process.env.VAPID_PRIVATE_KEY) {
    return {
      publicKey: process.env.VAPID_PUBLIC_KEY,
      privateKey: process.env.VAPID_PRIVATE_KEY,
    };
  }
  if (fs.existsSync(VAPID_PATH)) {
    try {
      const saved = JSON.parse(fs.readFileSync(VAPID_PATH, 'utf8')) as {
        publicKey?: string;
        privateKey?: string;
      };
      if (saved.publicKey && saved.privateKey) {
        return { publicKey: saved.publicKey, privateKey: saved.privateKey };
      }
    } catch {
      // regenerate below
    }
  }
  const keys = webpush.generateVAPIDKeys();
  fs.writeFileSync(VAPID_PATH, JSON.stringify(keys, null, 2), 'utf8');
  return keys;
}

function loadSubscriptions(): StoredSubscription[] {
  if (!fs.existsSync(SUBS_PATH)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(SUBS_PATH, 'utf8'));
    return Array.isArray(raw) ? (raw as StoredSubscription[]) : [];
  } catch {
    return [];
  }
}

function saveSubscriptions(subs: StoredSubscription[]): void {
  fs.writeFileSync(SUBS_PATH, JSON.stringify(subs, null, 2), 'utf8');
}

async function verifyAdminBearerToken(authHeader?: string): Promise<{ ok: boolean; email?: string }> {
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return { ok: false };
  }
  const idToken = authHeader.slice('Bearer '.length).trim();
  if (!idToken) return { ok: false };

  const apiKey = loadFirebaseApiKey();
  if (!apiKey) return { ok: false };

  try {
    const resp = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
      }
    );
    if (!resp.ok) return { ok: false };
    const data = (await resp.json()) as {
      users?: Array<{ email?: string; emailVerified?: boolean }>;
    };
    const user = data.users?.[0];
    if (user && user.email === ADMIN_EMAIL && user.emailVerified === true) {
      return { ok: true, email: user.email };
    }
    return { ok: false };
  } catch {
    return { ok: false };
  }
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '256kb' }));

  const vapidKeys = getOrCreateVapidKeys();
  webpush.setVapidDetails(
    'mailto:info@hemofilia.cat',
    vapidKeys.publicKey,
    vapidKeys.privateKey
  );

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.get('/api/push/vapid-public-key', (_req, res) => {
    res.json({ publicKey: vapidKeys.publicKey });
  });

  app.get('/api/push/stats', (_req, res) => {
    const subs = loadSubscriptions();
    const byLanguage = subs.reduce<Record<string, number>>((acc, item) => {
      acc[item.language] = (acc[item.language] || 0) + 1;
      return acc;
    }, {});
    res.json({ totalSubscribers: subs.length, byLanguage });
  });

  app.post('/api/push/subscribe', (req, res) => {
    const body = req.body as {
      subscription?: { endpoint?: string; keys?: { p256dh?: string; auth?: string } };
      language?: string;
    };
    const sub = body?.subscription;
    if (!sub?.endpoint || !sub?.keys?.p256dh || !sub?.keys?.auth) {
      res.status(400).json({ error: 'Invalid push subscription payload' });
      return;
    }

    const allowedLangs = new Set(['ca', 'es', 'en', 'fr', 'de']);
    const language = body.language && allowedLangs.has(body.language) ? body.language : 'ca';

    const subs = loadSubscriptions().filter((s) => s.endpoint !== sub.endpoint);
    subs.push({
      endpoint: sub.endpoint,
      keys: {
        p256dh: sub.keys.p256dh,
        auth: sub.keys.auth,
      },
      language,
      createdAt: new Date().toISOString(),
    });
    saveSubscriptions(subs);
    res.json({ subscribed: true, totalSubscribers: subs.length });
  });

  app.post('/api/push/unsubscribe', (req, res) => {
    const body = req.body as { endpoint?: string };
    if (!body?.endpoint) {
      res.status(400).json({ error: 'Missing endpoint' });
      return;
    }
    const subs = loadSubscriptions().filter((s) => s.endpoint !== body.endpoint);
    saveSubscriptions(subs);
    res.json({ subscribed: false, totalSubscribers: subs.length });
  });

  app.post('/api/push/send', async (req, res) => {
    const authCheck = await verifyAdminBearerToken(req.headers.authorization);
    if (!authCheck.ok) {
      res.status(403).json({ error: 'Admin verification required' });
      return;
    }

    const body = req.body as {
      title?: string;
      body?: string;
      url?: string;
      targetLanguage?: string;
    };

    const title = (body.title || '').trim().slice(0, 120);
    const message = (body.body || '').trim().slice(0, 500);
    const url = (body.url || '/#novetats').trim().slice(0, 200);
    const targetLanguage = body.targetLanguage || 'all';

    if (title.length < 2 || message.length < 4) {
      res.status(400).json({ error: 'Title and message are required' });
      return;
    }

    const subs = loadSubscriptions();
    const targets = targetLanguage === 'all'
      ? subs
      : subs.filter((s) => s.language === targetLanguage);

    const payload = JSON.stringify({
      title,
      body: message,
      url,
      tag: `hemofilia-${Date.now()}`,
    });

    let delivered = 0;
    const staleEndpoints = new Set<string>();

    await Promise.all(
      targets.map(async (sub) => {
        try {
          await webpush.sendNotification(
            {
              endpoint: sub.endpoint,
              keys: sub.keys,
            },
            payload
          );
          delivered++;
        } catch (err: unknown) {
          const statusCode = (err as { statusCode?: number })?.statusCode;
          if (statusCode === 404 || statusCode === 410) {
            staleEndpoints.add(sub.endpoint);
          }
        }
      })
    );

    if (staleEndpoints.size > 0) {
      saveSubscriptions(subs.filter((s) => !staleEndpoints.has(s.endpoint)));
    }

    res.json({
      sent: delivered,
      targeted: targets.length,
      cleaned: staleEndpoints.size,
    });
  });

  function extractGeminiError(err: unknown, fallback: string): { status: number; message: string } {
    const raw = err instanceof Error ? err.message : fallback;
    if (raw.includes('GEMINI_API_KEY')) {
      return { status: 503, message: raw };
    }
    try {
      const parsed = JSON.parse(raw) as { error?: { code?: number; message?: string } };
      if (parsed?.error?.message) {
        const code = typeof parsed.error.code === 'number' ? parsed.error.code : 500;
        return { status: code >= 400 && code < 600 ? code : 500, message: parsed.error.message };
      }
    } catch {
      // keep raw message
    }
    if (raw.includes('unavailable')) {
      return { status: 400, message: raw };
    }
    return { status: 500, message: raw || fallback };
  }

  app.post('/api/chat', async (req, res) => {
    try {
      const body = req.body as {
        messages?: Array<{ role?: string; text?: string }>;
        locale?: string;
        rolePreset?: string;
        model?: string;
      };

      const rawMessages = Array.isArray(body?.messages) ? body.messages : [];
      const messages = rawMessages
        .filter(
          (m): m is { role: 'user' | 'assistant'; text: string } =>
            (m?.role === 'user' || m?.role === 'assistant') &&
            typeof m?.text === 'string' &&
            m.text.trim().length > 0
        )
        .slice(-16);

      if (messages.length === 0) {
        res.status(400).json({ error: 'Messages array is required.' });
        return;
      }

      const allowedRoles = new Set<ChatRolePreset>([
        'clinical_guide',
        'carrier_counselor',
        'xuec_navigator',
      ]);
      const rolePreset: ChatRolePreset = allowedRoles.has(body?.rolePreset as ChatRolePreset)
        ? (body.rolePreset as ChatRolePreset)
        : 'clinical_guide';

      const allowedModels = new Set<AllowedChatModel>([
        'gemini-4-hydrogen',
        'gemini-3.1-flash-lite',
      ]);
      const model: AllowedChatModel = allowedModels.has(body?.model as AllowedChatModel)
        ? (body.model as AllowedChatModel)
        : 'gemini-4-hydrogen';

      const locale =
        typeof body?.locale === 'string' && ['ca', 'es', 'en', 'fr', 'de'].includes(body.locale)
          ? body.locale
          : 'ca';

      const result = await handleChatRequest({
        messages,
        locale,
        rolePreset,
        model,
      });
      res.json(result);
    } catch (err: unknown) {
      const { status, message } = extractGeminiError(err, 'Chat request failed.');
      res.status(status).json({ error: message });
    }
  });

  app.post('/api/maps/grounding', async (req, res) => {
    try {
      const body = req.body as {
        query?: string;
        locale?: string;
        latLng?: { latitude?: unknown; longitude?: unknown };
      };
      const queryText = typeof body?.query === 'string' ? body.query.trim() : '';
      if (queryText.length < 2) {
        res.status(400).json({ error: 'Search query must be at least 2 characters.' });
        return;
      }

      const locale =
        typeof body?.locale === 'string' && ['ca', 'es', 'en', 'fr', 'de'].includes(body.locale)
          ? body.locale
          : 'ca';

      let latLng: { latitude: number; longitude: number } | undefined;
      if (
        typeof body?.latLng?.latitude === 'number' &&
        typeof body?.latLng?.longitude === 'number' &&
        Number.isFinite(body.latLng.latitude) &&
        Number.isFinite(body.latLng.longitude)
      ) {
        latLng = {
          latitude: body.latLng.latitude,
          longitude: body.latLng.longitude,
        };
      }

      const result = await handleMapsGroundingRequest({
        query: queryText,
        locale,
        latLng,
      });
      res.json(result);
    } catch (err: unknown) {
      const { status, message } = extractGeminiError(err, 'Maps Grounding request failed.');
      res.status(status).json({ error: message });
    }
  });

  app.post('/api/decisions/triage', async (req, res) => {
    try {
      const body = req.body as {
        message?: string;
        selectedTopic?: string;
        preferredLanguage?: string;
      };
      const messageText = typeof body?.message === 'string' ? body.message.trim() : '';
      if (messageText.length < 8) {
        res.status(400).json({ error: 'Inquiry message must be at least 8 characters for triage.' });
        return;
      }

      const result = await handleDecisionTriage({
        message: messageText,
        selectedTopic: typeof body?.selectedTopic === 'string' ? body.selectedTopic : undefined,
        preferredLanguage:
          typeof body?.preferredLanguage === 'string' ? body.preferredLanguage : undefined,
      });
      res.json(result);
    } catch (err: unknown) {
      const { status, message } = extractGeminiError(err, 'Decision triage request failed.');
      res.status(status).json({ error: message });
    }
  });

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.join(ROOT, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const server = http.createServer(app);
  const liveWss = new WebSocketServer({ noServer: true });
  attachLiveTranslationWebSocket(liveWss);

  server.on('upgrade', (request, socket, head) => {
    try {
      const { pathname } = new URL(request.url || '/', 'http://localhost');
      if (pathname === '/ws/live-translate') {
        liveWss.handleUpgrade(request, socket, head, (ws) => {
          liveWss.emit('connection', ws, request);
        });
      }
    } catch {
      socket.destroy();
    }
  });

  const PORT = 3000;
  server.listen(PORT, '0.0.0.0', () => {
    console.log(`Hemofilia.cat PWA server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
