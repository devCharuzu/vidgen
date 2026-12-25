// The cast of the series "Inside the Agent", used by all five episodes. Drawn flat: they get their cream edge from <Drawing>.
import React, {useId} from 'react';
import {CREAM, fonts, INK, paper} from '../../src/paper/pieces';
import {rand} from '../../src/time';

export const s = {stroke: INK, strokeWidth: 5, strokeLinejoin: 'round', strokeLinecap: 'round'} as const;
const GLOW = '#9BF0D0', SCREEN = '#1D2036';
export const team = ['#F9C846', '#E98A6B', '#8DB7E8', '#B79AD9', '#8FCB97'];

export type Mood = 'happy' | 'work' | 'sad' | 'wow' | 'sleep' | 'smug';
/** The agent: a small robot. It stands on (0, 0), and is 190 wide and 330 tall. Arms are angles: 0 hangs down, 90 is straight out, 170 is up. */
export const Robot: React.FC<{mood?: Mood; colour?: string; look?: number; blink?: boolean; left?: number; right?: number; walk?: number; children?: React.ReactNode}> = ({mood = 'happy', colour = '#7FB7A6', look = 0, blink, left = 18, right = 18, walk = 0, children}) => {
	const arm = (n: number, a: number) => { const r = (a * Math.PI) / 180, x = n * (62 + Math.sin(r) * 74), y = -112 + Math.cos(r) * 74; return <g key={n}><path d={`M${n * 58},-112 L${x},${y}`} stroke={INK} strokeWidth={26} strokeLinecap="round" /><path d={`M${n * 58},-112 L${x},${y}`} stroke="#C9CEDA" strokeWidth={16} strokeLinecap="round" /><circle cx={x} cy={y} r={16} fill={colour} {...s} /></g>; };
	const step = Math.sin(walk) * 16;
	return (
		<g>
			{[-1, 1].map((n) => <g key={n}><path d={`M${n * 28},-40 L${n * 28 + n * step},-14`} stroke={INK} strokeWidth={24} strokeLinecap="round" /><rect x={n * 28 + n * step - 24} y={-20 - Math.max(0, n * step * 0.7)} width={48} height={22} rx={11} fill={colour} {...s} /></g>)}
			{arm(-1, left)}{arm(1, right)}
			<rect x={-60} y={-146} width={120} height={114} rx={26} fill={colour} {...s} /><rect x={-34} y={-116} width={68} height={48} rx={10} fill={CREAM} {...s} strokeWidth={4} />{[-18, 0, 18].map((x, i) => <circle key={x} cx={x} cy={-92} r={6} fill={[paper.red, paper.mustard, paper.green][i]} />)}
			<path d="M0,-290 V-318" {...s} strokeWidth={8} /><circle cy={-326} r={13} fill={paper.red} {...s} />
			{[-1, 1].map((n) => <rect key={n} x={n * 96 - 12} y={-242} width={24} height={52} rx={9} fill="#C9CEDA" {...s} />)}
			<rect x={-92} y={-292} width={184} height={148} rx={42} fill={colour} {...s} /><rect x={-72} y={-272} width={144} height={106} rx={28} fill={SCREEN} {...s} strokeWidth={4} />
			{[-32, 32].map((x) => { const at = x + look * 9; return mood === 'sleep' || blink ? <path key={x} d={`M${at - 14},-226 q14,10 28,0`} fill="none" stroke={GLOW} strokeWidth={8} strokeLinecap="round" /> : mood === 'happy' ? <path key={x} d={`M${at - 14},-218 q14,-26 28,0`} fill="none" stroke={GLOW} strokeWidth={9} strokeLinecap="round" /> : <g key={x}><ellipse cx={at} cy={-226} rx={mood === 'wow' ? 14 : 11} ry={mood === 'wow' ? 20 : mood === 'smug' ? 9 : 15} fill={GLOW} />{mood === 'work' ? <path d={`M${at - 18},${-250 + (x < 0 ? -4 : 6)} L${at + 18},${-250 + (x < 0 ? 6 : -4)}`} stroke={GLOW} strokeWidth={7} strokeLinecap="round" /> : mood === 'smug' ? <path d={`M${at - 16},-238 h32`} stroke={GLOW} strokeWidth={7} strokeLinecap="round" /> : null}</g>; })}
			{mood === 'wow' ? <ellipse cx={look * 9} cy={-187} rx={9} ry={10} fill={GLOW} /> : <path d={mood === 'sad' ? `M${-16 + look * 9},-182 q16,-14 32,0` : mood === 'work' ? `M${-12 + look * 9},-186 h24` : mood === 'sleep' ? 'M-8,-186 h16' : `M${-16 + look * 9},-193 q16,16 32,0`} fill="none" stroke={GLOW} strokeWidth={7} strokeLinecap="round" />}
			{children}
		</g>
	);
};

