// Makes a video from its script: node make.ts 001-one-percent
//
//   --look          Only draws a page of moments from the video, which takes seconds. Look at it before making the whole thing.
//   --at=1.5,3.2    The moments to draw, in seconds. Left out, there are three for each scene.
//   --edges         Shows what TikTok covers with its own buttons and text.
//   --draft         A quick, small version.
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {availableParallelism, tmpdir} from 'node:os';
import {join} from 'node:path';
import {bundle} from '@remotion/bundler';
import {renderMedia, renderStill, selectComposition} from '@remotion/renderer';
import {limit, loudness, peak, seconds, SR, writeWav} from './sound/dsp.ts';
import {effect, effects} from './sound/effects.ts';
import {music} from './sound/music.ts';
import {polish, say} from './sound/voice.ts';
import {host} from './src/identity.ts';
import {problems, type Script, type Timeline} from './src/spec.ts';

const here = import.meta.dirname, [slug, ...options] = process.argv.slice(2), has = (name: string) => options.includes(`--${name}`), option = (name: string) => options.find((o) => o.startsWith(`--${name}=`))?.split('=')[1];
const videos = readdirSync(join(here, 'videos')).filter((v) => existsSync(join(here, 'videos', v, 'script.json')));
if (!slug || !videos.includes(slug)) { console.error(`Which video? ${videos.join(', ')}`); process.exit(1); }
const folder = join(here, 'videos', slug), made = join(here, 'public/made', slug), out = join(here, 'out', slug);
const stop = (found: string[]) => { if (!found.length) return; console.error(`This video breaks the spec (SPEC.md):\n${found.map((p) => `  • ${p}`).join('\n')}`); process.exit(1); };

const script: Script = JSON.parse(readFileSync(join(folder, 'script.json'), 'utf8'));
stop(problems(script));
mkdirSync(made, {recursive: true}); mkdirSync(out, {recursive: true}); mkdirSync(join(here, 'public/made/effects'), {recursive: true});
if (!existsSync(join(here, 'models/voice.onnx'))) { console.error('The voice is not here yet. Run: npm run setup'); process.exit(1); }

// --- What he says, and when --------------------------------------------------------------------------------------------------------

const speak = async (): Promise<Timeline> => {
	const hash = createHash('sha256').update(JSON.stringify([host, script.scenes.map((s) => [s.picture, s.lines]), ...['voice', 'music', 'dsp'].map((f) => readFileSync(join(here, `sound/${f}.ts`), 'utf8')), readFileSync(import.meta.filename, 'utf8').split('// --- ')[1]])).digest('hex');
	const file = join(made, 'timeline.json'), old = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {};
	if (old.hash === hash) return {...old, script, scenes: old.scenes.map((s: object, i: number) => ({...s, ...script.scenes[i], lines: old.scenes[i].lines.map((l: object, j: number) => ({...l, do: script.scenes[i].lines[j].do}))}))};
	console.log('Speaking …');
	const parts: {at: number; audio: Float32Array}[] = [], scenes: Timeline['scenes'] = [];
	let t = 0;
	for (const [i, scene] of script.scenes.entries()) {
		const start = t, lines = [];
		t += i ? 0.42 : 0.3;
		for (const [j, line] of scene.lines.entries()) {
			const s = await say(line.say, host.voice), at = t, move = <T extends {start: number; end: number}>(x: T): T => ({...x, start: +(x.start + at).toFixed(3), end: +(x.end + at).toFixed(3)});
			parts.push({at, audio: s.audio});
			lines.push({start: +at.toFixed(3), end: +(at + s.length).toFixed(3), do: line.do, words: s.words.map(move), phones: s.phones.map(move)});
			t += s.length + (line.pause ?? 0) + (j < scene.lines.length - 1 ? 0.18 : 0.28);
		}
		scenes.push({...scene, start: +start.toFixed(3), end: +t.toFixed(3), lines});
	}
	const length = +(t + 1.3).toFixed(3);
	scenes.at(-1)!.end = length;

	const voice = new Float32Array(seconds(length));
	for (const p of parts) voice.set(p.audio.subarray(0, voice.length - seconds(p.at)), seconds(p.at));
	const spoken = polish(voice), tune = music(length), base = 10 ** ((-24.5 - loudness(tune)) / 20), all = new Float32Array(voice.length);
	let duck = 1;
	const talks = scenes.flatMap((s) => s.lines);
	for (let i = 0; i < all.length; i++) { const now = i / SR, talking = talks.some((l) => now > l.start - 0.08 && now < l.end + 0.05); duck += ((talking ? 0.5 : 1) - duck) * (talking ? 0.0006 : 0.00012); all[i] = spoken[i] + tune[i] * base * duck; }
	const gain = 10 ** ((-14.5 - loudness(all)) / 20);
	for (let i = 0; i < all.length; i++) all[i] *= gain;
	limit([all], 0.78);
	writeWav(join(made, 'sound.wav'), all);
	console.log(`  ${length.toFixed(1)} seconds, ${loudness(all).toFixed(1)} LUFS, peak ${peak(all).toFixed(2)}`);
	writeFileSync(file, JSON.stringify({hash, slug, length, scenes}));
	return {slug, length, script, scenes};
};
const timeline = await speak();
stop(problems(script, timeline));
for (const name of effects) { const file = join(here, 'public/made/effects', `${name}.wav`); if (!existsSync(file)) writeWav(file, effect(name)); }

