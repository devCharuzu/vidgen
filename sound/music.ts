// The channel's own tune: a small paper detective band of plucked strings, an upright bass and brushes. It is written to fit each video,
// and it is the same in all of them, like the host and the voice.
import {filter, random, seconds, SR, type Mono} from './dsp.ts';

type Note = (freq: number, length: number, loud: number) => Mono;
const names: Record<string, number> = {C: -9, 'C#': -8, D: -7, 'D#': -6, E: -5, F: -4, 'F#': -3, G: -2, 'G#': -1, A: 0, 'A#': 1, B: 2};
const hz = (note: string) => 440 * 2 ** ((names[note.slice(0, -1)] + (Number(note.at(-1)) - 4) * 12) / 12);
const make = (length: number, at: (t: number) => number): Mono => { const n = seconds(length); return Float32Array.from({length: n}, (_, i) => at(i / SR) * Math.min(1, i / 60, (n - i) / 400)); };
const wave = (f: number, t: number, parts: [number, number, number][]) => parts.reduce((sum, [k, a, d]) => (f * k > 15000 ? sum : sum + a * Math.sin(2 * Math.PI * f * k * t) * Math.exp(-d * t)), 0);
const noise = (length: number, seed: number) => { const r = random(seed); return make(length, () => r() * 2 - 1); };

const pluck: Note = (f, l, v) => make(Math.min(0.6, l + 0.3), (t) => wave(f, t, [[1, 1, 6.5], [2, 0.55, 9.5], [3, 0.34, 13], [4, 0.2, 17], [5, 0.12, 21]]) * v);
const chime: Note = (f, _, v) => make(1.1, (t) => wave(f, t, [[1, 0.8, 4.2], [2.76, 0.36, 8], [5.4, 0.2, 15]]) * v);
const upright: Note = (f, l, v) => make(Math.min(0.75, l + 0.22), (t) => Math.tanh(1.4 * wave(f, t, [[1, 1, 3.6], [2, 0.5, 7.5], [3, 0.22, 13]])) * v);
const kick: Note = (_, __, v) => { let p = 0; return make(0.28, (t) => { p += (2 * Math.PI * (46 + 90 * Math.exp(-t * 32))) / SR; return Math.sin(p) * Math.exp(-t * 12) * v; }); };
const brush = (length: number, low: number, seed: number): Note => (_, __, v) => filter(noise(length, seed), 'high', low).map((x, i) => x * Math.exp((-i / SR) * (4.2 / length)) * v);
const jobs = {bass: upright, chord: pluck, lead: pluck, chime, kick, snare: brush(0.17, 1800, 5), hat: brush(0.07, 5200, 6)};
type Job = keyof typeof jobs;

const BEAT = 60 / 104, SWING = 0.13;
/** Eight bars that go round: the walking bass, the chord, and the tune (beat, note). */
const bars: {bass: string[]; chord: string[]; tune: [number, string][]}[] = [
	{bass: ['A2', 'E3', 'C3', 'E3'], chord: ['A3', 'C4', 'E4'], tune: [[0, 'A4'], [0.5, 'C5'], [1, 'E5'], [2, 'F5'], [2.5, 'E5']]},
	{bass: ['D3', 'A2', 'F2', 'A2'], chord: ['A3', 'D4', 'F4'], tune: [[0, 'D5'], [1, 'F5'], [1.5, 'E5'], [2.5, 'D5']]},
	{bass: ['E2', 'B2', 'G#2', 'B2'], chord: ['G#3', 'B3', 'E4'], tune: [[0, 'B4'], [0.5, 'D5'], [1, 'E5'], [2, 'G#4']]},
	{bass: ['A2', 'C3', 'E3', 'G3'], chord: ['A3', 'C4', 'E4'], tune: [[0, 'A4'], [2.5, 'E4'], [3, 'A4']]},
	{bass: ['F2', 'C3', 'A2', 'C3'], chord: ['A3', 'C4', 'F4'], tune: [[0, 'C5'], [0.5, 'A4'], [1, 'C5'], [2, 'F5'], [3, 'E5']]},
	{bass: ['D3', 'F3', 'A2', 'D3'], chord: ['A3', 'D4', 'F4'], tune: [[0, 'D5'], [1.5, 'A4'], [2, 'D5'], [3, 'F5']]},
	{bass: ['E2', 'G#2', 'B2', 'D3'], chord: ['G#3', 'D4', 'E4'], tune: [[0, 'E5'], [1, 'D5'], [2, 'B4'], [3, 'G#4']]},
	{bass: ['A2', 'E2', 'A2', 'E2'], chord: ['A3', 'C4', 'E4'], tune: [[0, 'A4'], [2, 'A4'], [2.5, 'A4']]},
];

/** Music for `length` seconds. It starts sparse, opens up, thins out now and then so it never tires the ear, and ends on time. */
export const music = (length: number): Mono => {
	const out = new Float32Array(seconds(length)), last = Math.max(4, Math.floor((length - 1.5) / BEAT)), end = length - 1.35;
	const add = (beat: number, job: Job, note: string, long: number, loud: number, at = (beat + (Math.abs((beat % 1) - 0.5) < 0.01 ? SWING : 0)) * BEAT) => { const x = jobs[job](note ? hz(note) : 0, long * BEAT, loud), i = Math.round(at * SR); for (let k = 0; k < x.length && i + k < out.length; k++) if (i + k >= 0) out[i + k] += x[k]; };
	for (let beat = 0; beat < last; beat++) {
		const bar = Math.floor(beat / 4), b = beat % 4, now = bars[bar % 8], round = Math.floor(bar / 8), part = Math.floor(bar / 4), full = part % 3 !== 0, sings = part % 3 === 1;
		if (beat * BEAT > end - 0.3) break;
		add(beat, 'bass', now.bass[b], 0.5, b % 2 ? 0.36 : 0.46);
		add(beat, 'hat', '', 1, 0.11); add(beat + 0.5, 'hat', '', 1, 0.07);
		if (b % 2 === 0) add(beat, 'kick', '', 1, 0.4); else add(beat, 'snare', '', 1, full ? 0.24 : 0.15);
		if (full && b % 2) for (const n of now.chord) add(beat + (b === 3 ? 0.5 : 0), 'chord', n, 0.3, 0.12);
		if (sings) for (const [at, n] of now.tune) if (Math.floor(at) === b) add(beat - b + at, round % 2 ? 'chime' : 'lead', n, 0.5, 0.17);
	}
	for (const [i, n] of ['A2', 'E3', 'A3', 'C4', 'E4', 'B4'].entries()) add(0, i < 1 ? 'bass' : 'chord', n, 1.6, i < 1 ? 0.5 : 0.2, end + i * 0.028);
	add(0, 'chime', 'E5', 1, 0.16, end + 0.2);
	return out;
};
