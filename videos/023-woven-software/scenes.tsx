import React from 'react';
import {CREAM, Cutout, INK, Label, paper, Photo, Put, Ransom, Word} from '../../src/paper/pieces';
import {go, inOut, Sound, spring, steps, useScene} from '../../src/time';
import {blinking, Confetti, Face, Fig, Globe, Limbs, Page, Proof, s, Stars, T, type Mood} from '../tech-facts/art';

const COPPER = '#E08A3C';
/** A magnetic ring with a face in its band, about 300 wide. */
const Ring: React.FC<{mood?: Mood; look?: number; blink?: boolean; fill?: string}> = ({mood = 'happy', look, blink, fill = '#8C93A8'}) => <g><path d="M0,-150 A150,150 0 1 0 0,150 A150,150 0 1 0 0,-150 Z M0,-74 A54,54 0 1 1 0,34 A54,54 0 1 1 0,-74 Z" fillRule="evenodd" fill={fill} {...s} strokeWidth={8} /><path d="M-118,-50 A128,128 0 0 1 -50,-118" fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.6} /><Face mood={mood} look={look} blink={blink} y={88} k={0.8} gap={32} /></g>;
/** Bits of a program as cloth: copper over dark threads. */
const Cloth: React.FC<{rows: number; w?: number}> = ({rows, w = 12}) => <g>{Array.from({length: w + 1}, (_, x) => <path key={x} d={`M${(x - w / 2) * 62},-300 V300`} stroke="#4C5B7A" strokeWidth={14} />)}{Array.from({length: Math.ceil(rows)}, (_, y) => { const p = Math.min(1, rows - y), r = y % 2; return <g key={y}>{Array.from({length: Math.ceil(p * w)}, (_, i) => { const x = r ? w - 1 - i : i, one = (x * 7 + y * 5 + x * y) % 3 > 0; return <g key={x} transform={`translate(${(x - w / 2 + 0.5) * 62} ${-262 + y * 58})`}><rect x={-33} y={-15} width={66} height={30} rx={13} fill={one ? COPPER : '#A85F24'} {...s} strokeWidth={4} /></g>; })}</g>; })}</g>;
/** A finished module: a flat box full of copper, about 460 × 300. */
const Module: React.FC<{mood?: Mood; blink?: boolean; arms?: number; fill?: number}> = ({mood = 'happy', blink, arms, fill = 1}) => <g>{arms === undefined ? null : <Limbs w={430} top={30} bottom={130} left={arms} right={arms} long={74} />}<rect x={-215} y={-130} width={430} height={260} rx={20} fill="#59607A" {...s} strokeWidth={8} /><rect x={-185} y={-102} width={370} height={204} rx={10} fill="#1D2036" {...s} />{Array.from({length: 9}, (_, i) => i / 9 < fill ? <path key={i} d={`M-178,${-88 + i * 22} q46,${i % 2 ? 22 : -22} 92,0 t92,0 t92,0 t80,0`} fill="none" stroke={i % 3 ? COPPER : '#F0B06A'} strokeWidth={7} /> : null)}<rect x={-80} y={-64} width={160} height={132} rx={54} fill="#F6E9C8" {...s} /><Face mood={mood} blink={blink} y={2} k={1} /></g>;
const Lander: React.FC<{mood?: Mood; blink?: boolean; fire?: number}> = ({mood, blink, fire = 0}) => <g>{fire ? <path d={`M-40,110 L0,${150 + fire * 70} L40,110 Z`} fill={paper.orange} {...s} /> : null}<path d="M-110,60 L-190,190 M110,60 L190,190 M-216,192 H-164 M164,192 H216" {...s} strokeWidth={14} /><path d="M-130,20 H130 L110,110 H-110 Z" fill={paper.mustard} {...s} strokeWidth={7} /><path d="M-100,20 L-120,-70 L-60,-150 H60 L120,-70 L100,20 Z" fill="#D9DCE6" {...s} strokeWidth={7} /><path d="M0,-150 V-196" {...s} strokeWidth={8} /><circle cy={-200} r={10} fill={paper.red} {...s} /><Face mood={mood} blink={blink} y={-52} k={1.1} /></g>;
const Needle: React.FC = () => <g><path d="M-120,0 L90,-14 Q124,0 90,14 Z" fill="#E4E6EE" {...s} strokeWidth={6} /><ellipse cx={82} rx={16} ry={5} fill={INK} /></g>;

