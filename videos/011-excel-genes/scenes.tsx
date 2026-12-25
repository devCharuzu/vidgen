import React from 'react';
import {CREAM, Cutout, INK, Label, Marker, paper, Put, Ransom, Stamp, Word} from '../../src/paper/pieces';
import {go, inOut, Sound, spring, useScene} from '../../src/time';
import {blinking, Confetti, Face, Fig, Limbs, Page, Proof, s, T, type Mood} from '../tech-facts/art';

type Look = {mood?: Mood; look?: number; blink?: boolean; left?: number; right?: number; walk?: number};
const GREEN = '#5B9E6F';
/** The spreadsheet, about 330 × 420 with its arms. `gloves` for boxing. */
const Spread: React.FC<Look & {gloves?: boolean}> = ({mood = 'smug', look, blink, left = 40, right = 40, walk, gloves}) => <g><Limbs w={230} top={10} bottom={130} left={left} right={right} walk={walk} colour={gloves ? paper.red : CREAM} /><rect x={-120} y={-140} width={240} height={272} rx={16} fill={CREAM} {...s} strokeWidth={6} /><path d="M-120,-100 V-124 Q-120,-140 -104,-140 H104 Q120,-140 120,-124 V-100 Z" fill={GREEN} {...s} />{['A', 'B', 'C'].map((c, i) => <T key={c} x={-78 + i * 78} y={-108} size={28} fill={CREAM}>{c}</T>)}<path d="M-39,-100 V132 M39,-100 V132 M-120,-58 H120 M-120,-16 H120 M-120,26 H120 M-120,68 H120 M-120,100 H120" stroke="#A9CDB4" strokeWidth={4} /><rect x={-84} y={-62} width={168} height={140} rx={30} fill={CREAM} /><Face mood={mood} look={look} blink={blink} y={-2} k={1.05} /></g>;
/** DNA, a twisted ladder with a face, about 200 × 420. */
const Dna: React.FC<Look & {t: number; gloves?: boolean}> = ({t, mood = 'happy', look, blink, left = 40, right = 40, walk, gloves}) => { const y = (i: number) => -170 + i * 26, a = (i: number) => Math.sin(i * 0.52 + t * 1.6) * 62, curve = (n: number) => Array.from({length: 13}, (_, i) => `${i ? 'L' : 'M'}${n * a(i)},${y(i)}`).join(' '); return <g><Limbs w={120} top={10} bottom={138} left={left} right={right} walk={walk} colour={gloves ? paper.blue : CREAM} />{Array.from({length: 13}, (_, i) => <path key={i} d={`M${-a(i)},${y(i)} H${a(i)}`} stroke={[paper.yellow, paper.orange, '#6FA8EA', '#7CCB86'][i % 4]} strokeWidth={12} />)}{[1, -1].map((n) => <g key={n} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={curve(n)} stroke={INK} strokeWidth={26} /><path d={curve(n)} stroke={n > 0 ? paper.purple : '#E98AA8'} strokeWidth={16} /></g>)}<rect x={-74} y={-66} width={148} height={132} rx={50} fill="#F5D7C4" {...s} /><Face mood={mood} look={look} blink={blink} k={0.95} y={-4} gap={30} /></g>; };

