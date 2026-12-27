let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) audioCtx = new Ctx();
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function tone(freq: number, duration: number, type: OscillatorType = 'sine', gainVal = 0.08, delay = 0) {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playSfx(
  kind: 'tap' | 'correct' | 'wrong' | 'win' | 'heart' | 'copy',
  soundEnabled: boolean,
  hapticsEnabled: boolean
) {
  if (hapticsEnabled && typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
    if (kind === 'correct') navigator.vibrate(18);
    else if (kind === 'wrong') navigator.vibrate([35, 30, 35]);
    else if (kind === 'win') navigator.vibrate([25, 40, 25, 40, 50]);
    else navigator.vibrate(10);
  }
  if (!soundEnabled) return;
  try {
    if (kind === 'tap') tone(520, 0.055, 'triangle', 0.045);
    else if (kind === 'copy') {
      tone(660, 0.07, 'sine', 0.055);
      tone(880, 0.09, 'sine', 0.045, 0.055);
    } else if (kind === 'correct') {
      tone(523.25, 0.12, 'triangle', 0.07);
      tone(659.25, 0.16, 'triangle', 0.075, 0.07);
    } else if (kind === 'wrong') {
      tone(220, 0.14, 'sawtooth', 0.04);
      tone(175, 0.2, 'sawtooth', 0.04, 0.09);
    } else if (kind === 'heart') {
      tone(440, 0.1, 'sine', 0.06);
      tone(587.33, 0.14, 'sine', 0.065, 0.07);
      tone(783.99, 0.2, 'sine', 0.07, 0.14);
    } else if (kind === 'win') {
      tone(523.25, 0.14, 'triangle', 0.075, 0);
      tone(659.25, 0.14, 'triangle', 0.075, 0.09);
      tone(783.99, 0.16, 'triangle', 0.08, 0.18);
      tone(1046.5, 0.34, 'triangle', 0.085, 0.28);
    }
  } catch {
    // Ignore autoplay errors gracefully
  }
}
