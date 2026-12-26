import React from 'react';
import {CREAM, Cutout, INK, Label, Marker, paper, Put, Ransom, Word} from '../../src/paper/pieces';
import {go, inOut, rand, Sound, steps, useScene} from '../../src/time';
import {blinking, Face, Fig, Globe, Page, Proof, s, T, type Mood} from '../tech-facts/art';

/** The head of the cable, looking at us: black skin, steel, copper and glass around a face. About 260 wide. */
const Head: React.FC<{mood?: Mood; look?: number; blink?: boolean}> = ({mood = 'happy', look, blink}) => <g><circle r={128} fill="#2E3142" {...s} strokeWidth={7} /><circle r={104} fill="#B9BDCB" {...s} />{Array.from({length: 18}, (_, i) => <circle key={i} cx={Math.cos((i / 18) * 6.283) * 92} cy={Math.sin((i / 18) * 6.283) * 92} r={11} fill="#E4E6EE" stroke={INK} strokeWidth={3} />)}<circle r={78} fill="#E08A4F" {...s} /><Face mood={mood} look={look} blink={blink} y={6} k={0.95} gap={30} /></g>;
/** A cable on the page, along a path, with light running through it. */
const Cable: React.FC<{d: string; w?: number; t: number; cut?: boolean}> = ({d, w = 60, t}) => <Page><path d={d} fill="none" stroke={CREAM} strokeWidth={w + 34} strokeLinecap="round" /><path d={d} fill="none" stroke={INK} strokeWidth={w + 12} strokeLinecap="round" /><path d={d} fill="none" stroke="#7F89AD" strokeWidth={w} strokeLinecap="round" /><path d={d} fill="none" stroke="#4A5170" strokeWidth={w} strokeDasharray="9 21" /><path d={d} fill="none" stroke="#1D2036" strokeWidth={w * 0.42} strokeLinecap="round" /><path d={d} fill="none" stroke="#7CF3FF" strokeWidth={w * 0.3} strokeLinecap="round" strokeDasharray="1 74" strokeDashoffset={-t * 520} /></Page>;
const Bubbles: React.FC<{n?: number; from?: number}> = ({n = 16, from = 1500}) => { const {t} = useScene(); return <Page>{Array.from({length: n}, (_, i) => <circle key={i} cx={rand(i) * 1080 + Math.sin(t * 2 + i) * 14} cy={from - ((rand(i + 30) * from + t * (90 + rand(i + 9) * 110)) % from)} r={6 + rand(i + 60) * 14} fill="none" stroke="#CDEBF5" strokeWidth={5} opacity={0.65} />)}</Page>; };
const Floor: React.FC = () => <Page><path d="M-20,1390 Q250,1330 520,1390 T1100,1370 V1940 H-20 Z" fill="#D8B97A" {...s} strokeWidth={7} /></Page>;
const Boat: React.FC<{t: number}> = ({t}) => <g><path d="M-300,40 H300 L240,160 H-230 Z" fill={paper.red} {...s} strokeWidth={8} /><path d="M-300,40 H300 L288,66 H-290 Z" fill={CREAM} {...s} /><rect x={-190} y={-70} width={210} height={110} rx={12} fill={CREAM} {...s} strokeWidth={7} /><rect x={-150} y={-140} width={130} height={72} rx={10} fill={CREAM} {...s} strokeWidth={7} />{[-150, -86, -22].map((x) => <circle key={x} cx={x + 4} cy={-16} r={20} fill="#8FC9DD" {...s} />)}<path d="M120,40 V-150 L286,-190 V-150" fill="none" {...s} strokeWidth={16} /><circle cx={-85} cy={-160 + Math.sin(t * 6) * 3} r={10} fill={paper.yellow} {...s} /></g>;

