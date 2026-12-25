// Prepares the sound for the five style samples: node samples.ts
import {mkdirSync, writeFileSync} from 'node:fs';
import {limit, loudness, SR, writeWav} from './sound/dsp.ts';
import {ding, pop, sparkle, thud, whistle, whoosh} from './sound/effects.ts';
import {bands, play, type Event} from './sound/music.ts';
import {polish, say, type Phone, type Word} from './sound/voice.ts';
import {host, voices} from './src/identity.ts';

const FPS = 30, LENGTH = 6.6;
const script = [
	{at: 0.35, line: 'Your phone is *lying* to you!'},
	{at: 2.2, line: 'It says 1%…'},
	{at: 3.75, line: 'but there’s still *power* left!'},
];

const voice = new Float32Array(Math.round(LENGTH * SR)), track = new Float32Array(voice.length);
const lines: {start: number; end: number; words: Word[]; phones: Phone[]}[] = [];
for (const {at, line} of script) {
	const said = await say(line, voices[host.voice]);
	voice.set(said.audio, Math.round(at * SR));
	const move = <T extends {start: number; end: number}>(x: T) => ({...x, start: +(x.start + at).toFixed(3), end: +(x.end + at).toFixed(3)});
	lines.push({start: at, end: at + said.length, words: said.words.map(move), phones: said.phones.map(move)});
	console.log(at.toFixed(2), '→', (at + said.length).toFixed(2), said.words.map((w) => w.text).join(' '));
}
const word = (text: string) => lines.flatMap((l) => l.words).find((w) => w.text.startsWith(text))!;
const cues = {title: 0.1, phone: word('phone').start, nose: word('lying').start, number: word('1%').start, reveal: word('power').start};
console.log(cues);

const spoken = polish(voice);
const add = (x: Float32Array, at: number, gain: number) => { const i = Math.round(at * SR); for (let k = 0; k < x.length && i + k < track.length; k++) track[i + k] += x[k] * gain; };
add(whoosh(0.4, 2), cues.phone - 0.3, 0.22);
add(thud(), cues.nose, 0.3);
add(pop(0.8), cues.phone + 0.02, 0.4);
add(whistle(0.85, 480, 1350), cues.nose + 0.1, 0.34);
add(pop(1.3), cues.number, 0.35);
add(thud(), cues.reveal - 0.02, 0.35);
add(ding(), cues.reveal, 0.42);
add(sparkle(), cues.reveal + 0.08, 0.5);
// The tune tells the same story: a cheeky walk, a held breath, then a fanfare that starts exactly on the reveal.
const beat = cues.reveal / 8, tune: Event[] = [];
for (const [at, n] of [[0, 'C2'], [1, 'G2'], [2, 'A2'], [3, 'E2'], [3.5, 'G2'], [8, 'C2'], [9, 'G2'], [10, 'F2'], [11, 'G2'], [12, 'C2']] as const) tune.push([at, 'bass', n, 0.5, 0.5]);
for (const [at, all] of [[0.5, 'E4 G4 C5'], [1.5, 'E4 G4 C5'], [2.5, 'E4 A4 C5'], [3.5, 'D4 G4 B4'], [8.5, 'E4 G4 C5'], [9.5, 'E4 G4 C5'], [10.5, 'F4 A4 C5'], [11.5, 'D4 G4 B4']] as const) for (const n of all.split(' ')) tune.push([at, 'chord', n, 0.3, 0.13]);
for (const [at, n, l] of [[0, 'G4', 0.5], [0.5, 'A4', 0.5], [1, 'C5', 0.5], [2, 'E5', 0.5], [2.5, 'D5', 0.5], [3, 'C5', 0.5], [3.5, 'B4', 0.5], [8, 'C5', 0.5], [8.5, 'E5', 0.5], [9, 'G5', 0.5], [9.5, 'E5', 0.5], [10, 'A5', 0.5], [10.5, 'G5', 0.5], [11, 'B5', 0.5], [12, 'C6', 1]] as const) tune.push([at, 'lead', n, l, at < 8 ? 0.2 : 0.27]);
for (const [at, n] of [[4, 'Ab2'], [5, 'G2'], [6, 'Ab2'], [7, 'G2']] as const) tune.push([at, 'bass', n, 0.35, 0.34]);
for (const [at, n] of [[4.5, 'Eb5'], [5.5, 'D5'], [6.5, 'Eb5'], [6.75, 'F5'], [7, 'F#5'], [7.25, 'G5'], [7.5, 'Ab5'], [7.75, 'B5']] as const) tune.push([at, 'lead', n, 0.22, 0.13]);
for (const at of [0, 2, 8, 9, 10, 11, 12]) tune.push([at, 'kick', '-', 1, 0.62]);
for (const at of [1, 3, 9, 11, 7.25, 7.5, 7.75]) tune.push([at, 'snare', '-', 1, at < 8 && at > 7 ? 0.2 : 0.34]);
for (let at = 0; at < 12; at += 0.5) tune.push([at, 'hat', '-', 1, at >= 4 && at < 8 ? 0.1 : 0.17]);

mkdirSync('public/made/samples', {recursive: true});
for (const [style, band] of Object.entries(bands)) {
	// The music steps back whenever the voice is there.
	const music = play(tune, band, beat, LENGTH), gain = 10 ** ((-21.5 - loudness(music)) / 20), out = new Float32Array(track.length);
	let duck = 1;
	for (let i = 0; i < out.length; i++) { const talking = lines.some((l) => i / SR > l.start - 0.06 && i / SR < l.end); duck += ((talking ? 0.62 : 1.1) - duck) * 0.0004; out[i] = spoken[i] + track[i] + music[i] * gain * duck; }
	limit([out]);
	writeWav(`public/made/samples/${style}.wav`, out);
}
writeFileSync('public/made/samples/said.json', JSON.stringify({fps: FPS, length: LENGTH, cues, lines}));
