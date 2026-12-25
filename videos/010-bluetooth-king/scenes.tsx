import React from 'react';
import {CREAM, Cutout, INK, Label, Marker, Note, paper, Put, Ransom, Stamp, Word} from '../../src/paper/pieces';
import {go, inOut, Sound, spring, useScene} from '../../src/time';
import {blinking, Face, Fig, Page, Proof, s, T, type Mood} from '../tech-facts/art';

const BLUE = '#2C69D1';
/** King Harald, about 480 × 640. `buds` puts headphones on him, `grin` shows the tooth. */
const King: React.FC<{mood?: Mood; look?: number; blink?: boolean; buds?: number; grin?: boolean; t?: number}> = ({mood = 'happy', look = 0, blink, buds = 0, grin, t = 0}) => (
	<g>
		<path d="M-190,300 Q-200,90 -90,60 H90 Q200,90 190,300 Z" fill="#A3322B" {...s} strokeWidth={7} /><path d="M-190,104 Q-150,40 0,40 Q150,40 190,104 Q150,150 0,140 Q-150,150 -190,104 Z" fill={CREAM} {...s} strokeWidth={6} />{[-130, -60, 10, 80, 140].map((x, i) => <path key={x} d={`M${x},${94 + (i % 2) * 18} v18`} {...s} strokeWidth={8} />)}
		<path d="M-124,-60 Q-150,150 0,190 Q150,150 124,-60 Z" fill="#C9742E" {...s} strokeWidth={7} /><path d="M-60,150 Q-50,110 -66,60 M0,176 V100 M60,150 Q50,110 66,60" fill="none" {...s} opacity={0.45} />
		<path d="M-112,-40 V-110 Q-108,-176 0,-176 Q108,-176 112,-110 V-40 Q100,40 0,44 Q-100,40 -112,-40 Z" fill="#F0CBA8" {...s} strokeWidth={7} /><path d="M-112,-20 Q-80,-12 -46,16 Q0,-14 46,16 Q80,-12 112,-20 L118,50 Q60,110 0,110 Q-60,110 -118,50 Z" fill="#C9742E" {...s} strokeWidth={6} />
		<Face mood={mood === 'happy' ? 'wow' : mood} look={look} blink={blink} y={-72} k={0.98} gap={44} /><path d="M-96,-122 q46,-26 80,-2 M96,-122 q-46,-26 -80,-2" fill="none" stroke="#C9742E" strokeWidth={17} strokeLinecap="round" />
		<rect x={-32} y={-52} width={64} height={52} fill="#F0CBA8" /><path d="M-8,-52 q-18,40 0,42 h12" fill="none" {...s} /><path d={grin ? 'M-54,30 Q0,92 54,30 Z' : 'M-34,42 Q0,64 34,42'} fill={grin ? INK : 'none'} {...s} strokeWidth={6} />{grin ? <><path d="M-46,31 H46 L40,46 H-40 Z" fill="#fff" stroke={INK} strokeWidth={3} /><rect x={4} y={31} width={19} height={18} fill="#3B7BE6" stroke={INK} strokeWidth={3} /><path d={`M34,24 l0,-${16 + Math.sin(t * 8) * 6} M46,30 l14,-8`} stroke="#8FE0F2" strokeWidth={6} strokeLinecap="round" /></> : null}
		<path d="M-124,-146 L-140,-262 L-72,-206 L0,-292 L72,-206 L140,-262 L124,-146 Q0,-190 -124,-146 Z" fill={paper.mustard} {...s} strokeWidth={7} />{[[-70, -178], [0, -196], [70, -178]].map(([x, y], i) => <circle key={x} cx={x} cy={y} r={14} fill={[BLUE, paper.red, paper.green][i]} {...s} strokeWidth={4} />)}
		{buds > 0 ? <g transform={`translate(0 ${(1 - buds) * -500})`}><path d="M-136,-70 C-150,-250 -90,-330 0,-330 C90,-330 150,-250 136,-70" fill="none" {...s} strokeWidth={30} /><path d="M-136,-70 C-150,-250 -90,-330 0,-330 C90,-330 150,-250 136,-70" fill="none" stroke={BLUE} strokeWidth={18} />{[-1, 1].map((n) => <rect key={n} x={n * 138 - 32} y={-116} width={64} height={110} rx={28} fill={BLUE} {...s} strokeWidth={7} />)}</g> : null}
	</g>
);
/** The two runes. `H` is hagall, `B` is bjarkan. Around (0, 0), 260 tall. */
const RuneH: React.FC<{colour?: string}> = ({colour = paper.yellow}) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M0,-130 V130 M-70,-62 L70,62 M70,-62 L-70,62" stroke={INK} strokeWidth={46} /><path d="M0,-130 V130 M-70,-62 L70,62 M70,-62 L-70,62" stroke={colour} strokeWidth={30} /></g>;
const RuneB: React.FC<{colour?: string}> = ({colour = paper.orange}) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M0,-130 V130 M0,-130 L70,-62 L0,0 L70,62 L0,130" stroke={INK} strokeWidth={46} /><path d="M0,-130 V130 M0,-130 L70,-62 L0,0 L70,62 L0,130" stroke={colour} strokeWidth={30} /></g>;

