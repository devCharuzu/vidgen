// A stand-in for devCharles, drawn flat, for the style samples only. The real avatar is made once a style is picked.
// It stands on (0, 0), about 900 tall, and faces the viewer.
import React, {createContext, useContext, useId} from 'react';

export type Look = {
	/** An ink line around every part. */
	ink?: {color: string; width: number};
	/** The colour of eyelashes and other small lines. The hair colour, if left out. */
	line?: string;
	/** How the shadow side of each part is filled, for example with a colour or a pattern of dots. */
	shade?: string;
	/** One border around each whole piece, as if it was cut out of paper. */
	border?: {color: string; width: number};
	/** Brass pins at the joints, as on a paper puppet. */
	pins?: boolean;
	skin: string; skinDark: string; lips: string; cap: string; capDark: string; hair: string; tee: string; teeDark: string; pants: string; shoes: string; sole: string; metal: string; chain: string;
};
export const colours = {skin: '#D79A70', skinDark: '#B8764F', lips: '#A9584F', cap: '#F3ECDD', capDark: '#D5CAB4', hair: '#231A1D', tee: '#1D5BE6', teeDark: '#1444B8', pants: '#2B2F3E', shoes: '#FFFFFF', sole: '#D9DCE6', metal: '#4A4E58', chain: '#F2C14E'};

export type Hand = 'open' | 'point' | 'fist';
export type Pose = {
	bob?: number; lean?: number; tilt?: number; turn?: number; blink?: number; mouth?: number; round?: number; smile?: number; brow?: number;
	/** The right hand is at the chin, in front of the face. */ thinking?: boolean;
	/** How far the hair and the strap trail behind the head. */ swing?: number; squash?: number;
	right: [number, number]; left: [number, number]; rightHand?: Hand; leftHand?: Hand; bend?: [number, number];
};
type P = [number, number];

const Style = createContext<Look & {cutting?: boolean}>(colours as Look);
/** Draws its children twice when the look has a border: first only the border, then the piece itself. */
const Cut: React.FC<{children: React.ReactNode}> = ({children}) => {
	const look = useContext(Style);
	return <>{look.border ? <Style.Provider value={{...look, cutting: true}}>{children}</Style.Provider> : null}{children}</>;
};
const Detail: React.FC<{children: React.ReactNode}> = ({children}) => (useContext(Style).cutting ? null : <>{children}</>);

/** One piece: its outline, its colour, and a shadow that stays inside it. */
const Part: React.FC<{d: string; fill: string; shade?: string; line?: boolean; thin?: number}> = ({d, fill, shade, line = true, thin = 1}) => {
	const look = useContext(Style), id = useId().replaceAll(':', '');
	if (look.cutting) return <path d={d} fill={look.border!.color} stroke={look.border!.color} strokeWidth={look.border!.width * 2} strokeLinejoin="round" />;
	return (
		<>
			<path d={d} fill={fill} />
			{shade && look.shade ? <><clipPath id={id}><path d={d} /></clipPath><path d={shade} fill={look.shade} clipPath={`url(#${id})`} /></> : null}
			{look.ink && line ? <path d={d} fill="none" stroke={look.ink.color} strokeWidth={look.ink.width * thin} strokeLinejoin="round" strokeLinecap="round" /> : null}
		</>
	);
};

/** An arm or a leg: a thick bent line. */
const Limb: React.FC<{points: P[]; width: number; fill: string; round?: boolean}> = ({points, width, fill, round = true}) => {
	const look = useContext(Style);
	const [a, b, c] = points, soft = (p: P, q: P, t: number): P => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
	const d = `M${a} L${soft(a, b, 0.78)} Q${b} ${soft(b, c, 0.22)} L${c}`, cap = round ? 'round' : 'butt';
	if (look.cutting) return <path d={d} fill="none" stroke={look.border!.color} strokeWidth={width + look.border!.width * 2} strokeLinecap="round" strokeLinejoin="round" />;
	return (
		<>
			{look.ink ? <path d={d} fill="none" stroke={look.ink.color} strokeWidth={width + look.ink.width} strokeLinecap={cap} strokeLinejoin="round" /> : null}
			<path d={d} fill="none" stroke={fill} strokeWidth={width - (look.ink ? look.ink.width : 0)} strokeLinecap={cap} strokeLinejoin="round" />
		</>
	);
};

