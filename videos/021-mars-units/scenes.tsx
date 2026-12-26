import React from 'react';
import {CREAM, Cutout, INK, Label, Marker, paper, Put, Ransom, Word} from '../../src/paper/pieces';
import {go, inOut, Sound, steps, useScene} from '../../src/time';
import {blinking, Face, Fig, Page, Proof, s, Stars, T, type Mood} from '../tech-facts/art';

/** The orbiter: a gold box, one long solar wing and a dish, about 560 × 300. */
const Orbiter: React.FC<{mood?: Mood; look?: number; blink?: boolean; hot?: number; puff?: boolean}> = ({mood = 'happy', look, blink, hot = 0, puff}) => <g>{hot ? <path d={`M-110,120 Q-150,${190 + hot * 30} -60,170 Q-30,${230 + hot * 40} 10,172 Q60,${220 + hot * 30} 80,160 Q150,170 120,90 Z`} fill={paper.orange} opacity={hot} {...s} /> : null}<path d="M90,0 H130" {...s} strokeWidth={14} /><rect x={126} y={-58} width={250} height={116} rx={8} fill="#2C69D1" {...s} strokeWidth={7} />{[1, 2, 3, 4].map((i) => <path key={i} d={`M${126 + i * 50},-58 V58`} {...s} strokeWidth={4} />)}<path d="M126,0 H376" {...s} strokeWidth={4} /><rect x={-100} y={-100} width={200} height={210} rx={18} fill={hot > 0.4 ? '#F08A4B' : '#E8B73C'} {...s} strokeWidth={7} /><path d="M-100,-40 L100,-70 M-60,110 L-30,-100" {...s} strokeWidth={3} opacity={0.35} /><path d="M-40,-100 L-60,-150" {...s} strokeWidth={10} /><path d="M-130,-190 Q-60,-120 0,-176 Q-40,-230 -130,-190 Z" fill="#EDEFF5" {...s} strokeWidth={6} /><Face mood={mood} look={look} blink={blink} y={16} k={1.2} />{puff ? <g fill="#fff" {...s} strokeWidth={4}><circle cx={-134} cy={70} r={20} /><circle cx={-170} cy={86} r={14} /><circle cx={-196} cy={70} r={9} /></g> : null}</g>;
const Mars: React.FC<{r?: number; mood?: Mood; blink?: boolean; face?: boolean}> = ({r = 200, mood = 'smug', blink, face = true}) => <g transform={`scale(${r / 200})`}><circle r={200} fill="#D2623A" {...s} strokeWidth={7} /><path d="M-190,-50 Q-90,-90 -10,-60 T190,-60 M-170,100 Q-60,70 40,110 T160,116" fill="none" stroke="#A8452A" strokeWidth={16} strokeLinecap="round" />{[[-90, -120, 26], [110, -130, 18], [130, 30, 24], [-130, 40, 18]].map(([x, y, q], i) => <circle key={i} cx={x} cy={y} r={q} fill="#B8502F" stroke={INK} strokeWidth={4} />)}{face ? <Face mood={mood} blink={blink} k={1.5} y={10} /> : null}</g>;
const Ruler: React.FC<{unit: string; fill: string; n: number; mood?: Mood; blink?: boolean}> = ({unit, fill, n, mood, blink}) => <g><rect x={-90} y={-290} width={180} height={580} rx={18} fill={fill} {...s} strokeWidth={7} />{Array.from({length: n}, (_, i) => <path key={i} d={`M-90,${-250 + (i * 500) / (n - 1)} h${i % 2 ? 26 : 46}`} {...s} strokeWidth={6} />)}<g transform="translate(18 -60)"><Face mood={mood} blink={blink} k={0.95} /></g><T x={18} y={120} size={84} font="slab">{unit}</T></g>;

const Lost: React.FC = () => {
	const {t, said} = useScene(), m = said('mix-up'), l = said('lost');
	return (
		<>
			<Stars /><Ransom x={540} y={330} size={230} width={920} at={-1} loud seed={2}>LOST</Ransom>
			<Fig x={850} y={1220} w={420} h={420} k={1.5} at={-1} from="none"><Mars mood={t > m ? 'wow' : 'smug'} blink={blinking(t, 1)} /></Fig>
			<Fig x={380 + t * 14} y={740 + t * 16} w={780} h={480} k={0.98} at={-1} from="none" turn={-10 + Math.sin(t * 3) * 5}><Orbiter mood={t > l + 0.3 ? 'wow' : 'happy'} look={1} blink={blinking(t)} /></Fig>
			<Word x={250} y={1130} at={m - 0.35} size={150} colour={paper.orange} turn={-10}>lb?</Word><Word x={300} y={1310} at={m - 0.05} size={150} colour={paper.blue} turn={8}>N?</Word>
		</>
	);
};

