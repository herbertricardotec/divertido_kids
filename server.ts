import 'dotenv/config';
import dotenv from 'dotenv';
import express from 'express';
import type { Request, Response } from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

// Also load .env.local if present during local development (without overriding existing env vars)
dotenv.config({ path: '.env.local', override: false });

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

// Shared module-scope Gemini TTS client (v1beta required for speechMetadata and speechConfig)
const ttsAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

interface CachedAudio {
  audio: string;
  mimeType: string;
}

const MAX_CACHE_ENTRIES = 120;
const ttsCache = new Map<string, CachedAudio>();

const getCachedAudio = (key: string): CachedAudio | undefined => {
  const entry = ttsCache.get(key);
  if (entry) {
    ttsCache.delete(key);
    ttsCache.set(key, entry);
  }
  return entry;
};

const setCachedAudio = (key: string, value: CachedAudio) => {
  if (ttsCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = ttsCache.keys().next().value;
    if (oldestKey !== undefined) {
      ttsCache.delete(oldestKey);
    }
  }
  ttsCache.set(key, value);
};

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '16kb' }));

  app.post('/api/tts', async (req: Request, res: Response) => {
    const rawText = req.body?.text;
    if (typeof rawText !== 'string') {
      res.status(400).json({ error: 'Invalid text input.' });
      return;
    }

    const text = rawText.trim();
    if (text.length === 0 || text.length > 240) {
      res.status(400).json({ error: 'Text must be between 1 and 240 characters.' });
      return;
    }

    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'PLACEHOLDER_API_KEY') {
      res.status(503).json({ error: 'Voice synthesis service is not configured.' });
      return;
    }

    const cached = getCachedAudio(text);
    if (cached) {
      res.json(cached);
      return;
    }

    try {
      const response = await ttsAi.models.generateContent({
        model: 'gemini-3.8-flash-lite-tts',
        contents: [
          {
            role: 'user',
            parts: [
              {
                text,
                speechMetadata: {
                  style:
                    'Voz feminina alegre, doce, acolhedora e clara em português do Brasil para crianças de 3 a 5 anos',
                },
              },
            ],
          },
        ],
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Kore' },
            },
          },
        },
      });

      const inlineData = response.candidates?.[0]?.content?.parts?.[0]?.inlineData;
      const base64Audio = inlineData?.data;
      const mimeType = inlineData?.mimeType || 'audio/wav';

      if (!base64Audio) {
        res.status(502).json({ error: 'No audio returned from speech synthesis.' });
        return;
      }

      const payload: CachedAudio = { audio: base64Audio, mimeType };
      setCachedAudio(text, payload);
      res.json(payload);
    } catch (error) {
      const status =
        typeof error === 'object' && error !== null && 'status' in error && typeof error.status === 'number'
          ? error.status
          : 500;
      const safeStatus = status >= 400 && status < 600 ? status : 500;
      console.error('TTS generation error:', error instanceof Error ? error.message : 'Unknown error');
      res.status(safeStatus).json({ error: 'Failed to generate speech audio.' });
    }
  });

  if (IS_PRODUCTION) {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