/** A short sleeve: round over the shoulder, straight at the hem. */
const Sleeve: React.FC<{from: P; to: P}> = ({from, to}) => {
	const look = useContext(Style), far = Math.hypot(to[0] - from[0], to[1] - from[1]) || 1, u: P = [(to[0] - from[0]) / far, (to[1] - from[1]) / far];
	const at = (along: number, side: number): P => [from[0] + u[0] * along - u[1] * side, from[1] + u[1] * along + u[0] * side];
	return (
		<>
			<Part d={`M${at(0, 35)} L${at(74, 41)} L${at(74, -41)} L${at(0, -35)} A35,35 0 0 0 ${at(0, 35)} Z`} fill={look.tee} />
			<path d={`M${at(66, 39)} L${at(66, -39)}`} stroke={look.teeDark} strokeWidth={4} opacity={0.7} />
		</>
	);
};

/** Where the elbow or knee goes. `side` picks the way it bends. */
const joint = (a: P, b: P, one: number, two: number, side: number): [P, P] => {
	let dx = b[0] - a[0], dy = b[1] - a[1], far = Math.hypot(dx, dy) || 1;
	const most = (one + two) * 0.999;
	if (far > most) { b = [a[0] + (dx * most) / far, a[1] + (dy * most) / far]; dx = b[0] - a[0]; dy = b[1] - a[1]; far = most; }
	const along = (one * one - two * two + far * far) / (2 * far), up = Math.sqrt(Math.max(0, one * one - along * along)) * side;
	return [[a[0] + (dx * along - dy * up) / far, a[1] + (dy * along + dx * up) / far], b];
};

const HandShape: React.FC<{at: P; from: P; kind: Hand; flip: number}> = ({at, from, kind, flip}) => {
	const look = useContext(Style), angle = (Math.atan2(at[1] - from[1], at[0] - from[0]) * 180) / Math.PI;
	const finger = (a: number, length: number, width: number, start = 16) => {
		const r = (a * Math.PI) / 180, p: P = [start * Math.cos(r) + 8, start * Math.sin(r)], q: P = [(start + length) * Math.cos(r) + 8, (start + length) * Math.sin(r)];
		return {d: `M${p} L${q}`, width};
	};
	const fingers = kind === 'open' ? [finger(-26, 27, 13), finger(-8, 32, 14), finger(10, 31, 14), finger(28, 25, 13), finger(-72, 21, 14, 14)] : kind === 'point' ? [finger(-6, 42, 15), finger(-62, 13, 14, 15)] : [finger(-58, 11, 15, 15)];
	const line = look.ink?.width ?? 0;
	if (look.cutting) return <g transform={`translate(${at}) rotate(${angle}) scale(1 ${flip})`} stroke={look.border!.color} strokeLinecap="round">{fingers.map((f, i) => <path key={i} d={f.d} strokeWidth={f.width + look.border!.width * 2} />)}<circle cx={9} r={21} fill={look.border!.color} strokeWidth={look.border!.width * 2} /></g>;
	return (
		<g transform={`translate(${at}) rotate(${angle}) scale(1 ${flip})`}>
			{line ? <g stroke={look.ink!.color} strokeLinecap="round">{fingers.map((f, i) => <path key={i} d={f.d} strokeWidth={f.width + line} />)}<circle cx={9} r={21 + line / 2} fill={look.ink!.color} stroke="none" /></g> : null}
			<g stroke={look.skin} strokeLinecap="round">{fingers.map((f, i) => <path key={i} d={f.d} strokeWidth={f.width - line * 0.4} />)}</g>
			<circle cx={9} r={21 - line * 0.2} fill={look.skin} />
			{kind !== 'open' ? <path d="M22,-3 q7,1 8,6 M21,7 q6,1 7,5" fill="none" stroke={look.skinDark} strokeWidth={3} strokeLinecap="round" /> : null}
		</g>
	);
};

