import React from 'react';
import {CREAM, Cutout, INK, Label, paper, Put, Ransom, Word} from '../../src/paper/pieces';
import {go, Sound, steps, useScene} from '../../src/time';
import {blinking, Face, Fig, Page, Proof, s, T, type Mood} from '../tech-facts/art';

/** The brick phone of 1973, with arms that can flex, about 420 × 640. */
const Brick: React.FC<{mood?: Mood; look?: number; blink?: boolean; flex?: number; shades?: boolean; ring?: number}> = ({mood = 'smug', look, blink, flex, shades, ring}) => <g>{flex === undefined ? null : [-1, 1].map((n) => <g key={n} transform={`scale(${n} 1)`}><path d={`M100,20 Q190,40 220,-10 Q236,${-60 - flex * 20} 180,${-100 - flex * 16}`} fill="none" {...s} strokeWidth={44} /><path d={`M100,20 Q190,40 220,-10 Q236,${-60 - flex * 20} 180,${-100 - flex * 16}`} fill="none" stroke="#E9DFC6" strokeWidth={30} strokeLinecap="round" /><ellipse cx={176} cy={4} rx={36} ry={24 + flex * 12} fill="#E9DFC6" {...s} strokeWidth={5} /><circle cx={176} cy={-106 - flex * 16} r={28} fill="#E9DFC6" {...s} /></g>)}<rect x={40} y={-330} width={36} height={160} rx={16} fill={INK} {...s} /><path d="M-110,-160 Q-110,-190 -80,-190 H84 Q112,-190 112,-160 V220 Q112,250 82,250 H-80 Q-110,250 -110,220 Z" fill="#E9DFC6" {...s} strokeWidth={8} /><path d="M78,-186 V246" {...s} strokeWidth={4} opacity={0.3} /><rect x={-70} y={-174} width={130} height={16} rx={8} fill={INK} /><Face mood={mood} look={look} blink={blink} x={-6} y={-88} k={1.15} />{shades ? <path d="M-68,-116 H56 M-66,-118 h50 v20 q-26,24 -50,0 Z M4,-118 h50 v20 q-24,24 -50,0 Z" fill={INK} {...s} /> : null}{Array.from({length: 12}, (_, i) => <rect key={i} x={-82 + (i % 3) * 54} y={8 + Math.floor(i / 3) * 52} width={44} height={38} rx={9} fill={ring !== undefined && Math.floor(ring) % 12 === i ? paper.yellow : '#59607A'} {...s} strokeWidth={4} />)}<path d="M-110,60 V250" stroke="#C4B78F" strokeWidth={6} /></g>;
/** The rival: an office phone with a dial, about 460 × 400. */
const Desk: React.FC<{mood?: Mood; look?: number; blink?: boolean; up?: number}> = ({mood = 'happy', look, blink, up = 0}) => <g><path d="M-130,-60 H130 L200,150 Q200,180 170,180 H-170 Q-200,180 -200,150 Z" fill="#3E7F6B" {...s} strokeWidth={8} /><path d="M-70,-60 V-100 M70,-60 V-100" {...s} strokeWidth={26} /><circle cy={62} r={100} fill={CREAM} {...s} strokeWidth={6} />{Array.from({length: 10}, (_, i) => { const a = -2.2 + i * 0.5; return <circle key={i} cx={Math.cos(a) * 82} cy={62 + Math.sin(a) * 82} r={10} fill={INK} />; })}<Face mood={mood} look={look} blink={blink} y={64} k={0.95} gap={30} /><g transform={`translate(0 ${-up * 60}) rotate(${-up * 10})`}><path d="M-210,-96 Q-216,-176 -130,-172 H130 Q216,-176 210,-96 L130,-90 Q120,-124 90,-124 H-90 Q-120,-124 -130,-90 Z" fill="#2F6252" {...s} strokeWidth={8} /></g></g>;
const Waves: React.FC<{x: number; y: number; dir?: number; colour?: string}> = ({x, y, dir = 1, colour = CREAM}) => { const {t} = useScene(); return <Page>{[0, 1, 2].map((i) => <path key={i} d={`M${x + dir * i * 46},${y - 40 - i * 18} q${dir * 34},${40 + i * 18} 0,${80 + i * 36}`} fill="none" stroke={colour} strokeWidth={16} strokeLinecap="round" opacity={(steps(t, 6) + 3 - i) % 3 ? 0.35 : 1} />)}</Page>; };

