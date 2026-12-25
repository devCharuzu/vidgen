import React from 'react';
import {CREAM, Cutout, INK, Label, paper, Put, Ransom, Stamp, Word} from '../../src/paper/pieces';
import {go, inOut, Sound, steps, useScene} from '../../src/time';
import {blinking, Confetti, Face, Fig, OldComputer, Page, Proof, s, type Mood} from '../tech-facts/art';

type PotLook = {level?: number; mood?: Mood; look?: number; blink?: boolean; t?: number; grey?: boolean};
/** The coffee pot, about 380 × 420. */
const Pot: React.FC<PotLook> = ({level = 0.7, mood = 'happy', look, blink, t = 0, grey}) => { const c = grey ? ['#C4C4C4', '#5A5A5A', '#8C8C8C', '#E8E8E8'] : ['#CFE8F2', '#6B3F22', paper.red, CREAM], top = 150 - 230 * level; return <g>{level > 0.1 ? [-50, 0, 50].map((x, i) => <path key={x} d={`M${x},-190 q18,-24 0,-46 q-18,-24 0,-46`} fill="none" stroke={c[3]} strokeWidth={11} strokeLinecap="round" opacity={0.5 + Math.sin(t * 4 + i * 2) * 0.35} />) : null}<path d="M130,-60 C220,-70 220,100 122,96" fill="none" {...s} strokeWidth={34} /><path d="M130,-60 C220,-70 220,100 122,96" fill="none" stroke={c[2]} strokeWidth={20} strokeLinecap="round" /><path d="M-96,-120 H96 L140,60 Q146,160 60,160 H-60 Q-146,160 -140,60 Z" fill={c[0]} {...s} strokeWidth={7} /><clipPath id={`pot${grey ? 'g' : 'c'}`}><path d="M-96,-120 H96 L140,60 Q146,160 60,160 H-60 Q-146,160 -140,60 Z" /></clipPath><rect x={-150} y={top} width={300} height={320} fill={c[1]} clipPath={`url(#pot${grey ? 'g' : 'c'})`} /><path d="M-96,-120 H96 L140,60 Q146,160 60,160 H-60 Q-146,160 -140,60 Z" fill="none" {...s} strokeWidth={7} /><path d="M-96,-120 L-130,-150 H100 L96,-120 Z" fill={c[2]} {...s} strokeWidth={6} /><rect x={-34} y={-176} width={68} height={28} rx={12} fill={c[2]} {...s} /><rect x={-74} y={-24} width={148} height={118} rx={46} fill={c[3]} opacity={0.94} /><Face mood={mood} look={look} blink={blink} y={36} k={0.95} gap={32} /></g>; };
/** A camera on a stand that looks to the right, about 340 × 420. */
const Camera: React.FC<{t: number; on?: boolean}> = ({t, on = true}) => <g><path d="M0,60 L-90,200 M0,60 L90,200 M0,60 V210" {...s} strokeWidth={16} /><rect x={-130} y={-80} width={220} height={150} rx={22} fill="#8C93A8" {...s} strokeWidth={7} /><path d="M90,-44 L156,-70 V60 L90,34 Z" fill="#3A3D52" {...s} strokeWidth={6} /><circle cx={-20} cy={-6} r={48} fill={CREAM} {...s} /><circle cx={-20 + 14} cy={-6} r={22} fill={INK} /><circle cx={2} cy={-14} r={7} fill="#fff" /><circle cx={-96} cy={-48} r={12} fill={on && Math.sin(t * 6) > -0.3 ? paper.red : '#5A5E7A'} {...s} strokeWidth={3} /></g>;

const Cam: React.FC = () => {
	const {t, said} = useScene(), cof = said('coffee'), zoom = go(t, cof - 0.35, 0.6, 0, 1, inOut);
	return (
		<>
			<Ransom x={540} y={330} size={150} width={920} at={-1} seed={4}>FIRST WEBCAM</Ransom>
			<Put x={540} y={860} from="none"><div style={{position: 'relative', width: 900, height: 800, overflow: 'hidden', background: zoom > 0.5 ? '#E9BE76' : '#8C8C8C', border: `16px solid ${INK}`, borderRadius: 30, boxSizing: 'border-box'}}><div style={{position: 'absolute', left: 434, top: 440, transform: `translate(-50%,-50%) scale(${3.3 - zoom * 1.9})`}}><svg width={440} height={500} viewBox="-220 -290 440 500" style={{overflow: 'visible'}}><Pot t={t} grey={zoom < 0.5} level={0.75} mood={zoom > 0.5 ? 'smug' : 'wow'} look={Math.sin(t * 2)} /></svg></div>{zoom < 0.5 ? <div style={{position: 'absolute', inset: 0, backgroundImage: 'repeating-linear-gradient(rgba(0,0,0,.18) 0 5px, transparent 5px 12px)'}} /> : null}<div style={{position: 'absolute', left: 34, top: 24, fontFamily: '"Special Elite"', fontSize: 52, color: '#FFF8E7', textShadow: '0 0 6px #000'}}>{steps(t, 2) % 2 ? '● ' : '○ '}REC</div></div></Put>
			<Sound name="ding" at={cof} volume={0.7} /><Label x={540} y={1330} at={cof + 0.1} size={78} turn={-2} colour={paper.yellow}>the suspect: coffee</Label>
		</>
	);
};