const Head: React.FC<{pose: Pose}> = ({pose}) => {
	const look = useContext(Style), line = look.line ?? look.hair;
	const {turn = 0, blink = 0, mouth = 0, round = 0, smile = 0.5, brow = 0, swing = 0} = pose;
	const x = turn * 13, open = 1 - blink, w = 27 - round * 13 + smile * 4, h = mouth * (24 + round * 5);
	const flick = 'M70,-84 C104,-74 104,-26 137,-12 C126,-1 117,-3 111,-7 C113,8 122,17 130,22 C114,29 103,20 98,11 C98,24 104,34 110,40 C90,43 78,24 74,2 Z';
	const lens = (cx: number) => `M${cx - 33},-26 Q${cx - 34},-39 ${cx - 21},-39 L${cx + 21},-39 Q${cx + 34},-39 ${cx + 33},-26 L${cx + 28},3 Q${cx + 25},14 ${cx + 13},14 L${cx - 13},14 Q${cx - 25},14 ${cx - 28},3 Z`;
	return (
		<g>
			<g transform={`translate(${-turn * 5} 0)`}><g transform={`rotate(${-swing * 7} 74 -70)`}><Part d={flick} fill={look.hair} /></g><g transform={`rotate(${-swing * 7} -74 -70) scale(-1 1)`}><Part d={flick} fill={look.hair} /></g></g>
			<Part d="M-74,-10 C-80,40 -58,58 -44,62 L44,62 C58,58 80,40 74,-10 Z" fill={look.hair} />
			{[-1, 1].map((s) => <g key={s} transform={`translate(${s * 86 - turn * 6} 6) scale(${s} 1)`}><Part d="M-10,-22 C8,-30 20,-12 12,8 C8,20 -2,26 -10,20 Z" fill={look.skin} /><Detail><path d="M-4,-10 C6,-14 8,-2 2,6" fill="none" stroke={look.skinDark} strokeWidth={4} strokeLinecap="round" /></Detail></g>)}
			<Part d="M-85,-60 C-90,-4 -84,42 -56,72 C-34,97 34,97 56,72 C84,42 90,-4 85,-60 C70,-120 -70,-120 -85,-60 Z" fill={look.skin} shade="M100,-120 L100,120 L-60,120 C-10,100 52,70 62,-10 C64,-40 60,-80 56,-120 Z" />
			<Detail>
			<ellipse cx={-50 + x} cy={26} rx={17} ry={10} fill="#E0604E" opacity={0.2} /><ellipse cx={50 + x} cy={26} rx={17} ry={10} fill="#E0604E" opacity={0.2} />
			<g transform={`translate(${x} 0)`}>
				{[-1, 1].map((s) => (
					<g key={s} transform={`translate(${s * 38} -11)`}>
						<g transform={`scale(1 ${Math.max(0.08, open)})`}><ellipse rx={15.5} ry={14} fill="#fff" /><circle cx={turn * 6} r={9.6} fill="#2A1712" /><circle cx={turn * 6 - 3.4} cy={-3.8} r={3} fill="#fff" /></g>
						<path d={`M-17,${-3 - 7 * open} Q0,${-7 - 13 * open} 17,${-3 - 7 * open}`} fill="none" stroke={line} strokeWidth={5.5} strokeLinecap="round" />
					</g>
				))}
				<path d={`M-68,${-49 - brow * 7} Q-46,${-61 - brow * 13} -20,${-51 - brow * 7}`} fill="none" stroke={look.hair} strokeWidth={11} strokeLinecap="round" />
				<path d={`M68,${-49 - brow * 10} Q46,${-61 - brow * 17} 20,${-51 - brow * 8}`} fill="none" stroke={look.hair} strokeWidth={11} strokeLinecap="round" />
				<path d={`M${-4 + x * 0.4},4 C${-14 + x * 0.5},20 ${-12 + x * 0.5},28 ${x * 0.5},27 C${8 + x * 0.5},27 ${12 + x * 0.5},24 ${13 + x * 0.5},20`} fill="none" stroke={look.skinDark} strokeWidth={5} strokeLinecap="round" />
				<g transform="translate(0 51)">
					<path d="M-25,-9 Q-15,-14 -6,-11 M25,-9 Q15,-14 6,-11" fill="none" stroke={look.hair} strokeWidth={4.5} strokeLinecap="round" opacity={0.42} />
					{mouth > 0.06 ? (
						<>
							<path d={`M${-w},${-1 - smile * 3} Q0,${2 - h * 0.35} ${w},${-1 - smile * 3} Q${w * 0.8},${h + 5} 0,${h + 7} Q${-w * 0.8},${h + 5} ${-w},${-1 - smile * 3} Z`} fill="#4A1618" stroke={look.lips} strokeWidth={5} strokeLinejoin="round" />
							<path d={`M${-w * 0.7},${1 - smile} Q0,${3 - h * 0.25} ${w * 0.7},${1 - smile} L${w * 0.6},${Math.min(7, h * 0.35)} Q0,${Math.min(9, h * 0.42)} ${-w * 0.6},${Math.min(7, h * 0.35)} Z`} fill="#fff" />
							{h > 12 ? <ellipse cy={h * 0.86} rx={w * 0.46} ry={h * 0.2} fill="#D9605E" /> : null}
						</>
					) : <path d={`M${-w},${-2 - smile * 4} Q0,${4 + smile * 9} ${w},${-2 - smile * 4}`} fill="none" stroke={look.lips} strokeWidth={6.5} strokeLinecap="round" />}
				</g>
				<path d="M-5,81 L-3,86 M4,81 L3,86" stroke={look.hair} strokeWidth={3} strokeLinecap="round" opacity={0.4} />
				<g fill="rgba(255,255,255,.16)" stroke={look.metal} strokeWidth={5} strokeLinejoin="round"><path d={lens(-39)} /><path d={lens(39)} /><path d="M-7,-22 Q0,-28 7,-22" fill="none" /></g>
				<path d="M-60,-28 L-50,-34 M18,-28 L28,-34" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.75} />
			</g>
			<path d={`M${-71 + x},-26 L-88,-24 M${71 + x},-26 L88,-24`} stroke={look.metal} strokeWidth={5} strokeLinecap="round" />
			</Detail>
			<Part d="M-99,-66 C-108,-142 -62,-186 0,-186 C62,-186 108,-142 99,-66 C62,-78 -62,-78 -99,-66 Z" fill={look.cap} shade="M112,-200 L112,-40 L20,-60 C70,-90 72,-150 30,-200 Z" />
			<g transform={`translate(${turn * 7} 0)`}>
				<Detail>
				<Part d="M-58,-101 C-56,-136 -32,-149 0,-149 C32,-149 56,-136 58,-101 Z" fill={look.hair} thin={0.8} />
				<path d="M-28,-101 C-24,-117 8,-119 22,-101 Z" fill={look.skin} /><path d="M-38,-114 C-10,-138 26,-130 46,-108 M-44,-104 C-26,-126 10,-126 36,-104" stroke="#4B3A3E" strokeWidth={3} fill="none" strokeLinecap="round" />
				<path d="M-92,-101 C-50,-105 50,-105 92,-101" fill="none" stroke={look.ink?.color ?? look.capDark} strokeWidth={look.ink ? look.ink.width * 0.7 : 5} />
				<path d="M-24,-95 L84,-93 M-24,-78 L84,-76" stroke={look.capDark} strokeWidth={2.6} strokeDasharray="7 6" />
				</Detail>
				<g transform={`rotate(${swing * 13} -34 -86)`}><Part d="M-36,-99 L-140,-92 L-141,-69 L-36,-75 Z" fill={look.cap} shade="M-36,-82 L-141,-77 L-141,-60 L-36,-70 Z" thin={0.8} /></g>
				<Detail><rect x={-46} y={-106} width={23} height={37} rx={6} fill="none" stroke={look.metal} strokeWidth={6} />
				<rect x={44} y={-103} width={14} height={31} rx={4} fill="#1C2B4F" /></Detail>
			</g>
		</g>
	);
};