const Ring: React.FC = () => {
	const {t, said} = useScene(), ex = said('Excel'), sheet = said('spreadsheet'), punch = go(t, sheet - 0.1, 0.12) * (1 - go(t, sheet + 0.1, 0.4)), jab = Math.sin(t * 7);
	return (
		<>
			<Page><path d="M-20,1290 L160,1180 H920 L1100,1290 V1500 H-20 Z" fill="#E9BE76" {...s} strokeWidth={7} />{[0, 1, 2].map((i) => <path key={i} d={`M60,${900 + i * 90} Q540,${925 + i * 90} 1020,${900 + i * 90}`} fill="none" stroke={[paper.red, CREAM, paper.blue][i]} strokeWidth={15} />)}{[60, 1020].map((x) => <rect key={x} x={x - 20} y={850} width={40} height={430} rx={10} fill="#8C93A8" {...s} />)}</Page>
			<Ransom x={540} y={300} size={190} width={920} at={-1} seed={4}>EXCEL VS DNA</Ransom>
			<Fig x={290 + punch * 170} y={990 + Math.abs(jab) * -14} w={420} h={440} k={1.1} from="left" at={-1} turn={punch * 12}><Spread gloves mood="smug" look={1} left={120 + jab * 18} right={95 + punch * 30 - jab * 18} /></Fig>
			<Fig x={790 + punch * 60} y={990 + Math.abs(Math.cos(t * 7)) * -14} w={420} h={440} k={1.1} from="right" at={-1} turn={punch * 22}><Dna t={t} gloves mood={t > sheet - 0.05 ? 'dead' : t > ex ? 'wow' : 'angry'} look={-1} left={110 - jab * 18} right={120 + jab * 18} /></Fig>
			<Sound name="ding" at={0.05} volume={0.6} /><Sound name="thud" at={sheet} />{t > sheet - 0.02 ? <Word x={560} y={640} at={sheet - 0.02} size={230} turn={-8} colour={paper.yellow} font={'Bangers'}>POW!</Word> : null}
		</>
	);
};

const Cells: React.FC<{text: string; flash: number; w?: number}> = ({text, flash, w = 640}) => <g><rect x={-w / 2} y={-250} width={w} height={500} rx={18} fill={CREAM} {...s} strokeWidth={6} /><path d={`M${-w / 2},-180 V-232 Q${-w / 2},-250 ${-w / 2 + 18},-250 H${w / 2 - 18} Q${w / 2},-250 ${w / 2},-232 V-180 Z`} fill={GREEN} {...s} /><T y={-198} size={44} fill={CREAM}>gene list</T>{[-108, -36, 108, 180].map((y) => <path key={y} d={`M${-w / 2},${y} H${w / 2}`} stroke="#A9CDB4" strokeWidth={4} />)}{['TP53', 'BRCA1'].map((g, i) => <T key={g} x={-w / 2 + 34} y={-128 + i * 72} size={48} anchor="start" opacity={0.5}>{g}</T>)}<rect x={-w / 2} y={-36} width={w} height={144} fill={flash > 0.5 ? '#F7C6BC' : '#FFF3B0'} stroke={flash > 0.5 ? paper.red : GREEN} strokeWidth={9} /><T y={74} size={112} font="slab" fill={flash > 0.5 ? paper.red : INK}>{text}</T><T x={-w / 2 + 34} y={162} size={48} anchor="start" opacity={0.5}>EGFR</T></g>;
const March: React.FC = () => {
	const {t, said} = useScene(), gene = said('MARCH1'), type = said('Type'), first = said('first'), typed = 'MARCH1'.slice(0, Math.max(0, Math.floor((t - gene + 0.1) * 11))), flip = t > first - 0.05;
	return (
		<>
			<Ransom x={540} y={260} size={flip ? 200 : 170} width={900} at={flip ? first : 0.25} seed={flip ? 3 : 8} loud={flip} pace={0.025}>{flip ? 'IT’S A DATE!' : 'A GENE NAME'}</Ransom>
			<Fig x={610} y={650} w={680} h={540} k={0.95} at={0.2} from="right" turn={flip ? Math.sin(t * 40) * Math.max(0, 1 - (t - first) * 3) * 3 : 1}><Cells text={flip ? '1-Mar' : typed} flash={flip ? 1 : 0} /></Fig>
			<Sound name="tick" at={gene - 0.1} volume={0.6} /><Sound name="tick" at={type} volume={0.5} /><Sound name="wrong" at={first} volume={0.6} />
			<Fig x={680} y={1190} w={420} h={440} k={0.98} at={0.45} from="bottom"><Dna t={t} mood={flip ? 'wow' : 'happy'} left={flip ? 150 : 40} right={flip ? 150 : 40} blink={blinking(t)} /></Fig>
			<Put x={900} y={930} at={first + 0.3} from="pop" sound="pop" turn={10}><Cutout of="tear-off-calendar" size={180} /></Put>
		</>
	);
};