const Sea: React.FC = () => {
	const {t, said} = useScene(), sp = said('space'), c = said('crosses'), dive = go(t, c - 0.35, 0.9, 0, 1, inOut);
	return (
		<>
			<div style={{position: 'absolute', inset: 0, transform: `translateY(${-dive * 1150}px)`}}>
				<Put x={650} y={470} at={-1} from="none" turn={Math.sin(t * 2) * 5}><Cutout of="satellite" size={420} edge={11} /></Put><Marker kind="cross" x={650} y={480} width={430} height={400} at={sp + 0.05} thick={34} />
				<Put x={260} y={820} at={-1} from="none"><Cutout of="mobile-phone" size={280} edge={11} /></Put><Label x={620} y={820} at={-1} from="none" size={64} turn={-3}>your internet?</Label>
				<svg width={1080} height={3100} style={{position: 'absolute', left: 0, top: 0}}><path d={`M-20,1130 ${Array.from({length: 13}, (_, i) => `Q${i * 90 + 25},${1100 + Math.sin(t * 3) * 10} ${i * 90 + 70},1130`).join(' ')} V3100 H-20 Z`} fill="#1F6F96" /><rect y={1500} width={1080} height={1600} fill="#1A5575" /><path d="M-20,2540 Q250,2480 520,2540 T1100,2520 V3100 H-20 Z" fill="#D8B97A" {...s} strokeWidth={7} /></svg>
				<div style={{position: 'absolute', left: 0, top: 1150}}><Cable t={t} d="M-60,1290 C200,1150 300,1360 540,1220 S900,1330 1140,1180" /></div>
				<Fig x={540} y={2050} w={280} h={280} k={1.7} at={-1} from="none"><Head mood="happy" blink={blinking(t)} /></Fig><Put x={180} y={1880} at={-1} from="none"><Cutout of="tropical-fish" size={170} /></Put><Put x={900} y={1960} at={-1} from="none"><Cutout of="fish" size={150} /></Put>
			</div>
			{dive > 0.5 ? <Bubbles /> : null}<Sound name="whoosh" at={c - 0.3} /><Ransom x={540} y={300} size={200} width={920} at={said('bottom')} loud seed={4} pace={0.03}>UNDER THE SEA</Ransom>
		</>
	);
};

const Ninety: React.FC = () => {
	const {t, said} = useScene(), p = said('percent'), c = said('cables');
	return (
		<>
			<Bubbles /><Floor /><Word x={620} y={330} at={Math.max(0.1, p - 0.8)} size={340} colour={paper.yellow}>{Math.round(go(t, 0.2, p + 0.1, 0, 99))}%</Word><Sound name="tick" at={0.3} />
			<Fig x={440} y={700} w={260} h={240} k={0.92} at={0.2} from="left"><Globe r={100} /></Fig><Fig x={860} y={700} w={260} h={240} k={0.92} at={0.35} from="right" turn={140}><Globe r={100} /></Fig>
			{t > c - 0.5 ? <Cable t={t} d="M440,820 C440,1130 860,1130 860,820" w={46} /> : null}<Fig x={650} y={1080} w={280} h={280} k={1.05} at={c - 0.25} from="bottom"><Head blink={blinking(t)} mood="happy" look={-1} /></Fig>
			<Label x={635} y={1300} at={said('continents') - 0.1} size={43} turn={-2}>continent to continent</Label>
		</>
	);
};

