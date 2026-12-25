// The video spec, as code. SPEC.md says the same in words. `problems` is run before every render, and a video that breaks a rule is not made.
import type {PoseName} from './host/poses.ts';

export const frame = {width: 1080, height: 1920, fps: 30};
/** TikTok covers the edges with its own buttons and text. Nothing that matters goes outside this. */
export const safe = {top: 150, bottom: 1600, left: 60, right: 1020, /** Lower down, the like and share buttons need more room. */ buttonsFrom: 800, rightOfButtons: 940};

/**
 * The host is never the highlight. He is a commentator who stands in a corner while the topic fills the screen.
 * There is no setting for his size or place on purpose, so no script can make him bigger or put him in the middle.
 */
export const hostRules = {
	/** How tall he is on screen. The whole body always shows, at a little over a quarter of the picture. */
	height: 520,
	feet: 1452, left: 176, right: 800,
	/** He may be on screen for this much of a video at most. The rest belongs to the topic alone. */
	mostOfTheTime: 0.7,
	/** Pictures keep out of this corner while he is there. */
	corner: {width: 330, top: 900},
};

export const limits = {shortest: 15, longest: 120, hookWords: 9, sceneSeconds: 13, wordsPerSecond: 3.6, caption: 150, /** At most this many emojis in a caption. */ emojis: 1, fewestHashtags: 3, hashtags: 5, title: 60};

export type Line = {
	/** What he says, and what the captions show. `*so*` is a strong word. `[GIF](jif)` shows one thing and says another. */
	say: string;
	/** What he does while saying it. Left out, he talks with small gestures of his own. */
	do?: PoseName;
	/** Extra silence after the line, in seconds. */
	pause?: number;
};
export type Scene = {
	/** The name of the picture in scenes.tsx. */
	picture: string;
	/** The paper world behind it: grid, board, hills, kraft, night, desk, or a colour such as "#2F7F86". */
	place?: string;
	/** Where he stands. "off" gives the whole screen to the topic. */
	host?: 'left' | 'right' | 'off';
	/** How this scene's sheet arrives. Left out, the ways take turns. */
	enter?: 'slide' | 'drop' | 'tear' | 'cut';
	lines: Line[];
};
export type Script = {
	title: string;
	series?: {name: string; number: number};
	/** The words on the cover: a small line and a big one. */
	cover: {small: string; big: string};
	scenes: Scene[];
	post: {caption: string; hashtags: string[]};
	/** Where the facts come from. Needed for anything stated as a fact. */
	sources: string[];
};

export type Word = {text: string; strong: boolean; start: number; end: number};
export type Phone = {sound: string; stress: boolean; start: number; end: number};
export type TimedLine = {start: number; end: number; do?: PoseName; words: Word[]; phones: Phone[]};
export type TimedScene = Omit<Scene, 'lines'> & {start: number; end: number; lines: TimedLine[]};
/** A script once it has been spoken: the same scenes, with the exact time of every word. */
export type Timeline = {slug: string; length: number; script: Script; scenes: TimedScene[]};

const count = (say: string) => say.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').trim().split(/\s+/).length;

/** Everything about a script that breaks the spec. Give the timeline too, once there is one, to check the times as well. */
export const problems = (script: Script, timeline?: Timeline): string[] => {
	const found: string[] = [], bad = (text: string) => found.push(text), {scenes = [], post} = script;
	if (!script.title || script.title.length > limits.title) bad(`The title must have 1 to ${limits.title} letters.`);
	if (!script.cover?.big) bad('The cover needs its big words.');
	if (scenes.length < 3) bad('A video needs at least three scenes.');
	if (count(scenes[0]?.lines[0]?.say ?? '') > limits.hookWords) bad(`The first line is the hook. Keep it to ${limits.hookWords} words.`);
	if (!script.sources?.length) bad('Say where the facts come from, in "sources".');
	if (!post?.caption || post.caption.length > limits.caption) bad(`The post caption must have 1 to ${limits.caption} letters.`);
	if ((post?.caption.match(/\p{Extended_Pictographic}/gu) ?? []).length > limits.emojis) bad(`The post caption may have at most ${limits.emojis} emoji.`);
	if (post?.caption && !post.caption.includes('?')) bad('The post caption needs a question that people want to answer in the comments.');
	if ((post?.hashtags ?? []).length < limits.fewestHashtags || post.hashtags.length > limits.hashtags) bad(`Use ${limits.fewestHashtags} to ${limits.hashtags} hashtags.`);
	scenes.forEach((s, i) => {
		if (!s.lines?.length) bad(`Scene ${i + 1} (${s.picture}) has no lines.`);
		for (const key of Object.keys(s)) if (!['picture', 'place', 'host', 'enter', 'lines'].includes(key)) bad(`Scene ${i + 1} has "${key}", which does not exist. The size and place of the host cannot be changed: he is never the highlight.`);
	});
	if (timeline) {
		const {length} = timeline, seen = timeline.scenes.reduce((sum, s) => sum + ((s.host ?? 'left') === 'off' ? 0 : s.end - s.start), 0), words = scenes.reduce((n, s) => n + s.lines.reduce((m, l) => m + count(l.say), 0), 0);
		if (length < limits.shortest || length > limits.longest) bad(`The video is ${length.toFixed(0)} seconds long. It must be ${limits.shortest} to ${limits.longest}.`);
		if (seen / length > hostRules.mostOfTheTime) bad(`The host is on screen for ${Math.round((seen / length) * 100)}% of the video. ${Math.round(hostRules.mostOfTheTime * 100)}% is the most: set "host": "off" in more scenes, so that the topic is the highlight.`);
		if (words / length > limits.wordsPerSecond) bad('There are too many words for the time. Cut some.');
		timeline.scenes.forEach((s, i) => { if (s.end - s.start > limits.sceneSeconds) bad(`Scene ${i + 1} (${s.picture}) is ${(s.end - s.start).toFixed(0)} seconds long. Change the picture at least every ${limits.sceneSeconds} seconds.`); });
	}
	return found;
};