const Papers: React.FC = () => {
	const {t, said} = useScene(), study = said('study'), five = said('five'), broken = said('broken');
	return (
		<>
			<Ransom x={540} y={290} size={210} width={920} at={five - 0.15} seed={7} pace={0.04}>1 IN 5</Ransom>{t < five - 0.2 ? <Label x={540} y={300} at={study - 0.1} size={76} turn={-2} colour={paper.yellow}>2016 study</Label> : null}
			{[0, 1, 2, 3, 4].map((i) => { const bad = i === 3 && t > five; return <Fig key={i} x={[230, 540, 850, 385, 695][i]} y={[680, 660, 680, 1130, 1130][i]} w={270} h={360} k={1.05} at={0.35 + i * 0.16} from="top" turn={[-4, 2, 5, -3, 4][i] + (bad ? Math.sin(t * 30) * Math.max(0, 1 - (t - five) * 2) * 6 : 0)} sound="place"><path d="M-120,-160 H70 L120,-110 V160 H-120 Z" fill={bad ? '#F7C6BC' : CREAM} {...s} /><path d="M70,-160 V-110 H120" fill="#D9D2BD" {...s} /><path d="M-90,-120 H40" {...s} strokeWidth={14} />{[-78, -46, 80, 112].map((y) => <path key={y} d={`M-90,${y} H${y === 112 ? 30 : 90}`} stroke="#A79F8C" strokeWidth={9} strokeLinecap="round" />)}<rect x={-90} y={-22} width={180} height={78} rx={8} fill="#CFE8D6" {...s} strokeWidth={4} /><path d="M-30,-22 V56 M30,-22 V56 M-90,16 H90" stroke={GREEN} strokeWidth={4} />{bad ? <T y={34} size={52} fill={paper.red} font="slab">1-Mar</T> : null}</Fig>; })}
			<Marker kind="circle" x={385} y={1130} width={330} height={420} at={five + 0.15} thick={18} /><Sound name="wrong" at={five} volume={0.5} /><Label x={640} y={1375} at={broken} size={52} turn={2} colour={paper.red} ink="#FFF8E7">with Excel gene lists</Label>
		</>
	);
};

const Rename: React.FC = () => {
	const {t, said} = useScene(), gave = said('in'), old = said('MARCH1'), neu = said('MARCHF1'), n27 = said('27');
	return (
		<>
			<Fig x={640} y={620} w={620} h={620} k={1} at={0.15} from="top" turn={-1.5}><path d="M-240,-270 H240 V270 H-240 Z" fill="#F5EBD0" {...s} strokeWidth={6} /><path d="M-240,-270 H240 V-196 H-240 Z" fill={paper.navy} {...s} /><T y={-215} size={42} fill={CREAM}>gene names, official</T><T y={-90} size={88} font="slab" opacity={t > neu ? 0.45 : 1}>MARCH1</T>{t > neu - 0.1 ? <path d="M0,-52 V10 M-24,-14 L0,12 L24,-14" fill="none" stroke={paper.red} strokeWidth={14} strokeLinecap="round" /> : null}{t > neu ? <><T y={112} size={82} font="slab" fill={GREEN}>MARCHF1</T></> : null}<path d="M-190,176 H190 M-190,216 H90" stroke="#A79F8C" strokeWidth={9} strokeLinecap="round" /></Fig>
			{t > neu - 0.2 ? <Marker kind="cross" x={640} y={502} width={390} height={90} at={neu - 0.15} thick={16} /> : null}<Stamp x={690} y={845} at={neu + 0.35} size={74} turn={-8}>RENAMED</Stamp>
			{t > gave - 0.1 && t < old - 0.2 ? <Word x={650} y={1100} at={gave - 0.05} size={150} turn={-4}>fine…</Word> : null}
			<Word x={640} y={1130} at={n27 - 0.05} size={250} colour={paper.yellow}>27</Word><Label x={640} y={1330} at={n27 + 0.3} size={62} turn={-2}>new names</Label>
		</>
	);
};

