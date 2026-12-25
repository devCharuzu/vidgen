// Style 2: a printed comic book. Thick ink, dots, panels that slam in, and words that hit the page.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import '@fontsource/bangers/400.css';
import '@fontsource/comic-neue/700.css';
import {colours, Figure, type Look} from './figure';
import {Buddy, Phone, Plug, type Skin} from './phone';
import {bounce, captionAt, cues, go, headline, hopOut, perform, rand, shots, useFonts, useTime} from './scene';

const INK = '#16111C';
const burst = (points: number, big: number, small: number, seed = 0) => Array.from({length: points * 2}, (_, i) => { const a = (i / points) * Math.PI, r = i % 2 ? small : big * (0.84 + rand(i + seed) * 0.32); return `${Math.cos(a) * r},${Math.sin(a) * r}`; }).join(' ');
/** Dots that get bigger with distance, like cheap printing. */
const halftone = (cx: number, cy: number, from: number, grow: number, step = 30) => Array.from({length: 42 * 72}, (_, i) => { const row = Math.floor(i / 42), x = (i % 42) * step + (row % 2) * (step / 2) - 60, y = row * step * 0.87 - 20; return {x, y, r: Math.min(step * 0.48, Math.max(0, (Math.hypot(x - cx, (y - cy) * 0.86) - from) / grow))}; }).filter((d) => d.r > 1.5);
const Dots: React.FC<{of: ReturnType<typeof halftone>; fill: string}> = React.memo(({of, fill}) => <path fill={fill} d={of.map((d) => `M${(d.x - d.r).toFixed(1)},${d.y.toFixed(1)}a${d.r.toFixed(1)},${d.r.toFixed(1)} 0 1 0 ${(d.r * 2).toFixed(1)},0a${d.r.toFixed(1)},${d.r.toFixed(1)} 0 1 0 ${(-d.r * 2).toFixed(1)},0`).join('')} />);
const wide = halftone(560, 1020, 380, 40), splash = halftone(700, 1000, 520, 46), small = halftone(540, 960, 250, 34, 26);
const look: Look = {...colours, cap: '#FFF8E6', tee: '#1E62F2', ink: {color: INK, width: 10}, line: INK, shade: 'url(#shade)', skin: '#E2A174'};
const skin: Skin = {body: '#4A4478', screen: '#58CDF5', line: INK, width: 11, face: '#fff', bar: '#F3303B', nose: '#FF9C4A', noseTip: '#F3403B', font: 'Bangers', weight: 400, number: '#FFE12B', numberLine: true, inside: '#F4FF6B', insideDark: '#1D7A3E', shelf: '#2FB457', battery: '#3FE06F', batteryLight: '#E6FFD9'};

/** Lettering with a thick ink line and the colours printed slightly out of place. */
const Shout: React.FC<{children: React.ReactNode; size: number; colour: string; ink?: number; style?: React.CSSProperties}> = ({children, size, colour, ink = size * 0.09, style}) => <span style={{display: 'inline-block', fontFamily: 'Bangers', fontSize: size, lineHeight: 0.95, letterSpacing: size * 0.025, padding: '0 .06em', color: colour, WebkitTextStroke: `${ink}px ${INK}`, paintOrder: 'stroke fill', textShadow: `${size * 0.05}px ${size * 0.055}px 0 ${INK}, ${-size * 0.03}px ${-size * 0.018}px 0 #00B7F1`, ...style}}>{children}</span>;
const Speed: React.FC<{fill: string; seed: number; step: number}> = ({fill, seed, step}) => <>{Array.from({length: 26}, (_, i) => { const y = rand(i + seed) * 760, x = ((rand(i * 3 + seed) * 1800 + step * 170) % 2200) - 700, l = 260 + rand(i + 9) * 520; return <path key={i} d={`M${x},${y} l${l},-9 l${-l * 0.2},15 Z`} fill={fill} />; })}</>;

