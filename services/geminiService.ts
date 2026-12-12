import { getSoundMuted } from './soundEffects';

let audioContext: AudioContext | null = null;
const clientAudioCache = new Map<string, AudioBuffer>();

const getAudioContext = (): AudioContext => {
  if (!audioContext) {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    audioContext = new AudioCtx();
  }
  return audioContext;
};

function base64ToUint8Array(base64: string): Uint8Array {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

function decodeRawPcm(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number = 24000,
  numChannels: number = 1
): AudioBuffer {
  const dataInt16 = new Int16Array(data.buffer, data.byteOffset, Math.floor(data.byteLength / 2));
  const frameCount = Math.floor(dataInt16.length / numChannels);
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

async function decodeServerAudio(
  base64Audio: string,
  mimeType: string,
  ctx: AudioContext
): Promise<AudioBuffer> {
  const bytes = base64ToUint8Array(base64Audio);

  // Unary Gemini 3.8 TTS returns a complete WAV file (RIFF header); decode natively via AudioContext.
  if (mimeType.includes('pcm') || mimeType.includes('l16')) {
    return decodeRawPcm(bytes, ctx);
  }

  const copy = new Uint8Array(bytes.byteLength);
  copy.set(bytes);
  return await ctx.decodeAudioData(copy.buffer);
}

let activeSource: AudioBufferSourceNode | null = null;

export const playAudio = async (buffer: AudioBuffer): Promise<void> => {
  if (getSoundMuted()) return;
  const ctx = getAudioContext();
  if (ctx.state === 'suspended') {
    await ctx.resume();
  }

  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }

  if (activeSource) {
    try {
      activeSource.stop();
    } catch {
      // already stopped
    }
    activeSource = null;
  }

  return new Promise((resolve) => {
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(ctx.destination);
    activeSource = source;
    source.onended = () => {
      if (activeSource === source) {
        activeSource = null;
      }
      resolve();
    };
    source.start();
  });
};

const FEMALE_VOICE_HINTS = [
  'francisca',
  'maria',
  'luciana',
  'fernanda',
  'vitoria',
  'vitória',
  'thalita',
  'leila',
  'leticia',
  'letícia',
  'heloisa',
  'heloísa',
  'brenda',
  'elza',
  'giovanna',
  'manuela',
  'yara',
  'camila',
  'raquel',
  'joana',
  'ines',
  'inês',
  'google português do brasil',
  'female',
  'feminina',
  'mulher',
];

const MALE_VOICE_HINTS = [
  'daniel',
  'antonio',
  'antônio',
  'felipe',
  'fabio',
  'fábio',
  'donato',
  'humberto',
  'julio',
  'júlio',
  'nicolau',
  'valerio',
  'valério',
  'duarte',
  'tiago',
  'pedro',
  'ricardo',
  'lucas',
  'male',
  'masculin',
  'homem',
];

const loadBrowserVoices = (): Promise<SpeechSynthesisVoice[]> => {
  const existing = window.speechSynthesis.getVoices();
  if (existing.length > 0) {
    return Promise.resolve(existing);
  }

  return new Promise((resolve) => {
    const timeout = window.setTimeout(() => {
      window.speechSynthesis.onvoiceschanged = null;
      resolve(window.speechSynthesis.getVoices());
    }, 350);

    window.speechSynthesis.onvoiceschanged = () => {
      window.clearTimeout(timeout);
      window.speechSynthesis.onvoiceschanged = null;
      resolve(window.speechSynthesis.getVoices());
    };
  });
};

const selectFemalePortugueseVoice = (
  voices: SpeechSynthesisVoice[]
): SpeechSynthesisVoice | null => {
  const ptVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('pt'));
  const ptBrVoices = ptVoices.filter((v) => v.lang.toLowerCase().startsWith('pt-br'));
  const pool = ptBrVoices.length > 0 ? ptBrVoices : ptVoices;

  const isMale = (name: string) =>
    MALE_VOICE_HINTS.some((hint) => name.includes(hint));
  const isFemale = (name: string) =>
    FEMALE_VOICE_HINTS.some((hint) => name.includes(hint));

  // 1. Prefer explicitly female pt-BR / pt voices
  const explicitFemale = pool.find((v) => {
    const lower = v.name.toLowerCase();
    return isFemale(lower) && !isMale(lower);
  });
  if (explicitFemale) return explicitFemale;

  // 2. Fallback to any Portuguese voice that is NOT known-male
  const nonMalePt = pool.find((v) => !isMale(v.name.toLowerCase()));
  if (nonMalePt) return nonMalePt;

  return null;
};

// Browser SpeechSynthesis fallback strictly favoring a female Portuguese (pt-BR) voice
const speakWithBrowserTTS = async (text: string): Promise<void> => {
  if (getSoundMuted() || typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return;
  }

  const voices = await loadBrowserVoices();
  const femaleVoice = selectFemalePortugueseVoice(voices);

  return new Promise((resolve) => {
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'pt-BR';
      utterance.rate = 0.96;
      utterance.pitch = femaleVoice ? 1.12 : 1.3;

      if (femaleVoice) {
        utterance.voice = femaleVoice;
      }

      const safetyTimer = window.setTimeout(resolve, 2600);
      utterance.onend = () => {
        window.clearTimeout(safetyTimer);
        resolve();
      };
      utterance.onerror = () => {
        window.clearTimeout(safetyTimer);
        resolve();
      };

      window.speechSynthesis.speak(utterance);
    } catch {
      resolve();
    }
  });
};

export const generateAudio = async (text: string): Promise<AudioBuffer | null> => {
  const normalized = text.trim();
  if (!normalized) return null;

  const cached = clientAudioCache.get(normalized);
  if (cached) return cached;

  try {
    const response = await fetch('/api/tts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: normalized }),
    });

    if (!response.ok) {
      return null;
    }

    const data = (await response.json()) as { audio?: string; mimeType?: string };
    if (!data.audio) {
      return null;
    }

    const ctx = getAudioContext();
    const buffer = await decodeServerAudio(data.audio, data.mimeType || 'audio/wav', ctx);
    clientAudioCache.set(normalized, buffer);
    return buffer;
  } catch {
    return null;
  }
};

export const speakText = async (text: string): Promise<void> => {
  if (getSoundMuted()) return;
  const buffer = await generateAudio(text);
  if (buffer) {
    await playAudio(buffer);
  } else {
    await speakWithBrowserTTS(text);
  }
};