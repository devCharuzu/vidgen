// Who hosts the videos. The name, the face (public/host.glb) and the voice are the same in every video:
// that is what people come to recognise, so change them only when devCharles wants a new look or sound.

/**
 * `mix` blends the model's own speakers into one that belongs to this channel.
 * `lift` raises the voice: 1.06 is one semitone higher, and makes the speaker sound a little younger.
 * `speed` is how fast it talks. 1 is calm, 1.2 is quick.
 */
export type Voice = {label: string; about: string; mix: Record<string, number>; lift: number; speed: number};

export const voices = {
	hype: {label: 'Hype', about: 'bright and quick, like a friend with news', mix: {am_puck: 0.6, am_eric: 0.4}, lift: 1.08, speed: 1.2},
	chill: {label: 'Chill', about: 'smooth and laid back, like late-night radio', mix: {am_michael: 0.75, am_liam: 0.25}, lift: 1.08, speed: 1.08},
	story: {label: 'Story', about: 'expressive, with ups and downs, made for telling a story', mix: {am_fenrir: 0.85, am_puck: 0.15}, lift: 1.04, speed: 1.14},
	// The model has no Filipino speaker. These blend in Spanish and Portuguese ones, whose vowels and tapped R are close, and need Tagalog words spelled in sounds.
	pinoyHype: {label: 'Pinoy hype', about: 'bright and quick, Taglish', mix: {am_eric: 0.5, em_alex: 0.5}, lift: 0.97, speed: 1.06},
	pinoyChill: {label: 'Pinoy chill', about: 'smooth and laid back, Taglish', mix: {am_michael: 0.6, pm_alex: 0.4}, lift: 1.03, speed: 1.05},
	pinoyStory: {label: 'Pinoy story', about: 'expressive, Taglish', mix: {am_liam: 0.55, em_alex: 0.45}, lift: 1, speed: 1.05},
} satisfies Record<string, Voice>;

export const host = {
	name: 'devCharles',
	/** How the voice says the name, in every video. */
	said: 'dev Charles',
	voice: 'hype' as keyof typeof voices,
};
