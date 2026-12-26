// Pieces and characters shared by the series "Tech Fun Facts". Drawn flat: they get their cream edge from <Fig>.
import React from 'react';
import {CREAM, Drawing, fonts, INK, Label, paper, Put, type Where} from '../../src/paper/pieces';
import {useScene} from '../../src/time';

export const s = {stroke: INK, strokeWidth: 5, strokeLinejoin: 'round', strokeLinecap: 'round'} as const;
export const blinking = (t: number, seed = 0) => Math.sin(t * 2.7 + seed) > 0.965;
/** Something drawn around (0, 0), `w` × `h` large, and `k` times that on the page. */
export const Fig: React.FC<Where & {w: number; h: number; k?: number; edge?: 4 | 7 | 11; children: React.ReactNode}> = ({w, h, k = 1, edge, children, ...where}) => <Put {...where}><Drawing width={w * k} height={h * k} box={`${-w / 2} ${-h / 2} ${w} ${h}`} edge={edge}>{children}</Drawing></Put>;
/** A whole page to draw on, with a shadow. */
export const Page: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', filter: 'drop-shadow(0 8px 6px rgba(50,26,6,.4))'}}>{children}</svg>;
/** Words inside a drawing. */
export const T: React.FC<{x?: number; y?: number; size: number; fill?: string; font?: keyof typeof fonts; anchor?: 'start' | 'middle' | 'end'; children: React.ReactNode; opacity?: number}> = ({x = 0, y = 0, size, fill = INK, font = 'type', anchor = 'middle', children, opacity}) => <text x={x} y={y} fontSize={size} fill={fill} fontFamily={fonts[font]} textAnchor={anchor} opacity={opacity}>{children}</text>;
/** Where the fact comes from. It stands at the end of every video of this series. */
export const Proof: React.FC<{children: string; at: number; x?: number; y?: number}> = ({children, at, x = 635, y = 1400}) => <Label x={x} y={y} at={at} size={Math.min(40, 850 / children.length)} turn={-1} seed={9}>{`source: ${children}`}</Label>;

export type Mood = 'happy' | 'sad' | 'wow' | 'smug' | 'angry' | 'sleep' | 'dead';
/** Eyes and a mouth, about 120 wide, around (0, 0). Put it on anything. */
export const Face: React.FC<{mood?: Mood; look?: number; blink?: boolean; k?: number; x?: number; y?: number; gap?: number}> = ({mood = 'happy', look = 0, blink, k = 1, x = 0, y = 0, gap = 34}) => (
	<g transform={`translate(${x} ${y}) scale(${k})`}>
		{[-gap, gap].map((e, i) => mood === 'dead' ? <path key={e} d={`M${e - 13},-22 l26,26 M${e + 13},-22 l-26,26`} {...s} strokeWidth={9} /> : blink || mood === 'sleep' ? <path key={e} d={`M${e - 16},-10 q16,12 32,0`} fill="none" {...s} strokeWidth={7} /> : <g key={e}><ellipse cx={e} cy={-10} rx={20} ry={mood === 'wow' ? 27 : mood === 'smug' ? 15 : 23} fill="#fff" {...s} /><circle cx={e + look * 9} cy={mood === 'sad' ? -4 : -8} r={mood === 'wow' ? 8 : 10} fill={INK} />{mood === 'angry' ? <path d={`M${e - 24},${i ? -34 : -48} L${e + 24},${i ? -48 : -34}`} {...s} strokeWidth={9} /> : mood === 'smug' ? <path d={`M${e - 24},-26 h48`} {...s} strokeWidth={9} /> : mood === 'sad' ? <path d={`M${e - 22},${i ? -44 : -34} L${e + 22},${i ? -34 : -44}`} {...s} strokeWidth={7} /> : null}</g>)}
		{mood === 'wow' ? <ellipse cy={42} rx={12} ry={16} fill={INK} /> : mood === 'happy' ? <path d="M-24,28 Q0,60 24,28 Z" fill={INK} {...s} /> : <path d={mood === 'smug' ? 'M-20,36 q24,18 40,-6' : mood === 'dead' ? 'M-24,40 l12,-10 l12,10 l12,-10 l12,10' : 'M-22,46 q22,-24 44,0'} fill="none" {...s} strokeWidth={8} />}
	</g>
);
/** Two arms and two legs of a cut-out character. Angles as in degrees from hanging down. */
export const Limbs: React.FC<{w: number; top: number; bottom: number; left?: number; right?: number; colour?: string; long?: number; walk?: number}> = ({w, top, bottom, left = 30, right = 30, colour = CREAM, long = 90, walk = 0}) => <g>{[[-1, left], [1, right]].map(([n, a]) => { const r = (a * Math.PI) / 180, x = n * (w / 2 + Math.sin(r) * long), y = top + Math.cos(r) * long; return <g key={n}><path d={`M${(n * w) / 2 - n * 8},${top} L${x},${y}`} {...s} strokeWidth={15} /><circle cx={x} cy={y} r={19} fill={colour} {...s} /></g>; })}{[-1, 1].map((n) => <path key={n} d={`M${n * w * 0.2},${bottom - 8} V${bottom + 50 - Math.max(0, n * Math.sin(walk)) * 20} h${n * 24}`} fill="none" {...s} strokeWidth={15} />)}</g>;