const Flex: React.FC = () => {
	const {t, said} = useScene(), f = said('flex'), r = said('rival'), pump = Math.max(0, Math.sin(t * 6));
	return (
		<>
			<Page><rect x={270} y={1290} width={540} height={700} rx={16} fill={paper.mustard} {...s} strokeWidth={8} /></Page>
			<Fig x={540} y={900} w={520} h={660} k={1.38} at={-1} from="none" turn={Math.sin(t * 6) * 2}><Brick flex={t > f - 0.4 ? pump : 0.2} shades={t > f - 0.1} mood="smug" blink={blinking(t)} /></Fig>
			<Label x={540} y={1385} at={-1} from="none" size={42}>public + handheld</Label><Ransom x={540} y={330} size={200} width={920} at={-1} loud seed={6}>FIRST CALL</Ransom><Fig x={880} y={1290} w={480} h={420} k={0.66} at={r - 0.6} from="right"><Desk mood="angry" look={-1} /></Fig><Label x={210} y={1200} at={r - 0.1} size={58} turn={-3} colour={paper.yellow}>to a rival</Label><Sound name="sparkle" at={f} volume={0.6} />
		</>
	);
};

const Street: React.FC = () => {
	const {t, said} = useScene(), c = said('Cooper'), b = said('brick'), taxi = 1300 - ((t * 330) % 1700);
	return (
		<>
			<Ransom x={540} y={260} size={170} width={900} at={0.15} seed={4} pace={0.03}>APRIL 3, 1973</Ransom>
			<Page>{[[330, 560, 170], [510, 440, 150], [680, 610, 190], [890, 480, 210]].map(([x, y, w], i) => <g key={i}><rect x={x} y={y} width={w} height={1000} fill={['#7E8FB5', '#A9713F', '#8C93A8', '#B86F52'][i]} {...s} strokeWidth={6} />{Array.from({length: 12}, (_, k) => <rect key={k} x={x + 24 + (k % 2) * (w / 2 - 8)} y={y + 34 + Math.floor(k / 2) * 84} width={36} height={50} fill={(k * 3 + i) % 4 ? '#FFE9A6' : '#3A3F55'} stroke={INK} strokeWidth={4} />)}</g>)}<rect x={-20} y={1180} width={1120} height={760} fill="#6B7080" {...s} strokeWidth={7} /></Page>
			<Put x={taxi} y={1160} from="none"><Cutout of="taxi" size={230} /></Put><Put x={540} y={1020} at={c - 0.9} from="left"><Cutout of="man-office-worker" size={380} edge={11} /></Put><Fig x={810} y={900} w={300} h={620} k={0.98} at={b - 0.9} from="bottom" turn={6}><Brick shades mood="smug" /></Fig>
			<Label x={630} y={1300} at={c - 0.1} size={46} turn={-2} colour={paper.yellow}>Martin Cooper, Motorola</Label><Sound name="thud" at={b} volume={0.7} />
		</>
	);
};

const Dial: React.FC = () => {
	const {t, said} = useScene(), e = said('Engel'), b = said('Bell'), r = said('racing'), ringing = t > e - 0.2 && t < r;
	return (
		<>
			<Page><rect x={0} y={0} width={540} height={1460} fill="#E4875E" /><path d="M540,-10 L500,300 L575,600 L500,900 L570,1200 L540,1460" fill="none" stroke={CREAM} strokeWidth={22} /></Page>
			<Fig x={270} y={790} w={300} h={660} k={1.1} at={0.05} from="left"><Brick look={1} ring={t * 5} blink={blinking(t)} /></Fig><Fig x={810} y={840} w={480} h={460} k={0.9} at={e - 0.5} from="right" turn={ringing && steps(t, 3) % 2 ? Math.sin(t * 44) * 7 : 0}><Desk mood={t > r ? 'angry' : 'wow'} look={-1} blink={blinking(t, 1)} /></Fig>{ringing ? <Waves x={465} y={620} /> : null}<Sound name="ding" at={e} volume={0.6} /><Sound name="ding" at={b + 0.4} volume={0.6} />
			<Label x={270} y={1200} at={0.3} size={56} turn={-3}>Motorola</Label><Label x={765} y={1100} at={e - 0.1} size={52} turn={3}>Joel Engel</Label><Label x={765} y={1215} at={b - 0.1} size={50} turn={-2} colour={paper.yellow}>Bell Labs</Label><Word x={540} y={360} at={r - 0.4} size={260} colour={paper.yellow}>VS</Word>
		</>
	);
};

const Says: React.FC = () => {
	const {t, said} = useScene(), im = said('I’m'), re = said('real'), ha = said('handheld');
	return (
		<>
			<Fig x={540} y={480} w={900} h={560} k={1} at={im - 0.4} from="pop"><path d="M-400,-230 H400 q40,0 40,40 V140 q0,40 -40,40 H60 L-40,262 L-30,180 H-400 q-40,0 -40,-40 V-190 q0,-40 40,-40 Z" fill={CREAM} {...s} strokeWidth={8} /><T y={-130} size={62}>I’m calling you from</T>{t > re - 0.1 ? <T y={-20} size={110} font="round" fill={paper.red}>a REAL</T> : null}{t > ha - 0.1 ? <T y={92} size={80} font="round" fill={paper.blue}>HANDHELD phone</T> : null}</Fig>
			<Fig x={540} y={1100} w={520} h={660} k={1.12} at={0.05} from="bottom" turn={Math.sin(t * 5) * 3}><Brick flex={Math.max(0, Math.sin(t * 6))} shades={t > ha} blink={blinking(t)} /></Fig><Sound name="stamp" at={re} volume={0.6} /><Sound name="stamp" at={ha} volume={0.6} /><Waves x={870} y={960} /><Waves x={210} y={960} dir={-1} />
		</>
	);
};

