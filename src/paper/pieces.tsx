// The things a scene is built from, all cut out of paper. Positions are the middle of the piece, in pixels of a 1080 × 1920 picture.
import React from 'react';
import chars from '@iconify-json/fluent-emoji-flat/chars.json';
import icons from '@iconify-json/fluent-emoji-flat/icons.json';
import {go, rand, Sound, spring, steps, useScene} from '../time';
import {settle} from '../host/poses';

export const CREAM = '#FFFDF4', INK = '#2B2A33', RED = '#D7352C';
/** The colours of the channel. Use these, so that every video belongs together. */
export const paper = {red: '#D7352C', orange: '#E4572E', yellow: '#F9C846', mustard: '#F3A712', green: '#5B9E6F', teal: '#2F7F86', mint: '#7FB7A6', blue: '#2C69D1', navy: '#29335C', purple: '#7A5BA6', pink: '#F5D7C4', brown: '#C98F4E', cream: CREAM, ink: INK};
export const fonts = {slab: '"Alfa Slab One"', type: '"Special Elite"', loud: 'Bangers', round: '"Titan One"', hand: '"Caveat Brush"'};

/** Filters that give a drawing the cream edge of something cut out with scissors. */
export const Scissors: React.FC = () => (
	<svg width={0} height={0} style={{position: 'absolute'}}>
		<defs>{[4, 7, 11].map((r) => (
			<filter key={r} id={`cut${r}`} x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
				<feMorphology in="SourceAlpha" operator="dilate" radius={r} result="fat" /><feGaussianBlur in="fat" stdDeviation={r * 0.35} result="soft" />
				<feComponentTransfer in="soft" result="edge"><feFuncA type="linear" slope="7" intercept="-2.8" /></feComponentTransfer>
				<feFlood floodColor={CREAM} /><feComposite in2="edge" operator="in" result="border" /><feMerge><feMergeNode in="border" /><feMergeNode in="SourceGraphic" /></feMerge>
			</filter>
		))}</defs>
	</svg>
);
export const shadow = (height = 0) => `drop-shadow(0 ${9 + height * 30}px ${7 + height * 22}px rgba(70,38,12,${0.42 - height * 0.12}))`;

