// What happens in the sample, whatever the style: six seconds in which a phone lies about its battery.
import {useEffect, useState} from 'react';
import {continueRender, delayRender, Easing, interpolate, spring, useCurrentFrame} from 'remotion';
import said from '../../public/made/samples/said.json';
import type {Pose} from './figure';

export const FPS = said.fps, LENGTH = Math.round(said.length * said.fps), W = 1080, H = 1920;
export const cues = said.cues;
const phones = said.lines.flatMap((l) => l.phones), clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/** Repeatable randomness: the same seed always gives the same number, from 0 to 1. */
export const rand = (seed: number) => { const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const go = (t: number, at: number, length: number, from = 0, to = 1, easing: (x: number) => number = Easing.bezier(0.16, 1, 0.3, 1)) => interpolate(t, [at, at + length], [from, to], {...clamp, easing});
/** Jumps past the end and settles, like something with weight. */
export const bounce = (t: number, at: number, stiffness = 170, damping = 13) => (t <= at ? 0 : spring({frame: (t - at) * FPS, fps: FPS, config: {stiffness, damping, mass: 0.8}}));

const open: Record<string, number> = {};
for (const [level, sounds] of [[1, 'aɑæʌIW'], [0.75, 'ɛAɔYQ'], [0.6, 'əɜɚᵊO'], [0.4, 'iɪeouʊɐ'], [0.32, 'lɹtdnszkɡŋhʤʧʃʒθðTj'], [0.14, 'fvw'], [0, 'mbp']] as const) for (const s of sounds) open[s] = level;
export const mouthAt = (t: number) => {
	let sum = 0, weight = 0;
	for (let k = -2; k <= 2; k++) { const at = t + k * 0.018, p = phones.find((x) => at >= x.start && at < x.end), w = 3 - Math.abs(k); sum += (p ? open[p.sound] ?? 0 : 0) * w; weight += w; }
	return sum / weight;
};
const roundAt = (t: number) => { const p = phones.find((x) => t >= x.start && t < x.end); return p && 'OQouʊwɹɔ'.includes(p.sound) ? 1 : 0; };

/** The three shots: the claim, the closer look, the truth. */
export const shots = {close: said.lines[1].start - 0.16, wide: said.lines[2].start - 0.06};
const mixed = (list: [number, number, number][]): [number, number] => list.reduce(([x, y], [w, a, b]) => [x + (a - x) * w, y + (b - y) * w] as [number, number], [0, 0]);
const headAt = (t: number) => {
	const point = bounce(t, cues.phone - 0.05), relax = go(t, 2.0, 0.35), doubt = go(t, shots.close + 0.05, 0.3) * (1 - go(t, shots.wide, 0.25)), cheer = bounce(t, cues.reveal - 0.08, 210, 12), calm = go(t, cues.reveal + 1.2, 0.4);
	return {point, relax, doubt, cheer, calm, tilt: Math.sin(t * 3.1) * 1.6 + point * (1 - relax) * 4 + doubt * 7 - cheer * (1 - calm) * 3 * Math.sin(t * 15)};
};

/** Everything that moves, at time `t` in seconds. */
export const perform = (t: number) => {
	const speaking = said.lines.some((l) => t > l.start && t < l.end) ? 1 : 0;
	const {point, relax, doubt, cheer, calm, tilt} = headAt(t), jump = cues.reveal - 0.02, air = 0.5, u = (t - jump) / air;
	const wave = Math.sin(t * 5) * 6, hop = u > 0 && u < 1 ? 4 * u * (1 - u) * 74 : 0, land = u >= 1 ? Math.exp(-(u - 1) * 7) * Math.cos((u - 1) * 13) : 0, ready = go(t, jump - 0.2, 0.14) * (1 - go(t, jump - 0.04, 0.05));
	const blink = [0.2, 1.95, 3.6, 5.9].reduce((most, at) => Math.max(most, 1 - Math.min(1, Math.abs(t - at) / 0.075)), 0);
	const door = go(t, shots.wide + 0.16, 0.34, 0, 0.16, Easing.inOut(Easing.quad)) + 0.84 * bounce(t, cues.reveal - 0.06, 120, 11);
	const pose: Pose = {
		bob: Math.sin(t * 5.2) * 3 + speaking * Math.abs(Math.sin(t * 9)) * -4 + ready * 26, lean: point * (1 - relax) * -2.5 + doubt * 5 + cheer * (1 - calm) * Math.sin(t * 16) * 2,
		tilt, swing: (headAt(t - 0.09).tilt - tilt) * 0.22 + (hop > 0 ? (u - 0.5) * 1.6 : 0) + land * 0.9, squash: ready * 0.05 + land * 0.055 - (u > 0 && u < 0.5 ? 0.035 : 0),
		turn: point * (1 - relax) * 0.95 + doubt * 1.05 + go(t, shots.wide, 0.2) * (1 - calm * 0.5) * 0.7, blink: Math.max(blink, doubt * 0.42), mouth: mouthAt(t), round: roundAt(t),
		smile: 0.45 + 0.55 * cheer - 0.6 * doubt, brow: 0.15 + go(t, cues.nose, 0.15) * (1 - relax) * 0.8 - doubt * 0.5 + cheer * 0.9 * (1 - calm * 0.6),
		right: mixed([[1, 158, -432 + wave], [point, 292, -590], [relax, 226, -470 + wave], [doubt, 34, -648], [go(t, shots.wide, 0.3), 240, -520 + wave], [cheer, 232, -806 + wave * 2], [calm, 268, -566 + wave]]),
		left: mixed([[1, -128, -404], [doubt, -96, -400], [cheer, -232, -806 - wave * 2], [calm, -136, -420]]),
		thinking: doubt > 0.4,
		rightHand: (point > 0.4 && relax < 0.5) || calm > 0.5 ? 'point' : doubt > 0.5 ? 'fist' : 'open', leftHand: cheer > 0.2 && calm < 0.5 ? 'open' : 'fist', bend: [-1 + 2 * Math.min(1, cheer) * (1 - calm), 1 - 2 * Math.min(1, cheer) * (1 - calm)],
	};
	return {
		pose, hop, speaking, doubt,
		phone: bounce(t, cues.phone - 0.06, 190, 13),
		/** How far the phone's nose has grown. */
		nose: go(t, cues.nose + 0.08, 0.95, 0, 1, Easing.bezier(0.3, 0, 0.3, 1)) * (1 - go(t, cues.reveal - 0.1, 0.2)),
		pulse: t > cues.number ? Math.exp(-(t - cues.number) * 5) * Math.cos((t - cues.number) * 18) : 0,
		/** How far the phone's front has swung open, with the batteries behind it. */
		door, truth: go(t, cues.reveal - 0.05, 0.5), hit: t > cues.reveal ? Math.exp(-(t - cues.reveal) * 7) : 0, slam: t > cues.nose ? Math.exp(-(t - cues.nose) * 9) : 0,
		/** Where the camera looks, and how close it is. */
		close: go(t, shots.close, 0.42, 0, 1, Easing.bezier(0.6, 0, 0.1, 1)) * (1 - go(t, shots.wide, 0.32, 0, 1, Easing.bezier(0.6, 0, 0.2, 1))),
	};
};
export type Act = ReturnType<typeof perform>;

/** The words on screen now, a line at a time, and which one is being said. */
export const captionAt = (t: number) => {
	const line = said.lines.find((l, i) => t >= l.start - 0.08 && t < (said.lines[i + 1]?.start ?? 99) - 0.08);
	return line?.words.map((w, i) => ({...w, on: t >= w.start - 0.03, now: t >= w.start - 0.03 && t < (line.words[i + 1]?.start ?? w.end + 0.15) - 0.03}));
};
/** The headline's words, and when each one lands. */
export const headline = [['YOUR', said.lines[0].words[0].start], ['PHONE', said.lines[0].words[1].start], ['IS', said.lines[0].words[2].start], ['LYING', cues.nose]] as [string, number][];

export const useTime = (fps = FPS) => Math.floor((useCurrentFrame() / FPS) * fps + 0.001) / fps;

/** Waits for the fonts, so that no frame is drawn without them. */
export const useFonts = (...fonts: string[]) => {
	const [hold] = useState(() => delayRender('fonts'));
	useEffect(() => { Promise.all(fonts.map((f) => document.fonts.load(f))).then(() => continueRender(hold)); }, []);
};

/** The path of battery number `i` after it jumps out: where it is, how it is turned, and how squashed. */
export const hopOut = (t: number, i: number) => {
	const start = cues.reveal + 0.02 + i * 0.07, u = t - start, side = [-1, 1, -1, 1, -1][i] ?? 1, far = [250, 96, 120, 190, 330][i] ?? 200, first = 0.62, high = [520, 640, 700, 560, 430][i] ?? 500;
	if (u <= 0) return null;
	const again = u - first, drop = [40, 30, 74, 86, 78][i] ?? 60;
	const y = u < first ? 4 * (u / first) * (1 - u / first) * high * (1 - 0.25 * (u / first)) + 250 * (1 - u / first) : Math.max(0, 4 * (again / 0.34) * (1 - again / 0.34) * 110) * (again < 0.34 ? 1 : 0);
	const x = side * far * Math.min(1, u / (first + 0.34)), landed = again > 0.34 ? Math.exp(-(again - 0.34) * 8) * Math.cos((again - 0.34) * 22) : again > 0 && again < 0.08 ? 1 - again / 0.08 : 0;
	return {x, y: -y + drop, turn: u < first ? (1 - u / first) * side * -300 : Math.sin(u * 9 + i) * 3, squash: landed * 0.22, size: Math.min(1, u / 0.12)};
};