const Woven: React.FC = () => {
	const {t, said} = useScene(), w = said('woven'), h = said('hand'), rows = go(t, -0.6, h + 1.4, 1.4, 10, (u) => u), y = 1000 - 262 + (Math.ceil(rows) - 1) * 58, r = (Math.ceil(rows) - 1) % 2, f = rows - Math.floor(rows), x = 540 + (r ? 1 - f : f) * 744 - 372;
	return (
		<>
			<Stars bottom={800} /><Fig x={860} y={600} w={320} h={320} k={0.9} at={-1} from="none"><circle r={150} fill="#E9E3CF" {...s} strokeWidth={7} />{[[-60, -60, 28], [70, -40, 20], [50, 70, 30], [-70, 60, 18]].map(([a, b, q], i) => <circle key={i} cx={a} cy={b} r={q} fill="#CFC7AE" />)}<Face mood={t > w ? 'wow' : 'happy'} k={1.2} blink={blinking(t)} /></Fig>
			<Ransom x={540} y={340} size={200} width={920} at={-1} seed={3}>WOVEN CODE</Ransom><Put x={540} y={1000} at={-1} from="none"><svg width={820} height={660} viewBox="-410 -330 820 660" style={{overflow: 'visible'}}><rect x={-404} y={-324} width={808} height={648} rx={20} fill="#8A5A34" {...s} strokeWidth={9} /><rect x={-376} y={-298} width={752} height={596} fill="#F1E0BC" {...s} /><Cloth rows={rows} /></svg></Put>
			<Put x={x} y={y} from="none"><Cutout of="hand-with-fingers-splayed" size={170} /></Put><Label x={540} y={1385} at={h - 0.1} size={64} turn={-2} colour={paper.yellow}>by hand, like cloth</Label><Sound name="swish" at={0.4} volume={0.4} /><Sound name="swish" at={1.2} volume={0.4} /><Sound name="swish" at={2} volume={0.4} />
		</>
	);
};

const Factory: React.FC = () => {
	const {t, said} = useScene(), m = said('Massachusetts'), w = said('wire'), r = said('rings'), p = go(t, w - 0.2, Math.max(1.2, r - w + 0.9), 0, 1, (u) => u), n = p * 4;
	return (
		<>
			<Ransom x={540} y={260} size={200} width={760} at={0.15} seed={9}>THE 1960s</Ransom>
			{['woman-factory-worker', 'woman-factory-worker-medium-dark', 'woman-factory-worker-medium-light'].map((of, i) => <Put key={of} x={440 + i * 200} y={560 - Math.abs(Math.sin(t * 3 + i)) * 14} at={0.2 + i * 0.14} from="top"><Cutout of={of} size={230} /></Put>)}<Label x={640} y={730} at={m - 0.1} size={52} turn={-2} colour={paper.yellow}>Massachusetts, USA</Label>
			{[0, 1, 2, 3].map((i) => <Fig key={i} x={420 + i * 155} y={990 + (i % 2) * 90} w={320} h={320} k={0.5} at={0.5 + i * 0.12} from="pop" sound="pop"><Ring mood={n > i + 0.4 ? 'wow' : 'happy'} blink={blinking(t, i)} /></Fig>)}
			{t > w - 0.2 ? <Page><path d="M330,960 C400,960 420,980 440,982 S560,1070 590,1072 S700,980 745,980 S860,1070 900,1072 S980,1050 1010,1040" fill="none" stroke={INK} strokeWidth={18} strokeLinecap="round" pathLength={1} strokeDasharray="1 1.2" strokeDashoffset={1 - p} /><path d="M330,960 C400,960 420,980 440,982 S560,1070 590,1072 S700,980 745,980 S860,1070 900,1072 S980,1050 1010,1040" fill="none" stroke={COPPER} strokeWidth={11} strokeLinecap="round" pathLength={1} strokeDasharray="1 1.2" strokeDashoffset={1 - p} /></Page> : null}
			{t > w - 0.2 ? <Fig x={350 + p * 640} y={980 + Math.sin(p * 12) * 40} w={260} h={60} k={0.62} from="none"><Needle /></Fig> : null}<Label x={630} y={1270} at={r - 0.1} size={46} turn={2}>wire + magnetic rings</Label>
		</>
	);
};

