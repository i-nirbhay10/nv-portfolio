// Lightweight zero-dependency Web Audio synth for tactile arcade feedback

let audioCtx = null;

const getAudioContext = () => {
  if (typeof window === "undefined") return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
};

export const playTone = (freq = 440, duration = 0.09, type = "triangle", volume = 0.06) => {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);

    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(volume, ctx.currentTime + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + duration + 0.02);
  } catch (e) {
    // Ignore audio context errors on restricted browsers
  }
};

export const playWinChord = () => {
  playTone(523.25, 0.14, "triangle", 0.06);
  setTimeout(() => playTone(659.25, 0.14, "triangle", 0.06), 75);
  setTimeout(() => playTone(783.99, 0.22, "triangle", 0.065), 150);
};

export const playLossTone = () => {
  playTone(311.13, 0.14, "sawtooth", 0.04);
  setTimeout(() => playTone(233.08, 0.22, "sawtooth", 0.04), 110);
};
