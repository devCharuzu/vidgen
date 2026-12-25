// Style 4: a 16-bit game. Everything is drawn on a 216 × 384 screen with a fixed palette, then shown five times larger.
import React, {useEffect, useRef, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender} from 'remotion';
import {renderToStaticMarkup} from 'react-dom/server';
import '@fontsource/press-start-2p/400.css';
import {colours, Figure, type Look} from './figure';
import {Buddy, Phone, type Skin} from './phone';
import {bounce, captionAt, cues, go, headline, hopOut, perform, rand, shots, useFonts, useTime} from './scene';

const PW = 216, PH = 384, INK = '#160E2B';
const palette = [INK, '#2B1D52', '#4A2C82', '#7B3FB5', '#C4489A', '#F2647A', '#FF9E6B', '#FFD36B', '#FFF1C9', '#FFFFFF', '#B9C3D9', '#6E7796', '#3A4163', '#262B47', '#1B49C9', '#2F6BFF', '#6FB4FF', '#8A4B33', '#C07A52', '#E5A679', '#0E6B5C', '#1FA873', '#5BE08A', '#C8FF9E', '#D92B3F', '#D9CDB4', '#F6EBD3'].map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)));
const look: Look = {...colours, ink: {color: INK, width: 9}, line: INK, tee: '#2F6BFF', teeDark: '#1B49C9', pants: '#3A4163', skin: '#E5A679', skinDark: '#C07A52', lips: '#8A4B33', cap: '#F6EBD3', capDark: '#D9CDB4', hair: '#2B1D52', metal: INK, chain: '#FFD36B', shade: 'rgba(43,29,82,.3)', shoes: '#fff', sole: '#B9C3D9'};
const skin: Skin = {body: '#4A2C82', screen: '#6FB4FF', line: INK, width: 10, face: '#fff', bar: '#D92B3F', nose: '#FF9E6B', noseTip: '#D92B3F', font: '', weight: 400, number: '', radius: 30, inside: '#C8FF9E', insideDark: '#0E6B5C', shelf: '#1FA873', battery: '#5BE08A', batteryLight: '#C8FF9E', cheek: '#F2647A'};

