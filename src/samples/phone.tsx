// The phone that lies, drawn flat. It stands on (0, 0). Its front swings open like a coat and shows what it was hiding.
import React from 'react';
import type {Act} from './scene';

export type Skin = {
	body: string; screen: string; glass?: string; line: string; width: number; face: string; bar: string; nose: string; noseTip: string; stripes?: string; font: string; weight: number; number: string; numberLine?: boolean; radius?: number;
	inside: string; insideDark: string; shelf: string; battery: string; batteryLight: string; cheek?: string; border?: string;
};

/** A little battery with a face. */
export const Buddy: React.FC<{skin: Skin; blink?: boolean; look?: number}> = ({skin, blink, look = 0}) => {
	const s = {stroke: skin.line, strokeWidth: Math.max(4, skin.width * 0.75), strokeLinejoin: 'round', strokeLinecap: 'round'} as const;
	return (
		<>
			{skin.border ? <path d="M-18,-136 L18,-136 L18,-124 Q42,-122 42,-100 L42,-24 Q42,0 18,0 L-18,0 Q-42,0 -42,-24 L-42,-100 Q-42,-122 -18,-124 Z" fill={skin.border} stroke={skin.border} strokeWidth={16} strokeLinejoin="round" /> : null}
			<rect x={-17} y={-136} width={34} height={20} rx={7} fill={skin.face} {...s} /><rect x={-42} y={-124} width={84} height={124} rx={24} fill={skin.battery} {...s} />
			<path d="M-28,-100 Q-28,-111 -16,-111 L-10,-111" fill="none" stroke={skin.batteryLight} strokeWidth={9} strokeLinecap="round" />
			{[-15, 15].map((x) => blink ? <path key={x} d={`M${x - 8},-68 q8,7 16,0`} fill="none" {...s} strokeWidth={5} /> : <ellipse key={x} cx={x + look * 3} cy={-68} rx={6.5} ry={9} fill={skin.line} />)}
			<path d="M-11,-49 Q0,-34 11,-49 Z" fill={skin.line} stroke={skin.line} strokeWidth={4} strokeLinejoin="round" />
			<ellipse cx={-28} cy={-52} rx={8} ry={5} fill={skin.cheek ?? '#FF7F7F'} opacity={0.6} /><ellipse cx={28} cy={-52} rx={8} ry={5} fill={skin.cheek ?? '#FF7F7F'} opacity={0.6} />
		</>
	);
};

