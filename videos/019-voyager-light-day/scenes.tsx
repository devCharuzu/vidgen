import React from 'react';
import {CREAM, INK, Label, Marker, paper, Photo, Put, Ransom, Word} from '../../src/paper/pieces';
import {go, inOut, Sound, steps, useScene} from '../../src/time';
import {blinking, Confetti, Face, Fig, Globe, Page, Proof, s, Stars, T, type Mood} from '../tech-facts/art';

/** Voyager 1: the dish, the body and the long arms, about 620 × 480. */
const Probe: React.FC<{mood?: Mood; look?: number; blink?: boolean; dark?: boolean; waves?: number}> = ({mood = 'happy', look, blink, dark, waves}) => { const c = dark ? ['#7C8296', '#59607A', '#8F7B4C'] : ['#F4F4F0', '#AEB6C8', '#E8B73C']; return <g><path d="M60,70 L290,150 M-60,70 L-280,170 M70,40 L300,30" {...s} strokeWidth={12} /><path d="M-60,70 L-280,170" stroke="#C9CDDA" strokeWidth={4} strokeDasharray="12 10" />{[0, 1, 2].map((i) => <rect key={i} x={176 + i * 40} y={92 + i * 14} width={34} height={56} rx={6} fill="#59607A" {...s} />)}<rect x={270} y={4} width={54} height={50} rx={8} fill={c[1]} {...s} /><circle cx={-280} cy={172} r={18} fill={c[1]} {...s} /><path d="M-110,20 H110 L84,130 H-84 Z" fill={c[2]} {...s} strokeWidth={7} /><path d="M-50,24 L-40,126 M50,24 L40,126" {...s} strokeWidth={4} opacity={0.6} /><path d="M-220,-120 Q0,-190 220,-120 Q180,50 0,56 Q-180,50 -220,-120 Z" fill={c[0]} {...s} strokeWidth={7} /><ellipse cy={-122} rx={220} ry={36} fill={dark ? '#6A7086' : '#D5DAE6'} {...s} strokeWidth={6} /><path d="M-70,-122 L0,-216 L70,-122 M0,-216 V-232" fill="none" {...s} strokeWidth={9} /><circle cy={-238} r={15} fill={dark ? '#59607A' : paper.red} {...s} /><Face mood={mood} look={look} blink={blink} y={-28} k={1.15} />{waves === undefined ? null : [0, 1, 2].map((i) => <path key={i} d={`M${-50 - i * 36},${-262 - i * 26} Q0,${-310 - i * 40} ${50 + i * 36},${-262 - i * 26}`} fill="none" stroke={paper.yellow} strokeWidth={12} strokeLinecap="round" opacity={(waves * 3 + 3 - i) % 3 > 1.5 ? 1 : 0.2} />)}</g>; };
const Say: React.FC<{children: string; fill?: string}> = ({children, fill = CREAM}) => <g><path d="M-120,-60 H120 q26,0 26,26 V26 q0,26 -26,26 H-10 L-60,100 L-56,52 H-120 q-26,0 -26,-26 V-34 q0,-26 26,-26 Z" fill={fill} {...s} strokeWidth={6} /><T y={18} size={74} font="hand">{children}</T></g>;

const Hi: React.FC = () => {
	const {t, said} = useScene(), two = said('two'), p = go(t, 0.1, two + 0.4, 0, 1, (u) => u);
	return (
		<>
			<Stars drift={18} /><Fig x={640} y={640} w={660} h={500} k={1.35} at={-1} from="none" turn={-8 + Math.sin(t * 1.4) * 3}><Probe look={-1} mood={t > two ? 'wow' : 'happy'} blink={blinking(t)} waves={t} /></Fig>
			<Fig x={210} y={1330} w={220} h={220} k={1.15} at={-1} from="none"><Globe face="happy" blink={blinking(t, 2)} /></Fig>
			<Page><path d="M310,1230 L560,900" stroke={CREAM} strokeWidth={8} strokeDasharray="4 24" strokeLinecap="round" /></Page><Fig x={350 + p * 90} y={1130 - p * 100} w={310} h={180} at={-1} from="none"><Say>hi!</Say></Fig>
			<Word x={700} y={1230} at={two - 0.1} size={150} colour={paper.yellow}>2 days</Word><Label x={730} y={1380} at={two + 0.2} size={50} turn={-2}>there and back</Label>
		</>
	);
};