// --- The pictures -------------------------------------------------------------------------------------------------------------------

mkdirSync(join(here, 'src/made'), {recursive: true});
const entry = join(here, 'src/made', `${slug}.tsx`);
writeFileSync(entry, `import {registerRoot} from 'remotion';\nimport * as scenes from '../../videos/${slug}/scenes';\nimport {root} from '../Root';\n\nregisterRoot(root(scenes.default, (scenes as {Cover?: React.FC}).Cover));\n`);
const serveUrl = await bundle({entryPoint: entry, publicDir: join(here, 'public'), onProgress: () => {}});
// In the cloud a browser is already there. Everywhere else Remotion gets its own.
const browserExecutable = ['/opt/pw-browsers/chromium_headless_shell'].find(existsSync) ?? null;
const shared = {serveUrl, browserExecutable, timeoutInMilliseconds: 60000, logLevel: 'error'} as const;
const still = async (id: string, output: string, inputProps: Record<string, unknown>, scale = 1) => renderStill({...shared, composition: await selectComposition({...shared, id, inputProps}), inputProps, output, scale, imageFormat: output.endsWith('png') ? 'png' : 'jpeg', ...(output.endsWith('png') ? {} : {jpegQuality: 88})});

const moments = option('at')?.split(',').map(Number) ?? timeline.scenes.flatMap((s, i) => [0.25, 0.6, 0.97].map((u) => +(s.start + (s.end - s.start) * u - (i === timeline.scenes.length - 1 && u > 0.9 ? 0.4 : 0)).toFixed(2)));
if (has('look') || option('at')) {
	await still('Look', join(out, 'look.jpg'), {timeline, at: moments, edges: has('edges')});
	await still('Cover', join(out, 'cover.png'), {timeline});
	console.log(`Look at out/${slug}/look.jpg and out/${slug}/cover.png`);
	process.exit(0);
}
console.log('Drawing …');
const began = Date.now(), inputProps = {timeline, edges: has('edges')}, video = join(out, has('draft') ? 'draft.mp4' : 'video.mp4'), composition = await selectComposition({...shared, id: 'Video', inputProps});
// One browser draws with a single processor, so the video is cut into stretches, each with a browser of its own. The sound is made in one piece.
const many = Math.max(1, Math.min(8, availableParallelism())), frames = composition.durationInFrames, done = Array<number>(many).fill(0), pieces = mkdtempSync(join(tmpdir(), 'vidgen-'));
let shown = 0;
const report = () => { const all = done.reduce((a, b) => a + b, 0) / many; if (all >= shown + 0.2) { shown = Math.floor(all * 5) / 5; console.log(`  ${Math.round(shown * 100)}%`); } };
await Promise.all([
	...done.map((_, i) => renderMedia({...shared, composition, inputProps, codec: 'h264', muted: true, outputLocation: join(pieces, `${i}.mp4`), frameRange: [Math.round((i * frames) / many), Math.round(((i + 1) * frames) / many) - 1], concurrency: 1, crf: has('draft') ? 26 : 18, scale: has('draft') ? 0.5 : 1, jpegQuality: 92, onProgress: ({progress}) => { done[i] = progress; report(); }})),
	renderMedia({...shared, composition, inputProps, codec: 'aac', audioBitrate: '256k', outputLocation: join(pieces, 'sound.aac'), concurrency: 1}),
]);
writeFileSync(join(pieces, 'list.txt'), done.map((_, i) => `file '${join(pieces, `${i}.mp4`).replaceAll('\\', '/')}'`).join('\n'));
execFileSync('npx', ['remotion', 'ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', join(pieces, 'list.txt'), '-i', join(pieces, 'sound.aac'), '-c', 'copy', '-movflags', '+faststart', video], {cwd: here, shell: process.platform === 'win32', stdio: ['ignore', 'ignore', 'inherit']});
rmSync(pieces, {recursive: true, force: true});
await still('Cover', join(out, 'cover.png'), {timeline});
await still('Look', join(out, 'look.jpg'), {timeline, at: moments});
writeFileSync(join(out, 'post.txt'), `${script.post.caption}\n\n${script.post.hashtags.map((h) => `#${h.replace(/^#/, '')}`).join(' ')}\n\n---\nTitle: ${script.title}\nSources:\n${script.sources.map((s) => `- ${s}`).join('\n')}\n`);
console.log(`Done in ${Math.round((Date.now() - began) / 1000)} seconds: out/${slug}/${has('draft') ? 'draft' : 'video'}.mp4 (${timeline.length.toFixed(0)} s), cover.png and post.txt`);
process.exit(0);