const Hose: React.FC = () => {
	const {t, said} = useScene(), h = said('hose'), g = said('glass'), ha = said('hair');
	return (
		<>
			<Ransom x={540} y={280} size={180} width={920} at={0.15} seed={6} pace={0.03}>{'THAT’S IT?'}</Ransom>
			<Fig x={290} y={720} w={280} h={280} k={1.6} at={0.1} from="left"><Head mood={t > g ? 'wow' : 'happy'} blink={blinking(t)} look={1} /></Fig>
			<Fig x={800} y={720} w={280} h={280} k={1.6} at={h - 0.4} from="right"><circle r={126} fill={paper.green} {...s} strokeWidth={8} /><circle r={98} fill="#8FCB97" {...s} /><circle r={72} fill="#1D3A2A" {...s} /><path d="M-10,60 q10,-40 20,0 q0,20 -10,20 q-10,0 -10,-20" fill="#A6ECFF" transform={`translate(0 ${(t * 90) % 60})`} /></Fig><Label x={290} y={980} at={0.3} size={52} turn={-2}>deep-sea cable</Label><Label x={775} y={980} at={h - 0.2} size={48} turn={2} colour={paper.yellow}>garden hose</Label>
			{t > g - 0.3 ? <><Page>{Array.from({length: 9}, (_, i) => { const y0 = 1130 + i * 17, p = go(t, g - 0.3 + i * 0.05, 0.6); return <g key={i}><path d={`M60,${y0} Q540,${y0 - 60 + i * 10} ${60 + 960 * p},${y0 + 10}`} fill="none" stroke={['#E8FBFF', '#FFE169', '#FF9C7A'][i % 3]} strokeWidth={5} /><circle cx={60 + ((t * 700 + i * 130) % 960) * p} cy={y0 - 14 + i * 2} r={8} fill="#fff" /></g>; })}</Page><Label x={540} y={1370} at={ha - 0.1} size={58} turn={-1} colour={paper.navy} ink="#FFF8E7">glass, thin as hair</Label></> : null}<Sound name="sparkle" at={g} volume={0.6} />
		</>
	);
};

const Earth: React.FC = () => {
	const {t, said} = useScene(), k = said('kilometres'), e = said('Earth'), f = said('forty'), n = go(t, e - 0.6, Math.max(0.8, f - e + 0.8), 0, 1, inOut), loops = Math.round(n * 14);
	return (
		<>
			<Word x={540} y={300} at={said('1.7') - 0.2} size={116} colour={paper.yellow}>1.7 million km</Word>
			<Fig x={540} y={840} w={900} h={900} k={1} at={0.05} from="pop"><Globe r={300} face={t > f ? 'wow' : 'happy'} blink={blinking(t)} />{Array.from({length: loops}, (_, i) => <ellipse key={i} rx={372} ry={60 + (i % 5) * 26} transform={`rotate(${i * 26 + t * 8})`} fill="none" stroke={[paper.yellow, '#FF9C7A', '#9BF0D0'][i % 3]} strokeWidth={9} strokeDasharray="900 300" strokeDashoffset={i * 140} />)}</Fig><Sound name="whoosh" at={e - 0.4} /><Sound name="whoosh" at={f - 0.2} />
			<Word x={500} y={1330} at={f - 0.15} size={150} colour={paper.red}>40+ times</Word>{t < e - 0.4 ? <Label x={540} y={1330} at={k} size={60} turn={-2} out={e - 0.5}>of cable</Label> : null}
		</>
	);
};

const Shark: React.FC = () => {
	const {t, said} = useScene(), sh = said('sharks'), f = said('fishing'), a = said('anchors'), b = said('breaking');
	return (
		<>
			<Bubbles /><Floor /><Ransom x={540} y={260} size={180} width={900} at={sh - 0.1} out={f - 0.5} seed={3} pace={0.03}>NOT GUILTY</Ransom><Ransom x={540} y={260} size={190} width={900} at={f - 0.1} loud seed={8}>GUILTY</Ransom>
			<Cable t={t} d="M330,1290 C480,1230 700,1340 1140,1260" w={46} /><Fig x={420} y={1230} w={280} h={280} k={0.62} at={0.2} from="left"><Head mood={t > a ? 'wow' : 'happy'} look={1} blink={blinking(t)} /></Fig>
			{t < f - 0.1 ? <Put x={690 + Math.sin(t * 2) * 30} y={760} at={0.15} from="right" out={f - 0.6}><Cutout of="shark" size={560} edge={11} /></Put> : null}{t < f - 0.4 ? <Label x={690} y={1060} at={b} size={52} turn={-3} out={f - 0.6}>“I just live here.”</Label> : null}
			<Put x={490} y={700} at={f - 0.15} from="top"><Cutout of="fishing-pole" size={360} edge={11} /></Put><Page>{t > a - 0.2 ? <path d={`M850,-20 V${go(t, a - 0.2, 0.3, 0, 800)}`} stroke={INK} strokeWidth={16} strokeDasharray="26 12" /> : null}</Page><Put x={850} y={950} at={a - 0.2} from="top" sound="thud"><Cutout of="anchor" size={380} edge={11} /></Put>
		</>
	);
};

