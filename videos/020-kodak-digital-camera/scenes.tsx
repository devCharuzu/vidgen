import React from 'react';
import {CREAM, Cutout, INK, Label, paper, Put, Ransom, Word} from '../../src/paper/pieces';
import {go, inOut, Sound, spring, steps, useScene} from '../../src/time';
import {blinking, Face, Fig, Limbs, Page, Proof, s, T, type Mood} from '../tech-facts/art';

/** The first digital camera: a blue box with a lens on top and a tape in its side, about 420 × 460. */
const Cam: React.FC<{mood?: Mood; look?: number; blink?: boolean; t?: number; dust?: boolean; arms?: number}> = ({mood = 'happy', look, blink, t = 0, dust, arms}) => <g>{arms === undefined ? null : <Limbs w={340} top={60} bottom={190} left={arms} right={arms} long={70} />}<rect x={-170} y={-60} width={340} height={260} rx={16} fill="#4F86B8" {...s} strokeWidth={7} /><rect x={-150} y={-180} width={220} height={122} rx={12} fill="#3A3F55" {...s} strokeWidth={7} /><rect x={-206} y={-160} width={58} height={82} rx={10} fill="#8C93A8" {...s} strokeWidth={6} /><rect x={86} y={-150} width={62} height={92} rx={8} fill="#8C93A8" {...s} /><path d="M100,-150 q-6,-40 24,-46 M124,-150 q20,-30 40,-10" fill="none" {...s} strokeWidth={7} stroke={paper.red} />{[-120, -90, -60].map((x) => <circle key={x} cx={x + 4} cy={-120} r={9} fill={paper.mustard} {...s} strokeWidth={3} />)}<rect x={-20} y={-142} width={70} height={44} rx={6} fill={CREAM} {...s} strokeWidth={4} /><Face mood={mood} look={look} blink={blink} x={-50} y={62} k={1.2} /><rect x={50} y={10} width={106} height={130} rx={10} fill="#2B2A33" /><g transform="translate(103 74)"><rect x={-42} y={-52} width={84} height={104} rx={8} fill="#E6DCC3" {...s} strokeWidth={4} />{[-22, 22].map((y) => <g key={y} transform={`translate(0 ${y}) rotate(${t * 200})`}><circle r={16} fill="#fff" {...s} strokeWidth={4} /><path d="M-10,0 H10 M0,-10 V10" {...s} strokeWidth={4} /></g>)}</g>{dust ? <path d="M-170,-60 L-90,-60 M-170,-60 V10 M-170,-60 L-110,-6 M-150,-60 Q-140,-34 -170,-30 M-120,-60 Q-120,-16 -170,0" fill="none" stroke={CREAM} strokeWidth={5} /> : null}</g>;
const FACE = ['000000000000', '000111111000', '001111111100', '011111111110', '011221122110', '011321132110', '011111111110', '011211112110', '001122221100', '000111111000', '000011110000', '011111111110'];
/** The picture on the TV: grey blocks, filled in row by row. */
const Pixels: React.FC<{p: number; size?: number}> = ({p, size = 22}) => { const n = Math.floor(p * 144); return <g>{Array.from({length: n}, (_, i) => { const c = FACE[Math.floor(i / 12)][i % 12]; return <rect key={i} x={(i % 12 - 6) * size} y={(Math.floor(i / 12) - 6) * size * 0.84} width={size + 0.6} height={size * 0.84 + 0.6} fill={['#4A4D55', '#C9CBD0', '#2B2C31', '#fff'][+c]} />; })}</g>; };
const TV: React.FC<{p: number}> = ({p}) => <g><path d="M-60,-190 L-120,-280 M-60,-190 L20,-290" {...s} strokeWidth={10} /><rect x={-240} y={-190} width={480} height={360} rx={34} fill="#8A5A34" {...s} strokeWidth={8} /><rect x={-206} y={-156} width={320} height={292} rx={30} fill="#1C1E26" {...s} strokeWidth={6} /><g transform="translate(-46 -10)"><Pixels p={p} /></g><circle cx={176} cy={-100} r={26} fill={CREAM} {...s} /><circle cx={176} cy={-24} r={26} fill={CREAM} {...s} /><path d="M146,50 h60 M146,76 h60 M146,102 h60" {...s} strokeWidth={7} /><path d="M-170,170 V214 M170,170 V214" {...s} strokeWidth={18} /></g>;

