// Sound effects made from nothing but maths, so there is nothing to license. A picture plays one with <Sound name="tear" at={1} />.
import {filter, peak, random, seconds, SR, type Mono} from './dsp.ts';

const make = (length: number, at: (t: number, i: number) => number): Mono => Float32Array.from({length: seconds(length)}, (_, i) => at(i / SR, i));
const noise = (length: number, seed: number) => { const r = random(seed); return make(length, () => r() * 2 - 1); };
const shape = (x: Mono, at: (t: number) => number): Mono => x.map((v, i) => v * at(i / SR));
const plus = (...all: Mono[]): Mono => make(Math.max(...all.map((x) => x.length)) / SR, (_, i) => all.reduce((sum, x) => sum + (x[i] ?? 0), 0));
const later = (x: Mono, by: number): Mono => { const y = new Float32Array(x.length + seconds(by)); y.set(x, seconds(by)); return y; };
/** A tone whose pitch follows `freq(t)`. */
const glide = (length: number, freq: (t: number) => number, loud: (t: number) => number): Mono => { let p = 0; return make(length, (t) => { p += (2 * Math.PI * freq(t)) / SR; return Math.sin(p) * loud(t); }); };
const thud = (low = 52, length = 0.32) => plus(glide(length, (t) => low + 110 * Math.exp(-t * 30), (t) => Math.exp(-t * 12) * 0.95), shape(filter(noise(length, 9), 'low', 1400), (t) => Math.exp(-t * 60) * 0.5));
const rustle = (length: number, seed: number, low: number, high: number) => { const n = noise(length, seed), a = filter(n, 'band', low, 0.8), b = filter(n, 'band', high, 0.8), r = random(seed + 1); let rough = 1; return a.map((v, i) => { if (i % 220 === 0) rough = 0.45 + r() * 0.75; const u = i / a.length; return (v * (1 - u) + b[i] * u) * Math.sin(Math.PI * u) ** 1.6 * rough; }); };
const tap = (seed: number, pitch: number) => plus(shape(filter(noise(0.09, seed), 'band', 1500 * pitch, 0.9), (t) => Math.exp(-t * 75) * 1.6), glide(0.09, () => 150 * pitch, (t) => Math.exp(-t * 48) * 0.55));
const bell = (f: number, at: number, length = 1.2) => later(make(length, (t) => [1, 2.01, 3.02, 5.1].reduce((sum, k, i) => sum + (Math.sin(2 * Math.PI * f * k * t) * Math.exp(-t * (4 + i * 4))) / (1 + i * 1.8), 0) * Math.min(1, t / 0.002)), at);

const all: Record<string, () => Mono> = {
	/** A piece of paper laid on the table. */ place: () => plus(tap(3, 1), shape(rustle(0.16, 4, 2200, 3600), () => 0.5)),
	/** Paper pushed across the table. */ slide: () => plus(rustle(0.3, 12, 1500, 4200), later(tap(5, 0.8), 0.2)),
	/** A whole sheet comes in. */ swish: () => plus(rustle(0.5, 21, 700, 3200), later(thud(60, 0.2).map((v) => v * 0.35), 0.38)),
	/** A sheet torn in two. */ tear: () => { const r = random(31), n = filter(noise(0.62, 32), 'high', 1700); let grain = 0; return n.map((v, i) => { if (r() < 0.012) grain = 0.5 + r(); grain *= 0.9965; const u = i / n.length; return v * grain * Math.min(1, u * 9) * (1 - u) ** 0.6 * 1.5; }); },
	pin: () => plus(glide(0.1, (t) => 900 - 1500 * t, (t) => Math.exp(-t * 60) * 0.7), tap(7, 1.5)),
	stamp: () => plus(thud(58, 0.3), shape(filter(noise(0.12, 41), 'band', 900, 0.7), (t) => Math.exp(-t * 45) * 1.8)),
	/** Cut-out letters landing one after another. */ letters: () => plus(...[0, 0.05, 0.1, 0.15, 0.2, 0.25].map((at, i) => later(tap(50 + i, 0.9 + (i % 3) * 0.16).map((v) => v * (1 - i * 0.09)), at))),
	/** Felt-tip on paper. */ marker: () => { const n = filter(noise(0.42, 61), 'band', 2500, 2.2); return n.map((v, i) => { const t = i / SR; return v * (0.35 + 0.65 * Math.abs(Math.sin(t * 17))) * Math.min(1, t / 0.02, (0.42 - t) / 0.05); }); },
	/** A counter that runs and slows down. */ tick: () => plus(...Array.from({length: 13}, (_, i) => later(shape(glide(0.03, () => 1900, () => 1), (t) => Math.exp(-t * 190) * (0.5 + i * 0.03)), 0.9 * (1 - (1 - i / 13) ** 1.7) * 0.98))),
	pop: () => glide(0.14, (t) => 260 + 700 * Math.min(1, t / 0.05), (t) => Math.min(1, t / 0.002) * Math.exp(-t * 34)),
	whoosh: () => rustle(0.36, 71, 500, 2600),
	/** A slide whistle, rising. */ whistle: () => glide(0.9, (t) => 480 * (1350 / 480) ** ((t / 0.9) ** 1.2) * (1 + 0.012 * Math.sin(2 * Math.PI * 7 * t)), (t) => Math.min(1, t / 0.02, (0.9 - t) / 0.03)),
	/** The answer. */ ding: () => plus(bell(1046.5, 0), bell(1568, 0.09)),
	/** Something is wrong. */ wrong: () => plus(...[0, 0.17].map((at) => later(shape(filter(make(0.15, (t) => Math.sign(Math.sin(2 * Math.PI * 175 * t))), 'low', 1300), (t) => Math.min(1, t / 0.004, (0.15 - t) / 0.02) * 0.8), at))),
	sparkle: () => { const r = random(3); return plus(...Array.from({length: 11}, (_, i) => bell(1500 + r() * 2900, i * 0.045 + r() * 0.02, 0.5).map((v) => v * 0.4))); },
	thud: () => thud(),
	/** Cold: thin glass. */ ice: () => { const r = random(81); return plus(...Array.from({length: 9}, (_, i) => bell(2400 + r() * 2600, i * 0.03 + r() * 0.1, 0.4).map((v) => v * 0.35))); },
};
export const effects = Object.keys(all);
/** One effect, as loud as the others. */
export const effect = (name: string): Mono => { const x = all[name](), gain = 0.3 / peak(x); return x.map((v) => v * gain); };
