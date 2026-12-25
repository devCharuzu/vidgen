// Records the same lines in each voice that devCharles can have, to choose one by ear: node voices.ts
import {execFileSync} from 'node:child_process';
import {mkdirSync, rmSync} from 'node:fs';
import {limit, SR, writeWav} from './sound/dsp.ts';
import {polish, say} from './sound/voice.ts';
import {host, voices} from './src/identity.ts';

const lines = [
	`What's up, it's ${host.name}!`,
	'Your phone says *one* percent, but it’s *lying* to you.',
	'There’s still battery left in there. So why does it shut down?',
	'Stick around. I’ll show you, in thirty seconds.',
];

/** The same idea in Taglish: "Uy, kumusta! Ako si devCharles. Alam mo ba? …" */
const taglish = [
	'[Uy,](/ˈuj,/) [kumusta!](/kumustˈa!/) [Ako](/akˈo/) [si](/si/) [devCharles.](/dˈɛv ʧˈaɾls./)',
	'[Alam](/alˈam/) [mo](/mo/) [ba?](/bˈa?/) [Kapag](/kapˈaɡ/) [one](/wˈan/) [percent](/peɾsˈɛnt/) [na](/na/) [ang](/aŋ/) [phone](/fˈon/) [mo,](/mo,/) [hindi](/hindˈi/) [pa](/pa/) [talaga](/talaɡˈa/) [ubos](/ubˈos/) [ang](/aŋ/) [battery.](/bˈatɛɾi./)',
	'[Nagsisinungaling](/naɡsisinuŋalˈiŋ/) [siya](/ʃa/) [sa’yo!](/sˈajo!/) [Bakit?](/bˈakit?/)',
	'[Tara,](/tˈaɾa,/) [ipapakita](/ipapakˈita/) [ko,](/ko,/) [sa](/sa/) [loob](/loˈob/) [ng](/naŋ/) [thirty](/tˈɛɾti/) [seconds.](/sˈɛkonds./)',
];

mkdirSync('out/voices', {recursive: true});
let number = 0;
for (const [id, voice] of Object.entries(voices)) {
	const parts = [];
	for (const line of id.startsWith('pinoy') ? taglish : lines) parts.push((await say(line, voice)).audio, new Float32Array(Math.round(SR * 0.2)));
	const all = new Float32Array(parts.reduce((n, p) => n + p.length, 0));
	let at = 0;
	for (const p of parts) { all.set(p, at); at += p.length; }
	const track = polish(all);
	limit([track]);
	const name = `out/voices/voice-${++number}-${id}`;
	writeWav(`${name}.wav`, track);
	execFileSync('npx', ['remotion', 'ffmpeg', '-y', '-loglevel', 'error', '-i', `${name}.wav`, '-b:a', '192k', `${name}.mp3`]);
	rmSync(`${name}.wav`);
	console.log(`${name}.mp3  ${voice.label}: ${voice.about}. ${(track.length / SR).toFixed(1)} s`);
}
