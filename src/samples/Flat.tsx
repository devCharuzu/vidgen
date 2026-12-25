// Style 1: a clean, modern cartoon. Big soft shapes, warm light, a camera that moves, and everything springs.
import React from 'react';
import {AbsoluteFill, staticFile} from 'remotion';
import '@fontsource/fredoka/700.css';
import '@fontsource/fredoka/600.css';
import {colours, Figure} from './figure';
import {Buddy, Phone, Plug, Power, Rays, type Skin} from './phone';
import {bounce, captionAt, cues, go, headline, hopOut, perform, rand, shots, useFonts, useTime} from './scene';

const cloud = 'M0,0 C-8,-34 30,-52 52,-34 C62,-74 124,-74 134,-34 C166,-50 196,-22 182,0 Z';
const skin: Skin = {body: '#2A2347', screen: '#4B3C80', glass: 'url(#screen)', line: '#1B1533', width: 0, face: '#fff', bar: '#FF4D5E', nose: '#FFB36B', noseTip: '#FF7F5C', font: 'Fredoka', weight: 700, number: '#fff', inside: 'url(#inside)', insideDark: '#0B4A46', shelf: '#18796B', battery: '#38E29B', batteryLight: '#C9FFE4', cheek: '#FF8E8E'};

export const Flat: React.FC = () => {
	const t = useTime(), a = perform(t), words = captionAt(t);
	useFonts('700 100px Fredoka', '600 60px Fredoka');
	// The camera: near things move more than far ones, which gives the flat shapes depth.
	const drift = 1 + t * 0.006 + a.hit * 0.03, zoom = drift * (1 + a.close * 0.62), shakeX = (rand(Math.floor(t * 30)) - 0.5) * a.hit * 26;
	const cam = (depth: number) => { const z = 1 + (zoom - 1) * depth, fx = 540 + a.close * 50 * depth, fy = 1060 - a.close * 50 * depth; return `translate(${540 - a.close * 20 + shakeX * depth} ${1060 - a.close * 60}) scale(${z}) translate(${-fx} ${-fy})`; };
	const title2 = bounce(t, cues.reveal - 0.02, 200, 11), beat = Math.sin(t * 4) * 1.4;
	return (
		<AbsoluteFill style={{background: 'linear-gradient(#FF9A6B 0%, #FF6B7F 36%, #E9528F 60%, #A93AA0 100%)', overflow: 'hidden'}}>
			<svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute'}}>
				<defs>
					<radialGradient id="sun"><stop offset="0" stopColor="#FFF3C4" /><stop offset="1" stopColor="#FFC77D" /></radialGradient>
					<radialGradient id="glow"><stop offset="0" stopColor="#FFE9B0" stopOpacity=".8" /><stop offset="1" stopColor="#FFB27D" stopOpacity="0" /></radialGradient>
					<radialGradient id="gold"><stop offset="0" stopColor="#FFF7A8" stopOpacity=".95" /><stop offset=".5" stopColor="#FFE45C" stopOpacity=".55" /><stop offset="1" stopColor="#FFE45C" stopOpacity="0" /></radialGradient>
					<linearGradient id="screen" x1="0" x2=".5" y1="0" y2="1"><stop offset="0" stopColor="#6A58A8" /><stop offset="1" stopColor="#35295E" /></linearGradient>
					<linearGradient id="inside" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#D8FF7A" /><stop offset="1" stopColor="#19B58A" /></linearGradient>
					<linearGradient id="plug" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#7C45D8" /><stop offset="1" stopColor="#5B2AB0" /></linearGradient>
				</defs>
				<g transform={cam(0.28)}>
					<circle cx={540} cy={900} r={780} fill="url(#glow)" /><circle cx={540} cy={900} r={440 * (0.9 + 0.1 * bounce(t, -0.1))} fill="url(#sun)" /><g transform="translate(560 830)"><Power r={330} colour="#FFB45F" width={0.17} /></g>
					{Array.from({length: 18}, (_, i) => { const x = rand(i) * 1080, y = 120 + rand(i + 40) * 1000, s = 8 + rand(i + 80) * 16, d = Math.sin(t * 1.4 + i) * 14; return i % 3 ? <circle key={i} cx={x} cy={y + d} r={s * 0.5} fill="#fff" opacity={0.35} /> : <circle key={i} cx={x} cy={y + d} r={s} fill="none" stroke="#fff" strokeWidth={5} opacity={0.3} />; })}
				</g>
				<g transform={cam(0.45)}>{[[40, 610, 1.15, 26, 0.9], [810, 540, 0.95, 18, 0.75], [560, 690, 0.6, 12, 0.5]].map(([x, y, s, v, o], i) => <path key={i} d={cloud} transform={`translate(${x + (t - 3) * v} ${y}) scale(${s})`} fill="#fff" opacity={o} />)}</g>
				<g transform={cam(0.6)}>
					<path d="M-220,1200 C160,1080 330,1130 520,1200 S880,1110 1300,1190 L1300,2200 L-220,2200 Z" fill="#D14C93" />
					{[[70, 1190, 210, -14, 0.62], [1010, 1180, 250, 22, 0.7], [890, 1190, 150, -10, 0.5]].map(([x, y, h, l, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(t * 1.6 + i * 2) * 2.4})`}><Plug colour="#F07AB4" dark="#B23A86" pin="#FFD3E4" tall={h} lean={l} /></g>)}
				</g>
				<g transform={cam(0.8)}>
					<path d="M-220,1300 C220,1200 420,1300 640,1270 S960,1210 1300,1280 L1300,2200 L-220,2200 Z" fill="#8E2F92" />
					{[[-10, 1330, 300, 26, 0.95], [1085, 1330, 340, -30, 1.02]].map(([x, y, h, l, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(t * 1.9 + i * 2.4) * 2.8})`}><Plug colour="url(#plug)" dark="#451C8C" pin="#FFC94F" tall={h} lean={l} /></g>)}
				</g>
				<rect width={1080} height={1920} fill="#2A0A4E" opacity={a.close * 0.5} />
				<g transform={cam(1)}>
					<path d="M-420,1392 C260,1352 780,1352 1500,1392 L1500,2300 L-420,2300 Z" fill="#5A2180" /><path d="M-420,1392 C260,1352 780,1352 1500,1392 L1500,1412 C780,1372 260,1372 -420,1412 Z" fill="#7B35A6" />
					<path d="M-420,1700 C-60,1560 180,1800 460,1690 S900,1560 1500,1760" fill="none" stroke="#7B35A6" strokeWidth={30} strokeLinecap="round" />
					{a.truth > 0 ? <g transform="translate(756 1040)"><circle r={760 * a.truth} fill="url(#gold)" /><Rays t={t} amount={0.5 * a.truth} colour="#FFF7B0" /></g> : null}
					<ellipse cx={300} cy={1438} rx={165 - a.hop * 0.7} ry={20} fill="#35105A" opacity={0.6} /><ellipse cx={756} cy={1438} rx={190 * Math.min(1, a.phone)} ry={22} fill="#35105A" opacity={0.6} />
					<g transform={`translate(756 1436) scale(${a.phone * (1 + a.pulse * 0.05)} ${a.phone * (1 - a.pulse * 0.04)}) rotate(${beat + a.hit * 5})`}><Phone act={a} t={t} skin={skin} /></g>
					{a.truth > 0 ? Array.from({length: 26}, (_, i) => { const u = go(t, cues.reveal, 1.3), r = 120 + u * (240 + rand(i) * 420), k = (i / 26) * Math.PI * 2; return <rect key={i} x={-9} y={-9} width={18} height={i % 2 ? 18 : 32} rx={i % 2 ? 9 : 5} fill={['#FFE45C', '#fff', '#4FE0B5', '#FF9AC0'][i % 4]} opacity={1 - u ** 3} transform={`translate(${756 + Math.cos(k) * r} ${1000 + Math.sin(k) * r + u * u * 200}) rotate(${i * 40 + t * 220})`} />; }) : null}
					<g transform={`translate(${300 + a.doubt * 34} ${1434 - a.hop}) scale(.95)`}><Figure pose={a.pose} look={{...colours, shade: 'rgba(60,10,80,.17)'}} /></g>
					{[0, 1, 2, 3].map((i) => { const b = hopOut(t, i); return b ? <g key={i}><ellipse cx={756 + b.x} cy={1444 + (i > 1 ? 50 : 0)} rx={46} ry={9} fill="#35105A" opacity={0.45} /><g transform={`translate(${756 + b.x} ${1440 + b.y}) rotate(${b.turn}) scale(${b.size * (1 + b.squash) * 1.15} ${b.size * (1 - b.squash) * 1.15})`}><Buddy skin={skin} blink={Math.sin(t * 4 + i * 1.7) > 0.94} /></g></g> : null; })}
				</g>
			</svg>
			<div style={{position: 'absolute', top: 140, left: 40, right: 40, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, lineHeight: 0.94, transform: `translateY(${-go(t, shots.close - 0.05, 0.3, 0, 620)}px)`}}>
				{[headline.slice(0, 2), headline.slice(2)].map((line, i) => (
					<div key={i} style={{fontSize: i ? 188 : 146, whiteSpace: 'nowrap'}}>{line.map(([word, at]) => { const s = bounce(t, at - 0.1); return <span key={word} style={{display: 'inline-block', margin: '0 18px', transform: `translateY(${(1 - s) * 60}px) scale(${s}) rotate(${word === 'LYING' ? Math.sin(t * 9) * 1.5 : 0}deg)`, color: word === 'LYING' ? '#FFE45C' : '#fff', textShadow: '0 11px 0 rgba(120,20,90,.55)'}}>{word}</span>; })}</div>
				))}
			</div>
			{title2 > 0 ? <div style={{position: 'absolute', top: 178, left: 0, right: 0, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 214, lineHeight: 1, color: '#fff', textShadow: '0 14px 0 #C2297B', transform: `scale(${title2}) rotate(${-4 + Math.sin(t * 6) * 1.2}deg)`}}>BUSTED!</div> : null}
			{words ? <div style={{position: 'absolute', top: 1556, left: 70, right: 130, textAlign: 'center'}}><span style={{display: 'inline-block', padding: '14px 36px 20px', borderRadius: 44, background: '#fff', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 60, lineHeight: 1.15, color: '#3A1560', boxShadow: '0 12px 0 rgba(40,8,70,.35)'}}>{words.map((w, i) => <span key={i} style={{opacity: w.on ? 1 : 0.28, color: w.now ? '#FF4F7B' : undefined}}>{w.text}{i < words.length - 1 ? ' ' : ''}</span>)}</span></div> : null}
			<AbsoluteFill style={{backgroundImage: `url(${staticFile('samples/grain.png')})`, mixBlendMode: 'overlay', opacity: 0.2}} />
		</AbsoluteFill>
	);
};
