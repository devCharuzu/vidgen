// The paper worlds behind a scene. Each fills the whole picture.
import React from 'react';
import {rand} from '../time';
import {CREAM} from './pieces';

const torn = (y: number, rise: number, seed: number, rough: number) => Array.from({length: 73}, (_, i) => { const x = -30 + i * 16; return `${x},${(y - Math.sin((i / 72) * Math.PI * 2 + seed) * rise + (rand(i * 3 + seed * 17) - 0.5) * rough * 2 + (rand(i * 7 + seed) - 0.5) * rough).toFixed(1)}`; }).join(' L');
const soft = 'drop-shadow(0 9px 7px rgba(70,38,12,.42))';
/** A torn sheet that covers everything below `y`. */
export const Sheet: React.FC<{y: number; rise?: number; seed?: number; fill: string}> = ({y, rise = 20, seed = 1, fill}) => <g style={{filter: soft}}><path d={`M${torn(y - 13, rise, seed + 3, 8)} L1110,1960 L-30,1960 Z`} fill={CREAM} /><path d={`M${torn(y, rise, seed, 7)} L1110,1960 L-30,1960 Z`} fill={fill} /></g>;
export const cloud = 'M0,0 C-14,-44 38,-66 64,-42 C76,-92 150,-92 162,-42 C200,-62 240,-28 222,0 Z';

const Grid: React.FC<{line?: string}> = ({line = '#BFD0CF'}) => <><rect width={1080} height={1920} fill="#F1E4C8" /><path d={Array.from({length: 21}, (_, i) => `M${i * 54},0 V1920`).join(' ') + Array.from({length: 36}, (_, i) => ` M0,${i * 54} H1080`).join('')} stroke={line} strokeWidth={2.5} opacity={0.75} /></>;
/** A lighter or darker colour. `by` runs from -1 (black) to 1 (white). */
export const tone = (hex: string, by: number) => `#${[1, 3, 5].map((i) => { const v = parseInt(hex.slice(i, i + 2), 16), to = by > 0 ? 255 : 0; return Math.round(v + (to - v) * Math.abs(by)).toString(16).padStart(2, '0'); }).join('')}`;