const Pin: React.FC<{at: P}> = ({at}) => <g transform={`translate(${at})`}><circle r={11} fill="#B98A2E" /><circle r={11} cx={-1.5} cy={-2} fill="#E9BE57" /><path d="M-5,-3 L4,1" stroke="#9A6F1F" strokeWidth={3} strokeLinecap="round" /></g>;

const Arm: React.FC<{p: P[]; hand: Hand; flip: number}> = ({p, hand, flip}) => {
	const look = useContext(Style), [a, b, c] = p, from: P = [a[0] + (b[0] - a[0]) * 0.45, a[1] + (b[1] - a[1]) * 0.45];
	return (
		<>
			<Cut><HandShape at={c} from={b} kind={hand} flip={flip} /><Limb points={[from, b, c]} width={36} fill={look.skin} /><Sleeve from={a} to={b} /></Cut>
			{look.pins ? <><Pin at={a} /><Pin at={b} /></> : null}
		</>
	);
};

const Leg: React.FC<{side: 1 | -1; hip: number}> = ({side, hip}) => {
	const look = useContext(Style), a: P = [side * 44, hip + 26], b: P = [side * 58, -44];
	return (
		<Cut>
			<Limb points={[a, joint(a, b, 164, 164, -side)[0], b]} width={80} fill={look.pants} round={false} />
			<g transform={`translate(${side * 58} 0) scale(${side} 1)`}>
				<Part d="M-34,-52 L30,-52 C34,-36 58,-34 74,-24 C84,-18 86,-10 84,-6 L-36,-6 C-40,-24 -38,-40 -34,-52 Z" fill={look.shoes} shade="M-40,-24 L90,-24 L90,0 L-40,0 Z" />
				<Part d="M-38,-12 L85,-12 Q88,2 78,2 L-32,2 Q-40,2 -38,-12 Z" fill={look.sole} />
				<Detail><path d="M20,-44 L36,-36 M12,-38 L28,-30" stroke={look.tee} strokeWidth={5} strokeLinecap="round" /></Detail>
			</g>
		</Cut>
	);
};