const cache = new Map<string, string>();
/** The closest colour of the palette. Green counts most, as it does for the eye. */
const closest = (r: number, g: number, b: number) => { const k = `${r >> 2},${g >> 2},${b >> 2}`; let hit = cache.get(k); if (!hit) { let best = 1e9; for (const p of palette) { const d = 2 * (p[0] - r) ** 2 + 4 * (p[1] - g) ** 2 + 3 * (p[2] - b) ** 2; if (d < best) { best = d; hit = p.join(','); } } cache.set(k, hit!); } return hit!.split(',').map(Number); };
const canvas = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d', {willReadFrequently: true})!] as const; };
/** Draws vector art as a sprite: hard edges, palette colours only. */
const sprite = async (art: React.ReactElement, scale: number, x: number, y: number) => {
	const svg = renderToStaticMarkup(<svg xmlns="http://www.w3.org/2000/svg" width={PW * 2} height={PH * 2} viewBox={`0 0 ${PW} ${PH}`}><g transform={`translate(${x} ${y}) scale(${scale})`}>{art}</g></svg>);
	const image = new Image(); image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`; await image.decode();
	const [big, b] = canvas(PW * 2, PH * 2); b.drawImage(image, 0, 0);
	const [out, o] = canvas(PW, PH), from = b.getImageData(0, 0, PW * 2, PH * 2).data, to = o.createImageData(PW, PH);
	for (let py = 0; py < PH; py++) for (let px = 0; px < PW; px++) {
		let r = 0, g = 0, bl = 0, a = 0;
		for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const i = ((py * 2 + dy) * PW * 2 + px * 2 + dx) * 4, w = from[i + 3]; r += from[i] * w; g += from[i + 1] * w; bl += from[i + 2] * w; a += w; }
		if (a < 510) continue;
		const c = closest(r / a, g / a, bl / a), j = (py * PW + px) * 4; to.data[j] = c[0]; to.data[j + 1] = c[1]; to.data[j + 2] = c[2]; to.data[j + 3] = 255;
	}
	o.putImageData(to, 0, 0);
	return out;
};
type Ctx = CanvasRenderingContext2D;
/** Pixel lettering with a hard edge and an outline. */
const text = (c: Ctx, words: string, x: number, y: number, size: number, colour: string, line: string | null = INK, align: 'left' | 'center' | 'right' = 'left', drop = 0) => {
	const [t, k] = canvas(PW + 60, size + 4); k.font = `${size}px "Press Start 2P"`; k.textBaseline = 'top'; k.fillStyle = '#fff'; k.fillText(words, 2, 2);
	const width = Math.round(k.measureText(words).width), d = k.getImageData(0, 0, t.width, t.height), at = Math.round(align === 'center' ? x - width / 2 : align === 'right' ? x - width : x) - 2;
	const paint = (dx: number, dy: number, fill: string) => { c.fillStyle = fill; for (let j = 0; j < t.height; j++) { let run = -1; for (let i = 0; i <= t.width; i++) { const on = i < t.width && d.data[(j * t.width + i) * 4 + 3] > 110; if (on && run < 0) run = i; if (!on && run >= 0) { c.fillRect(at + run + dx, y - 2 + j + dy, i - run, 1); run = -1; } } } };
	if (line) { const o = size >= 16 ? 2 : 1; for (let q = 1; q <= drop; q++) paint(0, o + q, line); for (let i = -o; i <= o; i++) for (let j = -o; j <= o; j++) if (i || j) paint(i, j, line); }
	paint(0, 0, colour);
	return width;
};
const bayer = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
/** Bands of colour that blend with a checker of dots, as old consoles did it. */
const fade = (c: Ctx, colourAt: string[], top: number, bottom: number) => { for (let y = top; y < bottom; y++) { const v = ((y - top) / (bottom - top)) * (colourAt.length - 1), i = Math.floor(v), f = v - i; c.fillStyle = colourAt[i]; c.fillRect(0, y, PW, 1); c.fillStyle = colourAt[Math.min(colourAt.length - 1, i + 1)]; for (let x = 0; x < PW; x++) if (f * 16 > bayer[(y % 4) * 4 + (x % 4)]) c.fillRect(x, y, 1, 1); } };
const disc = (c: Ctx, cx: number, cy: number, r: number, colour: string) => { c.fillStyle = colour; for (let y = -r; y <= r; y++) { const w = Math.floor(Math.sqrt(r * r - y * y)); c.fillRect(cx - w, cy + y, w * 2, 1); } };
const panel = (c: Ctx, x: number, y: number, w: number, h: number, fill = '#262B47', edge = '#FFF1C9') => { c.fillStyle = INK; c.fillRect(x + 1, y - 1, w - 2, h + 2); c.fillRect(x - 1, y + 1, w + 2, h - 2); c.fillRect(x, y, w, h); c.fillStyle = edge; c.fillRect(x + 1, y + 1, w - 2, h - 2); c.fillStyle = fill; c.fillRect(x + 3, y + 3, w - 6, h - 6); };
const heart = (c: Ctx, x: number, y: number) => { ['0110110', '1111111', '1111111', '0111110', '0011100', '0001000'].forEach((row, j) => [...row].forEach((v, i) => { if (v === '1') { c.fillStyle = i === 1 && j === 1 ? '#fff' : '#D92B3F'; c.fillRect(x + i, y + j, 1, 1); } })); };
const block = (c: Ctx, x: number, y: number, kind: 'brick' | 'top') => { c.fillStyle = kind === 'top' ? '#1FA873' : '#7B3FB5'; c.fillRect(x, y, 16, 16); c.fillStyle = kind === 'top' ? '#5BE08A' : '#C4489A'; c.fillRect(x, y, 16, 2); c.fillRect(x, y, 1, 16); c.fillStyle = kind === 'top' ? '#0E6B5C' : '#4A2C82'; c.fillRect(x + 15, y, 1, 16); c.fillRect(x, y + 14, 16, 2); if (kind === 'top') { for (const i of [2, 6, 11]) c.fillRect(x + i, y + 4, 2, 1); } else { c.fillRect(x + 4, y + 5, 3, 1); c.fillRect(x + 10, y + 9, 3, 1); } };
const plug = (c: Ctx, x: number, y: number, tall: number, sway: number) => { for (let i = 0; i < tall; i++) { const dx = Math.round(Math.sin(i / 9) * 2 + (sway * i) / tall); c.fillStyle = INK; c.fillRect(x - 3 + dx, y - i, 6, 1); c.fillStyle = '#7B3FB5'; c.fillRect(x - 2 + dx, y - i, 4, 1); } const h = x + Math.round(Math.sin(tall / 9) * 2 + sway), t = y - tall; c.fillStyle = INK; c.fillRect(h - 10, t - 20, 20, 22); c.fillRect(h - 8, t + 2, 16, 2); c.fillRect(h - 7, t - 32, 5, 13); c.fillRect(h + 2, t - 32, 5, 13); c.fillStyle = '#FFD36B'; c.fillRect(h - 6, t - 31, 3, 11); c.fillRect(h + 3, t - 31, 3, 11); c.fillStyle = '#C4489A'; c.fillRect(h - 9, t - 19, 18, 20); c.fillStyle = '#F2647A'; c.fillRect(h - 9, t - 19, 4, 18); c.fillStyle = '#7B3FB5'; c.fillRect(h + 5, t - 19, 4, 20); };

const city = (c: Ctx, base: number, shift: number, seed: number, colour: string, lit: string | null, high: number) => { let x = -((shift + 400) % 24) - 24; for (let i = 0; x < PW + 24; i++) { const n = i + Math.floor((shift + 400) / 24), w = 18 + Math.floor(rand(n + seed) * 14), h = 26 + Math.floor(rand(n * 3 + seed) * high); c.fillStyle = colour; c.fillRect(x, base - h, w, h); if (rand(n + 7) > 0.6) c.fillRect(x + (w >> 1), base - h - 9, 1, 9); if (lit) for (let wy = base - h + 5; wy < base - 5; wy += 6) for (let wx = x + 3; wx < x + w - 3; wx += 5) if (rand(wx * 7 + wy * 13 + n * 5) > 0.55) { c.fillStyle = lit; c.fillRect(wx, wy, 2, 3); } x += w + 1; } };

const draw = async (c: Ctx, t: number) => {
	const a = perform(t), step = Math.floor(t * 12), words = captionAt(t), battle = t >= shots.close && t < shots.wide, final = t >= shots.wide, blink = step % 6 < 3;
	const jolt = Math.round((rand(step) - 0.5) * (a.hit + a.slam) * 14);
	c.setTransform(1, 0, 0, 1, jolt, Math.round((rand(step + 5) - 0.5) * (a.hit + a.slam) * 10));
	const floor = 288;
	if (!battle) {
		fade(c, ['#160E2B', '#2B1D52', '#4A2C82', '#7B3FB5', '#C4489A', '#F2647A', '#FF9E6B'], 0, floor);
		for (let i = 0; i < 44; i++) { const y = Math.floor(rand(i + 3) * 150); c.fillStyle = (i + step) % 9 ? '#B9C3D9' : '#fff'; c.fillRect(Math.floor(rand(i) * PW), y, 1, 1); if (i % 11 === 0 && blink) { c.fillRect(Math.floor(rand(i) * PW) - 1, y, 3, 1); c.fillRect(Math.floor(rand(i) * PW), y - 1, 1, 3); } }
		disc(c, 112, 176, 62, '#FF9E6B'); disc(c, 112, 176, 59, '#FFD36B'); for (let i = 0; i < 6; i++) { c.fillStyle = '#F2647A'; c.fillRect(40, 188 + i * 9, 150, 1 + Math.floor(i / 2)); }
		c.fillStyle = '#FF9E6B'; for (let q = 0; q < 200; q++) { const k = -0.95 + (q / 199) * (Math.PI + 1.9); for (let r = 25; r < 33; r++) c.fillRect(Math.round(112 + Math.cos(k) * r), Math.round(166 + Math.sin(k) * r), 1, 1); } c.fillRect(108, 128, 8, 34);
		city(c, floor, t * 5, 11, '#7B3FB5', null, 70); city(c, floor, t * 12, 47, '#2B1D52', '#FFD36B', 46);
		plug(c, 14, floor, 46, Math.round(Math.sin(t * 2.2) * 2)); plug(c, 205, floor, 60, Math.round(Math.sin(t * 2 + 2) * 2));
		for (let x = -16 - (Math.floor(t * 0) % 16); x < PW + 16; x += 16) { block(c, x, floor, 'top'); for (let y = floor + 16; y < PH; y += 16) block(c, x + (((y / 16) | 0) % 2 ? 8 : 0), y, 'brick'); }
		if (a.truth > 0) { const reach = 260 * a.truth; for (let y = 0; y < floor; y++) for (let x = (y % 2); x < PW; x += 2) { const dx = x - 151, dy = y - 212, r = Math.hypot(dx, dy); if (r > reach) continue; const k = (((Math.atan2(dy, dx) + step * 0.05) / (Math.PI * 2)) * 11 + 22) % 1; if (k < 0.42) { c.fillStyle = r < 110 ? '#FFF1C9' : '#C8FF9E'; c.fillRect(x, y, 1, 1); } } }
		c.fillStyle = INK; for (const [x, w] of [[60, 34 - a.hop * 0.1], [151, 36 * Math.min(1, a.phone)]]) for (let i = 0; i < w * 2; i++) if (i % 2) c.fillRect(Math.round(x - w + i), floor + 1, 1, 3);
		c.drawImage(await sprite(<Phone act={a} t={t} skin={skin} text={false} />, 0.2 * Math.max(0.01, a.phone), 151, floor + 1), 0, 0);
		if (a.door < 0.02 && a.phone > 0.9) text(c, '1%', 151, 190, 16, a.pulse > 0.2 && blink ? '#D92B3F' : '#fff', INK, 'center');
		c.drawImage(await sprite(<Figure pose={{...a.pose, squash: 0}} look={look} />, 0.196, 60, floor + 1 - Math.round(a.hop / 5)), 0, 0);
		for (let i = 0; i < 4; i++) { const b = hopOut(t, i); if (b) c.drawImage(await sprite(<Buddy skin={skin} blink={(step + i * 5) % 19 === 0} />, 0.24 * b.size, Math.round(151 + b.x / 5), Math.round(floor + 1 + b.y / 5)), 0, 0); }
		if (a.truth > 0) for (let i = 0; i < 30; i++) { const u = (t - cues.reveal) / 1.4, k = rand(i) * 6.28, r = 20 + u * (40 + rand(i + 4) * 90); if (u > 0 && u < 1) { c.fillStyle = ['#FFD36B', '#fff', '#5BE08A', '#F2647A'][i % 4]; const z = i % 3 ? 2 : 3; c.fillRect(Math.round(151 + Math.cos(k) * r), Math.round(205 + Math.sin(k) * r + u * u * 60), z, z); } }
		panel(c, 6, 14, 92, 21); text(c, 'devCharles', 12, 21, 8, '#fff', null); for (let i = 0; i < 3; i++) heart(c, 104 + i * 10, 21);
		disc(c, 166, 24, 5, INK); disc(c, 166, 24, 4, '#FFD36B'); c.fillStyle = '#FF9E6B'; c.fillRect(165, 21, 2, 6); text(c, final && t > cues.reveal ? 'x99' : 'x01', 174, 21, 8, '#FFD36B', INK);
		if (!final) headline.forEach(([w, at], i) => { const on = t - at + 0.1; if (on < 0) return; const drop = Math.round(Math.max(0, 1 - on / 0.18) * -40), big = i > 1; const x = [52, 146, 37, 136][i], wob = w === 'LYING' ? Math.round(Math.sin(t * 9) * 1.4) : 0; text(c, w, x, (big ? 70 : 46) + drop + wob, big ? 24 : 16, w === 'LYING' ? (blink ? '#FFD36B' : '#FFF1C9') : '#fff', INK, 'center', 3); });
		else if (t > cues.reveal - 0.05) { const s = Math.round(Math.max(0, 1 - (t - cues.reveal + 0.05) / 0.16) * -50); [...'BUSTED!'].forEach((w, i) => text(c, w, 26 + i * 27, 52 + s + Math.round(Math.sin(t * 8 + i * 0.8) * 3), 24, ['#FFD36B', '#FF9E6B', '#F2647A', '#FFF1C9'][(i + step) % 4], INK, 'center', 3)); if (t > cues.reveal + 0.25) text(c, '+4 POWER', 151, 104 - Math.round(go(t, cues.reveal + 0.25, 0.8) * 10), 8, '#C8FF9E', INK, 'center', 1); }
	} else {
		// The boss battle.
		const u = t - shots.close, slide = Math.round((1 - go(t, shots.close + 0.04, 0.3)) * 230);
		for (let y = 0; y < 270; y++) { c.fillStyle = Math.floor((y + step * 2) / 9) % 2 ? '#4A2C82' : '#2B1D52'; c.fillRect(0, y, PW, 1); } for (let i = 0; i < 26; i++) { const x = (rand(i) * 520 + step * 16) % 520 - 160; c.fillStyle = '#7B3FB5'; c.fillRect(Math.round(x), Math.floor(rand(i + 8) * 268), 30 + Math.floor(rand(i + 4) * 46), 2); }
		for (const [x, y, w] of [[150 + slide, 205, 58], [62 - slide, 268, 66]]) for (let j = -9; j <= 9; j++) { const q = Math.floor(w * Math.sqrt(1 - (j * j) / 90)); c.fillStyle = j > 4 ? '#0E6B5C' : j < -5 ? '#5BE08A' : '#1FA873'; c.fillRect(x - q, y + j, q * 2, 1); }
		c.drawImage(await sprite(<Phone act={{...a, nose: 1}} t={t} skin={skin} text={false} />, 0.235, 150 + slide + (a.pulse > 0.1 ? (step % 2) * 3 : 0), 208), 0, 0); text(c, '1%', 150 + slide, 98, 16, blink ? '#D92B3F' : '#fff', INK, 'center');
		c.drawImage(await sprite(<Figure pose={{...a.pose, squash: 0, turn: 1, tilt: 3, blink: 0.45}} look={look} />, 0.235, 58 - slide, 392), 0, 0);
		panel(c, 6, 14, 118, 38); text(c, 'LYING PHONE', 12, 20, 8, '#fff', null); text(c, 'HP', 12, 34, 8, '#FFD36B', null); c.fillStyle = INK; c.fillRect(32, 33, 84, 10); c.fillStyle = '#3A4163'; c.fillRect(33, 34, 82, 8); const hp = Math.max(2, Math.round(82 * (1 - go(t, shots.close + 0.15, cues.number - shots.close - 0.15, 0, 1, (x) => x)))); c.fillStyle = hp < 20 ? (blink ? '#D92B3F' : '#F2647A') : hp < 45 ? '#FFD36B' : '#5BE08A'; c.fillRect(33, 34, hp, 8); c.fillStyle = 'rgba(255,255,255,.45)'; c.fillRect(33, 35, hp, 2);
		if (t > cues.number) { panel(c, 6, 60, 82, 22, '#D92B3F', '#FFF1C9'); text(c, '1%?! LOL', 47, 68, 8, '#fff', INK, 'center'); }
		c.fillStyle = INK; c.fillRect(0, 296, PW, 88);
	}
	// What is being said, in a box like in every role-playing game.
	c.setTransform(1, 0, 0, 1, 0, 0);
	if (words) {
		const all = words.map((w) => w.text), on = words.filter((w) => w.on).length; panel(c, 8, 302, 176, 40); let x = 16, y = 310;
		all.forEach((w, i) => { const width = w.length * 8; if (x + width > 180) { x = 16; y += 13; } if (i < on) text(c, w.replace('’', "'").replace('…', '..'), x, y, 8, words[i].now ? '#FFD36B' : '#fff', null); x += width + 8; });
		if (blink) { c.fillStyle = '#FFF1C9'; c.fillRect(171, 333, 7, 1); c.fillRect(172, 334, 5, 1); c.fillRect(173, 335, 3, 1); c.fillRect(174, 336, 1, 1); }
	}
	// Between shots the screen closes in blocks.
	for (const at of [shots.close, shots.wide]) { const v = 1 - Math.abs(t - at) / 0.17; if (v > 0) { c.fillStyle = INK; for (let i = 0; i < 9; i++) for (let j = 0; j < 16; j++) if (v * 1.5 > ((i + j) / 25) * 0.6 + 0.3) c.fillRect(i * 24, j * 24, 24, 24); } }
};

export const Pixel: React.FC = () => {
	useFonts('16px "Press Start 2P"');
	const t = useTime(12), ref = useRef<HTMLCanvasElement>(null), [ready, setReady] = useState(false);
	useEffect(() => { document.fonts.load('16px "Press Start 2P"').then(() => setReady(true)); }, []);
	useEffect(() => { const hold = delayRender(`pixel ${t}`), [c, k] = canvas(PW, PH); if (!ready) { return () => continueRender(hold); } let live = true; k.imageSmoothingEnabled = false; draw(k, t).then(() => { if (live) ref.current!.getContext('2d')!.drawImage(c, 0, 0); continueRender(hold); }); return () => { live = false; continueRender(hold); }; }, [t, ready]);
	return (
		<AbsoluteFill style={{background: INK}}>
			<canvas ref={ref} width={PW} height={PH} style={{width: 1080, height: 1920, imageRendering: 'pixelated'}} />
			<AbsoluteFill style={{background: 'repeating-linear-gradient(0deg, rgba(10,4,30,.13) 0 1px, transparent 1px 5px)'}} />
		</AbsoluteFill>
	);
};
