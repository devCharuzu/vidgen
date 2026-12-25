// Style 3: cut paper, moved by hand. Torn edges, brass pins, real shadows, and a detective's board with red string.
import React from 'react';
import {AbsoluteFill, staticFile} from 'remotion';
import '@fontsource/alfa-slab-one/400.css';
import '@fontsource/special-elite/400.css';
import '@fontsource/bangers/400.css';
import '@fontsource/titan-one/400.css';
import '@fontsource/caveat-brush/400.css';
import {colours, Figure, type Look} from './figure';
import {Buddy, Phone, Plug, Power, Rays, type Skin} from './phone';
import {bounce, captionAt, cues, go, headline, hopOut, perform, rand, shots, useFonts, useTime} from './scene';

const CREAM = '#FFFDF4', INK = '#2B2A33';
const torn = (y: number, rise: number, seed: number, rough = 9) => Array.from({length: 73}, (_, i) => { const x = -30 + i * 16; return `${x},${(y - Math.sin((i / 72) * Math.PI * 2 + seed) * rise + (rand(i * 3 + seed * 17) - 0.5) * rough * 2 + (rand(i * 7 + seed) - 0.5) * rough).toFixed(1)}`; }).join(' L');
const shadow = 'drop-shadow(0 9px 7px rgba(70,38,12,.42))', low = 'drop-shadow(0 4px 4px rgba(50,26,6,.45))';
const Sheet: React.FC<{y: number; rise: number; seed: number; fill: string}> = ({y, rise, seed, fill}) => <g style={{filter: shadow}}><path d={`M${torn(y - 13, rise, seed + 3, 8)} L1110,1960 L-30,1960 Z`} fill={CREAM} /><path d={`M${torn(y, rise, seed, 7)} L1110,1960 L-30,1960 Z`} fill={fill} /></g>;
const cloud = 'M0,0 C-14,-44 38,-66 64,-42 C76,-92 150,-92 162,-42 C200,-62 240,-28 222,0 Z';
const fonts = ['"Alfa Slab One"', '"Special Elite"', 'Bangers', '"Titan One"'], sheets = [['#E4572E', '#FFF8E7'], ['#FFF8E7', INK], ['#F3A712', INK], ['#29335C', '#FFF8E7'], ['#5B9E6F', '#FFF8E7'], ['#F5D7C4', '#A3322B']];
const look: Look = {...colours, tee: '#2C69D1', teeDark: '#1F4E9F', pants: '#3A3D52', skin: '#DCA27B', cap: '#F1E6CF', shoes: '#FBF6EA', border: {color: CREAM, width: 9}, pins: true, shade: 'rgba(60,30,20,.13)'};
const skin: Skin = {body: '#29335C', screen: '#F3E3C3', line: INK, width: 5, face: CREAM, bar: '#D7352C', nose: CREAM, noseTip: '#E4572E', stripes: '#E4572E', font: '"Alfa Slab One"', weight: 400, number: INK, radius: 34, inside: '#F7D046', insideDark: '#2E6E4E', shelf: '#5B9E6F', battery: '#6FBF73', batteryLight: '#E3F3D3', cheek: '#E4572E', border: CREAM};

/** Letters cut out of different magazines. */
const Ransom: React.FC<{word: string; size: number; at: number; t: number; step: number; seed: number; loud?: boolean}> = ({word, size, at, t, step, seed, loud}) => (
	<span style={{display: 'inline-block', whiteSpace: 'nowrap'}}>{[...word].map((letter, j) => {
		const n = seed + j, [paper, ink] = loud ? ['#D7352C', '#FFF8E7'] : sheets[(n * 5 + 1) % 6], since = t - (at - 0.1 + j * 0.05);
		return <span key={j} style={{display: 'inline-block', visibility: since >= 0 ? 'visible' : 'hidden', minWidth: size * 0.6, padding: `${size * 0.16}px ${size * 0.08}px ${size * 0.05}px`, margin: `0 ${size * 0.015}px`, background: paper, color: ink, fontFamily: loud ? fonts[0] : fonts[(n * 3) % 4], fontSize: size, lineHeight: 0.95, textAlign: 'center', boxShadow: '0 8px 9px rgba(70,38,12,.42)', transform: `scale(${1 + Math.max(0, 0.5 - since * 4)}) rotate(${(rand(n) - 0.5) * 13 + (rand(n + step) - 0.5) * 1.8}deg) translateY(${(rand(n + 20) - 0.5) * size * 0.12}px)`}}>{letter}</span>;
	})}</span>
);
const Pushpin: React.FC<{x: number; y: number}> = ({x, y}) => <g transform={`translate(${x} ${y})`} style={{filter: low}}><circle r={15} fill="#B3201B" /><circle r={11} cx={-2} cy={-3} fill="#E8433A" /><circle r={3.5} cx={-6} cy={-8} fill="#fff" opacity={0.8} /></g>;