export const Comic: React.FC = () => {
	useFonts('400 100px Bangers', '700 60px "Comic Neue"');
	const t = useTime(15), a = perform(t), words = captionAt(t), step = Math.floor(t * 15), slow = Math.floor(t * 7.5);
	const land = (at: number) => (t >= at ? Math.exp(-(t - at) * 9) : 0), force = (a.slam + a.hit * 1.5 + land(shots.close) * 0.8 + land(cues.number) * 0.9) * 17;
	const shake = `translate(${(rand(step) - 0.5) * force * 2}px, ${(rand(step + 9) - 0.5) * force * 2}px)`;
	const stare = t >= shots.close && t < shots.wide, final = t >= shots.wide, pow = bounce(t, cues.reveal - 0.03, 260, 13), boing = go(t, cues.nose + 0.25, 0.3);
	const top = go(t, shots.close, 0.2, -1200, 0), bottom = go(t, shots.close + 0.14, 0.2, 1200, 0), glint = go(t, 2.42, 0.42, -240, 300);
	const people = (
		<>
			<ellipse cx={300} cy={1470} rx={170 - a.hop * 0.7} ry={22} fill={INK} opacity={0.85} /><ellipse cx={756} cy={1466} rx={185 * Math.min(1, a.phone)} ry={22} fill={INK} opacity={0.85} />
			<g transform={`translate(756 1462) scale(${a.phone * (1 + a.pulse * 0.08)} ${a.phone * (1 - a.pulse * 0.06)}) rotate(${(rand(slow) - 0.5) * 1.6 + a.hit * 5})`}><Phone act={a} t={t} skin={skin} /></g>
			<g transform={`translate(296 ${1462 - a.hop})`}><Figure pose={a.pose} look={look} /></g>
		</>
	);
	return (
		<AbsoluteFill style={{background: '#F6EFDC', overflow: 'hidden'}}>
			<AbsoluteFill style={{transform: shake}}>
				<svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute'}}>
					<defs>
						<pattern id="shade" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="6.5" cy="6.5" r="4.1" fill="#1A0B3C" fillOpacity=".5" /></pattern>
						<pattern id="red" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="26" height="26" fill="#E9242B" /><circle cx="13" cy="13" r="7.5" fill="#C2121F" /></pattern>
						<clipPath id="stage"><path d="M36,592 L1044,520 L1044,1870 L36,1870 Z" /></clipPath><clipPath id="page"><path d="M36,60 L1044,60 L1044,1870 L36,1870 Z" /></clipPath>
						<clipPath id="one"><path d="M36,96 L1044,96 L1044,690 L36,812 Z" /></clipPath><clipPath id="two"><path d="M36,844 L1044,722 L1044,1870 L36,1870 Z" /></clipPath>
						<clipPath id="lenses"><path d="M-72,-40 h66 v54 h-66 Z M6,-40 h66 v54 h-66 Z" /></clipPath>
					</defs>
					{!stare && !final ? (
						<>
							<path d="M36,96 L1044,96 L1044,494 L36,566 Z" fill="url(#red)" stroke={INK} strokeWidth={13} />
							<g clipPath="url(#stage)">
								<rect y={480} width={1080} height={1440} fill="#FFD61F" />
								<g transform={`translate(560 1010) rotate(${slow * 1.6})`}>{Array.from({length: 18}, (_, i) => <path key={i} d="M0,0 L1500,-128 L1500,128 Z" transform={`rotate(${i * 20})`} fill="#FFB904" />)}</g>
								<Dots of={wide} fill="#F2581B" />
								{[[80, 1430, 330, 30, 0.9], [1016, 1420, 390, -34, 0.95]].map(([x, y, h, l, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${(rand(slow + i) - 0.5) * 3})`}><Plug colour="#B04BE0" dark="#7A25AE" pin="#FFF3C9" line={INK} width={10} tall={h} lean={l} /></g>)}
								<path d="M0,1436 L1080,1400 L1080,1900 L0,1900 Z" fill="#2AB7E8" stroke={INK} strokeWidth={11} /><path d="M0,1500 L1080,1470 M0,1590 L1080,1566 M0,1700 L1080,1682 M0,1810 L1080,1800" stroke="#1692C4" strokeWidth={12} />
							</g>
							<path d="M36,592 L1044,520 L1044,1870 L36,1870 Z" fill="none" stroke={INK} strokeWidth={13} />
							{people}
							{a.speaking ? <g stroke={INK} strokeWidth={9} strokeLinecap="round">{[-34, -12, 10].map((r) => <path key={r} d="M0,0 L34,0" transform={`translate(424 760) rotate(${r}) translate(${22 + (step % 2) * 8} 0)`} />)}</g> : null}
						</>
					) : null}
					{stare ? (
						<>
							<g transform={`translate(${top} 0)`}>
								<g clipPath="url(#one)"><rect width={1080} height={830} fill="#7B35E8" /><Speed fill="#9C62FF" seed={3} step={step} /><g transform={`translate(${560 - (t - shots.close) * 26} 3010) scale(3.35)`}><Figure pose={{...a.pose, tilt: 0, lean: 0, bob: 0, turn: 0.9, blink: 0.5, brow: -0.5, right: [120, -420], mouth: 0, swing: 0}} look={{...look, ink: {color: INK, width: 5}}} />
									<g transform="translate(19 -754)" clipPath="url(#lenses)"><path d={`M${glint - 40},-50 l30,0 l-46,80 l-30,0 Z M${glint},-50 l10,0 l-46,80 l-10,0 Z`} fill="#fff" opacity={0.92} /></g></g></g>
								<path d="M36,96 L1044,96 L1044,690 L36,812 Z" fill="none" stroke={INK} strokeWidth={14} />
							</g>
							<g transform={`translate(${bottom} 0)`}>
								<g clipPath="url(#two)"><rect y={700} width={1080} height={1200} fill="#19C2C9" /><g transform="translate(0 760)"><Speed fill="#6FE6EA" seed={8} step={-step} /></g><Dots of={small} fill="#0B8D9C" /></g>
								<path d="M36,844 L1044,722 L1044,1870 L36,1870 Z" fill="none" stroke={INK} strokeWidth={14} />
								<g clipPath="url(#two)"><g transform={`translate(${722 + (rand(step) - 0.5) * 8} 1978) scale(2.02) rotate(3)`}><Phone act={{...a, nose: 1, pulse: 0}} t={t} skin={{...skin, width: 7}} text={false} /></g></g>
							</g>
						</>
					) : null}
					{final ? (
						<>
							<g clipPath="url(#page)">
								<rect width={1080} height={1920} fill="#FF4B2B" /><g transform={`translate(740 1040) rotate(${slow * 2.2})`}>{Array.from({length: 22}, (_, i) => <path key={i} d="M0,0 L1900,-136 L1900,136 Z" transform={`rotate(${(i * 360) / 22})`} fill="#FFC21A" />)}</g>
								<Dots of={splash} fill="#C5162E" />
								<path d="M0,1436 L1080,1400 L1080,1900 L0,1900 Z" fill="#2AB7E8" stroke={INK} strokeWidth={11} /><path d="M0,1500 L1080,1470 M0,1590 L1080,1566 M0,1700 L1080,1682 M0,1810 L1080,1800" stroke="#1692C4" strokeWidth={12} />
								{pow > 0 ? <g transform={`translate(736 1050) scale(${pow}) rotate(${step * 4})`}><polygon points={burst(21, 590, 380, 3)} fill="#fff" stroke={INK} strokeWidth={12} strokeLinejoin="round" /><polygon points={burst(21, 500, 340, 8)} fill="#C8F542" /></g> : null}
							</g>
							<path d="M36,60 L1044,60 L1044,1870 L36,1870 Z" fill="none" stroke={INK} strokeWidth={14} />
							{people}
							{[0, 1, 2, 3].map((i) => { const b = hopOut(t, i); return b ? <g key={i} transform={`translate(${756 + b.x} ${1462 + b.y}) rotate(${b.turn}) scale(${b.size * (1 + b.squash) * 1.2} ${b.size * (1 - b.squash) * 1.2})`}><Buddy skin={skin} blink={(step + i * 5) % 21 === 0} /></g> : null; })}
						</>
					) : null}
				</svg>
				{!stare && !final ? <div style={{position: 'absolute', top: 128, left: 40, width: 1000, textAlign: 'center', transform: 'rotate(-3.6deg)'}}>{[headline.slice(0, 2), headline.slice(2)].map((line, i) => <div key={i} style={{whiteSpace: 'nowrap', height: i ? 226 : 150}}>{line.map(([word, at]) => <Shout key={word} size={i ? 236 : 158} colour={word === 'LYING' ? '#FFE12B' : '#fff'} style={{margin: '0 14px', visibility: t >= at - 0.1 ? 'visible' : 'hidden', transform: `scale(${go(t, at - 0.1, 0.16, 2.3, 1)}) rotate(${word === 'LYING' ? (rand(slow) - 0.5) * 2.4 : 0}deg)`}}>{word}</Shout>)}</div>)}</div> : null}
				{!stare && !final && boing > 0 ? <div style={{position: 'absolute', left: 396, top: 1292, transform: `scale(${boing}) rotate(-9deg) translateX(${(step % 2) * 6}px)`}}><Shout size={112} colour="#fff">BOING!</Shout></div> : null}
				{stare ? <div style={{position: 'absolute', left: 0, right: 0, top: 612, textAlign: 'center', transform: `rotate(-6.8deg)`}}>{t >= cues.number - 0.04 ? <Shout size={330} colour="#FFE12B" style={{transform: `scale(${go(t, cues.number - 0.04, 0.15, 2.6, 1)}) rotate(${(rand(slow) - 0.5) * 2}deg)`}}>1%?!</Shout> : null}</div> : null}
				{final && pow > 0 ? <div style={{position: 'absolute', left: 0, right: 0, top: 132, textAlign: 'center', transform: `scale(${pow}) rotate(${-5 + (rand(slow) - 0.5) * 1.6}deg)`}}><Shout size={290} colour="#FFE12B">BUSTED!</Shout></div> : null}
				{words ? <div style={{position: 'absolute', top: 1580, left: 60, right: 130, textAlign: 'center'}}><span style={{display: 'inline-block', padding: '12px 30px 16px', background: '#FFF7C9', border: `9px solid ${INK}`, boxShadow: `12px 12px 0 ${INK}`, fontFamily: '"Comic Neue"', fontWeight: 700, fontSize: 54, lineHeight: 1.12, color: INK, transform: 'rotate(-1.2deg)', textTransform: 'uppercase', whiteSpace: 'nowrap'}}>{words.map((w, i) => <span key={i} style={{opacity: w.on ? 1 : 0.22, color: w.now ? '#E9242B' : undefined}}>{w.text}{i < words.length - 1 ? ' ' : ''}</span>)}</span></div> : null}
			</AbsoluteFill>
		</AbsoluteFill>
	);
};