const Walk: React.FC = () => {
	const {t, said} = useScene(), share = said('share'), walk = said('walk'), empty = said('empty'), p = go(t, walk - 0.1, Math.max(0.8, empty - walk - 0.2), 0, 1, (u) => u), up = t > walk - 0.3;
	return (
		<>
			<Ransom x={540} y={250} size={180} width={900} at={up ? empty - 0.05 : 0.25} seed={up ? 3 : 6} loud={up}>{up ? 'EMPTY!' : 'CAMBRIDGE 1991'}</Ransom>
			{!up ? <><Fig x={640} y={640} w={440} h={500} k={0.98} at={0.3} from="top"><Pot t={t} level={0.8} blink={blinking(t)} /></Fig>{Array.from({length: 15}, (_, k) => <Put key={k} x={410 + (k % 5) * 116} y={1080 + Math.floor(k / 5) * 118} at={share - 0.6 + k * 0.05} from="pop" sound={k % 4 ? false : 'pop'}><Cutout of={k % 2 ? 'woman-scientist' : 'man-scientist'} size={104} edge={4} /></Put>)}</> : <>
				<Page>{[0, 1, 2, 3, 4].map((k) => <rect key={k} x={390 + k * 112} y={1290 - k * 110} width={900} height={1000} fill={['#C98F4E', '#B9803F'][k % 2]} {...s} strokeWidth={6} />)}<rect x={-20} y={1420} width={1120} height={500} fill="#C98F4E" /></Page>
				<Put x={440 + p * 380} y={1225 - p * 440 - Math.abs(Math.sin(t * 12)) * (p < 1 ? 24 : 0)} from="none"><Cutout of="man-scientist" size={150} /></Put>
				<Fig x={870} y={575} w={440} h={500} k={0.62} at={walk} from="pop"><Pot t={t} level={0.02} mood={p < 1 ? 'smug' : 'sad'} /></Fig>{[0, 1, 2, 3, 4].map((k) => <Sound key={k} name="place" at={walk + (k / 5) * Math.max(0.8, empty - walk - 0.2)} volume={0.5} />)}<Sound name="wrong" at={empty} volume={0.5} /></>}
		</>
	);
};

const Screen: React.FC = () => {
	const {t, said} = useScene(), cam = said('camera'), scr = said('screen');
	return (
		<>
			<Fig x={270} y={560} w={360} h={440} k={1.05} at={cam - 0.2} from="left"><Camera t={t} /></Fig><Fig x={800} y={560} w={440} h={500} k={0.85} at={0.2} from="right"><Pot t={t} level={0.7} look={-1} mood={t > cam ? 'wow' : 'happy'} /></Fig>
			{t > cam ? <Page><path d={`M445,530 L${445 + 210 * go(t, cam, 0.3)},440 V690 L445,580 Z`} fill="#FFF3B0" opacity={0.6} /></Page> : null}
			{[190, 540, 890].map((x, i) => { const at = scr - 0.75 + i * 0.2; return <React.Fragment key={x}><Page><path d={`M280,790 C280,900 ${x},880 ${x},${960}`} fill="none" stroke={INK} strokeWidth={12} strokeDasharray="1 1.2" pathLength={1} strokeDashoffset={1 - go(t, at, 0.4)} opacity={t > at ? 1 : 0} /></Page><Fig x={x} y={1160} w={460} h={440} k={0.72} at={at} from="pop" sound="pop"><OldComputer glow={t > at + 0.35 ? '#B8B8B8' : '#1D2B36'}>{t > at + 0.35 ? <g transform="translate(0 -36) scale(.5)"><Pot grey level={0.7} t={t} /></g> : null}</OldComputer></Fig></React.Fragment>; })}
			<Sound name="ding" at={scr} volume={0.5} />
		</>
	);
};

const Grey: React.FC = () => {
	const {t, said} = useScene(), white = said('white'), cof = said('coffee');
	return (
		<>
			<Ransom x={540} y={260} size={170} width={900} at={white - 0.35} seed={2} pace={0.025}>BLACK + WHITE</Ransom>
			<Fig x={640} y={690} w={460} h={440} k={1.35} at={0.15} from="right"><OldComputer glow="#B8B8B8"><g transform="translate(0 -36) scale(.52)"><Pot grey level={0.75} t={t} mood={t > cof ? 'smug' : 'happy'} blink={blinking(t)} /></g></OldComputer></Fig>
			<Put x={520} y={1170} at={cof - 0.5} from="pop" sound="pop"><Cutout of="hot-beverage" size={230} /></Put><Put x={810} y={1170} at={cof - 0.2} from="pop" sound="pop"><Cutout of="glass-of-milk" size={210} /></Put><Label x={660} y={1350} at={cof + 0.1} size={62} turn={-2}>close enough</Label>
		</>
	);
};

