// Sound effects made from nothing but maths, so there is nothing to license.
import {filter, random, seconds, SR, type Mono} from './dsp.ts';

const make = (length: number, at: (t: number, i: number) => number): Mono => Float32Array.from({length: seconds(length)}, (_, i) => at(i / SR, i));
const noise = (length: number, seed: number) => { const r = random(seed); return make(length, () => r() * 2 - 1); };
const shape = (x: Mono, at: (t: number) => number): Mono => x.map((v, i) => v * at(i / SR));
const plus = (...all: Mono[]): Mono => make(Math.max(...all.map((x) => x.length)) / SR, (_, i) => all.reduce((sum, x) => sum + (x[i] ?? 0), 0));
/** A tone whose pitch follows `freq(t)`. */
const glide = (length: number, freq: (t: number) => number, loud: (t: number) => number): Mono => { let p = 0; return make(length, (t) => { p += (2 * Math.PI * freq(t)) / SR; return Math.sin(p) * loud(t); }); };

/** Something small appears. */
export const pop = (pitch = 1): Mono => glide(0.14, (t) => pitch * (280 + 720 * Math.min(1, t / 0.05)), (t) => Math.min(1, t / 0.002) * Math.exp(-t * 34) * 0.8);

/** Something moves past quickly. */
export const whoosh = (length = 0.35, seed = 1): Mono => {
	const n = noise(length, seed), low = filter(n, 'band', 700, 0.8), high = filter(n, 'band', 2600, 0.8);
	return low.map((v, i) => { const u = i / low.length; return (v * (1 - u) + high[i] * u) * Math.sin(Math.PI * u) ** 2 * 1.3; });
};

/** A slide whistle, rising. */
export const whistle = (length = 0.7, from = 520, to = 1500): Mono => {
	const air = filter(noise(length, 5), 'band', 2400, 1.5);
	const tone = glide(length, (t) => from * (to / from) ** ((t / length) ** 1.2) * (1 + 0.012 * Math.sin(2 * Math.PI * 7 * t)), (t) => Math.min(1, t / 0.02) * Math.min(1, (length - t) / 0.03) * 0.42);
	return tone.map((v, i) => v + air[i] * 0.05 * Math.min(1, (length - i / SR) / 0.03));
};

/** Two bright bells: something good is revealed. */
export const ding = (root = 1046.5): Mono => {
	const bell = (f: number, at: number) => make(1.3, (t) => (t < at ? 0 : [1, 2.01, 3.02, 5.1].reduce((sum, k, i) => sum + (Math.sin(2 * Math.PI * f * k * (t - at)) * Math.exp(-(t - at) * (4 + i * 4))) / (1 + i * 1.8), 0) * Math.min(1, (t - at) / 0.002)));
	return shape(plus(bell(root, 0), bell(root * 1.5, 0.09)), () => 0.3);
};

/** Something heavy lands. */
export const thud = (): Mono => plus(glide(0.35, (t) => 52 + 110 * Math.exp(-t * 30), (t) => Math.exp(-t * 11) * 0.95), shape(filter(noise(0.35, 9), 'low', 1400), (t) => Math.exp(-t * 60) * 0.5));

/** A quick shimmer of falling sparks. */
export const sparkle = (seed = 3): Mono => {
	const r = random(seed), notes = Array.from({length: 11}, (_, i) => ({at: i * 0.045 + r() * 0.02, f: 1500 + r() * 2900}));
	return make(0.95, (t) => notes.reduce((sum, n) => (t < n.at ? sum : sum + Math.sin(2 * Math.PI * n.f * (t - n.at)) * Math.exp(-(t - n.at) * 17)), 0) * 0.11);
};
