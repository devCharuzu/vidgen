// Time, for pictures. A picture asks when a word is said, and moves on it.
import React, {createContext, useContext} from 'react';
import {Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {settle} from './host/poses';
import type {TimedScene} from './spec';

const Now = createContext<{t: number; scene: TimedScene} | null>(null);
export const SceneTime: React.FC<{scene: TimedScene; t: number; children: React.ReactNode}> = ({scene, t, children}) => <Now.Provider value={{t, scene}}>{children}</Now.Provider>;

const plain = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}%$]/gu, '');
/**
 * `t` is the time in this scene, in seconds. `said('power')` is when that word is said; `said('one', 2)` is its second time.
 * `line(0)` is when the first line starts, and `done(0)` when it ends.
 */
export const useScene = () => {
	const now = useContext(Now);
	if (!now) throw new Error('useScene only works inside a scene');
	const {t, scene} = now, words = scene.lines.flatMap((l) => l.words);
	return {
		t, scene, length: scene.end - scene.start,
		said: (word: string, nth = 1) => { const all = words.filter((w) => plain(w.text) === plain(word)); const hit = all[nth - 1]; if (!hit) throw new Error(`"${word}" is not said in the scene "${scene.picture}". It has: ${words.map((w) => w.text).join(' ')}`); return hit.start - scene.start; },
		line: (i: number) => scene.lines[i].start - scene.start,
		done: (i: number) => scene.lines[i].end - scene.start,
	};
};

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
/** From 0 to 1 (or `from` to `to`), starting at `at` and taking `length` seconds. */
export const go = (t: number, at: number, length: number, from = 0, to = 1, easing: (x: number) => number = Easing.bezier(0.16, 1, 0.3, 1)) => interpolate(t, [at, at + length], [from, to], {...clamp, easing});
/** From 0 to 1 with a small bounce at the end. */
export const spring = (t: number, at: number, speed = 15, damping = 0.62) => settle(t - at, speed, damping);
export const inOut = Easing.bezier(0.65, 0, 0.35, 1);
/** Repeatable randomness: the same seed always gives the same number, from 0 to 1. */
export const rand = (seed: number) => { const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
/** Time in steps, for things that should look moved by hand. */
export const steps = (t: number, fps = 8) => Math.floor(t * fps);

/** A sound effect at a moment in the scene. The names are in sound/effects.ts. */
export const Sound: React.FC<{name: string; at: number; volume?: number}> = ({name, at, volume = 1}) => {
	const {fps} = useVideoConfig(), {scene} = useScene(), frame = useCurrentFrame(), from = Math.max(0, Math.round((scene.start + at) * fps));
	void frame;
	return <Sequence from={from} durationInFrames={fps * 2} layout="none"><Audio src={staticFile(`made/effects/${name}.wav`)} volume={volume} /></Sequence>;
};
