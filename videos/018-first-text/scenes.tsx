import React from 'react';
import {CREAM, Cutout, INK, Label, Marker, paper, Put, Ransom, Word} from '../../src/paper/pieces';
import {go, inOut, rand, Sound, spring, steps, useScene} from '../../src/time';
import {blinking, Confetti, Face, Fig, OldComputer, Page, Proof, s, Snow, T, type Mood} from '../tech-facts/art';

/** The phone of 1992: a heavy box with a handset on top, about 420 × 460. */
const Phone: React.FC<{mood?: Mood; look?: number; blink?: boolean; lit?: boolean; hat?: boolean}> = ({mood = 'happy', look, blink, lit, hat}) => <g><path d="M166,60 C250,80 240,-40 196,-60 C170,-80 230,-110 178,-128" fill="none" {...s} strokeWidth={18} /><path d="M166,60 C250,80 240,-40 196,-60 C170,-80 230,-110 178,-128" fill="none" stroke="#6E7390" strokeWidth={8} strokeDasharray="8 7" /><rect x={-165} y={-90} width={330} height={290} rx={30} fill="#5A6078" {...s} strokeWidth={7} /><rect x={-135} y={-62} width={270} height={74} rx={12} fill={lit ? '#C8F27A' : '#8FA36B'} {...s} />{lit ? <T y={-12} size={38}>1 message</T> : <T y={-12} size={38} opacity={0.6}>- - - -</T>}<rect x={-104} y={26} width={208} height={156} rx={50} fill="#D9DCE6" /><Face mood={mood} look={look} blink={blink} y={98} k={1.15} /><path d="M-190,-120 Q-196,-176 -130,-172 H130 Q196,-176 190,-120 L120,-112 Q110,-138 80,-138 H-80 Q-110,-138 -120,-112 Z" fill="#3A3F55" {...s} strokeWidth={7} /><path d="M150,-172 V-262" {...s} strokeWidth={14} /><circle cx={150} cy={-266} r={12} fill={paper.red} {...s} strokeWidth={4} />{hat ? <g transform="translate(-60 -176) rotate(-10)"><path d="M-78,0 Q-40,-120 74,-96 Q40,-70 78,0 Z" fill={paper.red} {...s} strokeWidth={6} /><rect x={-92} y={-14} width={184} height={36} rx={18} fill="#fff" {...s} /><circle cx={78} cy={-94} r={22} fill="#fff" {...s} /></g> : null}</g>;
/** The message itself: a yellow bubble, about 700 × 330. */
const Msg: React.FC<{children: string[]; w?: number; fill?: string}> = ({children, w = 700, fill = CREAM}) => <g><path d={`M${-w / 2 + 40},-130 H${w / 2 - 40} q40,0 40,40 V60 q0,40 -40,40 H20 L-70,170 L-60,100 H${-w / 2 + 40} q-40,0 -40,-40 V-90 q0,-40 40,-40 Z`} fill={fill} {...s} strokeWidth={7} />{children.map((c, i) => <T key={i} y={children.length > 1 ? -28 + i * 92 : 14} size={children.length > 1 ? 86 : 100} font="round" fill={i ? '#2E7D4F' : paper.red}>{c}</T>)}</g>;
const Letter: React.FC = () => <g><path d="M-190,-40 H-110 M-210,0 H-110 M-180,40 H-110" {...s} stroke={CREAM} strokeWidth={9} opacity={0.8} /><rect x={-90} y={-62} width={190} height={124} rx={12} fill={paper.yellow} {...s} strokeWidth={6} /><path d="M-88,-54 L5,18 L98,-54" fill="none" {...s} strokeWidth={6} /><path d="M5,44 q-26,-18 -14,-30 q10,-6 14,6 q4,-12 14,-6 q12,12 -14,30" fill={paper.red} /></g>;

const First: React.FC = () => {
	const {t, said} = useScene(), m = said('Merry');
	return (
		<>
			<Snow /><Page><path d="M-20,1480 Q260,1380 540,1440 T1100,1420 V1940 H-20 Z" fill="#EAF3FA" /></Page>
			<Fig x={540} y={1130} w={480} h={580} k={1.3} at={-1} from="none" turn={t > m ? Math.sin(t * 34) * 3 * Math.max(0, 1 - (t - m)) : 0}><Phone hat lit={t > m} mood={t > m ? 'wow' : 'happy'} look={0} blink={blinking(t)} /></Fig>
			{t < m ? <Fig x={540} y={520} w={740} h={330} k={1.05} at={-1} from="none"><Msg fill="#DDE7F2">{['. . .'.slice(0, 1 + (steps(t, 5) % 3) * 2)]}</Msg></Fig> : <Fig x={540} y={500} w={740} h={330} k={1.22} at={m} from="pop" sound="ding"><Msg>{['Merry', 'Christmas!']}</Msg></Fig>}
		</>
	);
};