const places: Record<string, React.FC> = {
	grid: () => <><Grid /><Sheet y={1500} rise={10} seed={4.1} fill="#C98F4E" /></>,
	board: () => (
		<>
			<rect width={1080} height={1920} fill="#7A4E2B" /><rect x={30} y={64} width={1020} height={1400} fill="#CF9C62" style={{filter: 'drop-shadow(0 0 10px rgba(40,20,5,.6))'}} />
			{Array.from({length: 480}, (_, i) => <ellipse key={i} cx={34 + rand(i) * 1010} cy={70 + rand(i + 500) * 1388} rx={2 + rand(i + 9) * 5} ry={2 + rand(i + 19) * 3} fill={i % 3 ? '#B07B42' : '#E6BD88'} opacity={0.75} />)}
			<path d="M0,1464 H1080 V1920 H0 Z" fill="#6B4224" /><path d="M0,1464 H1080 V1480 H0 Z" fill="#8D5C35" />{[1590, 1720, 1830].map((y) => <path key={y} d={`M0,${y} C300,${y - 14} 700,${y + 14} 1080,${y - 4}`} fill="none" stroke="#5A361C" strokeWidth={5} opacity={0.6} />)}
		</>
	),
	hills: () => (
		<>
			<Grid />
			<g style={{filter: soft}} transform="translate(640 700) rotate(6)">{Array.from({length: 16}, (_, i) => <path key={i} d="M-40,-300 L0,-420 L40,-300 Z" transform={`rotate(${i * 22.5})`} fill={i % 2 ? '#F3A712' : '#E4572E'} />)}<circle r={326} fill={CREAM} /><circle r={311} fill="#F9C846" /></g>
			{[[120, 420, 0.9], [830, 330, 0.76]].map(([x, y, s]) => <g key={x} transform={`translate(${x} ${y})`}><path d={`M${90 * s},-60 V-900`} stroke="#8E8571" strokeWidth={3} /><g style={{filter: soft}} transform={`scale(${s})`}><path d={cloud} fill={CREAM} /></g></g>)}
			<Sheet y={1180} rise={36} seed={1.2} fill="#7FB7A6" /><Sheet y={1310} rise={-30} seed={2.6} fill="#4F9483" /><Sheet y={1424} rise={12} seed={4.1} fill="#C98F4E" />
		</>
	),
	kraft: () => (
		<>
			<rect width={1080} height={1920} fill="#C79A66" />{Array.from({length: 260}, (_, i) => { const x = rand(i) * 1080, y = rand(i + 300) * 1920, a = rand(i + 7) * 6.3, l = 8 + rand(i + 3) * 26; return <path key={i} d={`M${x},${y} l${Math.cos(a) * l},${Math.sin(a) * l}`} stroke={i % 2 ? '#A97C48' : '#DDB888'} strokeWidth={2.4} opacity={0.7} />; })}
			<path d="M0,640 H1080 M540,0 V1500" stroke="#A97C48" strokeWidth={5} opacity={0.45} /><path d="M0,646 H1080 M546,0 V1500" stroke="#E3C296" strokeWidth={4} opacity={0.5} /><Sheet y={1500} rise={10} seed={2.2} fill="#8A5A34" />
		</>
	),
	night: () => (
		<>
			<rect width={1080} height={1920} fill="#1F2A4D" />{Array.from({length: 46}, (_, i) => { const x = rand(i) * 1080, y = rand(i + 60) * 1350, s = 5 + rand(i + 20) * 13; return <path key={i} d={`M${x},${y - s} L${x + s * 0.28},${y - s * 0.28} L${x + s},${y} L${x + s * 0.28},${y + s * 0.28} L${x},${y + s} L${x - s * 0.28},${y + s * 0.28} L${x - s},${y} L${x - s * 0.28},${y - s * 0.28} Z`} fill={i % 4 ? '#FBE8B0' : '#F9C846'} opacity={0.5 + rand(i + 5) * 0.5} />; })}
			<g style={{filter: soft}} transform="translate(872 330)"><circle r={112} fill={CREAM} /><circle r={101} fill="#F6DE9A" />{[[-30, -20, 22], [34, 26, 15], [-8, 46, 11]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill="#E2C272" />)}</g><Sheet y={1500} rise={12} seed={3.3} fill="#33436F" />
		</>
	),
	desk: () => (
		<>
			<rect width={1080} height={1920} fill="#9A6B42" />{[0, 1, 2, 3, 4, 5].map((i) => <g key={i}><rect x={i * 180} width={176} height={1920} fill={['#A2734A', '#94653D', '#A87A50', '#9A6B42', '#A07048', '#91623B'][i]} />{Array.from({length: 7}, (_, j) => { const x = i * 180 + 14 + j * 24; return <path key={j} d={`M${x},0 C${x + 12 * (rand(i * 9 + j) - 0.5)},600 ${x + 26 * (rand(i * 5 + j) - 0.5)},1200 ${x},1920`} fill="none" stroke="#7C522E" strokeWidth={2.5} opacity={0.4} />; })}</g>)}
		</>
	),
};
const Plain: React.FC<{colour: string}> = ({colour}) => <><rect width={1080} height={1920} fill={colour} />{Array.from({length: 14}, (_, i) => <path key={i} d="M540,700 L1900,560 L1900,840 Z" transform={`rotate(${i * (360 / 14) + 5} 540 700)`} fill={tone(colour, 0.09)} />)}<Sheet y={1500} rise={12} seed={2.8} fill={tone(colour, -0.3)} /></>;

export const Place: React.FC<{name: string}> = React.memo(({name}) => {
	const Art = places[name];
	if (!Art && !name.startsWith('#')) throw new Error(`There is no place called "${name}". Use ${Object.keys(places).join(', ')}, or a colour such as "#2F7F86".`);
	return <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>{Art ? <Art /> : <Plain colour={name} />}</svg>;
});
