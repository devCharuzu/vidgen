import React from 'react';
import {CREAM, Cutout, INK, Label, paper, Put, Ransom, Word} from '../../src/paper/pieces';
import {go, inOut, rand, Sound, spring, steps, useScene} from '../../src/time';
import {blinking, Coin, Confetti, Face, Fig, Page, Proof, s, T, type Mood} from '../tech-facts/art';

/** A stack of brown disks on a pole, `n` of them, 2 × `r` wide. */
const Stack: React.FC<{n: number; r?: number; gap?: number; t: number; arm?: boolean}> = ({n, r = 120, gap = 22, t, arm}) => { const h = (n - 1) * gap, a = Math.round(n / 2 + Math.sin(t * 1.4) * n * 0.36), ax = r * (0.55 + 0.3 * Math.sin(t * 5)); return <g><path d={`M0,${-h / 2 - 34} V${h / 2 + 34}`} {...s} strokeWidth={22} />{Array.from({length: n}, (_, i) => <g key={i} transform={`translate(0 ${h / 2 - i * gap})`}><ellipse rx={r} ry={r * 0.17} fill={i % 2 ? '#A9612F' : '#C07A3E'} {...s} strokeWidth={gap < 14 ? 2.5 : 4} /><path d={`M${r * 0.3 * Math.cos(t * 9 + i)},${r * 0.05 * Math.sin(t * 9 + i)} L${r * 0.86 * Math.cos(t * 9 + i)},${r * 0.14 * Math.sin(t * 9 + i)}`} stroke="#F0B98A" strokeWidth={gap < 14 ? 3 : 5} strokeLinecap="round" /></g>)}{arm ? <path d={`M${r * 1.36},${h / 2 - a * gap - 4} H${ax}`} {...s} strokeWidth={14} stroke={INK} /> : null}{arm ? <rect x={r * 1.3} y={-h / 2 - 30} width={26} height={h + 60} rx={8} fill="#8C93A8" {...s} /> : null}</g>; };
/** The first hard drive: a cabinet with a window, a face and short legs, about 460 × 560. */
const Drive: React.FC<{mood?: Mood; look?: number; blink?: boolean; t?: number}> = ({mood = 'happy', look, blink, t = 0}) => <g><path d="M-170,250 v30 M170,250 v30" {...s} strokeWidth={30} /><rect x={-220} y={-260} width={440} height={520} rx={22} fill="#A9B2C4" {...s} strokeWidth={8} /><rect x={-220} y={-260} width={440} height={56} rx={18} fill="#59607A" {...s} strokeWidth={8} /><rect x={-184} y={-180} width={250} height={410} rx={14} fill="#1D2036" {...s} strokeWidth={6} /><g transform="translate(-59 -56)"><Stack n={8} r={98} gap={24} t={t} /></g><rect x={-164} y={66} width={210} height={146} rx={50} fill="#D9DCE6" {...s} /><Face mood={mood} look={look} blink={blink} x={-59} y={136} k={1.15} />{[0, 1, 2].map((i) => <circle key={i} cx={106 + i * 38} cy={-150} r={13} fill={[paper.red, paper.yellow, paper.green][(i + steps(t, 3)) % 3]} {...s} strokeWidth={4} />)}{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M96,${-90 + i * 30} H192`} {...s} strokeWidth={8} />)}<circle cx={144} cy={150} r={34} fill={CREAM} {...s} /><path d="M144,150 l16,-20" {...s} strokeWidth={7} /></g>;
const Fridge: React.FC = () => <g><rect x={-105} y={-230} width={210} height={470} rx={34} fill="#BFE3D2" {...s} strokeWidth={8} /><path d="M-105,-90 H105" {...s} strokeWidth={7} /><path d="M-70,-190 V-120 M-70,-50 V60" {...s} strokeWidth={14} /><path d="M-70,240 v24 M70,240 v24" {...s} strokeWidth={18} /></g>;
const Stick: React.FC<{mood?: Mood; blink?: boolean}> = ({mood = 'smug', blink}) => <g><rect x={-38} y={-150} width={76} height={70} rx={6} fill="#D9DCE6" {...s} strokeWidth={6} /><rect x={-20} y={-130} width={14} height={18} fill={INK} /><rect x={8} y={-130} width={14} height={18} fill={INK} /><rect x={-70} y={-84} width={140} height={220} rx={26} fill={paper.red} {...s} strokeWidth={7} /><Face mood={mood} blink={blink} y={10} k={0.95} gap={28} /><T y={104} size={42} font="slab" fill="#FFF8E7">1 TB</T></g>;

const Ton: React.FC = () => {
	const {t, said} = useScene(), n = said('ton'), f = said('four'), shake = t > 0.28 ? Math.sin(t * 60) * 12 * Math.max(0, 1 - (t - 0.28) * 2.2) : 0, y = 900 - (1 - go(t, -0.1, 0.38, 0, 1, (u) => u * u)) * 320;
	return (
		<>
			<div style={{position: 'absolute', inset: 0, transform: `translateY(${shake}px)`}}><Page><path d="M-20,1310 H1100 V1940 H-20 Z" fill="#C98F4E" {...s} strokeWidth={7} />{t > 0.28 ? <path d="M540,1330 l-110,60 l-90,-30 l-150,80 M540,1330 l90,70 l120,-20 l130,70 M560,1340 l-20,110" fill="none" {...s} strokeWidth={9} /> : null}</Page>
				<Fig x={540} y={y} w={480} h={600} k={1.42} at={-1} from="none"><Drive t={t} mood={t > f ? 'sad' : 'smug'} blink={blinking(t)} /></Fig></div><Sound name="thud" at={0.28} />
			<Ransom x={540} y={340} size={200} width={920} at={-1} seed={2}>OVER 1 TON</Ransom><Sound name="stamp" at={n} volume={0.6} />
			<Word x={540} y={1370} at={f - 0.15} size={140} colour={paper.red}>under 4 MB</Word>
		</>
	);
};

const FridgeScene: React.FC = () => {
	const {t, said} = useScene(), i = said('IBM'), f = said('fridges');
	return (
		<>
			<Ransom x={540} y={260} size={200} width={700} at={0.15} seed={7}>1956</Ransom>
			<Fig x={650} y={680} w={480} h={600} k={0.98} at={Math.max(0.2, i - 0.9)} from="right"><Drive t={t} mood="happy" blink={blinking(t)} /></Fig>
			{[0, 1].map((k) => <Fig key={k} x={540 + k * 220} y={1190} w={240} h={530} k={0.68} at={f - 0.35 + k * 0.2} from="bottom" sound="thud"><Fridge /></Fig>)}<Word x={890} y={1190} at={f + 0.2} size={110} colour={paper.red}>= 1</Word>
		</>
	);
};

const Disks: React.FC = () => {
	const {t, said} = useScene(), fi = said('fifty'), c = said('centimetres'), n = Math.max(1, Math.round(go(t, fi - 0.35, 0.9, 1, 50, inOut)));
	return (
		<>
			<Word x={540} y={310} at={fi - 0.35} size={230} colour={paper.yellow}>{n} disks</Word><Sound name="tick" at={fi - 0.3} /><Sound name="whoosh" at={fi} volume={0.6} />
			<Fig x={500} y={840} w={900} h={860} k={1.02} at={0.05} from="bottom"><Stack n={n} r={290} gap={13.5} t={t} arm /></Fig>
			<Page>{t > c - 0.6 ? <path d={`M${500 - 296 * go(t, c - 0.6, 0.5)},1310 H${500 + 296 * go(t, c - 0.6, 0.5)}`} stroke={CREAM} strokeWidth={14} strokeLinecap="round" /> : null}</Page><Label x={500} y={1370} at={c - 0.3} size={62} turn={-2}>60 cm wide</Label>
		</>
	);
};

const Rent: React.FC = () => {
	const {t, said} = useScene(), r = said('rented'), d = said('dollars'), m = said('month');
	return (
		<>
			<Word x={540} y={310} at={said('fifty') - 0.3} size={260} colour={paper.yellow}>$750</Word><Label x={540} y={480} at={m - 0.1} size={62} turn={-2}>every month</Label>
			<Fig x={540} y={920} w={480} h={600} k={1.12} at={0.05} from="right"><Drive t={t} mood={t > d ? 'wow' : 'smug'} blink={blinking(t)} /></Fig><Fig x={820} y={680} w={320} h={180} at={r - 0.1} from="top" turn={10}><path d="M-140,-60 H90 L145,0 L90,60 H-140 Z" fill={CREAM} {...s} strokeWidth={7} /><circle cx={104} r={12} fill={INK} /><T x={-26} y={20} size={43} font="slab" fill={paper.red}>FOR RENT</T></Fig>
			{Array.from({length: 12}, (_, i) => { const at = d - 0.5 + i * 0.13, p = go(t, at, 0.6, 0, 1, (u) => u), x0 = i % 2 ? 1160 : -80; return p <= 0 || p >= 1 ? null : <Fig key={i} x={x0 + (540 - x0) * p} y={1250 - Math.sin(p * 3.14) * 380 - p * 120} w={110} h={110} k={1.1} from="none"><Coin /></Fig>; })}<Sound name="ding" at={d - 0.2} volume={0.6} /><Sound name="ding" at={d + 0.4} volume={0.5} />
			{[180, 900].map((x, i) => <Put key={x} x={x} y={1240} at={0.2 + i * 0.1} from="bottom"><Cutout of={i ? 'woman-office-worker' : 'man-office-worker'} size={250} /></Put>)}
		</>
	);
};

const Cards: React.FC = () => {
	const {t, said} = useScene(), c = said('cards'), r = said('replace'), end = c + 0.5;
	return (
		<>
			<Word x={610} y={290} at={said('sixty') - 0.2} size={190} colour={paper.red}>62,500</Word><Label x={620} y={430} at={c - 0.1} size={54} turn={-2} colour={paper.yellow}>punch cards</Label>
			{Array.from({length: 34}, (_, i) => { const go1 = r - 0.1 + (i / 34) * (end - r), p = go(t, go1, 0.5, 0, 1, inOut), x = 420 + rand(i) * 520, y = 1360 - i * 11 - rand(i + 5) * 24; return t < 0.1 + i * 0.012 || p >= 1 ? null : <div key={i} style={{position: 'absolute', left: x + (650 - x) * p, top: y + (760 - y) * p, transform: `translate(-50%,-50%) rotate(${(rand(i + 3) - 0.5) * 40 + p * 300}deg) scale(${1 - p * 0.6})`, zIndex: p > 0 ? 3 : 1, filter: 'drop-shadow(0 5px 4px rgba(50,26,6,.4))'}}><svg width={230} height={104} viewBox="0 0 230 104"><path d="M22,3 H227 V101 H3 V22 Z" fill={i % 3 ? '#F1E0BC' : '#E9C88B'} {...s} strokeWidth={4} />{Array.from({length: 18}, (_, k) => <rect key={k} x={24 + (k % 9) * 22} y={26 + Math.floor(k / 9) * 34 + (rand(k + i) > 0.5 ? 12 : 0)} width={8} height={16} fill={INK} />)}</svg></div>; })}
			<Fig x={650} y={770} w={480} h={600} k={0.95} at={0.1} from="top" sound="thud"><Drive t={t} mood={t > r ? 'wow' : 'happy'} blink={blinking(t)} /></Fig><Sound name="whoosh" at={r} />{t > end ? <Label x={630} y={1290} at={end} size={48} turn={-2}>all of them, in here</Label> : null}
		</>
	);
};

const Today: React.FC = () => {
	const {t, said} = useScene(), te = said('terabyte'), po = said('pocket'), th = said('thousand'), many = t > th - 0.6, pop = Math.max(0, spring(t, te - 0.3, 10, 0.5));
	return (
		<>
			{!many ? <><Ransom x={540} y={300} size={200} width={800} at={0.05} seed={3} pace={0.03}>TODAY</Ransom><Fig x={540} y={760} w={200} h={320} k={0.4 + pop * 1.5} at={te - 0.5} from="bottom" turn={Math.sin(t * 3) * 5}><Stick blink={blinking(t)} /></Fig><Put x={540} y={1270} at={po - 0.5} from="bottom"><Cutout of="jeans" size={420} edge={11} /></Put></> : <>
				{Array.from({length: 48}, (_, i) => { const row = Math.floor(i / 8); return <Fig key={i} x={92 + (i % 8) * 128} y={560 + row * 156} w={480} h={600} k={0.235} edge={4} at={th - 1 + i * 0.012} from="pop" sound={i % 12 ? false : 'pop'}><Drive mood={(['happy', 'wow', 'smug', 'happy', 'sad'] as Mood[])[i % 5]} /></Fig>; })}
				<Word x={540} y={310} at={th - 0.4} size={180} colour={paper.yellow}>250,000+</Word><Fig x={540} y={950} w={200} h={320} k={1.45} at={th} from="top" sound="thud"><Stick blink={blinking(t)} /></Fig>{t > th ? <Confetti at={th} n={16} /> : null}</>}
		</>
	);
};

const End: React.FC = () => {
	const {t, said} = useScene(), y = said('your');
	return (
		<>
			<Ransom x={420} y={300} size={180} width={640} at={0.15} seed={5}>STORAGE FULL</Ransom>
			<Fig x={660} y={750} w={480} h={600} k={1.08} at={0.1} from="right" turn={Math.sin(t * 3) * 2}><Drive t={t} look={-1} blink={blinking(t)} /></Fig><Label x={640} y={1200} at={y + 0.2} size={62} turn={-2} colour={paper.red} ink="#FFF8E7">confess below</Label><Proof at={y + 0.4} y={1370}>Computer History Museum</Proof>
		</>
	);
};
export default {Ton, Fridge: FridgeScene, Disks, Rent, Cards, Today, End};
export const Cover: React.FC = () => <><Fig x={470} y={1180} w={480} h={600} k={1.12} from="none"><Drive t={0.2} mood="wow" look={1} /></Fig><Fig x={880} y={1330} w={200} h={320} k={0.85} from="none" turn={8}><Stick /></Fig></>;