/** A keyboard key that can be pressed. Its middle is (0, 0). `press` goes from 0 to 1. */
export const Key: React.FC<{press?: number; width?: number; height?: number; colour?: string; side?: string; children?: React.ReactNode}> = ({press = 0, width = 460, height = 380, colour = CREAM, side = '#C9BFA6', children}) => {
	const w = width / 2, h = height / 2, down = press * 46;
	return <g><rect x={-w - 26} y={-h + 34} width={width + 52} height={height + 60} rx={54} fill="#29335C" {...s} /><rect x={-w} y={-h + 50} width={width} height={height + 20} rx={44} fill={side} {...s} /><g transform={`translate(0 ${down})`}><rect x={-w} y={-h - 10} width={width} height={height} rx={44} fill={colour} {...s} strokeWidth={6} /><path d={`M${-w + 30},${-h + 60} Q${-w + 30},${-h + 20} ${-w + 74},${-h + 20} H${-w + 130}`} fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.7} />{children}</g></g>;
};

/** A window with code or a command in it. Its middle is (0, 0). */
export const Screen: React.FC<{width: number; height: number; title?: string; children?: React.ReactNode}> = ({width, height, title, children}) => { const w = width / 2, h = height / 2; return <g><rect x={-w} y={-h} width={width} height={height} rx={26} fill={SCREEN} {...s} strokeWidth={6} /><path d={`M${-w},${-h + 62} V${-h + 26} Q${-w},${-h} ${-w + 26},${-h} H${w - 26} Q${w},${-h} ${w},${-h + 26} V${-h + 62} Z`} fill="#3A4470" {...s} />{[paper.red, paper.yellow, paper.green].map((c, i) => <circle key={c} cx={-w + 38 + i * 36} cy={-h + 31} r={12} fill={c} />)}{title ? <text x={18} y={-h + 44} textAnchor="middle" fontFamily={fonts.type} fontSize={36} fill={CREAM}>{title}</text> : null}{children}</g>; };

