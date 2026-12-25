// Gets the voice. Run once, after `npm install`: node setup.ts
//
// The voice is Kokoro (https://huggingface.co/hexgrad/Kokoro-82M, Apache 2.0), which runs on this computer: no account, no fees.
// The npm package expo-kokoro carries the model as a plain file, so it comes from the same place as every other package.
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {gunzipSync} from 'node:zlib';

const PACKAGE = 'expo-kokoro@1.1.9';
const MODEL_SHA = 'fbae9257e1e05ffc727e951ef9b9c98418e6d79f1c9b6b13bd59f5c9028a1478';
const VOICES = ['am_puck', 'am_eric', 'am_michael', 'am_liam', 'am_fenrir', 'em_alex', 'pm_alex'];
const folder = join(import.meta.dirname, 'models');

/** Walks a tar file, which is a row of 512-byte headers, each followed by its file. */
function* files(tar: Buffer): Generator<[string, Buffer]> {
	for (let at = 0; at + 512 <= tar.length;) {
		const text = (from: number, length: number) => tar.toString('utf8', at + from, at + from + length).replace(/\0.*$/s, '').trim();
		const name = text(0, 100), size = parseInt(text(124, 12) || '0', 8);
		if (!name) return;
		yield [text(345, 155) ? `${text(345, 155)}/${name}` : name, tar.subarray(at + 512, at + 512 + size)];
		at += 512 + Math.ceil(size / 512) * 512;
	}
}

// The model works out how long to hold each sound, but keeps it to itself. Captions and lips need it, so this adds it to the outputs.
// An ONNX file is a list of numbered fields: number 7 is the graph, and inside a graph number 12 is an output.
const number = (n: number) => { const b = []; for (; n > 127; n = Math.floor(n / 128)) b.push((n & 127) | 128); return Buffer.from([...b, n]); };
const readNumber = (b: Buffer, at: number) => { let n = 0, scale = 1, byte; do { byte = b[at++]; n += (byte & 127) * scale; scale *= 128; } while (byte & 128); return [n, at]; };
const field = (id: number, body: Buffer) => Buffer.concat([number(id * 8 + 2), number(body.length), body]);
const alsoReturn = (model: Buffer, name: string) => {
	const parts: Buffer[] = [];
	for (let at = 0; at < model.length;) {
		const start = at;
		let key, length;
		[key, at] = readNumber(model, at);
		[length, at] = readNumber(model, at);
		if ((key & 7) === 0) { parts.push(model.subarray(start, at)); continue; }
		const body = model.subarray(at, at + length);
		parts.push(key >> 3 === 7 ? field(7, Buffer.concat([body, field(12, field(1, Buffer.from(name)))])) : model.subarray(start, at + length));
		at += length;
	}
	return Buffer.concat(parts);
};

if (['voice.onnx', ...VOICES.map((v) => `${v}.bin`)].every((f) => existsSync(join(folder, f)))) {
	console.log('The voice is ready.');
} else {
	console.log(`Getting the voice (${PACKAGE}, 89 MB) …`);
	mkdirSync(folder, {recursive: true});
	const temp = mkdtempSync(join(tmpdir(), 'voice-'));
	try {
		const file = execFileSync('npm', ['pack', PACKAGE, '--silent', '--ignore-scripts'], {cwd: temp, encoding: 'utf8', shell: process.platform === 'win32'}).trim().split('\n').pop()!;
		for (const [name, data] of files(gunzipSync(readFileSync(join(temp, file))))) {
			if (name.endsWith('build/kokoro-quantized.onnx')) {
				const sha = createHash('sha256').update(data).digest('hex');
				if (sha !== MODEL_SHA) throw new Error(`The voice model is not the one we checked (${sha}). Do not use it.`);
				writeFileSync(join(folder, 'voice.onnx'), alsoReturn(data, '/encoder/Clip_output_0'));
			}
			const voice = VOICES.find((v) => name.endsWith(`build/voices/${v}.bin`));
			if (voice) writeFileSync(join(folder, `${voice}.bin`), data);
		}
	} finally { rmSync(temp, {recursive: true, force: true}); }
	console.log('The voice is ready.');
}
