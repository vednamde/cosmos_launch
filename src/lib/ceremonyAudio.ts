let sharedCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AudioCtx = window.AudioContext || (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedCtx) {
    sharedCtx = new AudioCtx();
  }
  if (sharedCtx.state === "suspended") {
    void sharedCtx.resume().catch(() => {});
  }
  return sharedCtx;
}

/** Plays a crisp metallic scissor snip + silk shear whisper. */
export function playScissorsSnip(muted: boolean) {
  if (muted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  // Metallic blade click
  const clickOsc = ctx.createOscillator();
  const clickGain = ctx.createGain();
  clickOsc.type = "triangle";
  clickOsc.frequency.setValueAtTime(2400, now);
  clickOsc.frequency.exponentialRampToValueAtTime(520, now + 0.09);
  clickGain.gain.setValueAtTime(0.001, now);
  clickGain.gain.linearRampToValueAtTime(0.14, now + 0.01);
  clickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
  clickOsc.connect(clickGain).connect(ctx.destination);
  clickOsc.start(now);
  clickOsc.stop(now + 0.12);

  // Subtle silk shear whisper using filtered noise
  const bufferSize = Math.floor(ctx.sampleRate * 0.16);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.045));
  }
  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const bandpass = ctx.createBiquadFilter();
  bandpass.type = "bandpass";
  bandpass.frequency.setValueAtTime(3200, now);
  bandpass.Q.setValueAtTime(2.2, now);

  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(0.09, now);
  noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);

  noise.connect(bandpass).connect(noiseGain).connect(ctx.destination);
  noise.start(now);
}

/** Plays a warm, prestigious D-major harmonic chime and low pad for the reveal. */
export function playCeremonialFanfare(muted: boolean) {
  if (muted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const master = ctx.createGain();
  master.gain.setValueAtTime(0.001, now);
  master.gain.linearRampToValueAtTime(0.24, now + 0.18);
  master.gain.exponentialRampToValueAtTime(0.0008, now + 4.2);

  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(2800, now);
  filter.frequency.exponentialRampToValueAtTime(950, now + 3.8);

  master.connect(filter).connect(ctx.destination);

  // D major resonant chord progression
  const notes = [
    { freq: 146.83, delay: 0.0, type: "sine" as OscillatorType, level: 0.36 },     // D3
    { freq: 220.0, delay: 0.04, type: "triangle" as OscillatorType, level: 0.22 }, // A3
    { freq: 293.66, delay: 0.08, type: "sine" as OscillatorType, level: 0.26 },    // D4
    { freq: 369.99, delay: 0.16, type: "sine" as OscillatorType, level: 0.2 },     // F#4
    { freq: 440.0, delay: 0.24, type: "sine" as OscillatorType, level: 0.18 },     // A4
    { freq: 587.33, delay: 0.34, type: "triangle" as OscillatorType, level: 0.14 },// D5
    { freq: 880.0, delay: 0.44, type: "sine" as OscillatorType, level: 0.08 },     // A5 bell shimmer
  ];

  for (const n of notes) {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = n.type;
    osc.frequency.setValueAtTime(n.freq, now + n.delay);
    g.gain.setValueAtTime(0.0001, now + n.delay);
    g.gain.linearRampToValueAtTime(n.level, now + n.delay + 0.08);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 4.0);
    osc.connect(g).connect(master);
    osc.start(now + n.delay);
    osc.stop(now + 4.1);
  }
}

/** Plays a subtle ascending aerospace swell when entering the website. */
export function playTransitionTone(muted: boolean) {
  if (muted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const freqs = [293.66, 440.0, 587.33];
  freqs.forEach((f, idx) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(f, now + idx * 0.07);
    osc.frequency.exponentialRampToValueAtTime(f * 1.25, now + 1.1);
    g.gain.setValueAtTime(0.001, now + idx * 0.07);
    g.gain.linearRampToValueAtTime(0.07, now + idx * 0.07 + 0.06);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 1.15);
    osc.connect(g).connect(ctx.destination);
    osc.start(now + idx * 0.07);
    osc.stop(now + 1.2);
  });
}
