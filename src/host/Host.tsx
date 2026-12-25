// devCharles, the host of every video: a jointed paper puppet. It stands on (0, 0) and is about 900 tall before scaling.
// Each piece is stiff and turns around its joint, so arms and legs never stretch, wobble or bend the wrong way.
import React, {createContext, useContext} from 'react';
import {during, poses, settle, track, type Cue, type Hand} from './poses';

export const CREAM = '#FFFDF4';
const c = {skin: '#DCA27B', skinDark: '#BD7E57', lips: '#B0675A', cap: '#F1E6CF', capDark: '#D3C5A6', hair: '#2A2023', tee: '#2C69D1', teeDark: '#1F4E9F', teeBack: '#2459B4', pants: '#3A3D52', pantsDark: '#2E3042', shoe: '#FBF6EA', sole: '#D8D3C6', metal: '#4A4E58'};
type P = readonly [number, number];

/** The bones, in the size the puppet is drawn in. */
const bone = {hip: -402, thigh: 182, shin: 178, hipWide: 37, shoulder: -607, shoulderWide: 75, neck: -646, upper: 104, fore: 96};

/** The puppet is drawn twice: first a cream edge around all of it, then the pieces. That makes it one cut-out, not a pile of patches. */
const Edge = createContext(0);
const Piece: React.FC<{d: string; fill: string; children?: React.ReactNode}> = ({d, fill, children}) => {
	const edge = useContext(Edge);
	return edge ? <path d={d} fill={CREAM} stroke={CREAM} strokeWidth={edge * 2} strokeLinejoin="round" /> : <><path d={d} fill={fill} />{children}</>;
};
const Bar: React.FC<{d: string; width: number; fill: string}> = ({d, width, fill}) => { const edge = useContext(Edge); return <path d={d} fill="none" stroke={edge ? CREAM : fill} strokeWidth={width + edge * 2} strokeLinecap="round" strokeLinejoin="round" />; };
const Only: React.FC<{children: React.ReactNode}> = ({children}) => (useContext(Edge) ? null : <>{children}</>);

const rad = (d: number) => (d * Math.PI) / 180;
/** From a joint, `length` along a bone that is turned `angle` degrees from hanging straight down. `side` is 1 on the viewer's right. */
const along = (from: P, angle: number, length: number, side: number): P => [from[0] + Math.sin(rad(angle)) * length * side, from[1] + Math.cos(rad(angle)) * length];
const place = (at: P, angle: number, side: number) => `translate(${at[0].toFixed(2)} ${at[1].toFixed(2)}) scale(${side} 1) rotate(${(-angle).toFixed(2)})`;