const Code: React.FC = () => {
	const {t, said} = useScene(), a = said('Through'), one = said('one'), b = said('Around'), z = said('zero'), so = said('software'), p1 = go(t, a, 0.8, 0, 1, inOut), p2 = go(t, b, 0.8, 0, 1, inOut), bits = '1011001110100101';
	const line = (d: string, p: number) => p > 0 ? <>{[[INK, 34], [COPPER, 22]].map(([c, w]) => <path key={c} d={d} fill="none" stroke={c as string} strokeWidth={w as number} strokeLinecap="round" pathLength={1} strokeDasharray="1 1.2" strokeDashoffset={1 - p} />)}</> : null;
	return (
		<>
			<Page>{line('M30,430 L400,430', Math.min(1, p1 * 2))}</Page><Fig x={400} y={460} w={320} h={320} k={1.45} at={0.05} from="left"><Ring mood={t > one ? 'happy' : 'wow'} look={1} blink={blinking(t)} fill={t > one ? '#8FCB97' : undefined} /></Fig><Page>{line('M400,430 L700,430', p1 * 2 - 1)}</Page><Word x={860} y={450} at={one - 0.05} size={380} colour={paper.yellow}>1</Word><Label x={400} y={712} at={a} size={56} turn={-2}>through</Label>
			<Fig x={400} y={1060} w={320} h={320} k={1.45} at={b - 0.4} from="left"><Ring mood={t > z ? 'sleep' : 'wow'} fill={t > z ? '#E4727F' : undefined} /></Fig><Page>{line('M30,1030 C130,1030 120,830 240,810 S560,790 620,900 S650,1020 700,1030', p2)}</Page><Word x={860} y={1060} at={z - 0.05} size={380} colour="#FF9C7A">0</Word><Label x={400} y={1325} at={b} size={56} turn={2}>around</Label>
			{t > so - 0.3 ? <Put x={840} y={1340} at={so - 0.3} from="right"><div style={{fontFamily: '"Alfa Slab One"', fontSize: 56, background: '#1D2036', color: '#9BF0D0', padding: '16px 24px 8px', borderRadius: 14}}>{bits.slice(steps(t, 6) % 6, steps(t, 6) % 6 + 9)}</div></Put> : null}
		</>
	);
};

const Weeks: React.FC = () => {
	const {t, said} = useScene(), w = said('weeks'), u = said('update'), n = Math.max(1, Math.round(go(t, 0.3, Math.max(0.8, w - 0.2), 1, 8, (v) => v)));
	return (
		<>
			<Word x={600} y={300} at={0.15} size={160} colour={paper.red}>{n} week{n > 1 ? 's' : ''}</Word>{[0.5, 0.9, 1.3, 1.7].map((a) => <Sound key={a} name="tick" at={a} volume={0.5} />)}
			<Fig x={640} y={670} w={680} h={480} k={0.98} at={0.1} from="right"><Module fill={n / 8} mood={t > u ? 'smug' : 'happy'} blink={blinking(t)} arms={40} /></Fig>
			<Fig x={640} y={1090} w={560} h={300} k={1} at={u - 0.75} from="bottom"><rect x={-260} y={-120} width={520} height={230} rx={26} fill={CREAM} {...s} strokeWidth={7} /><T y={-46} size={52}>Update ready!</T><rect x={-190} y={-10} width={380} height={90} rx={24} fill={paper.blue} {...s} /><T y={54} size={58} font="slab" fill="#fff">8 weeks left</T></Fig>
		</>
	);
};

const Small: React.FC = () => {
	const {t, said} = useScene(), k = said('kilobytes'), ph = said('photo'), tip = Math.max(0, spring(t, ph, 7, 0.5)) * 13 - 4 * go(t, 0.4, 0.4) * (1 - go(t, ph, 0.2));
	const r = (tip * Math.PI) / 180, dx = 300 * Math.cos(r), dy = 300 * Math.sin(r);
	return (
		<>
			<Word x={540} y={310} at={k - 0.45} size={200} colour={paper.navy}>~70 KB</Word>
			<Page><path d="M540,760 V1300 M400,1310 H680" {...s} strokeWidth={34} /><path d="M540,760 V1300 M400,1310 H680" stroke="#F3A712" strokeWidth={20} strokeLinecap="round" /><path d={`M${540 - dx},${760 - dy} L${540 + dx},${760 + dy}`} {...s} strokeWidth={38} /><path d={`M${540 - dx},${760 - dy} L${540 + dx},${760 + dy}`} stroke="#F3A712" strokeWidth={24} strokeLinecap="round" /><circle cx={540} cy={760} r={30} fill={paper.red} {...s} />{[-1, 1].map((n) => <path key={n} d={`M${540 + n * dx},${760 + n * dy} l-110,250 h220 Z`} fill="none" {...s} strokeWidth={8} />)}</Page>
			<Fig x={540 - dx} y={925 - dy} w={480} h={300} k={0.5} at={0.15} from="top"><Module mood={t > ph ? 'smug' : 'happy'} blink={blinking(t)} /></Fig><Photo x={540 + dx} y={900 + dy} width={170} height={170} at={ph - 0.35} from="top" sound="thud" colour="#8FC1D4"><svg width={170} height={170} viewBox="0 0 290 290"><circle cx={220} cy={64} r={34} fill={paper.yellow} /><path d="M0,230 L90,120 L160,200 L210,150 L290,240 V290 H0 Z" fill={paper.green} /></svg></Photo>
			<Label x={290} y={1170} at={0.5} size={42} turn={-2}>the whole program</Label><Label x={820} y={1230} at={ph} size={46} turn={2} colour={paper.yellow}>1 phone photo</Label>
		</>
	);
};

