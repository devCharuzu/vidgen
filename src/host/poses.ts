// How devCharles moves. Every gesture is a set of joint angles, and the body travels from one to the next the way a real one does:
// the upper arm leads, the forearm and the hand follow, it settles, and then it holds still.

/** Upper arm, elbow and wrist, in degrees. 0 hangs straight down, and a positive angle turns away from the body. */
export type Arm = {upper: number; elbow: number; wrist?: number; hand: Hand; /** The forearm passes in front of the body. */ front?: boolean; /** The upper arm points towards the viewer, so it looks shorter. */ near?: number};
export type Hand = 'relaxed' | 'open' | 'point' | 'fist' | 'thumb' | 'one' | 'two' | 'three';
export type Pose = {right: Arm; left: Arm; /** Looks towards the content (1) or the viewer (0). */ look: number; tilt?: number; brow?: number; smile?: number; shoulders?: number};

const down: Arm = {upper: 9, elbow: -7, hand: 'relaxed'}, hip: Arm = {upper: 44, elbow: -99, wrist: -12, hand: 'fist', front: true};
/** Drawn for a host who stands on the left with the content on the right. On the other side everything is mirrored. */
export const poses = {
	rest: {right: down, left: down, look: 0.1},
	talk: {right: {upper: 13, elbow: 70, wrist: 12, hand: 'open'}, left: down, look: 0.15, brow: 0.2},
	explain: {right: {upper: 15, elbow: 94, wrist: 6, hand: 'open'}, left: {upper: 12, elbow: 58, wrist: 12, hand: 'open'}, look: 0.05, brow: 0.3},
	point: {right: {upper: 78, elbow: 42, hand: 'point'}, left: down, look: 0.9, tilt: 3, brow: 0.25},
	show: {right: {upper: 52, elbow: 58, wrist: 14, hand: 'open'}, left: down, look: 0.75, tilt: 2, brow: 0.2},
	think: {right: {upper: 6, elbow: -157, wrist: 4, hand: 'fist', front: true, near: 0.52}, left: {upper: 17, elbow: -101, hand: 'relaxed', front: true}, look: 0.8, tilt: 5, brow: -0.4, smile: 0.1},
	shrug: {right: {upper: 21, elbow: 104, wrist: 22, hand: 'open'}, left: {upper: 21, elbow: 104, wrist: 22, hand: 'open'}, look: 0, tilt: -7, brow: 0.9, smile: 0.25, shoulders: 1},
	one: {right: {upper: 10, elbow: 146, hand: 'one'}, left: down, look: 0.05, brow: 0.4},
	two: {right: {upper: 10, elbow: 146, hand: 'two'}, left: down, look: 0.05, brow: 0.4},
	three: {right: {upper: 10, elbow: 146, hand: 'three'}, left: down, look: 0.05, brow: 0.4},
	thumb: {right: {upper: 15, elbow: 88, hand: 'thumb'}, left: hip, look: 0, brow: 0.4, smile: 1},
	proud: {right: down, left: hip, look: 0.35, smile: 0.9, brow: 0.2},
	wow: {right: {upper: 60, elbow: 66, wrist: 16, hand: 'open'}, left: {upper: 60, elbow: 66, wrist: 16, hand: 'open'}, look: 0.5, brow: 1, smile: 0.9},
	wave: {right: {upper: 96, elbow: 72, hand: 'open'}, left: down, look: 0, brow: 0.5, smile: 1},
} satisfies Record<string, Pose>;
export type PoseName = keyof typeof poses;

/** A move that starts gently, passes its goal by a hair, and settles: how far along it is after `t` seconds. */
export const settle = (t: number, speed = 11.5, damping = 0.8) => { if (t <= 0) return 0; const w = speed * Math.sqrt(1 - damping * damping); return 1 - Math.exp(-damping * speed * t) * (Math.cos(w * t) + ((damping * speed) / w) * Math.sin(w * t)); };

export type Cue = {at: number; pose: PoseName};
type Track = (pick: (p: Pose) => number, late?: number, speed?: number, damping?: number) => number;
/** Adds up every change so far, so a new gesture can begin before the last one has finished, without a jump. */
export const track = (cues: Cue[], t: number): Track => (pick, late = 0, speed, damping) => cues.reduce((v, c, i) => v + (pick(poses[c.pose]) - (i ? pick(poses[cues[i - 1].pose]) : pick(poses[c.pose]))) * settle(t - c.at - late, speed, damping), pick(poses[cues[0].pose]));
/** Things that cannot be half way, such as the shape of a hand, change in the middle of the move. */
export const during = (cues: Cue[], t: number, late = 0.13) => { let now: Pose = poses[cues[0].pose]; for (const c of cues) if (t >= c.at + late) now = poses[c.pose]; return now; };
