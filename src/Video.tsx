// Puts a video together: the scenes one after another, the host in his corner, and the words.
import React, {useMemo} from 'react';
import {AbsoluteFill, Audio, Easing, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import '@fontsource/alfa-slab-one/400.css';
import '@fontsource/special-elite/400.css';
import '@fontsource/bangers/400.css';
import '@fontsource/titan-one/400.css';
import '@fontsource/caveat-brush/400.css';
import {Host} from './host/Host';
import {poses, settle, type Cue, type PoseName} from './host/poses';
import {CREAM, fonts, INK, Scissors, shadow, tornBox} from './paper/pieces';
import {Place} from './paper/places';
import {frame, hostRules, safe, type TimedLine, type TimedScene, type Timeline, type Word} from './spec';
import {go, inOut, rand, SceneTime, Sound, useScene} from './time';

export type Pictures = Record<string, React.FC>;
const ways = ['slide', 'drop', 'tear'] as const, CHANGE = 0.5;
const wayIn = (scene: TimedScene, i: number) => (i === 0 ? 'cut' : (scene.enter ?? ways[(i - 1) % ways.length]));

// --- Scenes -------------------------------------------------------------------------------------------------------------------------

const OnePicture: React.FC<{scene: TimedScene; t: number; Art: React.FC}> = ({scene, t, Art}) => <SceneTime scene={scene} t={t - scene.start}><AbsoluteFill style={{transform: `scale(${1 + (t - scene.start) * 0.0022})`, transformOrigin: '50% 40%', willChange: 'transform'}}><Place name={scene.place ?? 'grid'} /></AbsoluteFill><Art /></SceneTime>;
/** The jagged line down the middle, where a sheet is torn in two. */
const rip = Array.from({length: 41}, (_, i) => [50 + (rand(i + 3) - 0.5) * 7 + Math.sin(i * 0.5) * 2.4, i * 2.5] as const);
const half = (left: boolean, out = 0) => `polygon(${left ? '-1% 0' : '101% 0'}, ${rip.map(([x, y]) => `${x + (left ? out : -out)}% ${y}%`).join(',')}, ${left ? '-1% 100%' : '101% 100%'})`;
const Stage: React.FC<{timeline: Timeline; t: number; pictures: Pictures}> = ({timeline, t, pictures}) => {
	const {scenes} = timeline, i = Math.max(0, scenes.findLastIndex((s) => t >= s.start)), scene = scenes[i], since = t - scene.start, way = wayIn(scene, i), before = since < CHANGE && way !== 'cut' ? scenes[i - 1] : undefined;
	const show = (s: TimedScene) => { const Art = pictures[s.picture]; if (!Art) throw new Error(`scenes.tsx has no picture called "${s.picture}"`); return <OnePicture scene={s} t={t} Art={Art} />; };
	const p = Math.min(1, since / CHANGE), slide = go(since, 0, CHANGE, 1, 0, inOut), drop = 1 - settle(since, 12, 0.8), open = go(p, 0.12, 0.88, 0, 1, Easing.in(Easing.quad));
	return (
		<>
			{before && way !== 'tear' ? <AbsoluteFill key={before.start}>{show(before)}</AbsoluteFill> : null}
			<AbsoluteFill key={scene.start} style={before && way === 'slide' ? {transform: `translateX(${slide * 1140}px)`, filter: 'drop-shadow(-16px 0 14px rgba(50,26,6,.5))'} : before && way === 'drop' ? {transform: `translateY(${-drop * 2000}px)`, filter: 'drop-shadow(0 16px 16px rgba(50,26,6,.5))'} : undefined}>
				<AbsoluteFill style={{clipPath: before && way === 'slide' ? tornBox(i + 70, 4, 'l') : before && way === 'drop' ? tornBox(i + 70, 1.6, 'b') : undefined}}>{show(scene)}</AbsoluteFill>
			</AbsoluteFill>
			{before && way === 'tear' ? [true, false].map((left) => (
				<AbsoluteFill key={String(left)} style={{transform: `translate(${(left ? -1 : 1) * open * 820}px, ${open * open * 300}px) rotate(${(left ? -1 : 1) * open * 9}deg)`, transformOrigin: left ? '20% 100%' : '80% 100%', filter: 'drop-shadow(0 12px 14px rgba(50,26,6,.5))'}}>
					<AbsoluteFill style={{background: CREAM, clipPath: half(left, 1.6)}} /><AbsoluteFill style={{clipPath: half(left)}}>{show(before)}</AbsoluteFill>
				</AbsoluteFill>
			)) : null}
			{scenes.map((s, n) => (n && t > s.start - 1 && t < s.start + 2 ? <SceneTime key={n} scene={s} t={t - s.start}><Sound name={wayIn(s, n) === 'tear' ? 'tear' : 'swish'} at={0} volume={0.6} /></SceneTime> : null))}
		</>
	);
};

// --- The host -----------------------------------------------------------------------------------------------------------------------

/** Small gestures for lines that do not ask for one. They change with the sentences, never in between for no reason. */
const usual: PoseName[] = ['talk', 'rest', 'explain', 'rest', 'show', 'rest'];
type Stay = {side: 'left' | 'right'; from: number; to: number; cues: Cue[]; lines: TimedLine[]};
const plan = ({scenes}: Timeline): Stay[] => {
	const stays: Stay[] = [];
	let n = 0;
	for (const s of scenes) {
		const side = s.host ?? 'left', last = stays.at(-1);
		if (side === 'off') continue;
		const stay = last && last.side === side && Math.abs(last.to - s.start) < 0.01 ? last : (stays.push({side, from: s.start, to: s.end, cues: [{at: -9, pose: 'rest'}], lines: []}), stays.at(-1)!);
		stay.to = s.end;
		s.lines.forEach((l, i) => { stay.lines.push(l); stay.cues.push({at: l.start - 0.1, pose: l.do ?? usual[n++ % usual.length]}); const next = s.lines[i + 1]?.start ?? s.end; if (next - l.end > 0.7) stay.cues.push({at: l.end + 0.15, pose: 'rest'}); });
	}
	return stays;
};
const wide = 'aɑæʌIW', half2 = 'ɛAɔYQəɜɚᵊO', small = 'iɪeouʊɐlɹtdnszkɡŋhʤʧʃʒθðTj', round = 'OQouʊwɹɔ';
const openness = (sound: string) => (wide.includes(sound) ? 1 : half2.includes(sound) ? 0.66 : small.includes(sound) ? 0.35 : 'fvw'.includes(sound) ? 0.14 : 0);
const speechAt = (lines: TimedLine[], t: number) => {
	const near = lines.find((l) => t > l.start - 0.2 && t < l.end + 0.2);
	if (!near) return {mouth: 0, round: 0, accents: []};
	let sum = 0, weight = 0;
	for (let k = -2; k <= 2; k++) { const at = t + k * 0.018, p = near.phones.find((x) => at >= x.start && at < x.end), w = 3 - Math.abs(k); sum += (p ? openness(p.sound) : 0) * w; weight += w; }
	const now = near.phones.find((x) => t >= x.start && t < x.end);
	return {mouth: sum / weight, round: now && round.includes(now.sound) ? 1 : 0, accents: near.words.filter((w) => w.strong).map((w) => w.start)};
};
const HostLayer: React.FC<{timeline: Timeline; t: number}> = ({timeline, t}) => {
	const stays = useMemo(() => plan(timeline), [timeline]), stay = stays.find((s) => t >= s.from - 0.05 && t < s.to + 0.35);
	if (!stay) return null;
	const first = stay.from < 0.1, last = stay.to > timeline.length - 0.1, come = first ? 1 : settle(t - stay.from - 0.12, 9, 0.9), leave = last ? 0 : go(t, stay.to - 0.02, 0.34, 0, 1, Easing.in(Easing.quad)), away = (1 - come + leave) * (stay.side === 'left' ? -1 : 1);
	const scale = hostRules.height / 905, x = hostRules[stay.side] + away * (stay.side === 'left' ? 430 : 560);
	return <svg width={520} height={640} viewBox="-260 -600 520 640" style={{position: 'absolute', left: x - 260, top: hostRules.feet - 600, filter: shadow()}}><g transform={`translate(0 ${-25 * scale}) scale(${stay.side === 'left' ? scale : -scale} ${scale})`}><Host t={t} cues={stay.cues} speech={speechAt(stay.lines, t)} /></g></svg>;
};

// --- The words ----------------------------------------------------------------------------------------------------------------------

/** Cuts a line into short captions: first at commas and full stops, then into even halves or thirds, so no word is ever left alone. */
const MOST = 26;
const size = (words: Word[]) => words.map((w) => w.text).join(' ').length;
const chunks = (words: Word[]): Word[][] => {
	const parts: Word[][] = [[]];
	words.forEach((w, i) => { parts.at(-1)!.push(w); if (/[.,!?…:]$/.test(w.text) && i < words.length - 1) parts.push([]); });
	// Very short neighbours belong together.
	for (let i = 0; i < parts.length - 1;) if (size(parts[i]) + size(parts[i + 1]) < MOST && Math.min(size(parts[i]), size(parts[i + 1])) < 12) parts.splice(i, 2, [...parts[i], ...parts[i + 1]]); else i++;
	return parts.flatMap((part) => {
		const n = Math.ceil(size(part) / MOST), out: Word[][] = [];
		let rest = part;
		for (let left = n; left > 1; left--) { const goal = size(rest) / left; let k = 1; while (k < rest.length - left + 1 && Math.abs(size(rest.slice(0, k + 1)) - goal) <= Math.abs(size(rest.slice(0, k)) - goal)) k++; out.push(rest.slice(0, k)); rest = rest.slice(k); }
		return [...out, rest];
	});
};
const Captions: React.FC<{timeline: Timeline; t: number}> = ({timeline, t}) => {
	const all = useMemo(() => timeline.scenes.flatMap((s) => s.lines).flatMap((l) => chunks(l.words)), [timeline]), i = all.findLastIndex((c) => t >= c[0].start - 0.1), now = all[i];
	if (!now || t > (all[i + 1]?.[0].start ?? 1e9) || t > now.at(-1)!.end + 0.7) return null;
	const text = now.map((w) => w.text).join(' '), land = settle(t - now[0].start + 0.1, 20, 0.7);
	return (
		<div style={{position: 'absolute', bottom: frame.height - safe.bottom, left: safe.left, width: safe.rightOfButtons - safe.left, textAlign: 'center', filter: shadow()}}>
			<span style={{display: 'inline-block', padding: '26px 44px 12px', background: CREAM, clipPath: tornBox(i + 90, 7), fontFamily: fonts.type, fontSize: Math.min(58, 1480 / text.length), lineHeight: 1.15, whiteSpace: 'nowrap', color: INK, transform: `rotate(${(rand(i) - 0.5) * 1.8}deg) scale(${0.92 + 0.08 * land})`}}>
				{now.map((w, k) => { const on = t >= w.start - 0.04, current = on && t < (now[k + 1]?.start ?? w.end + 0.2) - 0.04; return <span key={k} style={{opacity: on ? 1 : 0.26, color: w.strong && on ? '#D7352C' : undefined, background: current ? 'linear-gradient(transparent 6%, #FFD84A 6%, #FFD84A 88%, transparent 88%)' : undefined}}>{w.text}{k < now.length - 1 ? ' ' : ''}</span>; })}
			</span>
		</div>
	);
};

// --- All together -------------------------------------------------------------------------------------------------------------------

export const Texture: React.FC = () => <AbsoluteFill style={{backgroundImage: `url(${staticFile('paper/paper.png')})`, mixBlendMode: 'multiply'}} />;
/** Shows where TikTok's own buttons and text go, to check that nothing is behind them. */
const Edges: React.FC = () => <AbsoluteFill style={{pointerEvents: 'none'}}>{[[0, 0, 1080, safe.top], [0, safe.bottom, 1080, 1920 - safe.bottom], [safe.rightOfButtons, safe.buttonsFrom, 1080 - safe.rightOfButtons, safe.bottom - safe.buttonsFrom]].map(([left, top, width, height], i) => <div key={i} style={{position: 'absolute', left, top, width, height, background: 'rgba(255,0,60,.28)', border: '3px dashed red', boxSizing: 'border-box'}} />)}</AbsoluteFill>;

export type Props = {timeline: Timeline; edges?: boolean};
export const makeVideo = (pictures: Pictures): React.FC<Props> => ({timeline, edges}) => {
	const {fps} = useVideoConfig(), t = useCurrentFrame() / fps;
	return (
		<AbsoluteFill style={{background: '#F1E4C8', overflow: 'hidden'}}>
			<Scissors /><Stage timeline={timeline} t={t} pictures={pictures} /><HostLayer timeline={timeline} t={t} /><Captions timeline={timeline} t={t} /><Texture />{edges ? <Edges /> : null}
			<Audio src={staticFile(`made/${timeline.slug}/sound.wav`)} />
		</AbsoluteFill>
	);
};
export {poses, useScene};