const Moon: React.FC = () => {
	const {t, said, length} = useScene(), l = said('people'), p = go(t, 0, l + 0.5, 0, 1, inOut), down = p >= 1; void length;
	return (
		<>
			<Stars seed={6} bottom={1150} /><Ransom x={540} y={280} size={210} width={700} at={0.1} seed={7}>1969</Ransom><Fig x={210} y={560} w={220} h={220} k={0.95} at={0.1} from="left"><Globe face="happy" blink={blinking(t, 2)} /></Fig>
			<Page><path d="M-20,1290 Q300,1210 560,1250 T1100,1220 V1940 H-20 Z" fill="#C9C5B8" {...s} strokeWidth={8} />{[[180, 1370, 70], [860, 1400, 90], [520, 1690, 110]].map(([x, y, q], i) => <ellipse key={i} cx={x} cy={y} rx={q} ry={q * 0.3} fill="#ABA698" stroke={INK} strokeWidth={4} />)}</Page>
			<Fig x={600} y={520 + p * 530} w={460} h={520} k={1.05} from="none" turn={(1 - p) * -8}><Lander fire={down ? 0 : 0.5 + (steps(t, 14) % 2) * 0.5} mood={down ? 'happy' : 'wow'} blink={blinking(t)} /></Fig><Sound name="whoosh" at={0.2} volume={0.5} /><Sound name="thud" at={l + 0.45} />
			<Put x={250} y={1200} at={l + 0.6} from="pop" sound="pop"><Cutout of="astronaut" size={210} /></Put>{t > l + 0.6 ? <Confetti at={l + 0.6} n={18} /> : null}
		</>
	);
};

const End: React.FC = () => {
	const {t, said} = useScene(), you = said('you');
	return (
		<>
			<Ransom x={420} y={300} size={180} width={640} at={0.15} seed={4}>8 WEEKS?</Ransom>
			{t > 0 ? <Page><path d={`M330,${900 + Math.sin(t * 2) * 10} C450,820 560,${760} 640,770 S880,860 1100,${740 + Math.sin(t * 2) * 14}`} fill="none" stroke={INK} strokeWidth={26} /></Page> : null}
			<Fig x={650} y={790} w={320} h={320} k={1.6} at={0.1} from="right" turn={Math.sin(t * 3) * 5}><Ring look={-1} blink={blinking(t)} fill="#8FB4E8" /></Fig><Page><path d={`M330,${900 + Math.sin(t * 2) * 10} C450,820 560,760 640,770`} fill="none" stroke={COPPER} strokeWidth={17} /><path d={`M960,${806} S1040,790 1100,${740 + Math.sin(t * 2) * 14}`} fill="none" stroke={COPPER} strokeWidth={17} /></Page>
			<Label x={640} y={1235} at={you + 0.2} size={62} turn={-2} colour={paper.red} ink="#FFF8E7">tell me below</Label><Proof at={you + 0.4}>Ken Shirriff, IEEE Spectrum</Proof>
		</>
	);
};
export default {Woven, Factory, Code, Weeks, Small, Moon, End};
export const Cover: React.FC = () => <><Page><path d="M-20,1190 L560,1130" stroke={INK} strokeWidth={36} /><path d="M-20,1190 L560,1130" stroke={COPPER} strokeWidth={24} /></Page><Fig x={560} y={1190} w={320} h={320} k={1.75} from="none"><Ring mood="wow" /></Fig><Page><path d="M560,1160 L1100,1090" stroke={INK} strokeWidth={36} /><path d="M560,1160 L1100,1090" stroke={COPPER} strokeWidth={24} /></Page></>;