export type Way = 'lay' | 'pop' | 'left' | 'right' | 'top' | 'bottom' | 'none';
export type Where = {
	x: number; y: number; turn?: number; scale?: number;
	/** When it arrives, in seconds from the start of the scene, and how: laid down by hand, popping up, or sliding in from a side. */
	at?: number; from?: Way;
	/** When it goes away again. It drops off the page. */
	out?: number;
	/** The sound of it landing. `false` for silence. */
	sound?: string | false;
};
/** Puts a piece of paper on the page. */
export const Put: React.FC<Where & {children: React.ReactNode; flat?: boolean; style?: React.CSSProperties}> = ({x, y, turn = 0, scale = 1, at = 0, from = 'lay', out, sound = 'place', children, flat, style}) => {
	const {t} = useScene(), quiet = sound === false || from === 'none' ? null : <Sound name={sound} at={at} volume={0.5} />;
	if (t < at || (out !== undefined && t > out + 0.6)) return quiet;
	const still = from === 'none' || t > at + 0.75, p = still ? 1 : settle(t - at, 14, from === 'pop' ? 0.55 : 0.82), far = 1 - p, gone = out === undefined ? 0 : go(t, out, 0.55, 0, 1, (u) => u * u);
	const [dx, dy] = {left: [-1000, 60], right: [1000, 60], top: [40, -1500], bottom: [-40, 1500], lay: [0, -46], pop: [0, 0], none: [0, 0]}[from];
	const size = scale * (from === 'pop' ? Math.max(0.001, p) : from === 'lay' ? 1 + far * 0.32 : 1), spin = from === 'lay' ? far * -9 : from === 'pop' ? far * -16 : far * (dx || dy > 0 ? 7 : -5);
	return (
		<>
			{quiet}
			{/* Once a piece lies still it becomes a layer of its own, so its shadow is not drawn again for every frame. */}
			<div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) translate(${dx * far}px, ${dy * far + gone * 1900}px) rotate(${turn + spin + gone * 26}deg) scale(${size})`, opacity: from === 'lay' ? go(t, at, 0.09) : 1, willChange: still && !gone ? 'transform' : undefined, ...style}}><div style={{filter: flat ? undefined : shadow(still && !gone ? 0 : Math.min(1, Math.max(0, far) + gone))}}>{children}</div></div>
		</>
	);
};

const drawn = icons as {icons: Record<string, {body: string}>; aliases?: Record<string, {parent: string}>};
const named = (name: string) => {
	const code = [...name].map((c) => c.codePointAt(0)!.toString(16)), byChar = (chars as Record<string, string>)[code.join('-')] ?? (chars as Record<string, string>)[code.filter((c) => c !== 'fe0f').join('-')], id = byChar ?? name.toLowerCase().replaceAll(' ', '-');
	const icon = drawn.icons[id] ?? drawn.icons[drawn.aliases?.[id]?.parent ?? ''];
	if (!icon) throw new Error(`There is no picture called "${name}". Some that are close: ${Object.keys(drawn.icons).filter((k) => k.includes(id.split('-')[0])).slice(0, 12).join(', ') || 'none'}`);
	return icon.body;
};
/** A picture cut out of paper. `of` is an emoji such as "🔋", or its name such as "battery". There are more than three thousand. */
export const Cutout: React.FC<{of: string; size: number; edge?: 4 | 7 | 11; flip?: boolean}> = ({of, size, edge = 7, flip}) => <svg width={size} height={size} viewBox="0 0 32 32" style={{display: 'block', overflow: 'visible', filter: `url(#cut${edge})`, transform: flip ? 'scaleX(-1)' : undefined}} dangerouslySetInnerHTML={{__html: named(of)}} />;
/** Your own drawing, cut out with scissors. */
export const Drawing: React.FC<{width: number; height: number; box?: string; edge?: 4 | 7 | 11; children: React.ReactNode}> = ({width, height, box, edge = 7, children}) => <svg width={width} height={height} viewBox={box ?? `0 0 ${width} ${height}`} style={{display: 'block', overflow: 'visible', filter: `url(#cut${edge})`}}>{children}</svg>;

/** A torn outline for a box, as a clip-path. */
export const tornBox = (seed: number, rough = 3, sides = 'trbl') => {
	const p: string[] = [], j = (n: number) => rand(seed + n) * rough, along = (n: number, f: (u: number, k: number) => string) => { for (let i = 0; i <= n; i++) p.push(f((i / n) * 100, i)); };
	along(16, (u, k) => `${u}% ${sides.includes('t') ? j(k) : 0}%`); along(10, (u, k) => `${100 - (sides.includes('r') ? j(k + 20) * 0.35 : 0)}% ${u}%`); along(16, (u, k) => `${100 - u}% ${100 - (sides.includes('b') ? j(k + 40) : 0)}%`); along(10, (u, k) => `${sides.includes('l') ? j(k + 60) * 0.35 : 0}% ${100 - u}%`);
	return `polygon(${p.join(',')})`;
};
export const Pin: React.FC<{x?: number; y?: number; colour?: string}> = ({x = 0, y = 0, colour = '#E8433A'}) => <svg width={44} height={48} viewBox="-22 -24 44 48" style={{position: 'absolute', left: x - 22, top: y - 24, overflow: 'visible'}}><ellipse cx={5} cy={11} rx={14} ry={8} fill="rgba(50,26,6,.35)" /><circle r={15} fill="#8E1712" opacity={0.9} /><circle r={12} cx={-2} cy={-3} fill={colour} /><circle r={3.6} cx={-6} cy={-8} fill="#fff" opacity={0.85} /></svg>;
export const Tape: React.FC<{x: number; y: number; turn?: number; width?: number}> = ({x, y, turn = -4, width = 130}) => <div style={{position: 'absolute', left: x - width / 2, top: y - 20, width, height: 40, background: 'rgba(243,214,140,.72)', transform: `rotate(${turn}deg)`, clipPath: 'polygon(0 0,3% 25%,0 50%,3% 75%,0 100%,100% 100%,97% 75%,100% 50%,97% 25%,100% 0)'}} />;

/** An instant photo. What is inside is the picture, drawn in a box of `width` × `height`. */
export const Photo: React.FC<Where & {width: number; height: number; caption?: string; pin?: boolean; tape?: boolean; children: React.ReactNode; colour?: string}> = ({width, height, caption, pin, tape, children, colour = '#7FB7A6', ...where}) => (
	<Put sound={pin ? 'pin' : 'place'} {...where}>
		<div style={{position: 'relative', padding: `22px 22px ${caption ? 14 : 22}px`, background: CREAM}}>
			<div style={{position: 'relative', width, height, overflow: 'hidden', background: colour, boxShadow: 'inset 0 0 18px rgba(40,20,5,.28)'}}>{children}</div>
			{caption ? <div style={{width, textAlign: 'center', fontFamily: fonts.hand, fontSize: Math.min(66, (width / caption.length) * 2.1), lineHeight: 1.25, color: INK, paddingTop: 6, whiteSpace: 'nowrap'}}>{caption}</div> : null}
			{pin ? <Pin x={(width + 44) / 2} y={14} /> : null}{tape ? <Tape x={(width + 44) / 2} y={2} /> : null}
		</div>
	</Put>
);
/** A sticky note with handwriting. */
export const Note: React.FC<Where & {children: React.ReactNode; width?: number; colour?: string; size?: number; pin?: boolean}> = ({children, width = 300, colour = '#FFE169', size = 74, pin, ...where}) => (
	<Put sound={pin ? 'pin' : 'place'} {...where}><div style={{position: 'relative', width, minHeight: width * 0.86, boxSizing: 'border-box', padding: '34px 22px 24px', background: `linear-gradient(170deg, ${colour} 70%, rgba(120,70,0,.14)), ${colour}`, fontFamily: fonts.hand, fontSize: size, lineHeight: 1, color: INK, textAlign: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>{children}{pin ? <Pin x={width / 2} y={16} /> : null}</div></Put>
);
/** A piece of newspaper: a headline, and grey lines where the story would be. */
export const Clipping: React.FC<Where & {headline: string; sub?: string; width?: number; seed?: number; pin?: boolean; lines?: number}> = ({headline, sub, width = 460, seed = 3, pin, lines = 4, ...where}) => (
	<Put sound={pin ? 'pin' : 'place'} {...where}>
		<div style={{position: 'relative'}}>
			<div style={{width, boxSizing: 'border-box', padding: '34px 34px 38px', background: '#EDE6D6', clipPath: tornBox(seed, 4), color: INK, textAlign: 'center'}}>
				<div style={{fontFamily: fonts.slab, fontSize: Math.min(96, ((width - 68) / headline.length) * 1.5), lineHeight: 1.05, whiteSpace: 'nowrap'}}>{headline}</div>{sub ? <div style={{fontFamily: fonts.type, fontSize: 34, lineHeight: 1.15, marginTop: 10}}>{sub}</div> : null}
				<div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px 26px', marginTop: 20}}>{Array.from({length: lines * 2}, (_, i) => <div key={i} style={{height: 7, width: `${100 - rand(i + seed) * 26}%`, background: '#A79F8C'}} />)}</div>
			</div>
			{pin ? <Pin x={width / 2} y={14} /> : null}
		</div>
	</Put>
);
/** A few typed words on a torn strip. */
export const Label: React.FC<Where & {children: React.ReactNode; size?: number; colour?: string; ink?: string; seed?: number}> = ({children, size = 54, colour = CREAM, ink = INK, seed = 5, ...where}) => <Put {...where}><div style={{padding: `${size * 0.42}px ${size * 0.7}px ${size * 0.26}px`, background: colour, color: ink, clipPath: tornBox(seed, 6), fontFamily: fonts.type, fontSize: size, lineHeight: 1.1, whiteSpace: 'nowrap', textAlign: 'center'}}>{children}</div></Put>;
/** A rubber stamp. */
export const Stamp: React.FC<Where & {children: string; size?: number; colour?: string}> = ({children, size = 96, colour = '#C81E1E', at = 0, ...where}) => {
	const {t} = useScene();
	return <><Sound name="stamp" at={at} volume={0.8} />{t < at ? null : <div style={{position: 'absolute', left: where.x, top: where.y, transform: `translate(-50%, -50%) rotate(${where.turn ?? -9}deg) scale(${go(t, at, 0.12, 2.1, 1)})`, padding: `${size * 0.1}px ${size * 0.26}px ${size * 0.02}px`, border: `${size * 0.09}px solid ${colour}`, borderRadius: size * 0.12, color: colour, fontFamily: fonts.slab, fontSize: size, lineHeight: 1.12, whiteSpace: 'nowrap', opacity: 0.88, mixBlendMode: 'multiply', WebkitMaskImage: 'radial-gradient(circle at 30% 40%, #000 55%, rgba(0,0,0,.72)), radial-gradient(circle at 78% 70%, rgba(0,0,0,.6), #000 40%)'}}>{children}</div>}</>;
};

const magazine = [['#E4572E', '#FFF8E7'], ['#FFF8E7', INK], ['#F3A712', INK], ['#29335C', '#FFF8E7'], ['#5B9E6F', '#FFF8E7'], ['#F5D7C4', '#A3322B']];
/** Big words in letters cut out of magazines. This is how a video says its loudest words. Keep them short. */
export const Ransom: React.FC<{children: string; x: number; y: number; size?: number; width?: number; at?: number; out?: number; turn?: number; seed?: number; loud?: boolean; pace?: number; still?: boolean}> = ({children, x, y, size = 150, width = 940, at = 0, out, turn = 0, seed = 1, loud, pace = 0.045, still}) => {
	const {t} = useScene(), words = children.split(' '), slow = still ? 0 : steps(t, 5), fit = Math.min(size, width / (children.replaceAll(' ', '').length * (loud ? 0.96 : 0.83) + words.length * 0.26));
	let n = 0;
	const gone = out === undefined ? 0 : go(t, out, 0.4, 0, 1, (u) => u * u);
	return (
		<>
			{words.map((_, i) => <Sound key={i} name="letters" at={at + words.slice(0, i).join(' ').length * pace} volume={0.42} />)}
			{gone >= 1 ? null : <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) translateY(${-gone * 900}px) rotate(${turn}deg)`, whiteSpace: 'nowrap', lineHeight: 1}}>
				{words.map((word, i) => <span key={i} style={{display: 'inline-block', margin: `0 ${fit * 0.13}px`, whiteSpace: 'nowrap'}}>{[...word].map((letter, j) => {
					const k = seed + n++, since = t - at - (n - 1 + i) * pace, [sheet, ink] = loud ? [RED, '#FFF8E7'] : magazine[(k * 5 + 1) % 6], font = loud ? fonts.slab : [fonts.slab, fonts.type, fonts.loud, fonts.round][(k * 3) % 4];
					return <span key={j} style={{display: 'inline-block', visibility: since >= 0 ? 'visible' : 'hidden', minWidth: fit * 0.58, padding: `${fit * 0.16}px ${fit * 0.075}px ${fit * 0.04}px`, margin: `0 ${fit * 0.012}px`, background: sheet, color: ink, fontFamily: font, fontSize: fit, lineHeight: 0.95, textAlign: 'center', boxShadow: '0 8px 9px rgba(70,38,12,.42)', transform: `scale(${1 + Math.max(0, 0.5 - since * 4)}) rotate(${(rand(k) - 0.5) * 12 + (rand(k + slow) - 0.5) * 1.2}deg) translateY(${(rand(k + 20) - 0.5) * fit * 0.11}px)`}}>{letter}</span>;
				})}</span>)}
			</div>}
		</>
	);
};
/** One word or number, cut out in one colour. For numbers that count, use Count. */
export const Word: React.FC<Where & {children: React.ReactNode; size?: number; colour?: string; font?: string}> = ({children, size = 200, colour = RED, font = fonts.round, ...where}) => <Put from="pop" sound="pop" {...where}><div style={{fontFamily: font, fontSize: size, lineHeight: 1, color: colour, whiteSpace: 'nowrap', filter: 'url(#cut11)'}}>{children}</div></Put>;
/** A number that runs up (or down) to its value. */
export const Count: React.FC<Where & {to: number; start?: number; seconds?: number; before?: string; after?: string; size?: number; colour?: string}> = ({to, start = 0, seconds = 0.9, before = '', after = '', at = 0, ...rest}) => { const {t} = useScene(), v = go(t, at + 0.1, seconds, start, to), digits = Number.isInteger(to) ? 0 : 1; return <><Sound name="tick" at={at + 0.1} volume={0.5} /><Word at={at} {...rest}>{before}{v.toLocaleString('en-US', {maximumFractionDigits: digits, minimumFractionDigits: digits})}{after}</Word></>; };

/** Red marker, drawn by hand: around, under, or towards something. `x` and `y` are its middle. */
export const Marker: React.FC<{kind: 'circle' | 'underline' | 'arrow' | 'cross' | 'check'; x: number; y: number; width: number; height?: number; at?: number; colour?: string; thick?: number; turn?: number; flip?: boolean}> = ({kind, x, y, width, height = width * 0.6, at = 0, colour = RED, thick = 13, turn = 0, flip}) => {
	const {t} = useScene(), w = width / 2, h = height / 2;
	const strokes = {circle: [`M${w * 0.7},${-h * 0.72} C${w * 0.2},${-h * 1.2} ${-w * 1.05},${-h * 1.05} ${-w},${h * 0.05} C${-w * 0.96},${h * 1.12} ${w * 0.95},${h * 1.18} ${w},${h * 0.02} C${w * 1.02},${-h * 0.8} ${w * 0.2},${-h * 1.12} ${-w * 0.35},${-h * 0.95}`], underline: [`M${-w},2 Q0,-10 ${w},-2`, `M${w * 0.92},${thick * 1.5} Q0,${thick * 0.9} ${-w * 0.7},${thick * 1.8}`], arrow: [`M${-w},${h * 0.5} Q${-w * 0.1},${-h} ${w * 0.94},${-h * 0.06}`, `M${w * 0.56},${-h * 0.62} L${w},0 L${w * 0.46},${h * 0.42}`], cross: [`M${-w},${-h} L${w},${h}`, `M${w},${-h * 0.94} L${-w},${h * 0.94}`], check: [`M${-w},${h * 0.05} L${-w * 0.3},${h * 0.85} L${w},${-h}`]}[kind];
	return <><Sound name="marker" at={at} volume={0.5} />{t < at ? null : <svg width={1} height={1} style={{position: 'absolute', left: x, top: y, overflow: 'visible', transform: `rotate(${turn}deg) scaleX(${flip ? -1 : 1})`}}>{strokes.map((d, i) => <path key={i} d={d} fill="none" stroke={colour} strokeWidth={thick} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1.2" strokeDashoffset={1 - go(t, at + i * 0.2, kind === 'circle' ? 0.42 : 0.24)} opacity={t > at + i * 0.2 ? 0.94 : 0} />)}</svg>}</>;
};
/** Red string, from pin to pin. */
export const Thread: React.FC<{points: [number, number][]; at?: number; pace?: number; colour?: string}> = ({points, at = 0, pace = 0.24, colour = '#C81E1E'}) => { const {t} = useScene(); return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, filter: 'drop-shadow(0 5px 4px rgba(50,26,6,.45))', willChange: 'transform'}}>{points.slice(1).map((b, i) => { const a = points[i], sag = 14 + Math.hypot(b[0] - a[0], b[1] - a[1]) * 0.05; return t < at + i * pace ? null : <path key={i} d={`M${a} Q${(a[0] + b[0]) / 2},${(a[1] + b[1]) / 2 + sag} ${b}`} fill="none" stroke={colour} strokeWidth={6} pathLength={1} strokeDasharray="1 1.2" strokeDashoffset={1 - go(t, at + i * pace, 0.3)} />; })}{points.map((p, i) => (t < at + (i - 1) * pace + 0.1 ? null : <g key={i} transform={`translate(${p})`}><circle r={15} fill="#8E1712" /><circle r={12} cx={-2} cy={-3} fill="#E8433A" /><circle r={3.6} cx={-6} cy={-8} fill="#fff" opacity={0.85} /></g>))}</svg>; };

/** Paper strips that grow, to compare amounts. The longest is as long as `width`. */
export const Bars: React.FC<{x: number; y: number; width?: number; at?: number; pace?: number; items: {label: string; value: number; show?: string; colour?: string; of?: string}[]}> = ({x, y, width = 640, at = 0, pace = 0.35, items}) => {
	const {t} = useScene(), most = Math.max(...items.map((i) => i.value)), colours = [paper.red, paper.mustard, paper.teal, paper.purple, paper.green];
	return <>{items.map((item, i) => { const start = at + i * pace, top = y + i * 176, p = spring(t, start, 9, 0.85); return <React.Fragment key={i}><Sound name="slide" at={start} volume={0.5} />{t < start ? null : <div style={{position: 'absolute', left: x, top, filter: shadow()}}><div style={{fontFamily: fonts.type, fontSize: 46, color: INK, lineHeight: 1, marginBottom: 12, display: 'flex', gap: 14, alignItems: 'center'}}>{item.of ? <Cutout of={item.of} size={54} edge={4} /> : null}{item.label}</div><div style={{width: Math.max(70, (item.value / most) * width * p), height: 86, background: item.colour ?? colours[i % 5], clipPath: tornBox(i + 11, 5, 'r'), boxShadow: `inset 0 0 0 7px ${CREAM}`, color: '#FFF8E7', fontFamily: fonts.slab, fontSize: 50, lineHeight: '92px', textAlign: 'right', paddingRight: 30, boxSizing: 'border-box', whiteSpace: 'nowrap', overflow: 'hidden'}}>{item.show ?? item.value}</div></div>}</React.Fragment>; })}</>;
};
/** Numbered steps, one under the other. `at` gives the moment for each. */
export const Steps: React.FC<{x: number; y: number; width?: number; items: string[]; at: number[]; gap?: number; size?: number; ticks?: boolean}> = ({x, y, width = 760, items, at, gap = 172, size = 58, ticks}) => <>{items.map((text, i) => <Put key={i} x={x} y={y + i * gap} at={at[i]} from={i % 2 ? 'right' : 'left'} turn={(rand(i + 3) - 0.5) * 3} sound="slide"><div style={{display: 'flex', alignItems: 'center', width}}><div style={{flex: 'none', width: 116, height: 116, borderRadius: 60, background: [paper.red, paper.mustard, paper.teal, paper.purple][i % 4], boxShadow: `inset 0 0 0 8px ${CREAM}`, color: '#FFF8E7', fontFamily: fonts.round, fontSize: 66, lineHeight: '118px', textAlign: 'center', zIndex: 1}}>{ticks ? '✓' : i + 1}</div><div style={{flex: 1, marginLeft: -34, padding: '24px 30px 14px 62px', background: CREAM, clipPath: tornBox(i + 40, 5, 'tbr'), fontFamily: fonts.type, fontSize: Math.min(size, ((width - 190) / text.length) * 1.78), lineHeight: 1.15, color: INK, whiteSpace: 'nowrap'}}>{text}</div></div></Put>)}</>;
/** A speech bubble cut out of paper. `tail` says where its point goes. */
export const Bubble: React.FC<Where & {children: React.ReactNode; width?: number; size?: number; tail?: 'left' | 'right'; colour?: string}> = ({children, width = 460, size = 64, tail = 'left', colour = CREAM, ...where}) => <Put from="pop" sound="pop" {...where}><div style={{position: 'relative', width, boxSizing: 'border-box', padding: '34px 34px 24px', background: colour, borderRadius: 46, fontFamily: fonts.hand, fontSize: size, lineHeight: 1.05, color: INK, textAlign: 'center'}}>{children}<svg width={90} height={70} style={{position: 'absolute', bottom: -54, [tail]: 60, transform: tail === 'right' ? 'scaleX(-1)' : undefined}}><path d="M10,0 L74,0 Q40,20 6,66 Q22,30 10,0 Z" fill={colour} /></svg></div></Put>;