/** Hands are drawn as if the arm hangs down: the wrist is at (0, 0) and the fingers point to +y. `turned` hands show the palm, so their thumb is on the other side. */
const turned = new Set<Hand>(['open', 'point', 'thumb', 'one', 'two', 'three']);
const hands: Record<Hand, React.ReactNode> = {
	relaxed: <><Piece d="M-12,-3 C-16,12 -17,26 -13,37 C-9,49 5,52 11,43 C16,33 15,12 12,-3 Z" fill={c.skin} /><Bar d="M-11,11 Q-19,20 -17,31" width={9.5} fill={c.skin} /><Only><path d="M-3,45 L-3,33 M5,45 L5,34" stroke={c.skinDark} strokeWidth={2} strokeLinecap="round" opacity={0.7} /></Only></>,
	open: <><Piece d="M-12,-3 L-14,24 Q0,32 14,24 L12,-3 Z" fill={c.skin} /><Bar d="M-10,20 L-15,42" width={9.5} fill={c.skin} /><Bar d="M-3.5,23 L-5,49" width={9.5} fill={c.skin} /><Bar d="M4,23 L6,48" width={9.5} fill={c.skin} /><Bar d="M10,20 L16,41" width={9} fill={c.skin} /><Bar d="M-10,8 Q-21,13 -26,23" width={9.5} fill={c.skin} /></>,
	point: <><Piece d="M-12,-3 C-17,8 -17,22 -12,29 Q2,35 13,28 C17,18 15,6 12,-3 Z" fill={c.skin} /><Bar d="M-8,24 L-9,56" width={10.5} fill={c.skin} /><Bar d="M-11,9 Q-13,20 -1,22" width={9.5} fill={c.skin} /><Only><path d="M1,33 L1,24 M8,31 L7,22" stroke={c.skinDark} strokeWidth={2} strokeLinecap="round" opacity={0.8} /></Only></>,
	fist: <><Piece d="M-12,-3 C-18,8 -18,24 -11,31 Q2,37 13,30 C18,20 16,6 12,-3 Z" fill={c.skin} /><Bar d="M-11,10 Q-13,21 0,22" width={9.5} fill={c.skin} /><Only><path d="M-5,34 L-5,28 M2,35 L2,24 M9,32 L8,22" stroke={c.skinDark} strokeWidth={2} strokeLinecap="round" opacity={0.8} /></Only></>,
	thumb: <><Bar d="M-8,12 L-37,9" width={11.5} fill={c.skin} /><Piece d="M-12,-3 C-17,8 -17,24 -11,31 Q2,37 13,30 C18,20 16,6 12,-3 Z" fill={c.skin} /><Only><path d="M-10,17 L4,17 M-10,25 L3,25" stroke={c.skinDark} strokeWidth={2} strokeLinecap="round" opacity={0.8} /></Only></>,
	one: <><Bar d="M-6,22 L-7,55" width={10.5} fill={c.skin} /><Piece d="M-12,-3 C-17,8 -17,23 -12,30 Q2,35 13,29 C17,19 15,6 12,-3 Z" fill={c.skin} /><Bar d="M-10,13 Q-6,23 6,21" width={9.5} fill={c.skin} /></>,
	two: <><Bar d="M-7,22 L-13,54" width={10.5} fill={c.skin} /><Bar d="M2,22 L6,56" width={10.5} fill={c.skin} /><Piece d="M-12,-3 C-17,8 -17,23 -12,30 Q2,35 13,29 C17,19 15,6 12,-3 Z" fill={c.skin} /><Bar d="M-10,13 Q-5,23 8,21" width={9.5} fill={c.skin} /></>,
	three: <><Bar d="M-8,22 L-17,51" width={10} fill={c.skin} /><Bar d="M0,22 L-1,57" width={10} fill={c.skin} /><Bar d="M8,22 L14,52" width={10} fill={c.skin} /><Piece d="M-12,-3 C-17,8 -17,23 -12,30 Q2,35 13,29 C17,19 15,6 12,-3 Z" fill={c.skin} /><Bar d="M-10,13 Q-5,22 6,20" width={9.5} fill={c.skin} /></>,
};