export const Phone: React.FC<{act: Act; t: number; skin: Skin; text?: boolean}> = ({act, t, skin, text = true}) => {
	const k = skin.width, s = {stroke: skin.line, strokeWidth: k, strokeLinejoin: 'round', strokeLinecap: 'round'} as const, r = skin.radius ?? 54, long = 30 + act.nose * 236;
	const angle = Math.max(0, act.door) * 113, c = Math.cos((angle * Math.PI) / 180), skew = Math.sin((angle * Math.PI) / 180) * -9, open = act.door > 0.01, caught = act.door > 0.05, id = `glass-${skin.body.slice(1)}-${skin.line.slice(1)}`;
	return (
		<>
			{[-1, 1].map((n) => <path key={n} d={`M${n * 62},-80 L${n * 66},-16 L${n * 104},-8`} fill="none" stroke={skin.line} strokeWidth={20 + k} strokeLinecap="round" strokeLinejoin="round" />)}
			<g transform="translate(0 -374)">
				{skin.border ? <rect x={-166} y={-311} width={332} height={622} rx={r} fill={skin.border} stroke={skin.border} strokeWidth={24} /> : null}
				{open ? (
					<>
						<rect x={-166} y={-311} width={332} height={622} rx={r} fill={skin.body} {...s} /><rect x={-140} y={-285} width={280} height={570} rx={r * 0.62} fill={skin.insideDark} {...s} strokeWidth={k * 0.7} />
						<path d="M-122,-260 L122,-260 L122,262 L-122,262 Z" fill={skin.inside} />
						{[0, 1].map((row) => <g key={row} transform={`translate(0 ${-26 + row * 262})`}>{[-58, 58].map((x, i) => <g key={x} transform={`translate(${x} ${-6 - Math.abs(Math.sin(t * 9 + i * 1.4 + row)) * 12 * act.truth}) scale(1.12)`}><Buddy skin={skin} look={-0.6} blink={Math.sin(t * 5 + i * 2 + row) > 0.93} /></g>)}<rect x={-132} y={0} width={264} height={18} rx={5} fill={skin.shelf} {...s} strokeWidth={k * 0.6} /></g>)}
					</>
				) : null}
				<g transform={`translate(166 0) skewY(${skew}) scale(${Math.abs(c) < 0.02 ? 0.02 : c} 1) translate(-166 0)`}>
					{skin.border && open ? <rect x={-166} y={-311} width={332} height={622} rx={r} fill={skin.border} stroke={skin.border} strokeWidth={22} /> : null}
					<rect x={-166} y={-311} width={332} height={622} rx={r} fill={skin.body} {...s} />
					{c > 0 ? (
						<>
							<clipPath id={id}><rect x={-144} y={-287} width={288} height={574} rx={r * 0.7} /></clipPath>
							<g clipPath={`url(#${id})`}><rect x={-144} y={-287} width={288} height={574} fill={skin.glass ?? skin.screen} /><rect x={-144} y={-287} width={288} height={574} fill={skin.bar} opacity={0.42 * Math.max(0, act.pulse)} /><path d="M-150,-300 L-30,-300 L-150,20 Z" fill="#fff" opacity={0.2} /></g>
							<rect x={-144} y={-287} width={288} height={574} rx={r * 0.7} fill="none" {...s} strokeWidth={k * 0.7} />
							<rect x={-34} y={-272} width={68} height={16} rx={8} fill={skin.line} />
							<rect x={90} y={-200} width={20} height={38} rx={7} fill={skin.face} {...s} strokeWidth={k * 0.7} /><rect x={-100} y={-228} width={192} height={94} rx={18} fill={skin.face} {...s} strokeWidth={k * 0.9} />
							<rect x={-84} y={-212} width={16} height={62} rx={7} fill={skin.bar} {...s} strokeWidth={k * 0.45} />
							{text ? <text y={-22} textAnchor="middle" fontFamily={skin.font} fontWeight={skin.weight} fontSize={122 + act.pulse * 30} fill={skin.number} stroke={skin.numberLine ? skin.line : 'none'} strokeWidth={k * 1.5} paintOrder="stroke" strokeLinejoin="round">1%</text> : null}
							{[-1, 1].map((n) => (
								<g key={n} transform={`translate(${n * 58} 66)`}>
									<ellipse rx={35} ry={caught ? 43 : 39} fill={skin.face} {...s} strokeWidth={k * 0.75} /><circle cx={caught ? -6 : -14 - act.nose * 4} cy={caught ? -2 : -3 + act.nose * 8} r={caught ? 12 : 17} fill={skin.line} /><circle cx={caught ? -10 : -20} cy={-6} r={5} fill="#fff" />
									<path d={caught ? `M-34,${-60 + n * 5} Q0,-74 34,${-60 - n * 5}` : `M-36,${-38 - act.nose * 10} L36,${-38 - n * 11 * act.nose - act.nose * 10}`} fill="none" {...s} strokeWidth={Math.max(11, k * 1.3)} />
								</g>
							))}
							{act.nose > 0.5 && !caught ? <path d="M124,18 q-20,31 0,40 q20,-9 0,-40" fill="#A6ECFF" {...s} strokeWidth={k * 0.5} transform={`translate(0 ${(t * 70) % 90})`} /> : null}
							{caught ? <ellipse cy={196} rx={22} ry={27} fill={skin.line} /> : <path d="M-42,197 Q-21,178 0,197 T42,197" fill="none" {...s} strokeWidth={Math.max(11, k * 1.2)} />}
							<g transform={`rotate(${-4 + Math.sin(t * 30) * act.nose * (t < 2 ? 1 : 0)} 0 128)`}>
								<rect x={-long} y={107} width={long + 28} height={44} rx={22} fill={skin.nose} {...s} strokeWidth={k * 0.85} />
								{skin.stripes ? Array.from({length: Math.floor(long / 34)}, (_, i) => <path key={i} d={`M${12 - i * 34},109 l-10,40`} stroke={skin.stripes} strokeWidth={11} />) : null}
								<circle cx={-long + 14} cy={129} r={25 + act.nose * 6} fill={skin.noseTip} {...s} strokeWidth={k * 0.85} />
							</g>
						</>
					) : <><rect x={-140} y={-285} width={280} height={570} rx={r * 0.62} fill={skin.shelf} {...s} strokeWidth={k * 0.6} />{[-190, -120, 150, 210].map((y) => <path key={y} d={`M-96,${y} H96`} stroke={skin.line} strokeWidth={8} opacity={0.35} strokeLinecap="round" />)}</>}
				</g>
			</g>
		</>
	);
};

