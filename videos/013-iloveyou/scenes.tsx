import React from 'react';
import {CREAM, Cutout, INK, Label, paper, Put, Ransom, Stamp, Word} from '../../src/paper/pieces';
import {go, inOut, rand, Sound, spring, useScene} from '../../src/time';
import {blinking, Face, Fig, OldComputer, Page, Proof, s, T, type Mood} from '../tech-facts/art';

const PINK = '#F5B7C4', HEART = 'M0,34 C-46,2 -40,-36 -14,-36 C-4,-36 0,-26 0,-22 C0,-26 4,-36 14,-36 C40,-36 46,2 0,34 Z';
/** The love letter, 300 × 210. `open` lifts the flap, `evil` shows what it is. */
const Letter: React.FC<{mood?: Mood; open?: number; evil?: number; look?: number; blink?: boolean; face?: boolean}> = ({mood = 'happy', open = 0, evil = 0, look, blink, face = true}) => (
	<g>
		{evil > 0.4 ? <g>{[-1, 1].map((n) => <path key={n} d={`M${n * 92},-96 Q${n * 96},-160 ${n * 140},-166 Q${n * 128},-126 ${n * 132},-92 Z`} fill={paper.red} {...s} />)}<path d="M140,70 C220,80 190,-10 232,-20" fill="none" {...s} strokeWidth={13} /><path d="M232,-20 l-26,2 l20,-34 l22,28 Z" fill={paper.red} {...s} /></g> : null}
		<rect x={-150} y={-105} width={300} height={210} rx={16} fill={evil > 0.4 ? '#E4727F' : PINK} {...s} strokeWidth={6} /><path d="M-146,100 L-30,-4 M146,100 L30,-4" {...s} opacity={0.5} />
		<path d={`M-146,-98 L0,${22 - open * 130} L146,-98 Z`} fill={evil > 0.4 ? '#C9475A' : '#FAD3DB'} {...s} /><g transform={`translate(0 ${12 - open * 100}) scale(.72)`}><path d={HEART} fill={paper.red} {...s} strokeWidth={7} />{evil > 0.4 ? <path d="M-4,-24 L8,-6 L-8,6 L4,26" fill="none" stroke={INK} strokeWidth={6} /> : null}</g>
		{face ? <Face mood={mood} look={look} blink={blink} y={62} k={0.62} gap={42} /> : null}
	</g>
);
const Heart: React.FC<{k?: number; colour?: string}> = ({k = 1, colour = paper.red}) => <g transform={`scale(${k})`}><path d={HEART} fill={colour} {...s} /></g>;

const LetterScene: React.FC = () => {
	const {t, said} = useScene(), att = said('attacked'), manila = said('Manila'), evil = go(t, att - 0.1, 0.12), shake = evil && t < att + 0.5 ? Math.sin(t * 70) * 12 * (1 - (t - att) * 2) : 0;
	return (
		<div style={{position: 'absolute', inset: 0, transform: `translateX(${shake}px)`}}>
			{t < att - 0.1 ? <Ransom x={540} y={330} size={210} width={900} at={-1} seed={3}>I LOVE YOU</Ransom> : <Ransom x={540} y={330} size={200} width={920} at={att - 0.1} loud pace={0.02} seed={5}>IT’S A TRAP</Ransom>}
			{Array.from({length: 9}, (_, i) => { const u = (t * 0.28 + i / 9) % 1; return <div key={i} style={{position: 'absolute', left: 90 + ((i * 217) % 900), top: 1450 - u * 1000, opacity: Math.min(1, u * 5, (1 - u) * 4), transform: `translate(-50%,-50%) rotate(${Math.sin(t * 2 + i) * 18}deg)`}}><Cutout of={evil ? 'broken-heart' : 'red-heart'} size={70 + (i % 3) * 26} edge={4} /></div>; })}
			<Fig x={540} y={870 + Math.sin(t * 3) * 14} w={520} h={400} k={1.65} at={-1} from="none"><Letter evil={evil} mood={evil ? 'angry' : 'happy'} blink={blinking(t)} /></Fig>
			<Sound name="sparkle" at={0.05} volume={0.4} /><Sound name="thud" at={att} /><Sound name="wrong" at={att + 0.05} volume={0.5} />
			<Stamp x={560} y={1290} at={manila - 0.02} size={104} turn={-6} colour="#7A1220">FROM: MANILA</Stamp>
		</div>
	);
};