const Forearm: React.FC<{at: P; angle: number; wrist: number; hand: Hand; side: number}> = ({at, angle, wrist, hand, side}) => (
	<>
		<g transform={`${place(along(at, angle, bone.fore, side), angle + wrist, side)} scale(${turned.has(hand) ? -1.16 : 1.16} 1.16)`}>{hands[hand]}</g>
		<g transform={place(at, angle, side)}><Piece d={`M-17,0 A17,17 0 0 1 17,0 C20,26 15,64 12.5,${bone.fore} Q0,${bone.fore + 9} -12.5,${bone.fore} C-15,64 -20,26 -17,0 Z`} fill={c.skin} /></g>
	</>
);
const UpperArm: React.FC<{at: P; angle: number; near: number; side: number}> = ({at, angle, near, side}) => (
	<g transform={`${place(at, angle, side)} scale(1 ${near})`}>
		<Piece d={`M-17,10 L17,10 L17,${bone.upper} A17,${17 / near} 0 0 1 -17,${bone.upper} Z`} fill={c.skin}><path d="M-17,60 L17,60 L17,74 Q0,82 -17,74 Z" fill={c.skinDark} opacity={0.5} /></Piece>
		<Piece d="M-30,2 C-31,-22 -17,-33 1,-33 C20,-33 33,-20 34,0 L37,64 Q2,75 -33,64 Z" fill={c.teeBack}><path d="M-31,55 Q2,66 35,55" fill="none" stroke={c.teeDark} strokeWidth={3} opacity={0.8} /></Piece>
	</g>
);
const Leg: React.FC<{side: number; shift: number}> = ({side, shift}) => {
	// The feet stay where they are. When the weight moves, both parts of the leg turn together, like a real leg that stands.
	const lean = (Math.atan2(shift, bone.thigh + bone.shin) * 180) / Math.PI;
	return (
		<g transform={`translate(${side * (bone.hipWide + 13)} ${bone.hip + bone.thigh + bone.shin})`}>
			<g transform={`rotate(${lean}) translate(0 ${-(bone.thigh + bone.shin)})`}>
				<Piece d={`M${-side * 40},-6 L${side * 31},-6 C${side * 35},70 ${side * 31},120 ${side * 29},${bone.thigh} L${side * 28},${bone.thigh + bone.shin - 8} L${-side * 29},${bone.thigh + bone.shin - 8} L${-side * 31},${bone.thigh} C${-side * 33},110 ${-side * 36},60 ${-side * 40},-6 Z`} fill={side > 0 ? c.pants : c.pantsDark}>
					<path d={`M${-side * 14},${bone.thigh - 6} q${side * 12},8 ${side * 26},3 M${-side * 24},${bone.thigh + bone.shin - 32} q${side * 14},8 ${side * 30},2`} fill="none" stroke="#22243A" strokeWidth={3} strokeLinecap="round" opacity={0.5} />
				</Piece>
			</g>
			<g transform={`scale(${side} 1)`}>
				<Piece d="M-31,-13 L25,-13 C28,0 48,4 62,13 C71,18 73,26 71,32 L-32,32 C-35,14 -34,0 -31,-13 Z" fill={c.shoe} /><Piece d="M-34,25 L72,25 Q76,41 66,41 L-28,41 Q-36,41 -34,25 Z" fill={c.sole} />
				<Only><path d="M16,-4 L30,4 M9,3 L23,11" stroke={c.tee} strokeWidth={5} strokeLinecap="round" /></Only>
			</g>
		</g>
	);
};