const Web: React.FC = () => {
	const {t, said} = useScene(), web = said('web'), first = said('webcam');
	return (
		<>
			<Ransom x={420} y={300} size={200} width={640} at={0.3} seed={11}>1993</Ransom>
			<Put x={540} y={860} at={web - 0.4} from="pop" sound="whoosh"><div style={{transform: `rotate(${Math.sin(t) * 3}deg)`}}><Cutout of="globe-with-meridians" size={760} edge={11} /></div></Put>
			<Fig x={540} y={870} w={440} h={500} k={0.95} at={0.4} from="bottom"><Pot t={t} level={0.8} mood={t > first ? 'smug' : 'wow'} blink={blinking(t)} /></Fig>
			{Array.from({length: 9}, (_, i) => { const a = (i / 9) * 6.28 + 0.3; return <Put key={i} x={540 + Math.cos(a) * 430} y={870 + Math.sin(a) * 400} at={web + 0.1 + i * 0.08} from="pop" sound={i % 3 ? false : 'pop'}><Cutout of="eyes" size={110} edge={4} /></Put>; })}
			{t > first + 0.2 ? <Label x={540} y={1370} at={first + 0.2} size={74} turn={-3} colour={paper.yellow}>webcam number one</Label> : null}
		</>
	);
};

const Sold: React.FC = () => {
	const {t, said} = useScene(), off = said('off'), sells = said('sells'), thou = said('thousand'), v = Math.round(go(t, sells, Math.max(0.6, thou - sells + 0.3), 0, 3350, inOut)), hit = go(t, thou + 0.2, 0.1) * (1 - go(t, thou + 0.35, 0.3));
	return (
		<>
			{t < sells - 0.2 ? <Ransom x={540} y={300} size={200} width={700} at={0.3} seed={7}>2001</Ransom> : <Word x={540} y={320} at={sells - 0.1} size={260} colour="#2E7D4F">£{v.toLocaleString('en-US')}</Word>}
			<Fig x={540} y={940} w={620} h={760} k={1.02} at={0.15} from="bottom"><rect x={-190} y={170} width={380} height={190} fill="#8A5A34" {...s} strokeWidth={7} /><rect x={-220} y={140} width={440} height={46} rx={10} fill="#C98F4E" {...s} strokeWidth={7} /><g transform="translate(0 -20)"><Pot t={t} level={t > off ? 0.02 : 0.7} mood={t > thou ? 'wow' : t > off ? 'sleep' : 'happy'} /></g></Fig>
			{t > off && t < sells ? <Stamp x={540} y={700} at={off} size={120} turn={-10}>OFF</Stamp> : null}<Sound name="tick" at={sells} /><Sound name="stamp" at={thou + 0.3} />
			<Put x={850} y={1240} at={sells + 0.1} from="right"><div style={{transform: `rotate(${-hit * 60}deg)`, transformOrigin: '80% 80%'}}><Cutout of="hammer" size={230} /></div></Put>{t > thou ? <Confetti at={thou + 0.3} /> : null}<Label x={300} y={1290} at={thou + 0.4} size={76} turn={-5} colour={paper.red} ink="#FFF8E7">sold!</Label>
		</>
	);
};

const End: React.FC = () => {
	const {t, said} = useScene(), orig = said('original'), you = said('you');
	return (
		<>
			<Ransom x={540} y={260} size={180} width={900} at={orig - 0.15} loud seed={3} pace={0.03}>NOT THE ONE</Ransom>
			<Fig x={640} y={690} w={440} h={500} k={1.12} at={0.15} from="right"><Pot t={t} level={0.6} mood={t > orig ? 'wow' : 'smug'} look={t > orig ? -1 : 0} blink={blinking(t)} /></Fig>
			{t > orig && t < you ? <Label x={680} y={1010} at={orig + 0.1} size={56} turn={-4} colour={paper.yellow}>a later pot!</Label> : null}
			<Fig x={560} y={1170} w={360} h={440} k={0.78} at={you - 0.3} from="bottom"><Camera t={t} /></Fig><Word x={820} y={1130} at={you} size={240} colour={paper.yellow}>?</Word><Proof at={you + 0.3}>University of Cambridge</Proof>
		</>
	);
};

export default {Cam, Walk, Screen, Grey, Web, Sold, End};
export const Cover: React.FC = () => <><Fig x={270} y={1200} w={360} h={440} k={1.15} from="none"><Camera t={0.2} /></Fig><Fig x={760} y={1190} w={440} h={500} k={1.15} from="none"><Pot t={0.4} level={0.75} mood="wow" look={-1} /></Fig></>;
