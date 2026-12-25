import React from 'react';
import {Bubble, CREAM, INK, Label, Marker, paper, Put, Ransom, Word} from '../../src/paper/pieces';
import {go, inOut, rand, Sound, steps, useScene} from '../../src/time';
import {blinking, Face, Fig, Limbs, Proof, s, T, type Mood} from '../tech-facts/art';

/** A wireless signal with a face, about 400 × 380. `bars` says how many waves are on. */
const Signal: React.FC<{mood?: Mood; look?: number; blink?: boolean; bars?: number; arms?: number}> = ({mood = 'happy', look, blink, bars = 3, arms = 40}) => <g>{[0, 1, 2].map((i) => { const r = 112 + i * 56, a = 0.82; return <g key={i} opacity={bars > i ? 1 : 0.22}><path d={`M${-Math.sin(a) * r},${70 - Math.cos(a) * r} A${r},${r} 0 0 1 ${Math.sin(a) * r},${70 - Math.cos(a) * r}`} fill="none" stroke={INK} strokeWidth={46} strokeLinecap="round" /><path d={`M${-Math.sin(a) * r},${70 - Math.cos(a) * r} A${r},${r} 0 0 1 ${Math.sin(a) * r},${70 - Math.cos(a) * r}`} fill="none" stroke={['#F9C846', '#E98A6B', '#D7352C'][i]} strokeWidth={34} strokeLinecap="round" /></g>; })}<Limbs w={130} top={86} bottom={140} left={arms} right={arms} long={60} /><circle cy={78} r={76} fill="#8DB7E8" {...s} strokeWidth={6} /><Face mood={mood} look={look} blink={blink} y={78} k={0.86} gap={31} /></g>;

const Quiz: React.FC = () => {
	const {t, said} = useScene(), any = said('anything'), wire = said('wireless'), fid = said('fidelity');
	return (
		<>
			<Ransom x={540} y={320} size={190} width={920} at={-1} seed={5}>WI-FI = ?</Ransom>
			<Fig x={540} y={760} w={440} h={420} k={1.35} at={-1} from="none"><Signal bars={1 + (steps(t, 4) % 3)} mood={t > any ? 'smug' : 'happy'} blink={blinking(t)} arms={t > any ? 120 : 40} /></Fig>
			<Put x={540} y={1240} at={wire - 0.35} from="bottom" turn={-1}><div style={{width: 840, background: paper.navy, border: `10px solid ${CREAM}`, borderRadius: 30, boxSizing: 'border-box', padding: '44px 20px 30px', fontFamily: '"Alfa Slab One"', fontSize: 72, color: '#FFF8E7', textAlign: 'center'}}>Wireless Fidelity</div></Put>
			<Marker kind="cross" x={540} y={1240} width={620} height={150} at={fid + 0.1} thick={30} /><Sound name="wrong" at={fid + 0.1} /><Sound name="pop" at={any} volume={0.6} />
		</>
	);
};

const Cafe: React.FC = () => {
	const {t, said} = useScene(), real = said('real'), that = said('that');
	return (
		<>
			<Ransom x={540} y={260} size={170} width={920} at={real} seed={7} pace={0.03}>802.11b</Ransom>
			<Fig x={640} y={1080} w={700} h={620} k={0.93} at={0.2} from="right"><rect x={-300} y={60} width={600} height={230} fill="#8A5A34" {...s} strokeWidth={7} /><rect x={-330} y={30} width={660} height={46} rx={10} fill="#C98F4E" {...s} strokeWidth={7} /><T y={190} size={74} font="slab" fill={CREAM}>CAFÉ</T><path d="M-100,30 V-40 Q-96,-96 0,-96 Q96,-96 100,-40 V30 Z" fill={paper.green} {...s} strokeWidth={6} /><circle cy={-170} r={92} fill="#E8B48C" {...s} strokeWidth={6} /><path d="M-96,-190 Q-90,-276 0,-276 Q90,-276 96,-190 Q0,-230 -96,-190 Z" fill={paper.green} {...s} strokeWidth={6} /><Face y={-160} mood={t > that ? 'wow' : 'happy'} k={0.92} blink={blinking(t) || (t > that + 0.4 && Math.sin(t * 9) > 0.7)} /></Fig>
			<Bubble x={600} y={590} at={real + 0.5} width={640} size={62} tail="left">the IEEE 802.11b password, please?</Bubble><Word x={900} y={800} at={that} size={180} turn={12}>???</Word>
		</>
	);
};

const Ten: React.FC = () => {
	const {t, said} = useScene(), brand = said('branding'), pick = said('picked'), ten = said('ten'), go1 = pick + 0.1;
	return (
		<>
			<Ransom x={540} y={280} size={180} width={900} at={brand - 0.1} seed={3} pace={0.035}>TEN NAMES</Ransom>
			{Array.from({length: 10}, (_, i) => { const win = i === 5, col = i % 2, row = Math.floor(i / 2), away = win ? 0 : go(t, go1 + (i % 7) * 0.08, 0.5, 0, 1, (u) => u * u), grow = win ? go(t, go1 + 0.5, 0.5, 0, 1, inOut) : 0, x = 300 + col * 470, y = 470 + row * 178; return <Put key={i} x={x + (540 - x) * grow} y={y + (850 - y) * grow} at={0.3 + i * 0.07} from="lay" turn={(rand(i) - 0.5) * 6 + away * 50} scale={1 + grow * 0.95} sound={i % 3 ? false : 'place'} style={{zIndex: win ? 5 : 1, marginTop: away * 1900}}><div style={{width: 410, height: 138, background: win && t > go1 ? paper.yellow : CREAM, border: `6px solid ${INK}`, borderRadius: 16, boxSizing: 'border-box', textAlign: 'center', fontFamily: '"Alfa Slab One"', fontSize: 74, lineHeight: '134px', color: INK}}>{win ? 'Wi-Fi' : <span style={{opacity: 0.28}}>name {i + 1}</span>}</div></Put>; })}
			<Sound name="whoosh" at={go1} /><Sound name="ding" at={ten} volume={0.7} />{t > ten ? <Marker kind="check" x={540} y={1130} width={220} height={170} at={ten} colour="#2E7D4F" thick={34} /> : null}
		</>
	);
};

