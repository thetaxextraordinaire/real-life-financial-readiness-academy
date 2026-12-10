/* RLRA tryout: calm river sound, made on the device with Web Audio (no audio files).
   Soft filtered noise with very slow swells, plus a quiet ripple layer. Starts only after a tap (browser rule), fades in and out. */
(function () {
"use strict";
const R = window.RLRA, log = R.log;
const VOL = 0.16;          /* master level, tuned by tests/audio_check.mjs: quiet, no clipping, little hiss above 4 kHz */
const FADE_IN = 2.5, FADE_OUT = 1.2;
let ctx = null, master = null, want = false, stopTimer = 0;

/** Builds the river graph into any AudioContext (also used by the offline loudness test). Returns the master gain. */
function buildGraph(c) {
  const seconds = 4, len = Math.floor(c.sampleRate * seconds), buf = c.createBuffer(2, len, c.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch); let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; b0 = 0.99765 * b0 + w * 0.099046; b1 = 0.963 * b1 + w * 0.2965164; b2 = 0.57 * b2 + w * 1.0526913; d[i] = (b0 + b1 + b2 + w * 0.1848) * 0.11; }   // pink-ish noise
    const x = Math.floor(c.sampleRate * 0.25);                                     // cross-fade the ends so the loop has no click
    for (let i = 0; i < x; i++) { const t = i / x; d[len - x + i] = d[len - x + i] * (1 - t) + d[i] * t; }
  }
  const src = c.createBufferSource(); src.buffer = buf; src.loop = true; src.loopStart = 0.25; src.loopEnd = seconds;
  const out = c.createGain(); out.gain.value = 0;
  // body: deep, soft water
  const lp1 = c.createBiquadFilter(); lp1.type = "lowpass"; lp1.frequency.value = 420; lp1.Q.value = 0.5;
  const lp2 = c.createBiquadFilter(); lp2.type = "lowpass"; lp2.frequency.value = 900; lp2.Q.value = 0.3;
  const body = c.createGain(); body.gain.value = 0.9;
  const lfo1 = c.createOscillator(); lfo1.frequency.value = 0.07; const lfo1g = c.createGain(); lfo1g.gain.value = 140; lfo1.connect(lfo1g).connect(lp1.frequency);
  const lfo2 = c.createOscillator(); lfo2.frequency.value = 0.05; const lfo2g = c.createGain(); lfo2g.gain.value = 0.25; lfo2.connect(lfo2g).connect(body.gain);
  src.connect(lp1).connect(lp2).connect(body).connect(out);
  // ripples: a gentle higher layer that comes and goes
  const bp = c.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 1100; bp.Q.value = 0.7;
  const lp3 = c.createBiquadFilter(); lp3.type = "lowpass"; lp3.frequency.value = 2400;
  const rip = c.createGain(); rip.gain.value = 0.12;
  const lfo3 = c.createOscillator(); lfo3.frequency.value = 0.19; const lfo3g = c.createGain(); lfo3g.gain.value = 0.08; lfo3.connect(lfo3g).connect(rip.gain);
  src.connect(bp).connect(lp3).connect(rip).connect(out);
  [src, lfo1, lfo2, lfo3].forEach((n) => n.start());
  out.connect(c.destination);
  return out;
}
function ensure() {
  if (ctx) return true;
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false;
  try { ctx = new AC(); master = buildGraph(ctx); return true; } catch (e) { log.warn("river sound unavailable", e); ctx = null; return false; }
}
function ramp(to, secs) { const t = ctx.currentTime; master.gain.cancelScheduledValues(t); master.gain.setValueAtTime(master.gain.value, t); master.gain.linearRampToValueAtTime(to, t + secs); }

/** Call from inside a tap. Safe to call many times. */
function start() {
  want = true; clearTimeout(stopTimer);
  if (!ensure()) return false;
  const go = () => { if (want) ramp(VOL, FADE_IN); };
  if (ctx.state !== "running") ctx.resume().then(go, (e) => log.warn("river sound could not start", e)); else go();
  return true;
}
function stop() {
  want = false; clearTimeout(stopTimer);
  if (!ctx) return;
  ramp(0, FADE_OUT);
  stopTimer = setTimeout(() => { if (!want && ctx) ctx.suspend().catch(() => {}); }, FADE_OUT * 1000 + 100);
}
/** True when the sound is wanted and the audio engine exists (it may still be fading in). */
const isOn = () => want && !!ctx;
document.addEventListener("visibilitychange", () => {
  if (!ctx) return;
  if (document.hidden) ctx.suspend().catch(() => {});
  else if (want) ctx.resume().then(() => ramp(VOL, 1), () => {});
});
R.audio = { start, stop, isOn, buildGraph, VOL, state: () => (ctx ? ctx.state : "none") + (want ? "/on" : "/off") };
})();
