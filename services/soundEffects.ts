// Synthesized playful toy sound effects via Web Audio API (zero external dependencies)

let sfxContext: AudioContext | null = null;
let isMuted = false;

export const setSoundMuted = (muted: boolean) => {
  isMuted = muted;
  if (muted && typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
};

export const getSoundMuted = () => isMuted;

const getSfxContext = (): AudioContext | null => {
  if (typeof window === 'undefined') return null;
  if (!sfxContext) {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioCtx) {
      sfxContext = new AudioCtx();
    }
  }
  if (sfxContext && sfxContext.state === 'suspended') {
    sfxContext.resume().catch(() => {});
  }
  return sfxContext;
};

export const playPopSound = () => {
  if (isMuted) return;
  const ctx = getSfxContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(420, now);
  osc.frequency.exponentialRampToValueAtTime(760, now + 0.08);

  gain.gain.setValueAtTime(0.16, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.11);
};

export const playSuccessChime = () => {
  if (isMuted) return;
  const ctx = getSfxContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6

  notes.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const start = now + idx * 0.085;

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.001, start);
    gain.gain.linearRampToValueAtTime(0.18, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.32);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.34);
  });
};

export const playGentleBoing = () => {
  if (isMuted) return;
  const ctx = getSfxContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(280, now);
  osc.frequency.exponentialRampToValueAtTime(195, now + 0.16);
  osc.frequency.exponentialRampToValueAtTime(230, now + 0.28);

  gain.gain.setValueAtTime(0.15, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.32);
};

export const playVictoryFanfare = () => {
  if (isMuted) return;
  const ctx = getSfxContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const melody = [
    { f: 523.25, t: 0, d: 0.18 },
    { f: 659.25, t: 0.13, d: 0.18 },
    { f: 783.99, t: 0.26, d: 0.18 },
    { f: 1046.5, t: 0.4, d: 0.5 },
  ];

  melody.forEach((n) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const start = now + n.t;

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(n.f, start);

    gain.gain.setValueAtTime(0.001, start);
    gain.gain.linearRampToValueAtTime(0.2, start + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.001, start + n.d);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + n.d + 0.02);
  });
};