const Slogan: React.FC = () => {
	const {t, said} = useScene(), nerv = said('nervous'), slo = said('slogan'), fid = said('Fidelity');
	return (
		<>
			{t < slo - 0.3 ? <Ransom x={540} y={260} size={200} width={900} at={nerv - 0.1} seed={5} pace={0.03}>NERVOUS…</Ransom> : <Ransom x={540} y={260} size={200} width={900} at={slo - 0.1} loud seed={8} pace={0.03}>A SLOGAN!</Ransom>}
			{[0, 1, 2].map((i) => <Fig key={i} x={430 + i * 215} y={620 + (i % 2) * 20} w={240} h={330} k={0.94} at={0.2 + i * 0.1} from="top" sound={i ? false : 'place'}><path d="M-92,150 V40 Q-84,-20 0,-20 Q84,-20 92,40 V150 Z" fill={paper.navy} {...s} strokeWidth={6} /><path d="M-22,-16 L0,30 L22,-16" fill={CREAM} {...s} /><path d="M0,20 L-12,86 L0,104 L12,86 Z" fill={paper.red} {...s} strokeWidth={4} /><circle cy={-80} r={72} fill={['#E8B48C', '#8D5B3A', '#F0CBA8'][i]} {...s} strokeWidth={6} /><Face y={-74} k={0.74} mood={t > fid ? 'happy' : t > nerv - 0.2 ? 'sad' : 'happy'} blink={blinking(t, i)} />{t > nerv - 0.1 && t < fid ? <path d="M82,-120 q-16,26 0,34 q16,-8 0,-34" fill="#A6ECFF" {...s} strokeWidth={3} transform={`translate(0 ${(t * 60 + i * 20) % 60})`} /> : null}</Fig>)}
			<Put x={640} y={1090} at={slo + 0.15} from="right" turn={-3} sound="stamp"><div style={{width: 610, background: paper.yellow, border: `8px solid ${INK}`, borderRadius: 18, boxSizing: 'border-box', textAlign: 'center', fontFamily: '"Alfa Slab One"', fontSize: 62, lineHeight: 1.15, padding: '34px 10px 20px', color: INK}}>The Standard for Wireless Fidelity</div></Put>
			<Label x={650} y={1330} at={fid + 0.25} size={56} turn={2} colour={paper.red} ink="#FFF8E7">added after the name</Label>
		</>
	);
};

const Quote: React.FC = () => {
	const {t, said} = useScene(), ac = said('acronym'), mean = said('meaning');
	return (
		<>
			<Put x={530} y={770} at={0.25} from="bottom" turn={-2}><div style={{width: 860, height: 700, background: CREAM, boxSizing: 'border-box', padding: '110px 60px 40px', fontFamily: '"Special Elite"', color: INK, position: 'relative'}}><div style={{position: 'absolute', left: 30, top: 10, fontFamily: '"Alfa Slab One"', fontSize: 190, lineHeight: 1, color: paper.red}}>“</div><div style={{fontSize: 62, lineHeight: 1.15, marginTop: 70, whiteSpace: "nowrap", opacity: t > said('It') - 0.1 ? 1 : 0}}>It is not an acronym.</div><div style={{fontFamily: '"Alfa Slab One"', fontSize: 60, lineHeight: 1.15, marginTop: 50, whiteSpace: "nowrap", opacity: t > said('There') - 0.1 ? 1 : 0}}>There is no meaning.</div><div style={{fontSize: 42, position: 'absolute', right: 50, bottom: 24}}>Phil Belanger, 2005</div></div></Put>
			{t > mean ? <Marker kind="underline" x={490} y={860} width={600} at={mean} thick={16} /> : null}<Sound name="place" at={ac} volume={0.4} />
			<Fig x={810} y={1290} w={440} h={420} k={0.72} at={mean - 0.2} from="right"><Signal mood="sad" bars={t > mean + 0.2 ? 0 : 3} arms={20} /></Fig>
		</>
	);
};

const End: React.FC = () => {
	const {t, said} = useScene(), you = said('you');
	return (
		<>
			<Ransom x={540} y={270} size={190} width={900} at={0.3} seed={10} pace={0.03}>YOUR GUESS?</Ransom>
			<Fig x={640} y={720} w={440} h={420} k={1.35} at={0.15} from="right"><Signal bars={1 + (steps(t, 5) % 3)} mood="happy" blink={blinking(t)} arms={130 + Math.sin(t * 8) * 18} /></Fig>
			<Label x={640} y={1210} at={you + 0.2} size={52} turn={-2} colour={paper.yellow}>wi… what? fi… who?</Label><Proof at={you + 0.6}>Boing Boing, Merriam-Webster</Proof>
		</>
	);
};

export default {Quiz, Cafe, Ten, Slogan, Quote, End};
export const Cover: React.FC = () => <Fig x={540} y={1190} w={440} h={420} k={1.6} from="none"><Signal mood="smug" arms={120} /></Fig>;