const Face: React.FC<{turn: number; blink: number; mouth: number; round: number; smile: number; brow: number; swing: number}> = ({turn, blink, mouth, round, smile, brow, swing}) => {
	const x = turn * 13, open = 1 - blink, w = 25 - round * 12 + smile * 5, h = mouth * (22 + round * 5);
	const flick = 'M70,-84 C104,-74 104,-26 137,-12 C126,-1 117,-3 111,-7 C113,8 122,17 130,22 C114,29 103,20 98,11 C98,24 104,34 110,40 C90,43 78,24 74,2 Z';
	const lens = (cx: number) => `M${cx - 33},-26 Q${cx - 34},-39 ${cx - 21},-39 L${cx + 21},-39 Q${cx + 34},-39 ${cx + 33},-26 L${cx + 28},3 Q${cx + 25},14 ${cx + 13},14 L${cx - 13},14 Q${cx - 25},14 ${cx - 28},3 Z`;
	return (
		<>
			<g transform={`translate(${-turn * 5} 0)`}><g transform={`rotate(${-swing} 74 -70)`}><Piece d={flick} fill={c.hair} /></g><g transform={`rotate(${-swing} -74 -70) scale(-1 1)`}><Piece d={flick} fill={c.hair} /></g></g>
			<Piece d="M-74,-10 C-80,36 -62,52 -48,56 L48,56 C62,52 80,36 74,-10 Z" fill={c.hair} />
			{[-1, 1].map((s) => <g key={s} transform={`translate(${s * 86 - turn * 6} 6) scale(${s} 1)`}><Piece d="M-10,-22 C8,-30 20,-12 12,8 C8,20 -2,26 -10,20 Z" fill={c.skin}><path d="M-4,-10 C6,-14 8,-2 2,6" fill="none" stroke={c.skinDark} strokeWidth={4} strokeLinecap="round" /></Piece></g>)}
			<Piece d="M-85,-60 C-90,-4 -84,42 -56,72 C-34,97 34,97 56,72 C84,42 90,-4 85,-60 C70,-120 -70,-120 -85,-60 Z" fill={c.skin} />
			<Only>
				<ellipse cx={-50 + x} cy={26} rx={17} ry={10} fill="#E0604E" opacity={0.2} /><ellipse cx={50 + x} cy={26} rx={17} ry={10} fill="#E0604E" opacity={0.2} />
				<g transform={`translate(${x} 0)`}>
					{[-1, 1].map((s) => (
						<g key={s} transform={`translate(${s * 38} -11)`}>
							<g transform={`scale(1 ${Math.max(0.08, open)})`}><ellipse rx={15.5} ry={14} fill="#fff" /><circle cx={turn * 6} r={9.6} fill="#2A1712" /><circle cx={turn * 6 - 3.4} cy={-3.8} r={3} fill="#fff" /></g>
							<path d={`M-17,${-3 - 7 * open} Q0,${-7 - 13 * open} 17,${-3 - 7 * open}`} fill="none" stroke={c.hair} strokeWidth={5.5} strokeLinecap="round" />
						</g>
					))}
					{[-1, 1].map((s) => <path key={s} d={`M${s * 68},${-49 - brow * 8} Q${s * 46},${-61 - brow * 14} ${s * 20},${-51 - brow * 8}`} fill="none" stroke={c.hair} strokeWidth={11} strokeLinecap="round" />)}
					<path d={`M${-4 + x * 0.4},4 C${-14 + x * 0.5},20 ${-12 + x * 0.5},28 ${x * 0.5},27 C${8 + x * 0.5},27 ${12 + x * 0.5},24 ${13 + x * 0.5},20`} fill="none" stroke={c.skinDark} strokeWidth={5} strokeLinecap="round" />
					<g transform="translate(0 49)">
						{mouth > 0.07 ? (
							<>
								<path d={`M${-w},${-1 - smile * 3} Q0,${2 - h * 0.3} ${w},${-1 - smile * 3} Q${w * 0.8},${h + 4} 0,${h + 6} Q${-w * 0.8},${h + 4} ${-w},${-1 - smile * 3} Z`} fill="#4A1618" stroke={c.lips} strokeWidth={5} strokeLinejoin="round" />
								<path d={`M${-w * 0.7},${1 - smile} Q0,${3 - h * 0.22} ${w * 0.7},${1 - smile} L${w * 0.6},${Math.min(7, h * 0.35)} Q0,${Math.min(9, h * 0.42)} ${-w * 0.6},${Math.min(7, h * 0.35)} Z`} fill="#fff" />
								{h > 12 ? <ellipse cy={h * 0.86} rx={w * 0.46} ry={h * 0.2} fill="#D9605E" /> : null}
							</>
						) : <path d={`M${-w},${-1 - smile * 5} Q0,${4 + smile * 10} ${w},${-1 - smile * 5}`} fill="none" stroke={c.lips} strokeWidth={6} strokeLinecap="round" />}
					</g>
					<g fill="rgba(255,255,255,.16)" stroke={c.metal} strokeWidth={5} strokeLinejoin="round"><path d={lens(-39)} /><path d={lens(39)} /><path d="M-7,-22 Q0,-28 7,-22" fill="none" /></g>
					<path d="M-60,-28 L-50,-34 M18,-28 L28,-34" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.75} />
				</g>
				<path d={`M${-71 + x},-26 L-88,-24 M${71 + x},-26 L88,-24`} stroke={c.metal} strokeWidth={5} strokeLinecap="round" />
			</Only>
			<Piece d="M-99,-66 C-108,-142 -62,-186 0,-186 C62,-186 108,-142 99,-66 C62,-78 -62,-78 -99,-66 Z" fill={c.cap}><path d="M99,-66 C108,-142 62,-186 20,-185 C66,-160 72,-110 66,-75 Z" fill={c.capDark} opacity={0.45} /></Piece>
			<g transform={`translate(${turn * 7} 0)`}>
				<Only>
					<path d="M-58,-101 C-56,-136 -32,-149 0,-149 C32,-149 56,-136 58,-101 Z" fill={c.hair} /><path d="M-28,-101 C-24,-117 8,-119 22,-101 Z" fill={c.skin} /><path d="M-38,-114 C-10,-138 26,-130 46,-108 M-44,-104 C-26,-126 10,-126 36,-104" stroke="#55444A" strokeWidth={3} fill="none" strokeLinecap="round" />
					<path d="M-92,-101 C-50,-105 50,-105 92,-101" fill="none" stroke={c.capDark} strokeWidth={5} /><path d="M-24,-95 L84,-93 M-24,-78 L84,-76" stroke={c.capDark} strokeWidth={2.6} strokeDasharray="7 6" />
				</Only>
				<g transform={`rotate(${swing * 1.6} -34 -86)`}><Piece d="M-36,-99 L-140,-92 L-141,-69 L-36,-75 Z" fill={c.cap}><path d="M-36,-82 L-141,-77 L-141,-69 L-36,-75 Z" fill={c.capDark} opacity={0.6} /></Piece></g>
				<Only><rect x={-46} y={-106} width={23} height={37} rx={6} fill="none" stroke={c.metal} strokeWidth={6} /><rect x={44} y={-103} width={14} height={31} rx={4} fill="#1C2B4F" /></Only>
			</g>
		</>
	);
};

