// The characters of this case, drawn flat. They get their cream edge from <Drawing>.
import React, {useId} from 'react';
import {CREAM, fonts, INK, paper} from '../../src/paper/pieces';

const s = {stroke: INK, strokeWidth: 5, strokeLinejoin: 'round', strokeLinecap: 'round'} as const;
export type Mood = 'happy' | 'sad' | 'hurt' | 'wow' | 'sleep';

/** A battery with a face. It stands on (0, 0), and is 84 wide and 136 tall. `level` is how full it is. */
export const Buddy: React.FC<{mood?: Mood; blink?: boolean; look?: number; level?: number; colour?: string}> = ({mood = 'happy', blink, look = 0, level = 1, colour = '#6FBF73'}) => {
	const id = useId().replaceAll(':', '');
	return (
		<g>
			<rect x={-17} y={-136} width={34} height={22} rx={7} fill={CREAM} {...s} /><rect x={-42} y={-124} width={84} height={124} rx={24} fill="#DAD3C1" {...s} />
			<clipPath id={id}><rect x={-42} y={-124} width={84} height={124} rx={24} /></clipPath><rect x={-42} y={-124 * level} width={84} height={130} fill={colour} clipPath={`url(#${id})`} /><rect x={-42} y={-124} width={84} height={124} rx={24} fill="none" {...s} />
			<path d="M-28,-98 Q-28,-110 -16,-110 L-10,-110" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.75} />
			{[-15, 15].map((x) => (mood === 'hurt' ? <path key={x} d={`M${x - 7},-75 l14,14 M${x + 7},-75 l-14,14`} fill="none" {...s} /> : blink || mood === 'sleep' ? <path key={x} d={`M${x - 8},-68 q8,7 16,0`} fill="none" {...s} /> : <ellipse key={x} cx={x + look * 3} cy={-68} rx={mood === 'wow' ? 8 : 6.5} ry={mood === 'wow' ? 11 : 9} fill={INK} />))}
			{mood === 'happy' ? <path d="M-11,-49 Q0,-33 11,-49 Z" fill={INK} stroke={INK} strokeWidth={4} strokeLinejoin="round" /> : mood === 'wow' ? <ellipse cy={-42} rx={7} ry={9} fill={INK} /> : <path d="M-10,-38 Q0,-49 10,-38" fill="none" {...s} />}
			{mood === 'sad' ? <path d="M22,-60 q-9,14 0,18 q9,-4 0,-18" fill="#9BDCF0" stroke={INK} strokeWidth={3} /> : null}
			<ellipse cx={-28} cy={-52} rx={8} ry={5} fill="#E4572E" opacity={0.55} /><ellipse cx={28} cy={-52} rx={8} ry={5} fill="#E4572E" opacity={0.55} />
		</g>
	);
};