const at = (angle: number, r: number) => [Math.cos((angle * Math.PI) / 180) * r, Math.sin((angle * Math.PI) / 180) * r] as const;
/** Where the three stations stand on the track, in degrees. */
export const stations = [-90, 30, 150];
export const Icon: React.FC<{of: number}> = ({of}) => of === 0 ? <g><path d="M16,16 L40,40" stroke={INK} strokeWidth={18} strokeLinecap="round" /><circle cx={-6} cy={-6} r={27} fill="#CFE8F2" {...s} strokeWidth={9} /></g> : of === 1 ? <g transform="rotate(45)"><path d="M-13,-44 H13 V24 L0,48 L-13,24 Z" fill={paper.yellow} {...s} /><rect x={-13} y={-48} width={26} height={17} rx={5} fill="#F08A8A" {...s} /><path d="M-6,37 L0,48 L6,37 Z" fill={INK} /></g> : <path d="M-30,2 L-8,26 L32,-24" fill="none" stroke={INK} strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" />;
/** The loop: a round track with three stations. Its middle is (0, 0), its radius `r`. `lit` says how bright each station is, `power` the whole track. */
export const Track: React.FC<{r?: number; lit?: number[]; power?: number; spin?: number; draw?: number; colours?: string[]; flip?: boolean; children?: React.ReactNode}> = ({r = 270, lit = [1, 1, 1], power = 1, spin = 0, draw = 1, colours = [paper.mustard, '#6FA8EA', '#7CCB86'], flip, children}) => {
	const id = useId().replaceAll(':', ''), c = 2 * Math.PI * r;
	return (
		<g>
			<mask id={id}><circle r={r} fill="none" stroke="#fff" strokeWidth={160} strokeDasharray={`${c * draw} ${c * 2}`} transform="rotate(-90)" /></mask>
			<g mask={draw < 1 ? `url(#${id})` : undefined}><circle r={r} fill="none" stroke={INK} strokeWidth={82} /><circle r={r} fill="none" stroke={power > 0.5 ? '#F7D046' : '#A9A48F'} strokeWidth={70} /><circle r={r} fill="none" stroke={power > 0.5 ? '#FFF3B0' : '#C4BFAA'} strokeWidth={34} />
				{Array.from({length: 15}, (_, i) => { const a = i * 24 + ((spin % 24) + 24) % 24, [x, y] = at(a, r); return <path key={i} d="M-9,-13 L9,0 L-9,13" fill="none" stroke={power > 0.5 ? paper.orange : '#8A8573'} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" transform={`translate(${x} ${y}) rotate(${a + (flip ? -90 : 90)})`} />; })}</g>
			{stations.map((a, i) => { const [x, y] = at(a, r), on = lit[i] ?? 0; return on < 0 ? null : <g key={a} transform={`translate(${x} ${y}) scale(${1 + on * 0.18})`}><circle r={66} fill={on > 0.3 ? colours[i] : '#D9D2BD'} {...s} strokeWidth={6} /><circle r={50} fill={on > 0.3 ? CREAM : '#E6E0CE'} /><Icon of={i} /></g>; })}
			{children}
		</g>
	);
};
export const onTrack = at;

/** One sheet of paper on the desk, 150 × 190, with its middle at (0, 0). */
export const Sheet: React.FC<{kind?: 'message' | 'file' | 'command'; seed?: number}> = ({kind = 'file', seed = 1}) => (
	<g>
		{kind === 'command' ? <><rect x={-88} y={-60} width={176} height={120} rx={14} fill={SCREEN} {...s} /><path d="M-66,-28 l18,14 l-18,14" fill="none" stroke={GLOW} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" /><path d={`M-34,0 h${50 + rand(seed) * 40} M-66,30 h${60 + rand(seed + 1) * 50}`} stroke="#8C93A8" strokeWidth={8} strokeLinecap="round" /></>
			: kind === 'message' ? <><path d="M-84,-56 H84 Q96,-56 96,-42 V34 Q96,48 84,48 H-30 L-62,80 L-56,48 H-84 Q-96,48 -96,34 V-42 Q-96,-56 -84,-56 Z" fill="#A9D6C5" {...s} /><path d={`M-66,-22 h${90 + rand(seed) * 40} M-66,12 h${50 + rand(seed + 1) * 50}`} stroke={INK} strokeWidth={8} strokeLinecap="round" opacity={0.6} /></>
			: <><path d="M-70,-92 H34 L70,-56 V92 H-70 Z" fill={CREAM} {...s} /><path d="M34,-92 V-56 H70" fill="#D9D2BD" {...s} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M-46,${-38 + i * 26} h${40 + rand(seed + i) * 50}`} stroke={[paper.blue, paper.orange, paper.green][(i + seed) % 3]} strokeWidth={8} strokeLinecap="round" opacity={0.75} />)}</>}
	</g>
);
/** A desk seen from the front. The top is at y = 0, and it is `width` wide. */
export const Desk: React.FC<{width?: number; tall?: number; sign?: string; colour?: string}> = ({width = 640, tall = 250, sign, colour = '#C98F4E'}) => { const w = width / 2; return <g>{[-1, 1].map((n) => <rect key={n} x={n * (w - 50) - 18} y={20} width={36} height={tall} fill="#8A5A34" {...s} />)}<rect x={-w + 40} y={26} width={width - 80} height={tall * 0.42} fill="#A9723C" {...s} /><rect x={-w} y={0} width={width} height={38} rx={10} fill={colour} {...s} />{sign ? <g><rect x={-w + 76} y={46} width={width - 152} height={tall * 0.42 - 32} rx={8} fill={CREAM} {...s} strokeWidth={4} /><text y={26 + tall * 0.21 + 20} textAnchor="middle" fontFamily={fonts.type} fontSize={Math.min(58, ((width - 180) / sign.length) * 1.7)} fill={INK}>{sign}</text></g> : null}</g>; };
/** Where paper number `i` lies on a desk that is `width` wide. The heap grows as papers arrive. */
export const heap = (i: number, width = 640) => ({x: (rand(i * 3 + 2) - 0.5) * (width - 190), y: -64 - i * 17 - rand(i + 8) * 22, turn: (rand(i + 40) - 0.5) * 50, kind: (['message', 'file', 'command', 'file'] as const)[i % 4]});
/** How full something is, as a tube. Its middle is (0, 0). */
export const Meter: React.FC<{level: number; height?: number; colour?: string}> = ({level, height = 420, colour}) => { const h = height / 2; return <g><rect x={-34} y={-h} width={68} height={height} rx={34} fill={CREAM} {...s} strokeWidth={6} /><rect x={-20} y={h - 14 - (height - 28) * level} width={40} height={Math.max(20, (height - 28) * level)} rx={20} fill={colour ?? (level > 0.8 ? paper.red : level > 0.5 ? paper.mustard : paper.green)} />{[0.25, 0.5, 0.75].map((u) => <path key={u} d={`M34,${h - height * u} h-16`} {...s} />)}</g>; };

/** A database: a drum with a face. It stands on (0, 0), and is 300 wide and 350 tall. */
export const Database: React.FC<{mood?: 'happy' | 'scared' | 'hurt'; t?: number; dark?: boolean}> = ({mood = 'happy', t = 0, dark}) => { const fill = dark ? '#7C7F92' : '#6FA8EA', top = dark ? '#9A9DB0' : '#A9CDF5'; return <g>{[0, 1, 2].map((i) => { const y = -i * 100; return <g key={i}><path d={`M-150,${y - 130} V${y - 36} A150,36 0 0 0 150,${y - 36} V${y - 130} Z`} fill={fill} {...s} strokeWidth={6} /><ellipse cy={y - 130} rx={150} ry={36} fill={i === 2 ? top : fill} {...s} strokeWidth={6} /><circle cx={112} cy={y - 62} r={8} fill={i % 2 ? paper.yellow : '#8FF0A4'} /></g>; })}<g transform="translate(0 -168)">{[-46, 46].map((x) => mood === 'hurt' ? <path key={x} d={`M${x - 16},-16 l32,32 M${x + 16},-16 l-32,32`} {...s} strokeWidth={10} /> : <g key={x}><ellipse cx={x} rx={24} ry={mood === 'scared' ? 32 : 26} fill={CREAM} {...s} /><circle cx={x + Math.sin(t * 2) * 5} cy={3} r={mood === 'scared' ? 8 : 12} fill={INK} /></g>)}{mood === 'happy' ? <path d="M-22,50 q22,24 44,0" fill="none" {...s} strokeWidth={9} /> : <path d="M-32,62 l13,-13 l13,13 l13,-13 l13,13 l13,-13" fill="none" {...s} strokeWidth={8} />}</g></g>; };

/** The model: an engine with a face. Its middle is (0, 0), and it is about 300 wide. */
export const Engine: React.FC<{t?: number; mood?: 'happy' | 'smug' | 'sad'; run?: number}> = ({t = 0, mood = 'happy', run = 1}) => (
	<g transform={`translate(0 ${Math.sin(t * 34) * 2.4 * run})`}>
		{[-78, 0, 78].map((x, i) => <g key={x}><rect x={x - 26} y={-150 - Math.abs(Math.sin(t * 9 + i * 1.1)) * 26 * run} width={52} height={80} rx={9} fill="#C9CEDA" {...s} /><rect x={x - 32} y={-104} width={64} height={34} rx={8} fill={paper.mustard} {...s} /></g>)}
		<rect x={-172} y={-44} width={50} height={92} rx={12} fill="#8C93A8" {...s} /><rect x={122} y={-44} width={50} height={92} rx={12} fill="#8C93A8" {...s} /><rect x={-134} y={-80} width={268} height={176} rx={36} fill="#E4572E" {...s} strokeWidth={6} /><rect x={-100} y={96} width={200} height={28} rx={8} fill="#8C93A8" {...s} />
		{[-46, 46].map((x) => <g key={x}><ellipse cx={x} cy={-12} rx={27} ry={mood === 'smug' ? 20 : 31} fill={CREAM} {...s} /><circle cx={x + 5} cy={-6} r={12} fill={INK} />{mood === 'smug' ? <path d={`M${x - 30},-28 h60`} {...s} strokeWidth={10} /> : null}</g>)}
		<path d={mood === 'sad' ? 'M-26,62 q26,-24 52,0' : 'M-30,44 q30,32 60,0'} fill="none" {...s} strokeWidth={10} />
	</g>
);

/** A plug, pointing up, with its prongs at the top. Its middle is (0, 0), and its cord leaves at (0, 70). */
export const Plug: React.FC<{colour?: string; face?: boolean}> = ({colour = '#F9C846', face}) => <g>{[-20, 20].map((x) => <rect key={x} x={x - 7} y={-92} width={14} height={52} rx={5} fill="#C9CEDA" {...s} strokeWidth={4} />)}<path d="M-46,-46 H46 V14 Q46,48 16,56 V76 H-16 V56 Q-46,48 -46,14 Z" fill={colour} {...s} />{face ? <>{[-17, 17].map((x) => <circle key={x} cx={x} cy={-10} r={7} fill={INK} />)}<path d="M-12,12 q12,12 24,0" fill="none" {...s} /></> : null}</g>;
/** The power strip that stands for MCP, with a row of sockets on both long sides. Its middle is (0, 0). */
export const Strip: React.FC<{width?: number; on?: number; label?: string; sockets?: number}> = ({width = 860, on = 1, label = 'MCP', sockets = 5}) => { const w = width / 2, gap = (width - 120) / sockets; return <g><rect x={-w} y={-105} width={width} height={210} rx={46} fill={CREAM} {...s} strokeWidth={7} /><rect x={-w + 18} y={-87} width={width - 36} height={174} rx={32} fill="#E8E1CE" {...s} strokeWidth={3} />{[-1, 1].map((side) => Array.from({length: sockets}, (_, i) => <g key={`${side}${i}`} transform={`translate(${(i - (sockets - 1) / 2) * gap} ${side * 60})`}><rect x={-42} y={-20} width={84} height={40} rx={14} fill="#3A3D52" {...s} strokeWidth={4} /><circle cx={-18} r={7} fill={INK} /><circle cx={18} r={7} fill={INK} /></g>))}<rect x={-150} y={-37} width={300} height={74} rx={18} fill={on > 0.5 ? paper.red : '#8C93A8'} {...s} /><text y={25} textAnchor="middle" fontFamily={fonts.slab} fontSize={66} fill="#FFF8E7" letterSpacing={4}>{label}</text>{[-1, 1].map((n) => <circle key={n} cx={n * 190} r={13} fill={on > 0.5 ? '#8FF0A4' : '#6B6F86'} {...s} strokeWidth={4} />)}</g>; };
