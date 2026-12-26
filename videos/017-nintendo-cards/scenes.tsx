import React from 'react';
import {CREAM, Cutout, INK, Label, Marker, paper, Put, Ransom, Word} from '../../src/paper/pieces';
import {go, inOut, Sound, spring, useScene} from '../../src/time';
import {blinking, Coin, Confetti, Face, Fig, Limbs, Page, Proof, s, type Mood} from '../tech-facts/art';

type Kind = 'camellia' | 'moon' | 'pine' | 'maple';
/** What is painted on a flower card, inside 200 × 320. `ink` from 0 to 1 paints it. */
const Paint: React.FC<{kind: Kind; ink?: number}> = ({kind, ink = 1}) => { const k = (a: number) => Math.max(0, Math.min(1, ink * 3 - a)); return kind === 'moon' ? <><rect x={-92} y={-152} width={184} height={304} fill="#D7352C" opacity={k(0)} /><circle cy={-60} r={62} fill="#FFF3D0" opacity={k(0.7)} /><path d="M-92,152 V60 Q0,-10 92,60 V152 Z" fill={INK} opacity={k(1.4)} /></> : kind === 'pine' ? <>{[[-40, -90], [44, -50], [-10, 90]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`} opacity={k(i * 0.7)}><path d="M-46,26 Q-50,-30 0,-36 Q50,-30 46,26 Z" fill="#2F5D3A" {...s} strokeWidth={4} /><path d="M0,24 V-30 M-20,24 L-28,-18 M20,24 L28,-18" stroke="#8FCB97" strokeWidth={4} /></g>)}</> : <>{[[-44, -96, 1], [48, -66, 0.8], [6, 96, 0.9]].map(([x, y, z], i) => <g key={i} transform={`translate(${x} ${y}) scale(${z * k(i * 0.6 + 0.4)})`}>{[0, 72, 144, 216, 288].map((a) => kind === 'maple' ? <path key={a} d="M0,0 L-13,-30 L0,-52 L13,-30 Z" transform={`rotate(${a})`} fill={paper.orange} {...s} strokeWidth={4} /> : <circle key={a} cy={-26} r={21} transform={`rotate(${a})`} fill={paper.red} {...s} strokeWidth={4} />)}<circle r={11} fill={paper.yellow} {...s} strokeWidth={3} /></g>)}<path d="M-80,140 Q-60,20 -44,-60 M70,130 Q40,20 48,-30" fill="none" stroke="#2F5D3A" strokeWidth={8} strokeLinecap="round" opacity={0.55 * k(0)} /></>; };
/** A flower card, 240 × 380, with a face in the middle. */
const Card: React.FC<{kind?: Kind; mood?: Mood; look?: number; blink?: boolean; ink?: number; arms?: number; face?: boolean; back?: boolean}> = ({kind = 'camellia', mood = 'happy', look, blink, ink, arms, face = true, back}) => <g>{arms === undefined ? null : <Limbs w={230} top={30} bottom={182} left={arms} right={arms} long={74} />}<rect x={-114} y={-184} width={228} height={368} rx={18} fill={INK} {...s} strokeWidth={6} />{back ? <path d="M-80,-140 L80,140 M80,-140 L-80,140" stroke="#B53A2E" strokeWidth={14} /> : <><rect x={-94} y={-160} width={188} height={320} rx={8} fill="#F6E9C8" /><Paint kind={kind} ink={ink} />{face ? <><ellipse cy={22} rx={70} ry={52} fill="#F6E9C8" opacity={0.95} /><Face mood={mood} look={look} blink={blink} y={16} k={0.95} gap={30} /></> : null}</>}</g>;
const Plane: React.FC<{t: number; mood?: Mood}> = ({t, mood = 'happy'}) => <g><path d="M-210,10 H150" {...s} strokeWidth={10} /><rect x={-150} y={-96} width={300} height={26} rx={12} fill="#F1E0BC" {...s} /><path d="M-110,-70 V30 M110,-70 V30 M-110,-70 L110,30 M110,-70 L-110,30" {...s} strokeWidth={5} /><rect x={-150} y={28} width={300} height={26} rx={12} fill="#F1E0BC" {...s} /><rect x={-74} y={-54} width={148} height={100} rx={34} fill={paper.mustard} {...s} /><Face mood={mood} k={0.78} y={2} look={-1} /><rect x={-246} y={-30} width={36} height={76} rx={8} fill="#F1E0BC" {...s} /><ellipse cx={176} cy={0} rx={12} ry={20 + Math.abs(Math.sin(t * 40)) * 56} fill="#8A5A34" {...s} /></g>;
const Pad: React.FC<{mood?: Mood; blink?: boolean}> = ({mood, blink}) => <g><rect x={-190} y={-84} width={380} height={168} rx={26} fill="#C9CDDA" {...s} strokeWidth={7} /><path d="M-148,-14 h26 v-26 h28 v26 h26 v28 h-26 v26 h-28 v-26 h-26 Z" fill={INK} /><circle cx={112} cy={24} r={24} fill={paper.red} {...s} /><circle cx={152} cy={-24} r={24} fill={paper.red} {...s} /><Face mood={mood} blink={blink} x={22} k={0.8} y={4} gap={30} /></g>;

const Older: React.FC = () => {
	const {t, said} = useScene(), a = said('airplane'), g = said('games');
	return (
		<>
			<Fig x={350} y={960} w={300} h={560} k={1.5} at={-1} from="none"><Card arms={40} mood={t > a ? 'smug' : 'happy'} look={1} blink={blinking(t)} /></Fig><Word x={350} y={1370} at={-1} size={150} colour={paper.red}>1889</Word>
			<Fig x={800 + Math.sin(t * 2) * 16} y={650 + Math.sin(t * 3) * 14} w={520} h={260} k={0.98} at={-1} from="none" turn={-6}><Plane t={t} mood={t > a ? 'wow' : 'happy'} /></Fig><Word x={800} y={860} at={a - 0.1} size={130} colour={paper.navy}>1903</Word>
			<Ransom x={540} y={340} size={190} width={920} at={-1} seed={3}>OLDER THAN</Ransom>
			<Fig x={800} y={1150} w={420} h={200} k={0.95} at={g - 0.55} from="right"><Pad mood="sad" /></Fig><Marker kind="cross" x={800} y={1150} width={340} height={230} at={g + 0.05} thick={24} />
		</>
	);
};

const Kyoto: React.FC = () => {
	const {t, said} = useScene(), c = said('cards'), h = said('hanafuda'), y = said('Yamauchi'), ink = go(t, y, Math.max(1.2, c - y + 0.9), 0, 1, (u) => u);
	return (
		<>
			{t < h - 0.15 ? <Ransom x={540} y={260} size={180} width={900} at={0.2} seed={6} pace={0.03}>KYOTO, 1889</Ransom> : <Ransom x={540} y={260} size={190} width={900} at={h - 0.15} loud seed={2} pace={0.03}>HANAFUDA</Ransom>}
			<Fig x={640} y={740} w={260} h={400} k={1.75} at={0.2} from="bottom"><Card ink={ink} face={t > h - 0.2} mood="happy" blink={blinking(t)} /></Fig>
			{ink > 0 && ink < 1 ? <Put x={720 + Math.sin(t * 5) * 110} y={560 + ink * 330 + Math.cos(t * 7) * 40} from="none"><Cutout of="paintbrush" size={280} /></Put> : null}<Sound name="marker" at={y} /><Sound name="marker" at={y + 0.8} />
			<Put x={410} y={600} at={0.5} from="left"><Cutout of="red-paper-lantern" size={180} /></Put><Label x={640} y={1190} at={y} size={50} turn={-2} colour={paper.yellow} out={h - 0.3}>Fusajiro Yamauchi</Label><Label x={640} y={1200} at={h} size={62} turn={-2}>“flower cards”</Label>
		</>
	);
};

const Hit: React.FC = () => {
	const {t, said} = useScene(), g = said('Gamblers'), d = said('decades'), kinds: Kind[] = ['camellia', 'moon', 'pine', 'maple'];
	return (
		<>
			<Ransom x={540} y={290} size={190} width={900} at={t < d ? 0.15 : d} seed={t < d ? 3 : 9} pace={0.03}>{t < d ? 'A BIG HIT' : 'MORE CARDS'}</Ransom>
			<Page><ellipse cx={540} cy={1180} rx={560} ry={330} fill="#8A5A34" {...s} strokeWidth={9} /><ellipse cx={540} cy={1150} rx={510} ry={280} fill="#A9713F" {...s} strokeWidth={5} /></Page>
			{kinds.map((k, i) => <Fig key={k} x={210 + i * 220} y={1090 + (i % 2) * 40} w={260} h={400} k={0.86} at={g + i * 0.13} from="top" turn={-12 + i * 8} sound="thud"><Card kind={k} mood={(['happy', 'smug', 'wow', 'happy'] as Mood[])[i]} blink={blinking(t, i)} /></Fig>)}
			{Array.from({length: 7}, (_, i) => { const at = g + 0.5, j = Math.max(0, Math.sin((t - at) * 5 + i)) * 60; return <Fig key={i} x={150 + i * 130} y={1340 - (i % 2) * 40 - j} w={100} h={100} k={0.95} at={at + i * 0.04} from="pop" sound={i % 3 ? false : 'pop'}><Coin /></Fig>; })}
			{['man', 'woman', 'old-man', 'person-beard'].map((of, i) => <Put key={of} x={180 + i * 240} y={640 - Math.abs(Math.sin(t * 5 + i)) * 24} at={0.05 + i * 0.08} from="top"><Cutout of={of} size={210} /></Put>)}
			{t > d ? Array.from({length: 10}, (_, i) => <Fig key={i} x={130 + i * 92} y={840 + (i % 2) * 26} w={260} h={400} k={0.42} at={d + i * 0.08} from="top" turn={(i % 3) * 9 - 9}><Card kind={kinds[i % 4]} face={false} /></Fig>) : null}
		</>
	);
};

const Shop: React.FC = () => {
	const {t, said} = useScene(), d = said('Disney');
	return (
		<>
			<Ransom x={540} y={290} size={210} width={700} at={0.15} seed={8}>1959</Ransom>
			<Page>{[720, 1090].map((y) => <rect key={y} x={90} y={y} width={900} height={40} fill="#8A5A34" {...s} strokeWidth={7} />)}</Page>
			{Array.from({length: 10}, (_, i) => { const x = 180 + (i % 5) * 180, y = i < 5 ? 610 : 980; return <Fig key={i} x={x} y={y} w={150} h={210} at={0.2 + i * 0.06} from="top" sound={i % 3 ? false : 'place'}><rect x={-66} y={-92} width={132} height={184} rx={10} fill={[paper.red, paper.blue, paper.yellow, paper.green, paper.purple][(i * 2) % 5]} {...s} strokeWidth={6} /><circle r={40} fill={CREAM} {...s} />{i % 2 ? <path d="M0,-22 l6,14 l16,2 l-12,10 l4,16 l-14,-8 l-14,8 l4,-16 l-12,-10 l16,-2 Z" fill={paper.mustard} /> : <path d="M0,20 q-34,-22 -18,-38 q12,-8 18,8 q6,-16 18,-8 q16,16 -18,38" fill={paper.red} />}</Fig>; })}
			<Put x={170} y={1310} at={0.7} from="left"><Cutout of="girl" size={210} /></Put><Put x={370} y={1310} at={0.8} from="left"><Cutout of="boy" size={210} /></Put>
			<Label x={705} y={1240} at={d - 0.1} size={56} turn={-3} colour={paper.yellow}>Disney cards</Label><Label x={705} y={1350} at={d + 0.35} size={40} turn={2}>made under license</Label><Sound name="ding" at={d} />
		</>
	);
};

const Years: React.FC = () => {
	const {t, said} = useScene(), a = said('Toys'), b = said('games'), y = said('seventy'), yrs = Math.round(go(t, y - 0.3, 0.9, 0, 70, inOut));
	return (
		<>
			{t < y - 0.4 ? <Ransom x={540} y={260} size={170} width={900} at={0.1} seed={4} pace={0.03}>THEN CAME...</Ransom> : <Word x={600} y={290} at={y - 0.4} size={148} colour={paper.red}>{yrs}+ years</Word>}
			{([['1889', 520, 640], ['1960s', 850, 200], ['later', 1120, 200]] as [string, number, number][]).map(([l, yy, w], i) => { const at = [0.05, a - 0.1, b - 0.35][i], g = i ? go(t, at, 0.4) : go(t, 0.1, 0.7); return <React.Fragment key={l}><Page>{t > at ? <rect x={380} y={yy - 60} width={600 * (i ? w / 640 : 1) * g} height={120} rx={14} fill={[paper.red, paper.mustard, paper.teal][i]} {...s} strokeWidth={6} opacity={i ? 1 : 1} /> : null}</Page><Label x={470} y={yy + 105} at={at + 0.1} size={46} turn={-2}>{l}</Label></React.Fragment>; })}
			<Fig x={850} y={520} w={260} h={400} k={0.72} at={0.25} from="right" turn={5}><Card mood={t > y ? 'smug' : 'happy'} blink={blinking(t)} /></Fig><Fig x={620} y={520} w={260} h={400} k={0.56} at={0.4} from="right" turn={-7}><Card kind="moon" face={false} /></Fig>
			<Put x={690} y={850} at={a + 0.05} from="pop" sound="pop"><Cutout of="teddy-bear" size={210} /></Put><Put x={890} y={850} at={a + 0.25} from="pop"><Cutout of="yo-yo" size={180} /></Put><Fig x={770} y={1150} w={420} h={200} k={0.95} at={b - 0.2} from="pop" sound="ding"><Pad blink={blinking(t, 1)} /></Fig>
		</>
	);
};

const End: React.FC = () => {
	const {t, said} = useScene(), st = said('still'), you = said('you'), kinds: Kind[] = ['moon', 'pine', 'maple'];
	return (
		<>
			<Ransom x={540} y={260} size={180} width={900} at={st - 0.2} seed={7} pace={0.03}>STILL MADE!</Ransom>
			{kinds.map((k, i) => <Fig key={k} x={450 + i * 190} y={700 + Math.abs(i - 1) * 40} w={260} h={400} k={1.05} at={0.1 + i * 0.1} from="bottom" turn={-18 + i * 18}><Card kind={k} face={false} /></Fig>)}
			<Fig x={640} y={860} w={320} h={560} k={1.1 + Math.max(0, spring(t, st, 9, 0.4)) * 0.08} at={0.35} from="bottom"><Card arms={130 + Math.sin(t * 8) * 14} mood="happy" look={t > you ? -1 : 0} blink={blinking(t)} /></Fig>{t > st ? <Confetti at={st} n={18} /> : null}
			<Label x={640} y={1260} at={you + 0.2} size={62} turn={-2} colour={paper.navy} ink="#FFF8E7">tell me below</Label><Proof at={you + 0.4}>Nintendo, company history</Proof>
		</>
	);
};
export default {Older, Kyoto, Hit, Shop, Years, End};
export const Cover: React.FC = () => <><Fig x={360} y={1200} w={320} h={560} k={1.25} from="none" turn={-4}><Card arms={40} mood="smug" look={1} /></Fig><Fig x={780} y={1130} w={520} h={260} k={0.95} from="none" turn={-8}><Plane t={0.03} mood="wow" /></Fig></>;