const Small: React.FC = () => {
	const {t, said} = useScene(), all = said('together'), kb = said('kilobytes'), ph = said('photo');
	return (
		<>
			<Ransom x={540} y={260} size={190} width={760} at={said('1977') - 0.2} seed={6}>1977</Ransom>
			<Fig x={640} y={590} w={660} h={500} k={0.88} at={0.15} from="right"><Probe mood={t > ph ? 'smug' : 'happy'} blink={blinking(t)} /></Fig>
			{t < ph - 0.35 ? <>{[0, 1, 2].map((i) => <Fig key={i} x={450 + i * 190} y={970} w={170} h={170} at={all - 0.4 + i * 0.14} from="pop" sound="pop"><rect x={-72} y={-62} width={144} height={124} rx={14} fill="#4C5B7A" {...s} strokeWidth={6} />{[0, 1, 2].map((k) => <circle key={k} cx={-38 + k * 38} cy={-20} r={11} fill={steps(t * 1.3 + i + k, 5) % 3 ? paper.green : paper.yellow} {...s} strokeWidth={3} />)}<path d="M-46,24 H46" {...s} strokeWidth={8} /></Fig>)}<Word x={630} y={1210} at={kb - 0.3} size={96} colour={paper.navy}>under 70 KB</Word></> : <>
				<Fig x={450} y={1110} w={200} h={120} at={ph - 0.35} from="left"><rect x={-28} y={-24} width={56} height={48} rx={8} fill="#4C5B7A" {...s} /></Fig><Label x={440} y={1235} at={ph - 0.3} size={40} turn={-2}>all of Voyager</Label>
				<Photo x={790} y={1090} width={290} height={290} at={ph - 0.15} from="right" turn={3} colour="#8FC1D4"><svg width={290} height={290} viewBox="0 0 290 290"><circle cx={220} cy={64} r={34} fill={paper.yellow} /><path d="M0,230 L90,120 L160,200 L210,150 L290,240 V290 H0 Z" fill={paper.green} /></svg></Photo><Label x={735} y={1315} at={ph + 0.1} size={38} turn={2} colour={paper.yellow}>1 photo: megabytes</Label></>}
		</>
	);
};

const Day: React.FC = () => {
	const {t, said} = useScene(), l = said('light'), d = said('day'), p = go(t, l - 0.1, 2.2, 0, 1, inOut), x = 300 + p * 330, y = 1180 - p * 400;
	return (
		<>
			<Stars seed={5} drift={8} /><Ransom x={540} y={260} size={170} width={900} at={0.2} seed={2} pace={0.03}>NOV 18, 2026</Ransom>
			<Fig x={190} y={1300} w={220} h={220} k={1.1} at={0.1} from="left"><Globe face="happy" blink={blinking(t, 2)} /></Fig><Fig x={780 + go(t, 0, 4) * 20} y={620} w={660} h={500} k={0.8} at={0.15} from="right" turn={-8}><Probe look={-1} blink={blinking(t)} /></Fig>
			<Page><path d="M300,1190 L660,760" stroke={CREAM} strokeWidth={8} strokeDasharray="3 24" strokeLinecap="round" />{t > l - 0.1 ? <path d={`M300,1190 L${x},${y}`} stroke={paper.yellow} strokeWidth={26} strokeLinecap="round" /> : null}</Page>
			{t > l - 0.1 ? <Fig x={x} y={y} w={180} h={180} k={0.9} from="none"><path d="M0,-84 L20,-50 L58,-62 L52,-22 L84,0 L52,22 L58,62 L20,50 L0,84 L-20,50 L-58,62 L-52,22 L-84,0 L-52,-22 L-58,-62 L-20,-50 Z" fill={paper.yellow} {...s} strokeWidth={6} /><Face mood="wow" k={0.72} y={2} /></Fig> : null}<Sound name="whoosh" at={l} />
			<Word x={630} y={1130} at={d - 0.1} size={104} colour={paper.yellow}>1 light-day</Word><Label x={650} y={1290} at={d + 0.25} size={56} turn={-2}>25.9 billion km</Label>
		</>
	);
};