const Inbox: React.FC = () => {
	const {t, said} = useScene(), mail = said('email'), subj = said('subject'), love = said('love');
	return (
		<>
			<Ransom x={540} y={250} size={170} width={900} at={0.2} seed={9} pace={0.03}>MAY 4, 2000</Ransom>
			<Fig x={630} y={760} w={500} h={480} k={1.32} at={0.15} from="right"><OldComputer glow="#DCEBE4">{t > mail - 0.1 ? <g transform={`translate(0 ${-48 + (1 - go(t, mail - 0.1, 0.3)) * 60})`}><rect x={-156} y={-104} width={312} height={208} rx={10} fill={CREAM} {...s} strokeWidth={4} /><rect x={-156} y={-104} width={312} height={42} rx={10} fill={paper.navy} /><T y={-74} size={26} fill={CREAM}>1 new email</T><T x={-140} y={-24} size={27} anchor="start">from: a friend</T>{t > subj ? <T x={-140} y={18} size={27} anchor="start">subject:</T> : null}{t > love - 0.25 ? <T y={76} size={46} font="slab" fill={paper.red}>ILOVEYOU</T> : null}</g> : null}</OldComputer></Fig>
			<Put x={860} y={470} at={mail} from="pop" sound="ding"><Cutout of="envelope-with-arrow" size={170} /></Put>
			<Fig x={660} y={1235} w={420} h={300} k={0.95} at={love - 0.1} from="bottom"><Letter mood="happy" blink={blinking(t)} /></Fig>
		</>
	);
};

const Spread: React.FC = () => {
	const {t, said} = useScene(), open = said('Open'), all = said('everyone'), n = Math.floor(go(t, all - 0.5, 1.9, 1, 46, (u) => u * u));
	return (
		<>
			{Array.from({length: Math.max(0, n - 1)}, (_, i) => { const x = 70 + (i % 6) * 188 + (rand(i) - 0.5) * 50, y = 500 + Math.floor(i / 6) * 122 + (rand(i + 9) - 0.5) * 40, born = all - 0.5 + 1.9 * Math.sqrt((i + 1) / 45), p = spring(t, born, 14, 0.6); return p <= 0.01 ? null : <div key={i} style={{position: 'absolute', left: 540 + (x - 540) * p, top: 850 + (y - 850) * p, transform: `translate(-50%,-50%) scale(${p}) rotate(${(rand(i + 3) - 0.5) * 34}deg)`, willChange: 'transform'}}><svg width={170} height={124} viewBox="-160 -117 320 234" style={{overflow: 'visible'}}><Letter evil={1} mood="smug" /></svg></div>; })}
			<Fig x={540} y={870} w={560} h={480} k={n > 8 ? 1.15 : 1.5} at={0.1} from="pop"><Letter open={go(t, open - 0.05, 0.3)} evil={t > open + 0.3 ? 1 : 0} mood={t > open + 0.3 ? 'angry' : 'happy'} /></Fig>
			<Word x={540} y={290} at={all - 0.4} size={240} colour={paper.yellow}>×{n}</Word><Sound name="tear" at={open} volume={0.6} /><Sound name="whoosh" at={all - 0.4} /><Sound name="whoosh" at={all + 0.4} volume={0.8} />
		</>
	);
};

const World: React.FC = () => {
	const {t, said} = useScene(), hours = said('hours'), mil = said('million'), fifty = said('fifty'), from: [number, number] = [815, 800], to: [number, number][] = [[250, 660], [520, 620], [560, 830], [340, 880], [860, 640], [900, 950], [180, 740], [640, 700]];
	return (
		<>
			<Ransom x={540} y={280} size={190} width={900} at={hours - 0.1} out={mil - 0.7} seed={2} pace={0.03}>IN HOURS</Ransom>
			<Put x={540} y={780} at={0.15} from="bottom"><Cutout of="world-map" size={960} /></Put>
			<Page>{to.map(([x, y], i) => { const p = go(t, 0.7 + i * 0.12, 0.7, 0, 1, inOut), mx = (from[0] + x) / 2, my = Math.min(from[1], y) - 130; return p <= 0 ? null : <path key={i} d={`M${from} Q${mx},${my} ${x},${y}`} fill="none" stroke={paper.red} strokeWidth={9} pathLength={1} strokeDasharray={`${p} 2`} strokeLinecap="round" />; })}<g transform={`translate(${from}) scale(${1.1 + Math.sin(t * 8) * 0.14})`}><path d={HEART} fill={paper.red} stroke={CREAM} strokeWidth={8} /></g></Page>
			{to.map(([x, y], i) => <Fig key={i} x={x} y={y} w={110} h={100} at={1.3 + i * 0.12} from="pop" sound={i % 3 ? false : 'pop'}><Heart k={0.95} /></Fig>)}
			<Label x={790} y={905} at={0.45} size={44} turn={-3} colour={paper.yellow}>Manila</Label>
			<Word x={270} y={310} at={mil - 0.5} size={150} colour={paper.navy}>2.5M</Word><Word x={745} y={300} at={fifty - 0.1} size={190} colour={paper.red}>~50M</Word>{t > fifty ? <Label x={540} y={1310} at={fifty + 0.4} size={62} turn={-2}>nobody knows for sure</Label> : null}
		</>
	);
};