export type Speech = {/** How far the mouth is open. */ mouth: number; round: number; /** Moments when a strong word is said. */ accents: number[]};

export const Host: React.FC<{t: number; cues: Cue[]; speech?: Speech; edge?: number}> = ({t, cues, speech = {mouth: 0, round: 0, accents: []}, edge = 9}) => {
	const go = track(cues, t), now = during(cues, t), pose = now;
	// Small life: breathing, now and then a change of weight, a blink, and a nod on the words that matter. Nothing else moves by itself.
	const breath = Math.sin(t * 1.55), change = Math.floor(t / 3.7), weight = (n: number) => (n < 0 ? 0 : n % 2 ? -6 : 6), shift = weight(change - 1) + (weight(change) - weight(change - 1)) * settle(t - change * 3.7, 5, 0.99);
	const nod = speech.accents.reduce((most, at) => { const s = t - at + 0.05; return s > 0 && s < 0.6 ? Math.max(most, Math.sin((s / 0.6) * Math.PI) ** 2) : most; }, 0);
	const wink = (t * 0.31 + 0.12) % 1, blink = Math.max(0, 1 - Math.abs((wink - 0.5) / 0.31 / 0.07)), waving = cues.reduce((v, k, i) => v + (k.pose === 'wave' ? settle(t - k.at - 0.3) - (cues[i + 1] ? settle(t - cues[i + 1].at) : 0) : 0), 0);
	const lift = go((p) => p.shoulders ?? 0) * 9 + breath * 1.1, look = go((p) => p.look, 0, 9.5, 0.95), tilt = go((p) => p.tilt ?? 0, 0.03, 8.5, 0.9), before = track(cues, t - 0.1)((p) => p.tilt ?? 0, 0.03, 8.5, 0.9);
	const limb = (which: 'right' | 'left') => {
		const side = which === 'right' ? 1 : -1, upper = go((p) => p[which].upper), elbow = go((p) => p[which].elbow, 0.045), wrist = go((p) => p[which].wrist ?? 0, 0.085), near = go((p) => p[which].near ?? 1);
		const at: P = [side * bone.shoulderWide, bone.shoulder - lift], joint = along(at, upper, bone.upper * near, side), sway = which === 'right' ? waving * Math.sin(t * 13) * 13 : 0;
		return {side, at, upper, near, joint, fore: upper + elbow + sway + nod * (Math.abs(elbow) > 40 ? 4 : 0), wrist: wrist + sway * 0.5, hand: pose[which].hand, front: !!pose[which].front};
	};
	const r = limb('right'), l = limb('left'), headAt = `translate(0 ${bone.neck - lift * 0.6 - 24}) rotate(${(tilt + nod * 1.6).toFixed(2)}) translate(${look * 5} ${-76 + nod * 3}) scale(.84)`;
	const arm = (a: typeof r) => <Forearm at={a.joint} angle={a.fore} wrist={a.wrist} hand={a.hand} side={a.side} />, thinking = r.front && r.near < 0.9;
	const soft = 'drop-shadow(0 3px 3px rgba(40,22,10,.38))';
	const body = (
		<>
			<Leg side={-1} shift={shift} /><Leg side={1} shift={shift} />
			<g transform={`translate(${shift} 0)`}>
				<g transform={`rotate(${(-shift * 0.14).toFixed(3)} 0 ${bone.hip})`}>
					{[l, r].map((a) => <g key={a.side}>{a.front ? null : arm(a)}<UpperArm at={a.at} angle={a.upper} near={a.near} side={a.side} /></g>)}
					<g style={{filter: soft}}>
						<Piece d={`M-20,${bone.neck - 34} L20,${bone.neck - 34} L25,${bone.neck + 14} L-25,${bone.neck + 14} Z`} fill={c.skin}><path d={`M-20,${bone.neck - 30} L20,${bone.neck - 30} L22,${bone.neck - 12} Q0,${bone.neck + 2} -22,${bone.neck - 12} Z`} fill={c.skinDark} opacity={0.75} /></Piece>
						<g transform={`translate(0 ${-lift})`}>
							<Piece d="M-31,-650 C-50,-643 -74,-637 -88,-625 C-97,-616 -98,-600 -95,-582 C-89,-540 -84,-500 -85,-460 L-88,-384 Q0,-369 88,-384 L85,-460 C84,-500 89,-540 95,-582 C98,-600 97,-616 88,-625 C74,-637 50,-643 31,-650 Q0,-620 -31,-650 Z" fill={c.tee}>
								<path d="M95,-582 C98,-600 97,-616 88,-625 C74,-637 60,-640 50,-643 C66,-600 64,-470 40,-372 Q66,-376 88,-384 L85,-460 C84,-500 89,-540 95,-582 Z" fill={c.teeDark} opacity={0.32} /><path d="M-85,-397 Q0,-382 85,-397" fill="none" stroke={c.teeDark} strokeWidth={3.5} opacity={0.7} />
								<path d="M-31,-650 Q0,-616 31,-650" fill="none" stroke={c.teeDark} strokeWidth={11} strokeLinecap="round" />
							</Piece>
						</g>
					</g>
					{l.front ? <g style={{filter: soft}}>{arm(l)}</g> : null}{r.front && !thinking ? <g style={{filter: soft}}>{arm(r)}</g> : null}
					<g transform={headAt} style={{filter: soft}}><Face turn={look} blink={Math.min(1, blink)} mouth={speech.mouth} round={speech.round} smile={go((p) => p.smile ?? 0.45)} brow={go((p) => p.brow ?? 0.1, 0, 10) + nod * 0.25} swing={(before - tilt) * 1.3} /></g>
					{thinking ? <g style={{filter: soft}}>{arm(r)}</g> : null}
				</g>
			</g>
		</>
	);
	return <><Edge.Provider value={edge}>{body}</Edge.Provider><Edge.Provider value={0}>{body}</Edge.Provider></>;
};
export {poses};