const KingScene: React.FC = () => {
	const {t, said} = useScene(), vik = said('Viking'), on = go(t, vik - 0.45, 0.35, 0, 1, (u) => u * u);
	return (
		<>
			<Ransom x={540} y={300} size={190} width={920} at={-1} seed={3}>WHO’S THIS?</Ransom>
			{Array.from({length: 8}, (_, i) => { const u = (t * 0.5 + i / 8) % 1, side = i % 2 ? 1 : -1; return t > vik ? <div key={i} style={{position: 'absolute', left: 540 + side * (300 + u * 180), top: 820 - u * 330 + (i % 3) * 60, opacity: Math.min(1, u * 5, (1 - u) * 3), transform: `translate(-50%,-50%) rotate(${side * u * 30}deg)`}}><Cutout of="musical-note" size={110} edge={4} /></div> : null; })}
			<Fig x={540} y={990 + (t > vik ? Math.abs(Math.sin(t * 7)) * -26 : 0)} w={520} h={700} k={1.35} at={-1} from="none"><King buds={on} mood={t > vik ? 'smug' : 'happy'} t={t} grin={t > vik + 0.3} blink={blinking(t)} /></Fig><Sound name="whistle" at={vik - 0.5} volume={0.3} /><Sound name="thud" at={vik - 0.1} volume={0.7} /><Sound name="ding" at={vik + 0.3} volume={0.5} />
		</>
	);
};

const Unite: React.FC = () => {
	const {t, said} = useScene(), blue = said('Bluetooth'), thou = said('thousand'), uni = said('uniting'), p = go(t, uni - 0.1, 0.45, 0, 1, inOut), map = t > uni - 0.5;
	return (
		<>
			<Ransom x={540} y={255} size={map ? 200 : 170} width={920} at={map ? uni - 0.05 : blue - 0.1} loud={map} seed={6} pace={0.03}>{map ? 'UNITED' : 'KING HARALD'}</Ransom>
			{!map ? <><Fig x={640} y={760} w={520} h={700} k={1.05} at={0.15} from="right"><King mood="smug" grin={t > blue} t={t} blink={blinking(t)} /></Fig><Label x={650} y={1260} at={thou} size={66} turn={-3} colour={paper.yellow}>1,000+ years ago</Label></> : <>
				<Fig x={600 - (1 - p) * 100} y={650 - (1 - p) * 60} w={420} h={420} k={1.05} at={uni - 0.48} from="left"><path d="M-150,150 L-170,20 L-110,-60 L-80,-170 L60,-190 L130,-120 L90,-20 L110,60 L60,70 A40,40 0 0 1 20,130 L-30,150 Z" fill={paper.red} {...s} strokeWidth={7} /><T y={-30} x={-20} size={46} font="slab" fill={CREAM}>Norway</T></Fig>
				<Fig x={690 + (1 - p) * 100} y={920 + (1 - p) * 90} w={420} h={360} k={1.05} at={uni - 0.42} from="right"><path d="M-130,-100 L-70,-110 A40,40 0 0 0 -30,-170 L40,-130 L130,-90 L110,40 L140,120 L20,150 L-90,110 L-110,20 Z" fill={BLUE} {...s} strokeWidth={7} /><T y={30} x={8} size={44} font="slab" fill={CREAM}>Denmark</T></Fig><Sound name="thud" at={uni + 0.3} /><Sound name="sparkle" at={uni + 0.3} volume={0.5} />
				<Fig x={660} y={1265} w={520} h={700} k={0.42} at={uni + 0.4} from="pop"><King mood="smug" grin t={t} /></Fig></>}
		</>
	);
};