const Neil: React.FC = () => {
	const {t, said} = useScene(), p = said('Papworth'), e = said('England');
	return (
		<>
			<Ransom x={540} y={270} size={170} width={900} at={0.2} seed={4} pace={0.03}>DEC 3, 1992</Ransom>
			<Fig x={730} y={700} w={460} h={440} k={1.15} at={0.35} from="right"><OldComputer glow="#17324A"><g transform="translate(0 -46)"><T y={-20} size={40} fill="#9BF0D0">SMS TEST</T><T y={44} size={40} fill="#9BF0D0">{steps(t, 3) % 2 ? '> _' : '>'}</T></g></OldComputer></Fig>
			<Put x={440} y={760} at={p - 0.3} from="left"><Cutout of="man-technologist" size={330} edge={11} /></Put><Put x={900} y={1160} at={e - 0.4} from="bottom"><Cutout of="christmas-tree" size={270} /></Put>
			<Label x={600} y={1040} at={p} size={62} turn={-3} colour={paper.yellow}>Neil Papworth</Label><Label x={590} y={1190} at={e} size={50} turn={2}>engineer, England</Label><Word x={410} y={520} at={said('22') - 0.05} size={130} colour={paper.yellow}>22</Word>
		</>
	);
};

const Send: React.FC = () => {
	const {t, said} = useScene(), ty = said('type'), c = said('computer'), send = said('sends') , text = 'Merry Christmas', n = Math.floor(go(t, said('writes') - 0.1, Math.max(0.6, send - said('writes') - 0.2), 0, text.length, (u) => u)), hit = go(t, send, 0.08) - go(t, send + 0.18, 0.2), fly = go(t, send + 0.15, 0.8, 0, 1, (u) => u * u), second = t > c - 0.5;
	return second ? (
		<>
			<Fig x={540} y={640} w={460} h={440} k={1.9} at={c - 0.5} from="bottom"><OldComputer glow="#17324A"><g transform="translate(0 -46)"><T y={-14} size={38} fill="#9BF0D0">{text.slice(0, n) + (steps(t, 4) % 2 ? '_' : ' ')}</T></g></OldComputer></Fig>
			<Fig x={540} y={1260 + hit * 26} w={460} h={220} k={1.15} at={c - 0.2} from="bottom"><rect x={-215} y={-74 + hit * 26} width={430} height={170 - hit * 26} rx={28} fill="#A3322B" {...s} strokeWidth={7} /><rect x={-215} y={-96 + hit * 30} width={430} height={150} rx={28} fill={paper.red} {...s} strokeWidth={7} /><T y={8 + hit * 30} size={92} font="slab" fill="#FFF8E7">SEND</T></Fig><Sound name="thud" at={send} volume={0.8} />
			{t > send + 0.15 ? <Fig x={540 + fly * 620} y={600 - fly * 420} w={420} h={160} k={1.2 + fly * 0.4} from="none" turn={-32}><Letter /></Fig> : null}<Sound name="whoosh" at={send + 0.2} />
		</>
	) : (
		<><Ransom x={540} y={300} size={180} width={900} at={ty - 0.2} seed={8}>NO TYPING</Ransom><Fig x={540} y={860} w={480} h={580} k={1.4} at={0.1} from="left"><Phone mood="sad" blink={blinking(t)} /></Fig><Marker kind="cross" x={540} y={900} width={520} height={520} at={ty} thick={30} /></>
	);
};

const Party: React.FC = () => {
	const {t, said} = useScene(), ph = said('phone'), j = said('Jarvis'), pa = said('party'), arrive = ph + 0.15, p = go(t, 0.05, arrive, 0, 1, inOut), crowd: [string, number, number][] = [['woman-office-worker', 170, 1190], ['man-office-worker', 910, 1190], ['santa-claus', 200, 890], ['woman-dancing', 880, 880]];
	return (
		<>
			<Page><path d="M-20,150 Q270,330 540,190 T1100,150" fill="none" stroke="#2F5D3A" strokeWidth={14} />{Array.from({length: 13}, (_, i) => { const u = i / 12, x = u * 1080, y = 160 + Math.sin(u * 6.28) * 60 + (u < 0.5 ? 40 : 20); return <circle key={i} cx={x} cy={y + 22} r={24} fill={[paper.yellow, '#7FD0E8', '#8FCB97', '#FF9C7A'][(i + steps(t, 3)) % 4]} {...s} />; })}<rect x={90} y={1330} width={900} height={60} rx={14} fill="#C98F4E" {...s} strokeWidth={7} /><path d="M170,1390 V1700 M910,1390 V1700" {...s} strokeWidth={26} /></Page>
			{crowd.map(([of, x, y], i) => <Put key={of} x={x} y={y - Math.abs(Math.sin(t * 5 + i)) * 26} at={0.1 + i * 0.12} from={x < 500 ? 'left' : 'right'}><Cutout of={of} size={270} /></Put>)}
			<Fig x={540} y={1070} w={480} h={580} k={1.02} at={0.15} from="bottom" turn={t > arrive ? Math.sin(t * 34) * 4 * Math.max(0, 1 - (t - arrive)) : 0}><Phone lit={t > arrive} mood={t > arrive ? 'wow' : 'happy'} blink={blinking(t)} /></Fig>
			{p < 1 ? <Fig x={-80 + p * 620} y={420 + p * 460} w={420} h={160} k={1.1 - p * 0.3} from="none" turn={34}><Letter /></Fig> : null}<Sound name="ding" at={arrive} />
			<Label x={540} y={440} at={j - 0.15} size={76} turn={-2} colour={paper.yellow}>Richard Jarvis</Label><Label x={540} y={580} at={said('Vodafone') - 0.05} size={52} turn={1.5}>Vodafone director</Label>{t > pa ? <Confetti at={pa} /> : null}<Sound name="whistle" at={pa} volume={0.4} />
		</>
	);
};

