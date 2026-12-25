// Turns a line of the script into speech, and says exactly when each word and each sound happens.
import {readFileSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createBart, createG2P, createTagger, createTokenizer, Lexicon, normalize} from 'misaki-js';
import ort from 'onnxruntime-node';
import {host, type Voice} from '../src/identity.ts';
import {compress, db, filter, loudness, resample, SR, type Mono} from './dsp.ts';

/** `strong` words are the ones between *stars* in the script. */
export type Word = {text: string; strong: boolean; start: number; end: number};
/** One speech sound, in the alphabet of the voice model. */
export type Phone = {sound: string; stress: boolean; start: number; end: number};
export type Said = {audio: Mono; words: Word[]; phones: Phone[]; length: number};

/** The number the model knows each sound by: runs of sounds, each with the number of its first one. */
const alphabet = new Map(([[1, ";:,.!?"], [9, "—…\"()“” \u0303ʣʥʦʨᵝꭧAI"], [31, "O"], [33, "Q"], [35, "ST"], [39, "W"], [41, "Yᵊabcdef"], [50, "hijklmnopqrstuvwxyzɑɐɒæ"], [75, "βɔɕç"], [80, "ɖðʤə"], [85, "ɚɛɜ"], [90, "ɟ"], [92, "ɡ"], [99, "ɥ"], [101, "ɨɪʝ"], [110, "ɯɰŋɳɲɴø"], [118, "ɸθœ"], [123, "ɹ"], [125, "ɾɻ"], [128, "ʁɽʂʃʈʧ"], [135, "ʊʋ"], [138, "ʌɣɤ"], [142, "χʎ"], [147, "ʒʔ"], [156, "ˈˌː"], [162, "ʰ"], [164, "ʲ"], [169, "↓"], [171, "→↗↘"], [177, "ᵻ"]] as [number, string][]).flatMap(([first, run]) => [...run].map((sound, i) => [sound, first + i] as const)));

const data = join(dirname(fileURLToPath(import.meta.resolve('misaki-js'))), '../data');
const json = (name: string) => JSON.parse(readFileSync(join(data, name), 'utf8'));
const floats = (path: string) => { const b = readFileSync(path); return new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)); };
const models = join(import.meta.dirname, '../models');

let tools: ReturnType<typeof load> | undefined;
const load = async () => ({
	tokenize: createTokenizer(json('spacy-tokenizer.json')),
	tag: createTagger(json('tagger.json')),
	sounds: createG2P({lexicon: new Lexicon({gold: json('us_gold.json'), silver: json('us_silver.json'), british: false}), fallback: createBart(json('bart-us.json'), floats(join(data, 'bart-us.bin')))}),
	model: await ort.InferenceSession.create(join(models, 'voice.onnx')),
});

/**
 * Splits a line into the words people see and how each one is said. `*so*` is strong, and `[GIF](jif)` shows one thing and says another.
 * Between slashes are the sounds themselves, which is how Tagalog is written: `[kumusta](/kumustˈa/)`, with ˈ before the vowel that is stressed.
 */
export const parse = (line: string) => {
	let strong = false;
	return [...line.matchAll(/\*?\[([^\]]+)\]\(([^)]+)\)[^\s]*|\S+/g)].map(([raw, shown, said]) => {
		const opens = raw.startsWith('*'), closes = /\*[^\w*]*$/.test(raw.slice(opens ? 1 : 0));
		if (opens) strong = true;
		const tail = shown ? raw.slice(raw.indexOf(')') + 1).replaceAll('*', '') : '';
		const text = shown ? shown + tail : raw.replaceAll('*', '');
		const word = {text, said: said ? said + tail : text.replace(host.name, host.said), strong};
		if (closes) strong = false;
		return word;
	}).filter((w) => w.text);
};