const Phone: React.FC<{mood: Mood}> = ({mood}) => <g><rect x={-90} y={-170} width={180} height={340} rx={34} fill="#3A4470" {...s} strokeWidth={7} /><rect x={-70} y={-136} width={140} height={150} rx={14} fill="#CFE8F2" {...s} /><Face mood={mood} y={-62} k={0.72} gap={30} />{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-62 + (i % 3) * 46} y={44 + Math.floor(i / 3) * 48} width={32} height={30} rx={8} fill={CREAM} {...s} strokeWidth={3} />)}<path d="M60,-170 V-216" {...s} strokeWidth={18} /></g>;
const Laptop: React.FC<{mood: Mood}> = ({mood}) => <g><path d="M-190,120 H190 L220,170 H-220 Z" fill="#8C93A8" {...s} strokeWidth={6} /><rect x={-170} y={-130} width={340} height={250} rx={18} fill="#3A4470" {...s} strokeWidth={7} /><rect x={-146} y={-106} width={292} height={200} rx={8} fill="#CFE8F2" {...s} /><Face mood={mood} y={-14} k={1.1} /></g>;
const Meeting: React.FC = () => {
	const {t, said} = useScene(), co = said('computers'), call = said('call'), now = said('now');
	return (
		<>
			<Ransom x={540} y={280} size={190} width={760} at={0.25} seed={4}>~1996</Ransom>
			<Fig x={270} y={760} w={300} h={440} k={1.1} at={0.5} from="left"><Phone mood={t > call ? 'happy' : 'sad'} /></Fig><Fig x={770} y={780} w={460} h={380} k={1.05} at={0.65} from="right"><Laptop mood={t > call ? 'happy' : 'sad'} /></Fig>
			<Page>{t > co ? <path d="M385,760 H560" stroke={t > call ? paper.green : paper.red} strokeWidth={14} strokeDasharray="22 20" strokeDashoffset={-t * 60} strokeLinecap="round" /> : null}</Page>{t > co && t < call ? <Marker kind="cross" x={470} y={760} width={90} height={90} at={co + 0.2} thick={18} /> : null}
			<Note x={540} y={1200} at={call} width={560} size={104} turn={-3}>Bluetooth<div style={{fontSize: 62, color: paper.red, opacity: t > now - 0.1 ? 1 : 0, marginTop: 14}}>(just for now)</div></Note><Sound name="marker" at={now} />
		</>
	);
};