/** Light pouring out of the open phone, behind and in front of it. */
export const Rays: React.FC<{t: number; amount: number; colour: string; count?: number; long?: number; step?: number}> = ({t, amount, colour, count = 12, long = 1100, step = 0}) => (
	<g opacity={amount}>{Array.from({length: count}, (_, i) => { const w = 0.07 + 0.05 * Math.sin(i * 2.7), a = (i / count) * Math.PI * 2 + (step || t * 0.35); return <path key={i} d={`M0,0 L${Math.cos(a - w) * long},${Math.sin(a - w) * long} L${Math.cos(a + w) * long},${Math.sin(a + w) * long} Z`} fill={colour} />; })}</g>
);

/** The sun of this world is a power button. */
export const Power: React.FC<{r: number; colour: string; width?: number}> = ({r, colour, width = 0.14}) => <g fill="none" stroke={colour} strokeWidth={r * width} strokeLinecap="round"><path d={`M${r * 0.32},${-r * 0.36} A${r * 0.48},${r * 0.48} 0 1 1 ${-r * 0.32},${-r * 0.36}`} /><path d={`M0,${-r * 0.58} V${-r * 0.1}`} /></g>;

/** Trees of this world are plugs that grew out of the ground. */
export const Plug: React.FC<{colour: string; dark: string; pin: string; line?: string; width?: number; tall?: number; lean?: number; border?: string}> = ({colour, dark, pin, line, width = 0, tall = 260, lean = 0, border}) => {
	const s = line ? {stroke: line, strokeWidth: width, strokeLinejoin: 'round' as const} : {}, stem = `M0,10 C${-30 + lean},${-tall * 0.35} ${34 + lean},${-tall * 0.6} ${lean},${-tall}`;
	return (
		<>
			{border ? <><path d={stem} fill="none" stroke={border} strokeWidth={42} /><path d="M-60,-116 L60,-116 L60,-30 Q60,20 0,24 Q-60,20 -60,-30 Z M-32,-180 h16 v66 h-16 Z M16,-180 h16 v66 h-16 Z" transform={`translate(${lean} ${-tall})`} fill={border} stroke={border} strokeWidth={22} strokeLinejoin="round" /></> : null}
			{line ? <path d={stem} fill="none" stroke={line} strokeWidth={20 + width * 2} /> : null}<path d={stem} fill="none" stroke={dark} strokeWidth={20} />
			<g transform={`translate(${lean} ${-tall})`}>
				<rect x={-34} y={-176} width={18} height={70} rx={5} fill={pin} {...s} /><rect x={16} y={-176} width={18} height={70} rx={5} fill={pin} {...s} />
				<path d="M-58,-114 L58,-114 L58,-30 Q58,18 0,22 Q-58,18 -58,-30 Z" fill={colour} {...s} /><path d="M20,-114 L58,-114 L58,-30 Q58,18 0,22 Q26,-20 20,-114 Z" fill={dark} opacity={0.35} />
			</g>
		</>
	);
};