/** The evidence, pinned to a cork board. */
const Board: React.FC<{t: number; act: ReturnType<typeof perform>; hand: (seed: number, size?: number) => string}> = ({t, act, hand}) => {
	const ring = go(t, cues.number, 0.45), write = go(t, cues.number + 0.35, 0.3);
	return (
		<>
			<rect x={26} y={96} width={1028} height={1440} rx={10} fill="#7A4E2B" style={{filter: 'drop-shadow(0 16px 14px rgba(50,26,6,.55))'}} /><rect x={56} y={126} width={968} height={1380} fill="#CF9C62" />
			{Array.from({length: 420}, (_, i) => <ellipse key={i} cx={60 + rand(i) * 960} cy={130 + rand(i + 500) * 1370} rx={2 + rand(i + 9) * 5} ry={2 + rand(i + 19) * 3} fill={i % 3 ? '#B07B42' : '#E6BD88'} opacity={0.75} />)}
			<g transform={`translate(330 560) rotate(-5) ${hand(21, 0.4)}`} style={{filter: shadow}}>
				<rect x={-226} y={-290} width={452} height={590} fill={CREAM} /><clipPath id="polaroid"><rect x={-196} y={-260} width={392} height={430} /></clipPath>
				<g clipPath="url(#polaroid)"><rect x={-196} y={-260} width={392} height={430} fill="#7FB7A6" /><path d="M-200,40 L200,-20 L200,190 L-200,190 Z" fill="#4F9483" /><g transform="translate(40 400) scale(1.02) rotate(3)"><Phone act={{...act, nose: 1, pulse: 0, door: 0}} t={t} skin={{...skin, border: undefined}} /></g></g>
				<text y={250} textAnchor="middle" fontFamily='"Caveat Brush"' fontSize={70} fill={INK}>the suspect</text>
				<g transform="translate(96 -196) rotate(14)" opacity={go(t, shots.close + 0.5, 0.05)}><rect x={-128} y={-40} width={256} height={76} rx={8} fill="none" stroke="#C81E1E" strokeWidth={9} /><text y={24} textAnchor="middle" fontFamily='"Alfa Slab One"' fontSize={62} fill="#C81E1E">LIAR</text></g>
			</g>
			<g transform={`translate(784 460) rotate(4) ${hand(22, 0.4)}`} style={{filter: shadow}}>
				<rect x={-190} y={-180} width={380} height={330} fill="#FFF8E7" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M-164,${92 + i * 0} H164`} stroke="#C9BFA8" strokeWidth={0} />)}
				<text y={64} textAnchor="middle" fontFamily='"Alfa Slab One"' fontSize={184} fill={INK}>1%</text>
				<path d="M150,-30 C140,-150 -160,-160 -166,-20 C-170,110 160,130 158,-10 C156,-80 90,-130 -20,-128" fill="none" stroke="#D7352C" strokeWidth={13} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - ring} />
			</g>
			<g transform={`translate(812 850) rotate(-6) ${hand(23, 0.4)}`} style={{filter: shadow}}>
				<rect x={-166} y={-140} width={332} height={290} fill="#FFE169" /><text y={-26} textAnchor="middle" fontFamily='"Caveat Brush"' fontSize={96} fill={INK} opacity={write}>really</text><text y={74} textAnchor="middle" fontFamily='"Caveat Brush"' fontSize={112} fill="#D7352C" opacity={go(t, cues.number + 0.5, 0.05)}>???</text>
			</g>
			<g transform={`translate(716 1210) rotate(3) ${hand(24, 0.4)}`} style={{filter: shadow}}>
				<path d="M-230,-110 L-60,-118 L90,-108 L232,-116 L226,30 L234,150 L60,142 L-90,152 L-232,144 L-224,20 Z" fill="#EDE6D6" /><text y={-30} textAnchor="middle" fontFamily='"Alfa Slab One"' fontSize={62} fill={INK}>IT’S HIDING</text><text y={30} textAnchor="middle" fontFamily='"Alfa Slab One"' fontSize={46} fill={INK}>SOMETHING!</text>
				{[62, 82, 102, 122].map((y, i) => <path key={y} d={`M-196,${y} H${-20 - rand(i) * 20} M16,${y} H${196 - rand(i + 4) * 40}`} stroke="#A79F8C" strokeWidth={7} />)}
			</g>
			<g fill="none" stroke="#C81E1E" strokeWidth={6} style={{filter: low}} pathLength={1}><path d={`M320,276 Q560,${330 + Math.sin(t * 6) * 5} 790,288`} /><path d="M790,288 Q880,520 826,724" /><path d="M320,276 Q420,760 700,1106" opacity={go(t, shots.close + 0.3, 0.1)} /><path d="M700,1106 Q800,930 826,724" opacity={go(t, cues.number + 0.4, 0.1)} /></g>
			<Pushpin x={320} y={276} /><Pushpin x={790} y={288} /><Pushpin x={826} y={724} /><Pushpin x={700} y={1106} />
		</>
	);
};

export const Paper: React.FC = () => {
	useFonts('400 100px "Alfa Slab One"', '400 100px "Special Elite"', '400 100px Bangers', '400 100px "Titan One"', '400 100px "Caveat Brush"');
	const t = useTime(12), a = perform(t), words = captionAt(t), step = Math.floor(t * 12), slow = Math.floor(t * 6);
	/** Nothing moved by hand lands in exactly the same place twice. */
	const hand = (seed: number, size = 1) => `translate(${((rand(slow + seed * 31) - 0.5) * 3.4 * size).toFixed(2)} ${((rand(slow + seed * 57) - 0.5) * 3.4 * size).toFixed(2)}) rotate(${((rand(slow + seed * 91) - 0.5) * 1.1 * size).toFixed(2)})`;
	const drop = bounce(t, shots.close, 130, 15) - go(t, shots.wide - 0.02, 0.26, 0, 1, (x) => x * x), board = -1700 + 1700 * drop, final = t > shots.wide, lens = go(t, shots.close + 0.4, 1.1, 0, 1, (x) => x * x * (3 - 2 * x));
	const lx = 330 + (784 - 330) * lens + Math.sin(t * 5) * 6, ly = 660 + (450 - 660) * lens + Math.cos(t * 4) * 6;
	return (
		<AbsoluteFill style={{background: '#F1E4C8', overflow: 'hidden'}}>
			<svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute'}}>
				<path d={Array.from({length: 21}, (_, i) => `M${i * 54},0 V1920`).join(' ') + Array.from({length: 36}, (_, i) => `M0,${i * 54} H1080`).join(' ')} stroke="#BFD0CF" strokeWidth={2.5} opacity={0.75} />
				<g style={{filter: shadow}} transform={`translate(560 960) ${hand(1, 0.6)} rotate(${slow * 2.4})`}>{Array.from({length: 16}, (_, i) => <path key={i} d="M-44,-342 L0,-468 L44,-342 Z" transform={`rotate(${i * 22.5})`} fill={i % 2 ? '#F3A712' : '#E4572E'} />)}<circle r={366} fill={CREAM} /><circle r={350} fill="#F9C846" /></g>
				<g transform={`translate(560 900) ${hand(9, 0.6)}`} style={{filter: low}}><Power r={300} colour="#E98A15" width={0.17} /></g>
				{[[130, 690, 1, 2], [880, 600, 0.86, 3]].map(([x, y, s, n]) => <g key={n} transform={`translate(${x + Math.sin(slow * 0.3 + n) * 12} ${y}) ${hand(n, 0.8)}`}><path d={`M${90 * s},-60 L${90 * s},-900`} stroke="#8E8571" strokeWidth={3} /><g style={{filter: shadow}} transform={`translate(${-20 * s} 0) scale(${s})`}><path d={cloud} fill={CREAM} /></g></g>)}
				<Sheet y={1236} rise={36} seed={1.2} fill="#7FB7A6" />
				{[[96, 1330, 300, 26, 0.86, 11], [1000, 1330, 330, -26, 0.9, 12]].map(([x, y, h, l, s, n]) => <g key={n} transform={`translate(${x} ${y}) scale(${s}) ${hand(n, 1.4)}`} style={{filter: shadow}}><Plug colour="#7A5BA6" dark="#503A78" pin="#F3A712" tall={h} lean={l} border={CREAM} /></g>)}
				<Sheet y={1330} rise={-30} seed={2.6} fill="#4F9483" /><Sheet y={1424} rise={12} seed={4.1} fill="#C98F4E" />
				{a.truth > 0 ? <g transform="translate(740 1040)" style={{filter: low}}><Rays t={t} amount={1} colour="#FFE27A" count={14} long={760 * a.truth} step={0.1 + slow * 0.09} /></g> : null}
				<g transform={`translate(756 1452) scale(1 ${Math.min(1.08, a.phone)}) skewX(${(1 - Math.min(1, a.phone)) * 24}) ${hand(5)} rotate(${a.hit * 5})`} style={{filter: shadow}}><Phone act={a} t={t} skin={skin} /></g>
				{a.truth > 0 ? Array.from({length: 26}, (_, i) => { const u = go(t, cues.reveal - 0.05, 1.3), k = (i / 26) * Math.PI * 2 + rand(i), r = 90 + u * (240 + rand(i + 5) * 420); return <path key={i} d="M-16,-10 L15,-13 L18,9 L-13,12 Z" fill={sheets[i % 6][0]} transform={`translate(${756 + Math.cos(k) * r} ${1000 + Math.sin(k) * r + u * u * 260}) rotate(${rand(i + step) * 360})`} opacity={1 - go(t, cues.reveal + 0.9, 0.5)} />; }) : null}
				<g transform={`translate(300 ${1452 - a.hop}) ${hand(6)} scale(.97)`} style={{filter: shadow}}><Figure pose={a.pose} look={look} /></g>
				{[0, 1, 2, 3].map((i) => { const b = hopOut(t, i); return b ? <g key={i} style={{filter: low}} transform={`translate(${756 + b.x} ${1456 + b.y}) rotate(${b.turn + (rand(slow + i) - 0.5) * 3}) scale(${b.size * 1.15})`}><Buddy skin={skin} blink={(step + i * 5) % 17 === 0} /></g> : null; })}
				{drop > 0.001 && board > -1690 ? (
					<g transform={`translate(0 ${board})`}>
						<Board t={t} act={a} hand={hand} />
						<g style={{filter: shadow}}>
							<path d="M96,96 L250,262" transform={`translate(${lx} ${ly})`} stroke="#5A3A22" strokeWidth={44} strokeLinecap="round" /><path d="M96,96 L250,262" transform={`translate(${lx} ${ly})`} stroke="#8A5A34" strokeWidth={26} strokeLinecap="round" />
							<clipPath id="lens"><circle cx={lx} cy={ly} r={138} /></clipPath><circle cx={lx} cy={ly} r={138} fill="#CF9C62" />
							<g clipPath="url(#lens)"><g transform={`translate(${lx} ${ly}) scale(1.42) translate(${-lx} ${-ly})`}><Board t={t} act={a} hand={hand} /></g><circle cx={lx} cy={ly} r={138} fill="#BFE8F2" opacity={0.16} /></g>
							<circle cx={lx} cy={ly} r={144} fill="none" stroke="#29335C" strokeWidth={24} /><path d={`M${lx - 92},${ly - 58} A110,110 0 0 1 ${lx - 34},${ly - 104}`} fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.9} />
						</g>
						<g transform={`translate(240 ${2060 - go(t, shots.close + 0.16, 0.3, 0, 60)}) ${hand(6)} scale(1.06)`} style={{filter: shadow}}><Figure pose={a.pose} look={look} /></g>
					</g>
				) : null}
			</svg>
			{!final ? <div style={{position: 'absolute', top: 140, left: 0, right: 0, textAlign: 'center', lineHeight: 1, transform: `translateY(${go(t, shots.close - 0.02, 0.16, 0, -700)}px)`}}>
				<div style={{marginBottom: 14}}><Ransom word="YOUR" size={108} at={headline[0][1]} t={t} step={slow} seed={1} /><span style={{display: 'inline-block', width: 36}} /><Ransom word="PHONE" size={108} at={headline[1][1]} t={t} step={slow} seed={5} /></div>
				<div><Ransom word="IS" size={130} at={headline[2][1]} t={t} step={slow} seed={12} /><span style={{display: 'inline-block', width: 40}} /><Ransom word="LYING" size={130} at={headline[3][1]} t={t} step={slow} seed={16} loud /></div>
			</div> : null}
			{final ? <div style={{position: 'absolute', top: 190, left: 0, right: 0, textAlign: 'center', transform: `rotate(-3deg)`}}><Ransom word="BUSTED!" size={174} at={cues.reveal} t={t} step={slow} seed={31} /></div> : null}
			{words ? <div style={{position: 'absolute', top: 1570, left: 60, right: 130, textAlign: 'center', filter: shadow}}><span style={{position: 'relative', display: 'inline-block', padding: '26px 46px 12px', background: CREAM, clipPath: 'polygon(0 4%,3% 0,20% 5%,45% 1%,70% 5%,97% 0,100% 7%,99% 50%,100% 95%,80% 100%,55% 95%,30% 100%,4% 96%,0 100%,1% 50%)', fontFamily: '"Special Elite"', fontSize: 55, lineHeight: 1.15, whiteSpace: 'nowrap', color: INK, transform: `rotate(${-1 + (rand(slow) - 0.5) * 0.5}deg)`}}>{words.map((w, i) => <span key={i} style={{opacity: w.on ? 1 : 0.24, background: w.now ? 'linear-gradient(transparent 8%, #FFD84A 8%, #FFD84A 88%, transparent 88%)' : undefined}}>{w.text}{i < words.length - 1 ? ' ' : ''}</span>)}</span></div> : null}
			<AbsoluteFill style={{backgroundImage: `url(${staticFile('samples/paper.png')})`, mixBlendMode: 'multiply'}} />
		</AbsoluteFill>
	);
};