const Quiet: React.FC = () => {
	const {t, said} = useScene(), q = said('quiet'), d = go(t, q - 0.1, 0.35, 0, 1, (u) => u * u);
	return (
		<>
			<Ransom x={540} y={320} size={180} width={920} at={-1} seed={5} out={q - 0.2}>FIRST EVER</Ransom><Page><path d="M330,-20 L150,1420 H930 L750,-20 Z" fill="#FFF3B0" opacity={0.28} /></Page>
			<Fig x={540} y={920} w={480} h={460} k={1.7} at={-1} from="none"><Cam t={t} mood={t > q - 0.3 ? 'wow' : 'happy'} blink={blinking(t)} /></Fig>
			{t > q - 0.1 ? <Fig x={540} y={920 - (1 - d) * 1300} w={600} h={620} k={1.55} from="none"><path d="M-240,-150 Q-120,-240 0,-226 Q140,-240 240,-140 Q270,60 280,232 Q220,200 170,236 Q110,200 50,238 Q-20,200 -80,238 Q-140,204 -190,236 Q-240,206 -290,230 Q-270,40 -240,-150 Z" fill="#8E2F3C" {...s} strokeWidth={8} /><path d="M-150,-170 Q-170,40 -180,190 M20,-200 Q30,30 40,190 M160,-170 Q180,20 190,180" fill="none" stroke="#5E1B26" strokeWidth={9} strokeLinecap="round" /></Fig> : null}<Sound name="whoosh" at={q - 0.1} />
			<Word x={540} y={900} at={q + 0.25} size={250} colour={paper.yellow}>shhh...</Word>
		</>
	);
};

const Parts: React.FC = () => {
	const {t, said} = useScene(), sa = said('Sasson'), p = said('parts'), bits: [string, number, number][] = [['gear', 440, 560], ['nut-and-bolt', 830, 540], ['battery', 460, 1010], ['screwdriver', 860, 990], ['videocassette', 640, 1100], ['electric-plug', 640, 480]], pull = go(t, p - 0.3, 0.35, 0, 1, inOut);
	return (
		<>
			<Ransom x={540} y={260} size={200} width={760} at={0.15} seed={2}>1975</Ransom>
			{pull < 1 ? bits.map(([of, x, y], i) => <Put key={of} x={x + (640 - x) * pull} y={y + (780 - y) * pull} scale={1 - pull * 0.6} at={0.25 + i * 0.18} from="top" turn={i * 23 - 50}><Cutout of={of} size={210} /></Put>) : null}
			{t < p - 0.2 ? <Put x={640} y={780} at={sa - 0.6} from="bottom"><Cutout of="man-mechanic" size={330} edge={11} /></Put> : <Fig x={640} y={770} w={480} h={460} k={1.35} at={p - 0.1} from="pop" sound="sparkle"><Cam t={t} mood="happy" blink={blinking(t)} /></Fig>}
			<Label x={640} y={1230} at={sa - 0.1} size={62} turn={-2} colour={paper.yellow}>Steven Sasson</Label>
		</>
	);
};

const Heavy: React.FC = () => {
	const {t, said} = useScene(), k = said('kilos'), b = said('batteries'), c = said('cassette'), press = Math.max(0, spring(t, 0.45, 12, 0.35)) * 16;
	return (
		<>
			<Fig x={540} y={1010 + press} w={640} h={280} at={0} from="bottom"><rect x={-270} y={-110} width={540} height={44} rx={16} fill="#B9BDCB" {...s} strokeWidth={7} /><path d="M-210,-66 H210 L260,110 H-260 Z" fill={paper.teal} {...s} strokeWidth={7} /><rect x={-150} y={-40} width={300} height={118} rx={18} fill={CREAM} {...s} /><T y={44} size={76} font="slab">{go(t, 0.45, Math.max(0.6, k - 0.45), 0, 3.6).toFixed(1)} kg</T></Fig>
			<Fig x={540} y={600 + press} w={480} h={460} k={1.32} at={0.1} from="top" sound="thud"><Cam t={t} mood={t > b ? 'wow' : 'happy'} blink={blinking(t)} /></Fig>
			{Array.from({length: 16}, (_, i) => <Put key={i} x={150 + (i % 8) * 54 + (i % 8 > 3 ? 400 : 0)} y={i < 8 ? 1230 : 1350} at={b - 0.5 + i * 0.04} from="pop" sound={i % 5 ? false : 'pop'}><Cutout of="battery" size={92} edge={4} /></Put>)}<Label x={540} y={1290} at={b} size={70} colour={paper.red} ink="#FFF8E7">× 16</Label>
			<Put x={900} y={480} at={c - 0.2} from="right" turn={8}><Cutout of="videocassette" size={260} edge={11} /></Put><Label x={800} y={310} at={c + 0.1} size={48} turn={4}>photos go here</Label>
		</>
	);
};

const Slow: React.FC = () => {
	const {t, said} = useScene(), sec = said('seconds'), w = said('white'), px = said('pixels'), n = go(t, 0.3, Math.max(0.8, sec + 0.3 - 0.3), 0, 23, (u) => u), p = n / 23;
	return (
		<>
			<Word x={540} y={320} at={0.15} size={230} colour={paper.yellow}>{Math.floor(n)} sec</Word><Sound name="tick" at={0.5} /><Sound name="tick" at={1.2} /><Sound name="ding" at={sec + 0.3} volume={0.6} />
			<Fig x={540} y={890} w={540} h={560} k={1.36} at={0.05} from="bottom"><TV p={p} /></Fig>
			<Label x={320} y={1340} at={w - 0.1} size={62} turn={-3}>black + white</Label><Label x={780} y={1340} at={px - 0.2} size={62} turn={2} colour={paper.yellow}>100 × 100</Label>
		</>
	);
};