const Stay: React.FC = () => {
	const {t, said} = useScene(), ser = said('serious'), fell = said('fell'), stay = said('stayed');
	return (
		<>
			{(['RadioWire', 'PAN'] as const).map((n, i) => <React.Fragment key={n}><Put x={640} y={420 + i * 230} at={ser - 0.2 + i * 0.25} from="right" turn={i ? 2 : -2} out={stay - 0.7 + i * 0.1}><div style={{width: 580, height: 180, background: CREAM, border: `7px solid ${INK}`, borderRadius: 16, boxSizing: 'border-box', textAlign: 'center', fontFamily: '"Alfa Slab One"', fontSize: 92, lineHeight: '172px', color: INK}}>{n}</div></Put>{t < stay - 0.6 ? <Marker kind="cross" x={640} y={420 + i * 230} width={470} height={120} at={fell + i * 0.25} thick={22} /> : null}</React.Fragment>)}
			<Ransom x={540} y={280} size={200} width={900} at={stay - 0.1} loud seed={2} pace={0.03}>IT STAYED</Ransom>
			<Note x={640} y={t > stay - 0.4 ? 1000 - go(t, stay - 0.4, 0.5, 0, 1, inOut) * 270 : 1000} at={0.3} width={540} size={104} turn={-3} pin>Bluetooth<div style={{fontSize: 58, color: paper.red, marginTop: 12, textDecoration: t > stay ? 'line-through' : undefined}}>(just for now)</div></Note>
			<Stamp x={690} y={960} at={stay + 0.25} size={92} turn={-9}>FOREVER</Stamp><Fig x={650} y={1230} w={520} h={700} k={0.52} at={stay + 0.1} from="bottom"><King mood="smug" grin t={t} /></Fig>
		</>
	);
};

const Runes: React.FC = () => {
	const {t, said} = useScene(), logo = said('logo'), h = said('H'), b = said('B'), ini = said('initials'), p = go(t, ini + 0.1, 0.55, 0, 1, inOut), done = t > ini + 0.6;
	return (
		<>
			<Ransom x={420} y={300} size={170} width={640} at={logo - 0.1} seed={9} pace={0.03}>THE LOGO</Ransom>
			{done ? <Page><circle cx={540} cy={800} r={330 * spring(t, ini + 0.6, 9, 0.6)} fill="#A3322B" opacity={0.9} stroke={CREAM} strokeWidth={12} /></Page> : null}
			<Fig x={300 + p * 240} y={800} w={260} h={340} k={1.6} at={h - 0.15} from="left"><RuneH colour={paper.yellow} /></Fig><Fig x={780 - p * 240} y={800} w={260} h={340} k={1.6} at={b - 0.15} from="right"><RuneB colour={done ? paper.yellow : paper.orange} /></Fig>
			{p < 0.1 ? <><Word x={300} y={1180} at={h} size={170} colour={paper.yellow}>H</Word><Word x={780} y={1180} at={b} size={170} colour={paper.orange}>B</Word></> : null}
			<Sound name="ding" at={ini + 0.6} /><Sound name="sparkle" at={ini + 0.65} volume={0.6} /><Label x={540} y={1260} at={ini + 0.7} size={72} turn={-2} colour={paper.yellow}>Harald Bluetooth</Label>
		</>
	);
};

const End: React.FC = () => {
	const {t, said} = useScene(), un = said('unsee'), next = said('next');
	return (
		<>
			<Ransom x={540} y={260} size={190} width={900} at={un - 0.1} seed={5} pace={0.03}>UNSEE THAT</Ransom>
			<Fig x={640} y={760} w={520} h={700} k={1.05} at={0.15} from="right"><King buds={1} mood="smug" grin t={t} blink={blinking(t)} look={-0.4} /></Fig>
			<Label x={640} y={1270} at={next - 0.1} size={62} turn={-2} colour={paper.red} ink="#FFF8E7">which name next?</Label><Proof at={next + 0.15}>Bluetooth SIG</Proof>
		</>
	);
};

export default {King: KingScene, Unite, Meeting, Stay, Runes, End};
export const Cover: React.FC = () => <Fig x={540} y={1210} w={520} h={700} k={1.12} from="none"><King buds={1} mood="smug" grin t={0.3} /></Fig>;
