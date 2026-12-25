// Small audio tools: filters, a compressor, a reverb, and WAV files. Everything is 48 kHz.
import {writeFileSync} from 'node:fs';

export const SR = 48000;
export type Mono = Float32Array;
export type Stereo = [Mono, Mono];

export const seconds = (s: number) => Math.round(s * SR);
export const db = (x: number) => 10 ** (x / 20);

/** Repeatable noise, so that the same video always sounds the same. */
export const random = (seed: number) => () => {
	seed = (seed + 0x6d2b79f5) | 0;
	let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
	t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
	return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

type Kind = 'low' | 'high' | 'band' | 'peak' | 'lowshelf' | 'highshelf';

/** One filter from the Audio EQ Cookbook. */
export const filter = (x: Mono, kind: Kind, freq: number, q = 0.707, gain = 0): Mono => {
	const w = (2 * Math.PI * Math.min(freq, SR * 0.49)) / SR, cos = Math.cos(w), a = Math.sin(w) / (2 * q), A = 10 ** (gain / 40), s = 2 * Math.sqrt(A) * a;
	const [b0, b1, b2, a0, a1, a2] = {
		low: [(1 - cos) / 2, 1 - cos, (1 - cos) / 2, 1 + a, -2 * cos, 1 - a],
		high: [(1 + cos) / 2, -(1 + cos), (1 + cos) / 2, 1 + a, -2 * cos, 1 - a],
		band: [a, 0, -a, 1 + a, -2 * cos, 1 - a],
		peak: [1 + a * A, -2 * cos, 1 - a * A, 1 + a / A, -2 * cos, 1 - a / A],
		lowshelf: [A * (A + 1 - (A - 1) * cos + s), 2 * A * (A - 1 - (A + 1) * cos), A * (A + 1 - (A - 1) * cos - s), A + 1 + (A - 1) * cos + s, -2 * (A - 1 + (A + 1) * cos), A + 1 + (A - 1) * cos - s],
		highshelf: [A * (A + 1 + (A - 1) * cos + s), -2 * A * (A - 1 + (A + 1) * cos), A * (A + 1 + (A - 1) * cos - s), A + 1 - (A - 1) * cos + s, 2 * (A - 1 - (A + 1) * cos), A + 1 - (A - 1) * cos - s],
	}[kind];
	const y = new Float32Array(x.length);
	let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
	for (let i = 0; i < x.length; i++) {
		const v = (b0 * x[i] + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2) / a0;
		x2 = x1; x1 = x[i]; y2 = y1; y1 = v; y[i] = v;
	}
	return y;
};

/** Evens out loud and quiet parts. `threshold` is in dB. */
export const compress = (x: Mono, threshold: number, ratio: number, attack = 0.004, release = 0.09): Mono => {
	const y = new Float32Array(x.length), up = Math.exp(-1 / (attack * SR)), down = Math.exp(-1 / (release * SR));
	let level = 0;
	for (let i = 0; i < x.length; i++) {
		const v = Math.abs(x[i]);
		level = v > level ? up * level + (1 - up) * v : down * level + (1 - down) * v;
		const over = 20 * Math.log10(level + 1e-9) - threshold;
		y[i] = x[i] * (over > 0 ? db(over * (1 / ratio - 1)) : 1);
	}
	return y;
};

/** Reads `x` at another speed with a windowed sinc, so nothing folds back into the sound. `step` is input samples for each output sample. */
export const resample = (x: Mono, step: number): Mono => {
	const n = Math.floor(x.length / step), y = new Float32Array(n), half = 12, cut = Math.min(1, 1 / step);
	for (let i = 0; i < n; i++) {
		const at = i * step, k = Math.floor(at);
		let sum = 0, weight = 0;
		for (let j = k - half + 1; j <= k + half; j++) {
			const d = at - j, p = Math.PI * d * cut, w = (d === 0 ? 1 : Math.sin(p) / p) * (0.5 + 0.5 * Math.cos((Math.PI * d) / half));
			weight += w;
			if (j >= 0 && j < x.length) sum += x[j] * w;
		}
		y[i] = sum / weight;
	}
	return y;
};

const fft = (re: Float64Array, im: Float64Array, inverse = false) => {
	const n = re.length;
	for (let i = 1, j = 0; i < n; i++) {
		let bit = n >> 1;
		for (; j & bit; bit >>= 1) j ^= bit;
		j ^= bit;
		if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; }
	}
	for (let len = 2; len <= n; len <<= 1) {
		const ang = ((inverse ? 2 : -2) * Math.PI) / len, half = len / 2;
		const cos = new Float64Array(half), sin = new Float64Array(half);
		for (let k = 0; k < half; k++) { cos[k] = Math.cos(ang * k); sin[k] = Math.sin(ang * k); }
		for (let i = 0; i < n; i += len) for (let k = 0; k < half; k++) {
			const a = i + k, b = a + half, r = re[b] * cos[k] - im[b] * sin[k], m = re[b] * sin[k] + im[b] * cos[k];
			re[b] = re[a] - r; im[b] = im[a] - m; re[a] += r; im[a] += m;
		}
	}
	if (inverse) for (let i = 0; i < n; i++) { re[i] /= n; im[i] /= n; }
};