const Silence: React.FC = () => {
	const {t, said} = useScene(), o = said('Orbiter'), si = said('silence'), go1 = go(t, 0.2, si - 0.3, 0, 1, inOut), flat = t > si - 0.25;
	return (
		<>
			<Stars seed={4} bottom={1000} /><Ransom x={540} y={260} size={170} width={900} at={0.15} seed={6} pace={0.03}>SEPT 23, 1999</Ransom>
			{flat ? null : <Fig x={120 + go1 * 560} y={600 + Math.sin(t * 2) * 8} w={780} h={480} k={0.6} at={-1} from="none"><Orbiter look={1} blink={blinking(t)} /></Fig>}
			<Fig x={810} y={640} w={420} h={420} k={1.15} at={0.1} from="right"><Mars mood={flat ? 'wow' : 'smug'} blink={blinking(t, 1)} /></Fig><Label x={330} y={800} at={o - 0.1} size={46} turn={-3} out={si - 0.4}>Mars Climate Orbiter</Label>
			<Fig x={540} y={1160} w={860} h={430} k={1.02} at={0.2} from="bottom"><rect x={-410} y={-200} width={820} height={380} rx={34} fill="#C9CDDA" {...s} strokeWidth={8} /><rect x={-370} y={-164} width={740} height={308} rx={20} fill="#12251F" {...s} strokeWidth={6} /><path d={'M-350,0 ' + Array.from({length: 71}, (_, i) => { const x = -350 + i * 10, live = !flat || x < 350 - (t - si + 0.25) * 900; return `L${x},${live ? Math.sin(i * 0.9 + t * 14) * 74 * Math.abs(Math.sin(i * 0.17 + t)) : 0}`; }).join(' ')} fill="none" stroke={flat ? '#FF8A73' : '#9BF0D0'} strokeWidth={10} strokeLinejoin="round" />{t > si + 0.35 ? <T y={-70} size={76} font="slab" fill="#FF8A73">NO SIGNAL</T> : null}</Fig><Sound name="wrong" at={si - 0.1} volume={0.5} />{[0.7, 1.5, 2.3].map((a) => <Sound key={a} name="tick" at={a} volume={0.4} />)}
		</>
	);
};

const Units: React.FC = () => {
	const {t, said} = useScene(), p = said('pounds'), n = said('newtons');
	return (
		<>
			<Ransom x={540} y={260} size={180} width={900} at={n - 0.1} loud seed={5} pace={0.03}>NOT THE SAME</Ransom>
			<Fig x={470} y={800} w={220} h={620} k={1.12} at={0.2} from="left" turn={-4}><Ruler unit="lbf" fill={paper.orange} n={7} mood={t > n ? 'wow' : 'happy'} blink={blinking(t)} /></Fig><Fig x={860} y={800} w={220} h={620} k={1.12} at={said('other') - 0.2} from="right" turn={4}><Ruler unit="N" fill="#7FB4F0" n={13} mood={t > n ? 'wow' : 'happy'} blink={blinking(t, 1)} /></Fig>
			<Label x={470} y={1230} at={p - 0.1} size={46} turn={-3}>pounds of force</Label><Label x={800} y={1320} at={n - 0.1} size={52} turn={2}>newtons</Label><Word x={665} y={800} at={n + 0.05} size={250} colour={paper.red}>≠</Word><Sound name="wrong" at={n + 0.1} volume={0.5} />
		</>
	);
};

const Wrong: React.FC = () => {
	const {t, said} = useScene(), w = said('wrong'), f = said('four'), p = go(t, 0.4, f + 0.2, 0, 1, (u) => u), at = (u: number) => [130 + u * 640, 560 + u * 250 + u * u * 330] as const, [x, y] = at(p), pts = Array.from({length: 40}, (_, i) => at((i / 39) * p)).map((q) => q.join(',')).join(' L');
	return (
		<>
			<Stars seed={8} /><Ransom x={540} y={260} size={180} width={900} at={0.1} seed={9} pace={0.03}>NOBODY SAW</Ransom>
			<Fig x={910} y={1060} w={420} h={420} k={0.95} at={0.15} from="right"><Mars mood="smug" blink={blinking(t, 1)} /></Fig>
			<Page><path d="M130,560 Q480,660 900,730" fill="none" stroke="#8FCB97" strokeWidth={14} strokeDasharray="4 30" strokeLinecap="round" /><path d={`M${pts}`} fill="none" stroke={paper.red} strokeWidth={14} strokeLinecap="round" /></Page>
			<Label x={820} y={610} at={0.4} size={46} turn={7}>the plan</Label><Label x={240} y={970} at={w - 0.1} size={42} turn={-3} colour={paper.red} ink="#FFF8E7">the real path</Label>
			<Fig x={x} y={y} w={780} h={480} k={0.44} at={0.2} from="pop"><Orbiter puff={steps(t, 3) % 3 === 0} look={1} mood={t > w ? 'wow' : 'happy'} /></Fig>{[0.8, 1.8, 2.8, 3.8].map((a) => <Sound key={a} name="tick" at={a} volume={0.5} />)}
			<Word x={370} y={1290} at={f - 0.1} size={170} colour={paper.yellow}>× 4.45</Word>
		</>
	);
};