const Hello: React.FC = () => {
	const {t, said} = useScene(), a = said('today'), b = said('tomorrow'), c = said('after'), days: [string, number, string][] = [['TODAY', a, 'hello!'], ['TOMORROW', b, '...'], ['DAY AFTER', c, 'hi!']];
	return (
		<>
			<Stars seed={9} />
			{days.map(([name, at, say], i) => <React.Fragment key={name}><Put x={540} y={430 + i * 370} at={i ? at - 0.35 : 0.1} from={i % 2 ? 'right' : 'left'} turn={i % 2 ? 1 : -1}><div style={{width: 880, height: 330, background: CREAM, borderRadius: 24, border: `8px solid ${INK}`, boxSizing: 'border-box', overflow: 'hidden', display: 'flex'}}><div style={{width: 300, background: [paper.red, paper.mustard, paper.green][i], color: '#FFF8E7', fontFamily: '"Alfa Slab One"', fontSize: i === 1 ? 40 : i === 2 ? 60 : 72, lineHeight: 1.1, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center'}}>{name}</div></div></Put>
				{i === 1 ? <Fig x={730} y={430 + i * 370} w={660} h={500} k={0.52} at={at - 0.2} from="right"><Probe mood="wow" blink={blinking(t)} waves={t} /></Fig> : <><Fig x={550} y={430 + i * 370} w={220} h={220} k={0.95} at={i ? at - 0.2 : 0.25} from="pop"><Globe face={i ? 'happy' : 'smug'} blink={blinking(t, i)} /></Fig><Fig x={800} y={420 + i * 370} w={310} h={180} k={1} at={i ? at : 0.55} from="pop" sound="pop"><Say fill={i ? paper.yellow : CREAM}>{say}</Say></Fig></>}</React.Fragment>)}
			<Marker kind="arrow" x={210} y={600} width={150} height={70} at={b - 0.2} turn={90} colour={paper.yellow} thick={18} /><Marker kind="arrow" x={210} y={970} width={150} height={70} at={c - 0.2} turn={90} colour={paper.yellow} thick={18} /><Sound name="ding" at={c} volume={0.6} />
		</>
	);
};

const Broke: React.FC = () => {
	const {t, said} = useScene(), d = said('data'), r = said('reset'), b = said('back'), off = t > d && t < b, push = go(t, r, 0.1) - go(t, r + 0.25, 0.25);
	return (
		<>
			<Stars n={40} bottom={1300} />{t < b - 0.1 ? <Ransom x={540} y={260} size={180} width={900} at={d - 0.05} loud seed={4}>NO DATA</Ransom> : <Ransom x={540} y={260} size={190} width={900} at={b - 0.1} seed={5}>IT’S BACK!</Ransom>}
			<Fig x={640} y={t < d ? 680 : 680 + Math.sin(t) * 8} w={660} h={560} k={1} at={0.1} from="right" turn={off ? 12 : -4}><Probe dark={off} mood={off ? 'dead' : t > b ? 'happy' : 'wow'} blink={blinking(t)} waves={off ? undefined : t} /></Fig>
			{t < b - 0.2 ? <Fig x={640} y={1090} w={360} h={220} at={r - 0.5} from="bottom"><rect x={-160} y={10} width={320} height={86} rx={18} fill="#4C5B7A" {...s} strokeWidth={7} /><path d={`M-110,${-50 + push * 40} H110 V14 H-110 Z`} fill={paper.red} {...s} strokeWidth={7} /><T y={6 + push * 24} size={50} font="slab" fill="#FFF8E7">RESET</T></Fig> : null}<Sound name="thud" at={r + 0.05} />{t < r - 0.55 ? <Label x={640} y={1100} at={d + 0.3} size={56} turn={-2} out={r - 0.9}>November 14, 2026</Label> : null}
			{t < b - 0.2 ? <Label x={640} y={1270} at={said('sixteen')} size={50} turn={-2}>16 billion miles away</Label> : <Label x={645} y={1130} at={b} size={40} turn={-2} colour={paper.yellow}>science data: Dec 19, 2026</Label>}{t > b ? <Confetti at={b} /> : null}<Sound name="sparkle" at={b} /><Sound name="wrong" at={d} volume={0.4} />
		</>
	);
};

const End: React.FC = () => {
	const {t, said} = useScene(), you = said('you'), f = said('fifty');
	return (
		<>
			<Stars seed={12} drift={24} /><Ransom x={540} y={260} size={180} width={860} at={f - 0.3} seed={9} pace={0.03}>1977 → NOW</Ransom>
			<Fig x={640} y={740} w={660} h={560} k={1.12} at={0.1} from="right" turn={-6 + Math.sin(t * 1.5) * 3}><Probe look={-1} blink={blinking(t)} waves={t} /></Fig><Fig x={410} y={1080} w={220} h={220} k={0.5} at={0.4} from="pop"><Globe /></Fig>
			<Label x={640} y={1240} at={you + 0.2} size={62} turn={-2} colour={paper.red} ink="#FFF8E7">tell me below</Label><Proof at={you + 0.4}>NASA, Nov and Dec 2026</Proof>
		</>
	);
};

export default {Hi, Small, Day, Hello, Broke, End};
export const Cover: React.FC = () => <><Fig x={600} y={1210} w={660} h={560} k={1.2} from="none" turn={-8}><Probe look={-1} /></Fig><Fig x={210} y={1420} w={220} h={220} k={0.95} from="none"><Globe face="happy" /></Fig></>;