const Heavy: React.FC = () => {
	const {t, said} = useScene(), k = said('kilos'), r = said('reply'), only = said('receive'), land = 0.4, press = Math.max(0, spring(t, land, 12, 0.35)), kg = go(t, land, Math.max(0.5, k - land), 0, 2.1);
	return (
		<>
			<Ransom x={540} y={260} size={180} width={900} at={r - 0.1} seed={5} pace={0.03}>NO REPLY</Ransom>
			<Fig x={640} y={1120 + press * 14} w={620} h={300} k={1} at={0} from="bottom"><rect x={-260} y={-116} width={520} height={44} rx={16} fill="#B9BDCB" {...s} strokeWidth={7} /><path d="M-200,-72 H200 L250,120 H-250 Z" fill={paper.teal} {...s} strokeWidth={7} /><rect x={-140} y={-40} width={280} height={120} rx={18} fill={CREAM} {...s} /><T y={46} size={76} font="slab">{`${kg.toFixed(1)} kg`}</T></Fig>
			<Fig x={640} y={730 + press * 14} w={480} h={580} k={0.98} at={0.1} from="top" sound="thud"><Phone lit mood={t > only ? 'sleep' : t > r - 0.2 ? 'sad' : 'happy'} blink={blinking(t)} /></Fig>
			<Label x={640} y={1330} at={only - 0.1} size={58} turn={-2} colour={paper.yellow}>receive only</Label>
		</>
	);
};

const Call: React.FC = () => {
	const {t, said} = useScene(), c = said('call'), w = said('worked'), ring = Math.sin(t * 40) * 6 * (steps(t, 2) % 2 && t < w ? 1 : 0);
	return (
		<>
			<Ransom x={540} y={290} size={200} width={920} at={w - 0.1} loud seed={3} pace={0.03}>IT WORKED!</Ransom>
			<Put x={540} y={940} at={0.1} from="bottom" turn={ring}><Cutout of="telephone" size={700} edge={11} /></Put><Put x={250} y={620} at={c - 0.4} from="left"><Cutout of="man-office-worker" size={280} /></Put><Put x={830} y={620} at={c - 0.2} from="right"><Cutout of="man-technologist" size={280} /></Put>
			{t > c && t < w ? [0, 1, 2].map((i) => <Page key={i}><path d={`M${400 + i * 100},${600 - Math.sin(t * 14 + i) * 24} q30,-40 60,0`} fill="none" stroke={CREAM} strokeWidth={16} strokeLinecap="round" /></Page>) : null}<Sound name="ding" at={0.4} volume={0.6} /><Sound name="ding" at={c} volume={0.6} />
			<Label x={500} y={1370} at={c} size={52} turn={-2}>reply button: a phone call</Label>{t > w ? <Confetti at={w} /> : null}<Sound name="sparkle" at={w} />
		</>
	);
};

const End: React.FC = () => {
	const {t, said} = useScene(), you = said('you');
	return (
		<>
			<Snow n={30} /><Ransom x={420} y={300} size={180} width={640} at={0.3} seed={7}>LAST TEXT?</Ransom>
			<Fig x={650} y={890} w={480} h={580} k={1.02} at={0.15} from="right"><Phone hat lit mood="happy" look={-1} blink={blinking(t)} /></Fig><Fig x={600} y={510} w={740} h={330} k={0.52} at={0.5} from="pop"><Msg>{['...?']}</Msg></Fig>
			<Label x={640} y={1250} at={you + 0.2} size={62} turn={-2} colour={paper.red} ink="#FFF8E7">tell me below</Label><Proof at={you + 0.4}>Vodafone, NPR, CBC</Proof>
		</>
	);
};
void rand; void INK;
export default {First, Neil, Send, Party, Heavy, Call, End};
export const Cover: React.FC = () => <><Fig x={640} y={1310} w={480} h={580} k={0.95} from="none"><Phone hat lit mood="wow" /></Fig><Fig x={390} y={960} w={740} h={330} k={0.78} from="none" turn={-4}><Msg>{['Merry', 'Christmas!']}</Msg></Fig></>;
