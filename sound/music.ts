// The music. A tune is a list of notes with a job each (bass, chord, lead, drums); a band decides how each job sounds.
import {filter, random, seconds, SR, type Mono} from './dsp.ts';

type Note = (freq: number, length: number, loud: number) => Mono;
type Band = {bass: Note; chord: Note; lead: Note; kick: Note; snare: Note; hat: Note; swing?: number};

const names: Record<string, number> = {C: -9, 'C#': -8, D: -7, Eb: -6, E: -5, F: -4, 'F#': -3, G: -2, Ab: -1, A: 0, Bb: 1, B: 2};
export const hz = (note: string) => 440 * 2 ** ((names[note.slice(0, -1)] + (Number(note.at(-1)) - 4) * 12) / 12);
const make = (length: number, at: (t: number) => number): Mono => { const n = seconds(length); return Float32Array.from({length: n}, (_, i) => at(i / SR) * Math.min(1, i / 60, (n - i) / 400)); };
const wave = (f: number, t: number, parts: [number, number, number][]) => parts.reduce((sum, [k, a, d]) => (f * k > 15000 ? sum : sum + a * Math.sin(2 * Math.PI * f * k * t) * Math.exp(-d * t)), 0);
const noise = (length: number, seed: number) => { const r = random(seed); return make(length, () => r() * 2 - 1); };
const square = (f: number, t: number, duty = 0.5) => { let y = 0; for (let k = 1; k < 24 && f * k < 14000; k++) y += (Math.sin(Math.PI * k * duty) / k) * Math.cos(2 * Math.PI * f * k * t); return y * 1.1; };
const saw = (f: number, t: number) => { let y = 0; for (let k = 1; k < 22 && f * k < 13000; k++) y += Math.sin(2 * Math.PI * f * k * t) / k; return y * 0.6; };

const kick: Note = (_, __, v) => { let p = 0; return make(0.3, (t) => { p += (2 * Math.PI * (48 + 110 * Math.exp(-t * 32))) / SR; return Math.sin(p) * Math.exp(-t * 11) * v; }); };
const brush = (length: number, low: number, seed: number): Note => (_, __, v) => { const n = filter(noise(length, seed), 'high', low); return n.map((x, i) => x * Math.exp((-i / SR) * (4.2 / length)) * v); };
const clap: Note = (_, __, v) => { const n = filter(noise(0.22, 21), 'band', 1700, 0.8); return n.map((x, i) => { const t = i / SR; return x * [0, 0.011, 0.023].reduce((s, d) => s + (t > d ? Math.exp(-(t - d) * (d > 0.02 ? 24 : 170)) : 0), 0) * v * 1.6; }); };

const marimba: Note = (f, _, v) => make(0.7, (t) => wave(f, t, [[1, 1, 6], [3.93, 0.32, 14], [9.2, 0.1, 34]]) * v);
const toy: Note = (f, _, v) => make(1.0, (t) => wave(f, t, [[1, 0.9, 4.4], [2.76, 0.42, 8], [5.4, 0.24, 15], [8.93, 0.12, 24]]) * v);
const pluck: Note = (f, l, v) => make(Math.min(0.55, l + 0.25), (t) => wave(f, t, [[1, 1, 7], [2, 0.55, 10], [3, 0.36, 13], [4, 0.2, 17], [5, 0.12, 21]]) * v);
const brass: Note = (f, l, v) => filter(make(l + 0.08, (t) => Math.tanh(1.7 * (saw(f, t) + saw(f * 1.004, t))) * Math.min(1, t / 0.025) * Math.min(1, (l + 0.08 - t) / 0.07) * v), 'low', 3200, 0.8);
const upright: Note = (f, l, v) => make(Math.min(0.7, l + 0.2), (t) => Math.tanh(1.4 * wave(f, t, [[1, 1, 4], [2, 0.5, 8], [3, 0.22, 14]])) * v);
const tuba: Note = (f, l, v) => make(l * 0.8 + 0.05, (t) => Math.tanh(1.6 * (Math.sin(2 * Math.PI * f * t) + 0.5 * Math.sin(4 * Math.PI * f * t) + 0.25 * Math.sin(6 * Math.PI * f * t))) * Math.min(1, t / 0.02) * Math.min(1, (l * 0.8 + 0.05 - t) / 0.05) * v * 0.8);
const funk: Note = (f, l, v) => { const x = make(l * 0.9 + 0.04, (t) => (saw(f, t) + 0.6 * Math.sin(2 * Math.PI * f * t)) * Math.exp(-t * 4)); return filter(x, 'low', 900, 1.6).map((y) => Math.tanh(y * 1.8) * v); };
const chip = (duty: number, decay: number): Note => (f, l, v) => make(l * 0.92, (t) => square(f, t, duty) * Math.exp(-t * decay) * v * 0.55);

export const bands: Record<string, Band> = {
	Flat: {bass: (f, l, v) => make(l * 0.9, (t) => Math.sin(2 * Math.PI * f * t) * Math.exp(-t * 3) * v), chord: marimba, lead: (f, l, v) => { const a = marimba(f, l, v), b = toy(f * 2, l, v * 0.35); return a.map((x, i) => x + (b[i] ?? 0)); }, kick, snare: clap, hat: brush(0.05, 7500, 3)},
	Comic: {bass: funk, chord: (f, l, v) => brass(f, Math.min(l, 0.16), v * 0.8), lead: brass, kick, snare: clap, hat: brush(0.045, 7000, 4)},
	Paper: {bass: upright, chord: pluck, lead: pluck, kick: (f, l, v) => kick(f, l, v * 0.7), snare: brush(0.16, 1800, 5), hat: brush(0.07, 5200, 6), swing: 0.12},
	Pixel: {bass: chip(0.5, 2), chord: chip(0.125, 7), lead: chip(0.25, 1.6), kick: (f, l, v) => kick(f, l, v * 0.9), snare: (_, __, v) => { const r = random(8); let hold = 0; return make(0.13, (t) => { if (Math.floor(t * 11000) !== Math.floor((t - 1 / SR) * 11000)) hold = r() > 0.5 ? 1 : -1; return hold * Math.exp(-t * 26) * v * 0.6; }); }, hat: (_, __, v) => { const r = random(9); return make(0.035, (t) => (r() > 0.5 ? 1 : -1) * Math.exp(-t * 120) * v * 0.5); }},
	Clay: {bass: tuba, chord: (f, l, v) => pluck(f, l, v * 0.8), lead: toy, kick: (f, l, v) => kick(f, l, v * 0.8), snare: (_, __, v) => { const wood = make(0.09, (t) => (Math.sin(2 * Math.PI * 910 * t) + 0.6 * Math.sin(2 * Math.PI * 1420 * t)) * Math.exp(-t * 60) * v * 0.6); return wood; }, hat: brush(0.06, 6000, 7)},
};

export type Event = [beat: number, job: keyof Omit<Band, 'swing'>, note: string, length: number, loud: number];
/** Plays a tune. Every beat lasts `beat` seconds. */
export const play = (events: Event[], band: Band, beat: number, length: number): Mono => {
	const out = new Float32Array(seconds(length));
	for (const [at, job, note, long, loud] of events) {
		const late = band.swing && Math.abs((at % 1) - 0.5) < 0.01 ? band.swing : 0, x = band[job](note === '-' ? 0 : hz(note), long * beat, loud), i = Math.round((at + late) * beat * SR);
		for (let k = 0; k < x.length && i + k < out.length; k++) if (i + k >= 0) out[i + k] += x[k];
	}
	return out;
};