const Court: React.FC = () => {
	const {t, said} = useScene(), stud = said('student'), drop = said('dropped'), law = said('law'), flip = Math.floor(Math.max(0, t - law + 0.6) * 4);
	return (
		<>
			{t < law - 0.7 ? <>
				<Fig x={650} y={640} w={460} h={560} k={1.05} at={0.2} from="top" turn={-2}><rect x={-200} y={-250} width={400} height={500} fill={CREAM} {...s} strokeWidth={6} /><T y={-180} size={54} font="slab">CASE FILE</T><rect x={-110} y={-140} width={220} height={220} fill="#CFE0E6" {...s} /><path d="M-78,80 Q-70,-8 0,-8 Q70,-8 78,80 Z" fill={INK} /><circle cy={-54} r={48} fill={INK} /><T y={-34} size={64} fill={CREAM} font="slab">?</T><T y={138} size={36}>a computer student</T><path d="M-150,180 H150 M-150,214 H60" stroke="#A79F8C" strokeWidth={9} /></Fig>
				<Stamp x={650} y={700} at={drop} size={104} turn={-14}>DROPPED</Stamp><Sound name="slide" at={stud} volume={0.4} />
			</> : <>
				<Ransom x={540} y={260} size={200} width={900} at={law - 0.4} loud seed={4} pace={0.03}>NO LAW YET</Ransom>
				<Fig x={640} y={760} w={640} h={520} k={0.97} at={law - 0.65} from="bottom"><path d="M0,190 Q-150,120 -290,170 V-190 Q-150,-240 0,-170 Q150,-240 290,-190 V170 Q150,120 0,190 Z" fill={CREAM} {...s} strokeWidth={7} /><path d="M0,-170 V190" {...s} /><g transform={`scale(${Math.cos((flip % 2) * 0.5)} 1)`}><path d="M0,-170 Q90,-250 200,-228 V130 Q90,110 0,190 Z" fill="#F5EBD0" {...s} opacity={flip % 2 ? 1 : 0} /></g><T x={-145} y={10} size={56} opacity={0.35}>(empty)</T><T x={150} y={10} size={56} opacity={flip % 2 ? 0 : 0.35}>(empty)</T></Fig>
				{[0, 1, 2].map((i) => <Sound key={i} name="slide" at={law - 0.3 + i * 0.5} volume={0.5} />)}<Fig x={690} y={1200} w={420} h={300} k={0.8} at={law + 0.2} from="right"><Letter evil={1} mood="smug" /></Fig>
			</>}
		</>
	);
};

const Law: React.FC = () => {
	const {t, said} = useScene(), next = said('next'), late = said('late'), lines = go(t, 0.5, 1.2, 0, 6, (u) => u);
	return (
		<>
			<Fig x={540} y={720} w={600} h={720} k={1.08} at={0.15} from="top" turn={1}><rect x={-250} y={-320} width={500} height={640} fill="#F5EBD0" {...s} strokeWidth={6} /><rect x={-226} y={-296} width={452} height={592} fill="none" stroke={paper.brown} strokeWidth={5} /><T y={-196} size={72} font="slab">NEW LAW</T>{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M-180,${-120 + i * 46} h${360 * Math.max(0, Math.min(1, lines - i)) * (i === 5 ? 0.6 : 1)}`} stroke="#8C8470" strokeWidth={11} strokeLinecap="round" opacity={lines > i ? 1 : 0} />)}<circle cx={140} cy={226} r={44} fill={paper.red} {...s} /></Fig>
			<Sound name="marker" at={0.5} volume={0.6} /><Stamp x={520} y={900} at={next} size={96} turn={-7} colour="#29335C">JUNE 2000</Stamp>
			<Ransom x={540} y={255} size={200} width={900} at={late - 0.1} loud seed={8} pace={0.03}>TOO LATE</Ransom><Fig x={850 + go(t, late + 0.1, 1.6, 0, 1, inOut) * 380} y={1250 + Math.sin(t * 9) * 14} w={560} h={400} k={0.72} at={late - 0.3} from="left"><Letter evil={1} mood="smug" look={1} /></Fig><Sound name="whistle" at={late} volume={0.35} />
		</>
	);
};

const End: React.FC = () => {
	const {t, said} = useScene(), honest = said('honest'), you = said('you');
	return (
		<>
			<Ransom x={420} y={300} size={190} width={660} at={honest - 0.1} seed={6} pace={0.03}>BE HONEST</Ransom>
			<Fig x={640} y={760} w={520} h={400} k={1.25} at={0.2} from="bottom"><Letter mood="happy" blink={blinking(t)} open={0.16 + Math.sin(t * 5) * 0.12} /></Fig>
			{(['open it', 'delete it'] as const).map((w, i) => <Label key={w} x={[470, 795][i]} y={1150} at={you + i * 0.2} size={54} turn={i ? 3 : -3} colour={i ? CREAM : paper.red} ink={i ? INK : '#FFF8E7'}>{w}</Label>)}
			<Proof at={you + 0.3}>Kaspersky, CBS News</Proof>
		</>
	);
};

export default {Letter: LetterScene, Inbox, Spread, World, Court, Law, End};
export const Cover: React.FC = () => <><Fig x={540} y={1220} w={560} h={440} k={1.55} from="none"><Letter evil={1} mood="angry" /></Fig></>;