const Hush: React.FC = () => {
	const {t, said} = useScene(), q = said('quiet'), r = said('remember');
	return (
		<>
			{t > r - 0.4 ? <Ransom x={540} y={260} size={180} width={900} at={r - 0.4} seed={8} pace={0.03}>WHAT CALL?</Ransom> : <Label x={600} y={290} at={q - 0.1} size={130} turn={-2}>. . . . .</Label>}
			<Fig x={650} y={780} w={480} h={500} k={1.32} at={0.1} from="right"><Desk up={t < r - 0.4 ? go(t, 0.5, 0.3) : 0} mood={t > r ? 'happy' : t > q ? 'wow' : 'happy'} look={t > r ? Math.sin(t * 5) : 0} blink={t > q && t < r ? false : blinking(t)} /></Fig>
			<Put x={450} y={1220} at={q + 0.15} from="left" turn={Math.sin(t * 20) * 3}><Cutout of="cricket" size={170} /></Put><Label x={730} y={1215} at={q + 0.3} size={50} turn={-3} out={r - 0.5}>chirp. chirp.</Label><Label x={700} y={1215} at={r} size={50} turn={-3} colour={paper.yellow}>doesn’t remember</Label>
		</>
	);
};

const Charge: React.FC = () => {
	const {t, said} = useScene(), k = said('kilo'), ta = said('talking'), h = said('hours'), level = t < h - 0.8 ? 1 - go(t, ta - 0.6, 0.9, 0, 0.92, (u) => u) : 0.08 + go(t, h - 0.4, 1.6, 0, 0.35, (u) => u);
	return (
		<>
			{t < ta - 0.6 ? <Word x={540} y={310} at={k - 0.3} size={220} colour={paper.yellow}>1.1 kg</Word> : null}
			<Fig x={300} y={900} w={300} h={660} k={1.02} at={0.05} from="left"><Brick mood={t > ta ? (t > h ? 'sleep' : 'sad') : 'smug'} blink={blinking(t)} /></Fig>
			<Fig x={790} y={840} w={320} h={560} k={1.05} at={ta - 0.7} from="right"><rect x={-60} y={-270} width={120} height={44} rx={10} fill="#59607A" {...s} strokeWidth={7} /><rect x={-130} y={-230} width={260} height={470} rx={34} fill={CREAM} {...s} strokeWidth={8} /><rect x={-104} y={214 - 418 * level} width={208} height={418 * level} rx={18} fill={level < 0.3 ? paper.red : paper.green} {...s} strokeWidth={4} /></Fig>
			<Label x={540} y={300} at={ta - 0.3} size={86} turn={-2}>talk: 30 minutes</Label><Label x={540} y={440} at={h - 0.2} size={86} turn={1.5} colour={paper.yellow}>charge: 10 hours</Label>{t > h - 0.4 ? <Page><path d="M300,1190 C300,1360 790,1360 790,1140" fill="none" stroke={INK} strokeWidth={18} /></Page> : null}<Put x={545} y={1290} at={h - 0.3} from="bottom"><Cutout of="electric-plug" size={190} /></Put><Sound name="wrong" at={ta + 0.2} volume={0.4} />
		</>
	);
};

const End: React.FC = () => {
	const {t, said} = useScene(), you = said('you');
	return (
		<>
			<Ransom x={420} y={300} size={170} width={640} at={0.15} seed={2}>CALL WHO?</Ransom>
			<Fig x={650} y={810} w={520} h={660} k={1.14} at={0.1} from="right" turn={Math.sin(t * 4) * 3}><Brick flex={Math.max(0, Math.sin(t * 6))} mood="happy" look={-1} ring={t * 5} blink={blinking(t)} /></Fig>
			<Label x={640} y={1255} at={you + 0.2} size={62} turn={-2} colour={paper.red} ink="#FFF8E7">tell me below</Label><Proof at={you + 0.4}>CNN, NPR, AARP</Proof>
		</>
	);
};
export default {Flex, Street, Dial, Says, Hush, Charge, End};
export const Cover: React.FC = () => <Fig x={540} y={1210} w={520} h={660} k={1.05} from="none"><Brick flex={0.8} shades mood="smug" /></Fig>;