/** An old computer with a thick screen. Its middle is (0, 0), 460 × 440. The screen itself is 340 × 230, around (0, -50). */
export const OldComputer: React.FC<{children?: React.ReactNode; glow?: string}> = ({children, glow = '#1D2B36'}) => <g><path d="M-120,150 H120 L150,206 H-150 Z" fill="#C9BFA6" {...s} /><rect x={-220} y={-210} width={440} height={364} rx={34} fill="#E6DCC3" {...s} strokeWidth={6} /><rect x={-182} y={-176} width={364} height={256} rx={26} fill="#8C8470" {...s} /><rect x={-170} y={-165} width={340} height={234} rx={20} fill={glow} />{children}<circle cx={168} cy={118} r={11} fill={paper.green} {...s} strokeWidth={4} /><path d="M-170,118 h110" {...s} strokeWidth={7} opacity={0.5} /></g>;
/** A coin with a dollar sign, or anything else. */
export const Coin: React.FC<{r?: number; children?: string}> = ({r = 40, children = '$'}) => <g><circle r={r} fill={paper.mustard} {...s} /><circle r={r * 0.76} fill={paper.yellow} {...s} strokeWidth={3} /><T y={r * 0.4} size={r * 1.1} font="slab">{children}</T></g>;
/** Pieces of paper falling after a win. */
export const Confetti: React.FC<{at: number; n?: number}> = ({at, n = 30}) => { const {t} = useScene(), r = (k: number) => { const x = Math.sin(k * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }; return <>{Array.from({length: n}, (_, i) => { const u = t - at - r(i) * 0.5; return u <= 0 ? null : <div key={i} style={{position: 'absolute', left: 40 + r(i + 5) * 1000, top: -60 + u * (430 + r(i + 9) * 320), width: 24, height: 36, background: [paper.red, paper.yellow, paper.blue, paper.green, paper.purple, paper.orange][i % 6], transform: `rotate(${u * 300 + i * 40}deg) scaleX(${Math.cos(u * 8 + i)})`}} />; })}</>; };
const chance = (k: number) => { const v = Math.sin(k * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
/** A sky full of stars that blink a little. */
export const Stars: React.FC<{n?: number; seed?: number; bottom?: number; drift?: number}> = ({n = 70, seed = 1, bottom = 1920, drift = 0}) => { const {t} = useScene(); return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>{Array.from({length: n}, (_, i) => <circle key={i} cx={(((chance(i + seed) * 1080 - t * drift * (0.4 + chance(i + 7))) % 1080) + 1080) % 1080} cy={chance(i + seed + 50) * bottom} r={2 + chance(i + seed + 90) * 4} fill="#FFF3C9" opacity={0.45 + 0.5 * Math.abs(Math.sin(t * 1.3 + i))} />)}</svg>; };
/** Falling snow. */
export const Snow: React.FC<{n?: number}> = ({n = 46}) => { const {t} = useScene(); return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>{Array.from({length: n}, (_, i) => <circle key={i} cx={chance(i) * 1080 + Math.sin(t + i) * 24} cy={(chance(i + 40) * 1920 + t * (70 + chance(i + 80) * 90)) % 1920} r={5 + chance(i + 120) * 8} fill="#fff" opacity={0.85} />)}</svg>; };
/** The Earth, seen from space, `r` large. */
export const Globe: React.FC<{r?: number; face?: Mood; blink?: boolean}> = ({r = 100, face, blink}) => <g transform={`scale(${r / 100})`}><circle r={100} fill="#3F8FD0" {...s} /><path d="M-78,-40 Q-60,-90 -10,-92 Q0,-60 -30,-46 Q-24,-14 -56,-6 Q-90,0 -78,-40 Z M20,-70 Q70,-66 84,-24 Q60,0 34,-22 Q8,-40 20,-70 Z M-20,30 Q20,10 44,34 Q40,80 4,92 Q-28,70 -20,30 Z M70,24 q22,6 16,24 q-20,18 -30,2 Z" fill="#6DBB6A" stroke={INK} strokeWidth={3} strokeLinejoin="round" />{face ? <Face mood={face} blink={blink} k={0.95} y={4} /> : null}</g>;