const Low: React.FC = () => {
	const {t, said} = useScene(), a = said('226'), b = said('57'), l = said('low'), drop = go(t, b - 0.7, 0.9, 0, 1, inOut), y = 520 + drop * 470, hot = Math.max(0, Math.min(1, (t - b) * 1.6)), gone = t > l + 0.35;
	return (
		<>
			<Stars seed={3} bottom={1000} /><Page><path d="M-60,1500 Q540,1130 1140,1500 V1940 H-60 Z" fill="#D2623A" {...s} strokeWidth={9} /><path d="M-60,1330 Q540,1000 1140,1330" fill="none" stroke="#F4A878" strokeWidth={26} opacity={0.45} /><path d="M60,560 H1020" stroke="#8FCB97" strokeWidth={10} strokeDasharray="30 22" opacity={t > a - 0.2 ? 1 : 0} /><path d="M60,1040 H1020" stroke={paper.red} strokeWidth={10} strokeDasharray="30 22" opacity={t > b - 0.2 ? 1 : 0} /></Page>
			<Label x={250} y={470} at={a - 0.2} size={58} turn={-2}>plan: 226 km</Label><Label x={250} y={950} at={b - 0.2} size={58} turn={-2} colour={paper.red} ink="#FFF8E7">real: 57 km</Label>
			{gone ? <Put x={690} y={980} from="none" scale={go(t, l + 0.35, 0.3, 0.4, 1.4)}><Cutout of="collision" size={330} edge={11} /></Put> : <Fig x={690} y={y} w={780} h={520} k={0.78} at={0.1} from="left" turn={drop * 14 + (hot ? Math.sin(t * 50) * 4 : 0)}><Orbiter hot={hot} mood={t > b - 0.5 ? 'wow' : 'happy'} blink={blinking(t)} /></Fig>}
			<Ransom x={540} y={280} size={200} width={900} at={l - 0.25} loud seed={7} pace={0.03}>TOO LOW</Ransom><Sound name="whistle" at={b - 0.7} volume={0.6} /><Sound name="thud" at={l + 0.4} />
		</>
	);
};

const End: React.FC = () => {
	const {t, said} = useScene(), m = said('125'), te = said('teacher'), u = said('units'), f = said('forgets');
	return (
		<>
			<Word x={600} y={280} at={m - 0.2} size={118} colour={paper.red}>$125 million</Word>
			<Fig x={660} y={720} w={680} h={560} k={1} at={0.15} from="right"><rect x={-310} y={-250} width={620} height={480} rx={10} fill="#8A5A34" {...s} strokeWidth={8} /><rect x={-280} y={-220} width={560} height={420} fill="#2F5D4A" {...s} />{t > te - 0.3 ? <><T x={-30} y={-60} size={130} font="hand" fill="#fff">{'5 '}</T><T x={90} y={-60} size={130} font="hand" fill={t > u ? paper.yellow : '#FF9C7A'}>{t > u - 0.1 ? 'km' : '?'}</T></> : null}{t > u ? <T y={110} size={72} font="hand" fill="#fff">write the units!</T> : null}</Fig><Sound name="marker" at={te} /><Sound name="ding" at={u} volume={0.6} />
			{t > u ? <Marker kind="circle" x={752} y={620} width={190} height={170} at={u} colour={paper.yellow} thick={12} /> : null}<Put x={450} y={1060} at={te - 0.35} from="left"><Cutout of="teacher" size={290} edge={11} /></Put><Fig x={800} y={1100} w={780} h={480} k={0.44} at={0.4} from="right"><Orbiter mood="sad" blink={blinking(t)} /></Fig>
			<Label x={650} y={1275} at={f - 0.1} size={62} turn={-2} colour={paper.red} ink="#FFF8E7">tag them below</Label><Proof at={f + 0.15}>NASA mishap report, 1999</Proof>
		</>
	);
};
void CREAM;
export default {Lost, Silence, Units, Wrong, Low, End};
export const Cover: React.FC = () => <><Fig x={820} y={1330} w={420} h={420} k={1.05} from="none"><Mars mood="smug" /></Fig><Fig x={400} y={1080} w={780} h={480} k={0.95} from="none" turn={-8}><Orbiter mood="wow" look={1} /></Fig></>;
