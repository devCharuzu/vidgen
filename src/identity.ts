// Who hosts the videos. The name, the face (src/host) and the voice are the same in every video:
// that is what people come to recognise, so change them only when devCharles asks for it.

/**
 * `mix` blends the model's own speakers into one that belongs to this channel.
 * `lift` raises the voice: 1.06 is one semitone higher, and makes the speaker sound a little younger.
 * `speed` is how fast it talks. 1 is calm, 1.2 is quick.
 */
export type Voice = {mix: Record<string, number>; lift: number; speed: number};

export const host = {
	name: 'devCharles',
	/** How the voice says the name, in every video. */
	said: 'dev Charles',
	/** "Story": a man, expressive, with ups and downs, made for telling a story. Number three of the six samples. */
	voice: {mix: {am_fenrir: 0.85, am_puck: 0.15}, lift: 1.04, speed: 1.14} satisfies Voice,
};