const Switch: React.FC = () => {
	const {t, said} = useScene(), fin = said('finally'), off = said('off'), p = go(t, off - 0.1, 0.18, 0, 1, inOut);
	return (
		<>
			<Ransom x={430} y={300} size={190} width={660} at={0.35} seed={5}>2023</Ransom>
			<Fig x={540} y={760} w={560} h={560} k={1.05} at={fin - 0.35} from="bottom"><rect x={-190} y={-240} width={380} height={480} rx={40} fill={CREAM} {...s} strokeWidth={7} /><rect x={-80} y={-150} width={160} height={300} rx={26} fill="#C9BFA6" {...s} /><rect x={-64} y={p > 0.5 ? 0 : -134} width={128} height={134} rx={18} fill={p > 0.5 ? paper.red : '#7CCB86'} {...s} /><T y={-176} size={44}>auto-dates</T><T y={p > 0.5 ? 84 : -50} size={52} font="slab" fill={CREAM}>{p > 0.5 ? 'OFF' : 'ON'}</T>{[[-160, -210], [160, -210], [-160, 210], [160, 210]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={10} fill="#8C8470" {...s} strokeWidth={3} />)}</Fig>
			<Put x={820 - 60 * p} y={950 + p * 50} at={off - 0.6} from="right" turn={-30}><Cutout of="backhand index pointing left" size={230} /></Put><Sound name="pin" at={off} /><Sound name="ding" at={off + 0.1} volume={0.5} />
			<Fig x={210} y={1150} w={420} h={440} k={0.8} at={0.4} from="left"><Dna t={t} mood={p > 0.5 ? 'happy' : 'sleep'} left={p > 0.5 ? 160 : 30} right={p > 0.5 ? 160 : 30} /></Fig>
			<Label x={620} y={1385} at={off + 0.35} size={52} turn={-2} colour={paper.yellow}>better late than never</Label>
		</>
	);
};

const End: React.FC = () => {
	const {t, said} = useScene(), lost = said('lost'), auto = said('autocorrect');
	return (
		<>
			<Ransom x={540} y={270} size={190} width={920} at={lost - 0.1} loud seed={5} pace={0.03}>EXCEL WINS</Ransom><Confetti at={lost + 0.2} />
			<Fig x={560} y={730} w={420} h={440} k={1.05} at={0.2} from="left"><Spread mood="smug" gloves left={40} right={165} /></Fig><Put x={760} y={480} at={lost} from="top" sound="thud" turn={10}><Cutout of="trophy" size={190} /></Put>
			<Fig x={760} y={1080} w={440} h={420} k={0.8} at={0.35} from="right" turn={-84}><Dna t={0.8} mood="dead" gloves left={60} right={60} /></Fig>
			<Label x={650} y={1290} at={auto} size={60} turn={-2} colour={paper.red} ink="#FFF8E7">tell me below</Label><Proof at={auto + 0.25}>Genome Biology, 2016</Proof>
			{spring(t, lost) > 9 ? null : <Sound name="ding" at={lost} volume={0.7} />}
		</>
	);
};

export default {Ring, March, Papers, Rename, Switch, End};
export const Cover: React.FC = () => <><Fig x={310} y={1220} w={420} h={440} k={1.15} from="none"><Spread gloves mood="smug" look={1} left={120} right={100} /></Fig><Fig x={790} y={1220} w={420} h={440} k={1.15} from="none"><Dna t={0.5} gloves mood="angry" look={-1} left={105} right={125} /></Fig></>;