export const say = async (line: string, voice: Voice): Promise<Said> => {
	const {tokenize, tag, sounds, model} = await (tools ??= load());
	const shown = parse(line);

	const ids: number[] = [], letters: {sound: string; word: number}[] = [];
	const add = (text: string, word: number) => { for (const sound of text) { const id = alphabet.get(sound); if (id !== undefined) { ids.push(id); letters.push({sound, word}); } } };
	const exact = (i: number) => /^\/(.+)\/([^/]*)$/.exec(shown[i]?.said ?? '');
	for (let from = 0; from < shown.length;) {
		if (from) add(' ', from - 1);
		const sounded = exact(from);
		if (sounded) { add(sounded[1] + sounded[2], from++); continue; }
		let to = from + 1;
		while (to < shown.length && !exact(to)) to++;
		// One word on screen can be several when spoken: "1%" is "one percent". `owner` remembers which word each spoken one belongs to.
		const owner = shown.slice(from, to).flatMap((w, i) => Array<number>(normalize(w.said).trim().split(/\s+/).length).fill(from + i));
		const raw = tokenize(normalize(shown.slice(from, to).map((w) => w.said).join(' '))), tags = tag(raw.map((t: {text: string}) => t.text));
		let piece = 0;
		for (const t of sounds(raw.map((t: object, i: number) => ({...t, tag: tags[i]}))).tokens) {
			add((t.phonemes ?? '') + (t.whitespace ? ' ' : ''), owner[Math.min(piece, owner.length - 1)]);
			if (t.whitespace) piece++;
		}
		from = to;
	}
	if (ids.length > 500) throw new Error(`This line is too long to say in one go. Split it in two: "${line.slice(0, 60)}…"`);

	const look = new Float32Array(256);
	for (const [name, share] of Object.entries(voice.mix)) {
		const all = floats(join(models, `${name}.bin`));
		for (let i = 0; i < 256; i++) look[i] += all[ids.length * 256 + i] * share;
	}
	const out = await model.run({
		input_ids: new ort.Tensor('int64', BigInt64Array.from([0, ...ids, 0].map(BigInt)), [1, ids.length + 2]),
		style: new ort.Tensor('float32', look, [1, 256]),
		speed: new ort.Tensor('float32', [voice.speed / voice.lift], [1]),
	});

	// Each length is in steps of 1/40 second. The sound itself starts three steps earlier than the lengths say, as in Kokoro's own code.
	const lengths = out['/encoder/Clip_output_0'].data as Float32Array;
	const time = (steps: number) => Math.max(0, steps - 3) / 40 / voice.lift;
	const phones: Phone[] = [], words: Word[] = shown.map(({text, strong}) => ({text, strong, start: Infinity, end: 0}));
	let at = lengths[0], stress = false;
	letters.forEach(({sound, word}, i) => {
		const start = time(at), end = time((at += lengths[i + 1]));
		if ('ˈˌː'.includes(sound)) {
			stress ||= sound === 'ˈ';
			if (sound === 'ː' && phones.length) phones[phones.length - 1].end = end;
			return;
		}
		phones.push({sound, stress, start, end});
		stress = false;
		if (/[\s;:,.!?—…"()“”]/.test(sound)) return;
		words[word].start = Math.min(words[word].start, start);
		words[word].end = Math.max(words[word].end, end);
	});
	words.forEach((w, i) => { if (w.start === Infinity) w.start = w.end = words[i - 1]?.end ?? 0; });

	// Cut the silence around the line, so that the edit decides where the pauses go.
	const from = Math.max(0, words[0].start - 0.06), to = words[words.length - 1].end + 0.14;
	const audio = resample(out.waveform.data as Float32Array, voice.lift / 2).slice(Math.round(from * SR), Math.round(to * SR));
	const fade = Math.round(0.02 * SR);
	for (let i = 0; i < fade; i++) { audio[i] *= i / fade; audio[audio.length - 1 - i] *= i / fade; }
	const shift = <T extends {start: number; end: number}>(x: T): T => ({...x, start: x.start - from, end: Math.min(x.end, to) - from});
	return {audio, words: words.map(shift), phones: phones.map(shift).filter((p) => p.start < to - from), length: audio.length / SR};
};

/** Makes the narration sound like it was recorded close to a good microphone. Works on the whole track at once. */
export const polish = (x: Mono): Mono => {
	let y = filter(filter(x, 'high', 80), 'lowshelf', 210, 0.7, -1.5);
	y = filter(filter(filter(y, 'peak', 430, 1, -2), 'peak', 3300, 0.9, 2.5), 'highshelf', 8500, 0.7, 2);
	const level = db(-20 - loudness(y));
	y = compress(compress(y.map((v) => v * level), -24, 2.6, 0.006, 0.11), -14, 5, 0.001, 0.05);
	const gain = db(-16 - loudness(y));
	return y.map((v) => v * gain);
};