const Ship: React.FC = () => {
	const {t, said} = useScene(), h = said('hundred'), sh = said('ships'), f = said('fix'), up = go(t, sh, Math.max(0.5, f - sh), 0, 1, inOut), ok = t > f + 0.1;
	return (
		<>
			<Page><path d={`M-20,830 ${Array.from({length: 13}, (_, i) => `Q${i * 90 + 25},${800 + Math.sin(t * 3) * 10} ${i * 90 + 70},830`).join(' ')} V1940 H-20 Z`} fill="#1F6F96" /><path d="M-20,1390 Q250,1330 520,1390 T1100,1370 V1940 H-20 Z" fill="#D8B97A" {...s} strokeWidth={7} /></Page>
			<Word x={540} y={330} at={h - 0.5} size={150} colour={paper.red}>~200 a year</Word><Sound name="wrong" at={h - 0.3} volume={0.4} />
			<Fig x={440} y={680 + Math.sin(t * 2.4) * 8} w={660} h={420} k={1.05} at={sh - 0.6} from="left" turn={Math.sin(t * 2) * 1.5}><Boat t={t} /></Fig>
			{t > sh ? <Page><path d={`M740,560 V${1240 - up * 160}`} stroke={INK} strokeWidth={10} /></Page> : null}
			<Cable t={ok ? t : 0} d={`M-60,1300 Q300,1330 ${ok ? 740 : 560},${ok ? 1080 : 1310}`} w={50} /><Cable t={ok ? t : 0} d={`M1140,1300 Q980,1330 ${ok ? 740 : 900},${ok ? 1080 : 1310}`} w={50} />
			<Fig x={740} y={1240 - up * 160} w={280} h={280} k={0.85} at={0.1} from="pop"><Head mood={ok ? 'happy' : 'sad'} blink={blinking(t)} /></Fig>{ok ? <Put x={740} y={960} at={f + 0.1} from="pop" turn={-14} sound="ding"><Cutout of="adhesive-bandage" size={150} /></Put> : null}
		</>
	);
};

const End: React.FC = () => {
	const {t, said} = useScene(), you = said('you'), sa = said('satellites');
	return (
		<>
			<Bubbles /><Floor /><Ransom x={540} y={260} size={180} width={900} at={0.2} seed={5} pace={0.03}>BE HONEST</Ransom><Cable t={t} d="M640,800 C640,1100 900,1150 1140,1090" w={70} />
			<Fig x={630} y={720} w={280} h={280} k={1.6} at={0.1} from="right" turn={Math.sin(t * 3) * 4}><Head look={-1} blink={blinking(t)} /></Fig><Put x={900} y={470} at={sa - 0.3} from="pop"><Cutout of="satellite" size={190} /></Put>
			<Label x={640} y={1220} at={you + 0.3} size={62} turn={-2} colour={paper.red} ink="#FFF8E7">tell me below</Label><Proof at={you + 0.5}>ITU and TeleGeography</Proof>
		</>
	);
};
void steps; void T;
export default {Sea, Ninety, Hose, Earth, Shark, Ship, End};
export const Cover: React.FC = () => <><Cable t={0.1} d="M-60,1330 C200,1250 300,1420 540,1300 S900,1400 1140,1280" /><Fig x={540} y={1140} w={280} h={280} k={1.75} from="none"><Head mood="wow" /></Fig><Put x={200} y={1010} from="none"><Cutout of="tropical-fish" size={190} /></Put><Put x={900} y={1420} from="none"><Cutout of="crab" size={170} /></Put></>;