const Boss: React.FC = () => {
	const {t, said} = useScene(), b = said('bosses'), tv = said('TV');
	return (
		<>
			<Ransom x={540} y={260} size={180} width={900} at={tv - 0.25} loud seed={3} pace={0.03}>ON A TV??</Ransom>
			<Fig x={660} y={640} w={540} h={560} k={1.02} at={0.1} from="right"><TV p={1} /></Fig>
			{['man-office-worker', 'office-worker', 'man-office-worker'].map((of, i) => <Put key={i} x={450 + i * 200} y={1140 + (i % 2) * 30} at={b - 0.3 + i * 0.13} from="bottom" turn={t > tv ? Math.sin(t * 9 + i * 2) * 5 : 0}><Cutout of={of} size={230} edge={11} /></Put>)}
			{[0, 1, 2].map((i) => <Word key={i} x={450 + i * 200} y={960 + (i % 2) * 30} at={said('who') + i * 0.15} size={130} colour={[paper.yellow, paper.orange, paper.red][i]}>?</Word>)}
		</>
	);
};

const Public: React.FC = () => {
	const {t, said} = useScene(), p = said('public'), y1 = said('2001'), sh = said('shops'), yr = Math.round(go(t, 0.2, Math.max(0.8, y1 - 0.1), 1975, 2001, (u) => u)), open = go(t, y1, 0.5, 0, 1, inOut);
	return (
		<>
			<Word x={540} y={310} at={0.1} size={240} colour={paper.yellow}>{yr}</Word><Sound name="tick" at={0.5} /><Sound name="tick" at={1.1} />
			<Fig x={540} y={830} w={800} h={760} k={0.98} at={0.05} from="bottom"><rect x={-330} y={-330} width={660} height={660} rx={34} fill="#59607A" {...s} strokeWidth={9} /><rect x={-280} y={-280} width={560} height={560} rx={16} fill="#1D2036" {...s} strokeWidth={7} /><g transform="translate(10 70) scale(1.15)"><Cam dust mood={open > 0.4 ? 'wow' : 'sleep'} /></g><g transform={`translate(-280 0) scale(${Math.max(0.06, 1 - open * 1.18 < 0 ? -(1 - open * 1.18) + 0.06 : 1 - open * 1.18)} 1)`}><rect x={0} y={-280} width={560} height={560} rx={16} fill="#8C93A8" {...s} strokeWidth={8} /><circle cx={280} r={110} fill="#C9CDDA" {...s} strokeWidth={8} /><g transform={`translate(280 0) rotate(${t * 60})`}><path d="M-86,0 H86 M0,-86 V86" {...s} strokeWidth={18} /></g><T x={280} y={-170} size={64} font="slab">SECRET</T></g></Fig><Sound name="thud" at={y1} /><Sound name="swish" at={y1 + 0.1} />
			{[0, 1, 2, 3, 4].map((i) => <Put key={i} x={150 + i * 195} y={1320} at={sh - 0.7 + i * 0.12} from="pop" sound="pop"><Cutout of={i % 2 ? 'camera-with-flash' : 'camera'} size={180} /></Put>)}<Label x={540} y={1180} at={sh - 0.1} size={54} turn={-2} colour={paper.yellow}>already in shops</Label>
			{t < y1 - 0.2 ? <Label x={540} y={1290} at={p - 0.3} size={60} turn={-2} out={y1 - 0.3}>do not discuss</Label> : null}
		</>
	);
};

const End: React.FC = () => {
	const {t, said} = useScene(), you = said('you');
	return (
		<>
			<Ransom x={420} y={300} size={180} width={640} at={0.15} seed={8}>YES OR NO?</Ransom>
			<Fig x={650} y={810} w={560} h={600} k={1.28} at={0.1} from="right"><Cam t={t} arms={130 + Math.sin(t * 8) * 14} look={-1} blink={blinking(t)} /></Fig>
			<Label x={640} y={1260} at={you + 0.2} size={62} turn={-2} colour={paper.red} ink="#FFF8E7">tell me below</Label><Proof at={you + 0.4}>IEEE Spectrum, TechRadar</Proof>
		</>
	);
};
void INK; void steps;
export default {Quiet, Parts, Heavy, Slow, Boss, Public, End};
export const Cover: React.FC = () => <Fig x={540} y={1210} w={560} h={600} k={1.5} from="none"><Cam mood="wow" /></Fig>;