export type PhoneLook = {number?: string; nose?: number; door?: number; pulse?: number; caught?: boolean; dark?: boolean; cold?: boolean; t?: number; legs?: boolean; happy?: boolean};
/** The phone. It stands on (0, 0), and is 332 wide and 690 tall. Its front opens like a coat (`door`), and its nose grows when it lies. */
export const Phone: React.FC<PhoneLook> = ({number = '1%', nose = 0, door = 0, pulse = 0, caught, dark, cold, t = 0, legs = true, happy}) => {
	const id = useId().replaceAll(':', ''), long = 30 + nose * 200, angle = Math.max(0, door) * 113, c = Math.cos((angle * Math.PI) / 180), skew = Math.sin((angle * Math.PI) / 180) * -9, body = '#29335C', shut = caught || door > 0.05;
	return (
		<g>
			{legs ? [-1, 1].map((n) => <path key={n} d={`M${n * 62},-80 L${n * 66},-16 L${n * 104},-8`} fill="none" stroke={INK} strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" />) : null}
			<g transform="translate(0 -374)">
				{door > 0.01 ? (
					<>
						<rect x={-166} y={-311} width={332} height={622} rx={34} fill={body} {...s} /><rect x={-140} y={-285} width={280} height={570} rx={20} fill="#2E6E4E" {...s} strokeWidth={4} /><path d="M-122,-262 L122,-262 L122,264 L-122,264 Z" fill="#F7D046" />
						{[0, 1].map((row) => <g key={row} transform={`translate(0 ${-26 + row * 262})`}>{[-58, 58].map((x, i) => <g key={x} transform={`translate(${x} ${-6 - Math.abs(Math.sin(t * 7 + i * 1.4 + row)) * 10 * Math.min(1, door)}) scale(1.12)`}><Buddy look={-0.6} blink={Math.sin(t * 5 + i * 2 + row) > 0.93} /></g>)}<rect x={-132} y={0} width={264} height={18} rx={5} fill="#5B9E6F" {...s} strokeWidth={4} /></g>)}
					</>
				) : null}
				<g transform={`translate(166 0) skewY(${skew}) scale(${Math.abs(c) < 0.02 ? 0.02 : c} 1) translate(-166 0)`}>
					<rect x={-166} y={-311} width={332} height={622} rx={34} fill={body} {...s} />
					{c > 0 ? (
						<>
							<clipPath id={id}><rect x={-144} y={-287} width={288} height={574} rx={24} /></clipPath>
							<g clipPath={`url(#${id})`}><rect x={-144} y={-287} width={288} height={574} fill={dark ? '#1D2036' : cold ? '#D5EAF2' : '#F3E3C3'} /><rect x={-144} y={-287} width={288} height={574} fill={paper.red} opacity={0.4 * Math.max(0, pulse)} /><path d="M-150,-300 L-30,-300 L-150,20 Z" fill="#fff" opacity={dark ? 0.08 : 0.25} /></g>
							<rect x={-144} y={-287} width={288} height={574} rx={24} fill="none" {...s} strokeWidth={4} /><rect x={-34} y={-272} width={68} height={16} rx={8} fill={dark ? '#0F1120' : INK} />
							{dark ? null : <><rect x={90} y={-200} width={20} height={38} rx={7} fill={CREAM} {...s} strokeWidth={4} /><rect x={-100} y={-228} width={192} height={94} rx={18} fill={CREAM} {...s} /><rect x={-84} y={-212} width={Math.max(16, Math.min(160, parseFloat(number) * 1.6 || 16))} height={62} rx={7} fill={happy ? '#6FBF73' : paper.red} /><text y={-22} textAnchor="middle" fontFamily={fonts.slab} fontSize={(number.length > 3 ? 96 : 122) + pulse * 26} fill={INK}>{number}</text></>}
							{[-1, 1].map((n) => (
								<g key={n} transform={`translate(${n * 58} 66)`}>
									{dark ? <path d="M-20,-20 L20,20 M20,-20 L-20,20" {...s} stroke="#C9CEE6" strokeWidth={12} /> : happy ? <path d="M-26,8 Q0,-34 26,8" fill="none" {...s} strokeWidth={13} /> : <>
										<ellipse rx={35} ry={shut ? 43 : 39} fill={CREAM} {...s} strokeWidth={4} /><circle cx={shut ? -6 : -14 - nose * 4} cy={shut ? -2 : -3 + nose * 8} r={shut ? 12 : 17} fill={INK} /><circle cx={shut ? -10 : -20} cy={-6} r={5} fill="#fff" />
										<path d={shut ? `M-34,${-60 + n * 5} Q0,-74 34,${-60 - n * 5}` : cold ? `M-34,${-50 - n * 9} L34,${-50 + n * 9}` : `M-36,${-38 - nose * 10} L36,${-38 - n * 11 * nose - nose * 10}`} fill="none" {...s} strokeWidth={11} /></>}
								</g>
							))}
							{nose > 0.5 && !shut ? <path d="M124,18 q-20,31 0,40 q20,-9 0,-40" fill="#A6ECFF" {...s} strokeWidth={3} transform={`translate(0 ${(t * 70) % 90})`} /> : null}
							{dark ? <path d="M-34,196 H34" {...s} stroke="#C9CEE6" strokeWidth={11} /> : happy ? <path d="M-40,176 Q0,222 40,176" fill="none" {...s} strokeWidth={12} /> : shut ? <ellipse cy={196} rx={22} ry={27} fill={INK} /> : cold ? <path d={`M-42,196 ${[0, 1, 2, 3, 4, 5].map((k) => `l14,${k % 2 ? 14 : -14}`).join(' ')}`} fill="none" {...s} strokeWidth={9} /> : <path d="M-42,197 Q-21,178 0,197 T42,197" fill="none" {...s} strokeWidth={11} />}
							{dark || happy ? null : <g transform={`rotate(${-4 + Math.sin(t * 26) * nose * (nose < 0.98 ? 1.4 : 0)} 0 128)`}><rect x={-long} y={107} width={long + 28} height={44} rx={22} fill={CREAM} {...s} />{Array.from({length: Math.floor(long / 34)}, (_, i) => <path key={i} d={`M${12 - i * 34},110 l-10,38`} stroke={paper.orange} strokeWidth={11} />)}<circle cx={-long + 14} cy={129} r={25 + nose * 5} fill={cold ? '#6FA8C9' : paper.orange} {...s} /></g>}
						</>
					) : <rect x={-140} y={-285} width={280} height={570} rx={20} fill="#5B9E6F" {...s} strokeWidth={4} />}
				</g>
			</g>
		</g>
	);
};

/** The chip that keeps the count. Its middle is (0, 0), and it is 300 wide. */
export const Chip: React.FC<{blink?: boolean; look?: number; dizzy?: number}> = ({blink, look = 0, dizzy = 0}) => (
	<g>
		{[-90, -30, 30, 90].map((p) => <g key={p} fill="#E9BE57" {...s}><rect x={-150} y={p - 11} width={300} height={22} rx={6} /><rect x={p - 11} y={-150} width={22} height={300} rx={6} /></g>)}
		<rect x={-118} y={-118} width={236} height={236} rx={26} fill="#3A3D52" {...s} /><circle cx={-86} cy={-86} r={11} fill="#5A5E7A" />
		{[-44, 44].map((x) => <g key={x} transform={`translate(${x} -18)`}><circle r={34} fill={CREAM} {...s} />{dizzy > 0.5 ? <path d="M0,0 m-4,0 a4,4 0 1 1 8,0 a9,9 0 1 1 -17,0 a14,14 0 1 1 27,2" fill="none" {...s} strokeWidth={5} transform={`rotate(${dizzy * 400})`} /> : blink ? <path d="M-22,0 H22" {...s} strokeWidth={7} /> : <circle cx={look * 14} cy={4} r={14} fill={INK} />}</g>)}
		<path d={dizzy > 0.5 ? 'M-30,58 Q-15,44 0,58 T30,58' : 'M-24,50 Q0,70 24,50'} fill="none" stroke={CREAM} strokeWidth={8} strokeLinecap="round" />
		<path d="M-10,-18 H10" stroke={CREAM} strokeWidth={7} />
	</g>
);
export const Bolt: React.FC<{colour?: string}> = ({colour = '#F9C846'}) => <path d="M8,-46 L-28,8 L-4,8 L-12,46 L28,-12 L4,-12 Z" fill={colour} {...s} strokeWidth={5} />;

/** A flower pot with earth, 190 wide. The rim is at y = 0. */
export const Pot: React.FC = () => <g><path d="M-78,26 L78,26 L62,150 Q60,162 48,162 L-48,162 Q-60,162 -62,150 Z" fill="#C9673D" {...s} /><rect x={-96} y={-6} width={192} height={40} rx={9} fill="#DB7A4C" {...s} /><ellipse cy={-4} rx={82} ry={11} fill="#5A3A22" /></g>;
/** A watering can, pouring to the left when tipped. */
export const Can: React.FC = () => <g><path d="M70,-40 C150,-70 150,60 66,50" fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" /><path d="M70,-40 C150,-70 150,60 66,50" fill="none" stroke="#2C69D1" strokeWidth={20} strokeLinecap="round" /><path d="M-70,44 L-176,-62 L-154,-82 L-60,-2 Z" fill="#2C69D1" {...s} /><path d="M-206,-54 L-150,-110 L-136,-88 L-184,-40 Z" fill="#6FA8EA" {...s} /><path d="M-82,-64 L82,-64 L92,84 Q92,98 78,98 L-78,98 Q-92,98 -92,84 Z" fill="#3B7BE6" {...s} /><rect x={-94} y={-78} width={188} height={26} rx={10} fill="#6FA8EA" {...s} /></g>;