/** Puts `x` in the room described by `room`, a recording of its echo. */
export const convolve = (x: Mono, room: Mono): Mono => {
	const block = 2 ** Math.ceil(Math.log2(room.length)), n = block * 2, y = new Float32Array(x.length);
	const rr = new Float64Array(n), ri = new Float64Array(n);
	rr.set(room); fft(rr, ri);
	for (let at = 0; at < x.length; at += block) {
		const re = new Float64Array(n), im = new Float64Array(n);
		re.set(x.subarray(at, Math.min(x.length, at + block)));
		if (re.every((v) => v === 0)) continue;
		fft(re, im);
		for (let i = 0; i < n; i++) { const a = re[i], b = im[i]; re[i] = a * rr[i] - b * ri[i]; im[i] = a * ri[i] + b * rr[i]; }
		fft(re, im, true);
		for (let i = 0; i < n && at + i < y.length; i++) y[at + i] += re[i];
	}
	return y;
};

/** A soft room that fades out in `length` seconds. */
export const makeRoom = (length: number, seed: number, low = 250, high = 7500): Mono => {
	const noise = random(seed), x = new Float32Array(seconds(length));
	for (let i = seconds(0.008); i < x.length; i++) x[i] = (noise() * 2 - 1) * Math.exp((-6.9 * i) / x.length);
	const y = filter(filter(x, 'high', low), 'low', high);
	const power = Math.sqrt(y.reduce((sum, v) => sum + v * v, 0));
	return y.map((v) => v / power);
};

export const peak = (...channels: Mono[]) => channels.reduce((most, c) => { for (const v of c) most = Math.max(most, Math.abs(v)); return most; }, 0);

/** Loudness as streaming services measure it (ITU-R BS.1770), in LUFS. */
export const loudness = (...channels: Mono[]): number => {
	const k = channels.map((c) => filter(filter(c, 'highshelf', 1682, 0.7072, 4), 'high', 38, 0.5));
	const size = seconds(0.4), hop = seconds(0.1), blocks: number[] = [];
	for (let i = 0; i + size <= k[0].length; i += hop) {
		let sum = 0;
		for (const c of k) for (let j = i; j < i + size; j++) sum += c[j] * c[j];
		blocks.push(sum / size);
	}
	const level = (p: number) => -0.691 + 10 * Math.log10(p + 1e-12), mean = (b: number[]) => b.reduce((x, y) => x + y, 0) / Math.max(1, b.length);
	const heard = blocks.filter((p) => level(p) > -70), gate = level(mean(heard)) - 10;
	return level(mean(heard.filter((p) => level(p) > gate)));
};

/** Keeps every sample under `ceiling` by turning the sound down just before each peak. */
export const limit = (channels: Mono[], ceiling = 0.89): void => {
	const n = channels[0].length, ahead = seconds(0.004), release = Math.exp(-1 / (0.07 * SR));
	const need = new Float32Array(n);
	for (let i = 0; i < n; i++) { let most = 0; for (const c of channels) most = Math.max(most, Math.abs(c[i])); need[i] = most > ceiling ? ceiling / most : 1; }
	let gain = 1;
	const line = new Float32Array(n);
	for (let i = 0; i < n; i++) {
		let least = 1;
		if (need[Math.min(n - 1, i + ahead)] < gain || need[i] < 1) for (let j = i; j <= Math.min(n - 1, i + ahead); j++) least = Math.min(least, need[j]);
		gain = least < gain ? Math.max(least, gain - (gain - least) * 0.03 - 1e-4) : 1 - (1 - gain) * release;
		line[i] = Math.min(gain, need[i]);
	}
	for (const c of channels) for (let i = 0; i < n; i++) c[i] *= line[i];
};

export const writeWav = (path: string, ...channels: Mono[]) => {
	const n = channels[0].length, c = channels.length, b = Buffer.alloc(44 + n * c * 2);
	b.write('RIFF', 0); b.writeUInt32LE(36 + n * c * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(c, 22);
	b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * c * 2, 28); b.writeUInt16LE(c * 2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * c * 2, 40);
	for (let i = 0; i < n; i++) for (let j = 0; j < c; j++) b.writeInt16LE(Math.round(Math.max(-1, Math.min(1, channels[j][i])) * 32767), 44 + (i * c + j) * 2);
	writeFileSync(path, b);
};