export const Figure: React.FC<{pose: Pose; look: Look}> = ({pose, look}) => {
	const {bob = 0, lean = 0, tilt = 0, squash = 0, bend = [-1, 1]} = pose, hip = -392 + bob;
	const arm = (s: 1 | -1, to: P, side: number) => { const shoulder: P = [s * 80, -602 + bob]; return [shoulder, ...joint(shoulder, to, 116, 112, side)] as P[]; };
	return (
		<Style.Provider value={look}>
			<g transform={`scale(${1 + squash} ${1 - squash})`}>
				<Leg side={-1} hip={hip} /><Leg side={1} hip={hip} />
				<path d={`M-84,${hip - 30} L84,${hip - 30} L84,${hip + 40} Q46,${hip + 66} 0,${hip + 44} Q-46,${hip + 66} -84,${hip + 40} Z`} fill={look.pants} />
				<g transform={`rotate(${lean} 0 ${hip})`}>
					<Arm p={arm(-1, pose.left, bend[0])} hand={pose.leftHand ?? 'open'} flip={-1} />
					<Limb points={[[0, -640 + bob], [0, -660 + bob], [0, -690 + bob]]} width={56} fill={look.skin} round={false} />
					<path d={`M-52,${-656 + bob} Q0,${-560 + bob} 52,${-656 + bob} Z`} fill={look.skin} />
					<path d={`M-28,${-668 + bob} Q0,${-640 + bob} 28,${-668 + bob} L28,${-690 + bob} L-28,${-690 + bob} Z`} fill={look.skinDark} opacity={0.55} />
					<g transform={`translate(0 ${bob})`}>
						<Cut><Part d="M-50,-652 C-78,-643 -104,-634 -113,-600 C-106,-540 -100,-470 -102,-374 Q0,-354 102,-374 C100,-470 106,-540 113,-600 C104,-634 78,-643 50,-652 Q0,-612 -50,-652 Z" fill={look.tee} shade="M130,-660 L130,-350 L-40,-350 C30,-380 66,-470 58,-560 C56,-600 64,-630 70,-660 Z" /></Cut>
						<path d="M-50,-652 Q0,-606 50,-652" fill="none" stroke={look.teeDark} strokeWidth={13} strokeLinecap="round" />
						<path d="M-40,-655 C-34,-604 -16,-566 0,-560 C16,-566 34,-604 40,-655" fill="none" stroke={look.chain} strokeWidth={6} strokeLinecap="round" strokeDasharray="1 8" />
						<path d="M-97,-390 Q0,-371 97,-390" fill="none" stroke={look.teeDark} strokeWidth={4} opacity={0.7} />
					</g>
					{pose.thinking ? null : <Arm p={arm(1, pose.right, bend[1])} hand={pose.rightHand ?? 'open'} flip={1} />}
					<g transform={`translate(0 ${bob}) rotate(${tilt} 0 -660) translate(${(pose.turn ?? 0) * 6} -754)`}><Cut><Head pose={pose} /></Cut></g>
					{pose.thinking ? <Arm p={arm(1, pose.right, bend[1])} hand={pose.rightHand ?? 'open'} flip={1} /> : null}
				</g>
			</g>
		</Style.Provider>
	);
};
