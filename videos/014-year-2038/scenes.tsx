import React from 'react';
import {CREAM, fonts, INK, Label, Marker, paper, Put, Ransom, Word} from '../../src/paper/pieces';
import {go, inOut, Sound, spring, steps, useScene} from '../../src/time';
import {blinking, Face, Fig, Limbs, Proof, s, T, type Mood} from '../tech-facts/art';

const MAX = 2147483647, com = (n: number) => n.toLocaleString('en-US').replace('-', '−');
/** The clock, an alarm clock with a face, about 420 × 460. `spin` turns its hands. */
const Clock: React.FC<{mood?: Mood; look?: number; blink?: boolean; spin?: number; old?: boolean; arms?: number}> = ({mood = 'happy', look, blink, spin = 0, old, arms}) => <g>{arms === undefined ? null : <Limbs w={320} top={20} bottom={168} left={arms} right={arms} long={74} />}{[-1, 1].map((n) => <path key={n} transform={`scale(${n} 1)`} d="M40,-164 A70,70 0 0 1 152,-104 Z" fill={old ? '#A97C48' : paper.mustard} {...s} strokeWidth={6} />)}<circle r={172} fill={old ? '#C9A878' : paper.red} {...s} strokeWidth={7} /><circle r={138} fill={old ? '#F1E0BC' : CREAM} {...s} strokeWidth={5} />{Array.from({length: 12}, (_, i) => <path key={i} d={`M0,-126 V-${i % 3 ? 114 : 104}`} {...s} strokeWidth={i % 3 ? 5 : 9} transform={`rotate(${i * 30})`} />)}<path d="M0,-34 V-92" {...s} strokeWidth={11} transform={`rotate(${spin / 12})`} opacity={0.85} /><path d="M0,-34 V-104" {...s} strokeWidth={7} transform={`rotate(${spin})`} stroke={paper.red} opacity={0.9} /><Face mood={mood} look={look} blink={blink} y={24} k={1.05} />{old ? <g transform="translate(0 -150)"><rect x={-96} y={-26} width={192} height={24} rx={8} fill={INK} /><rect x={-64} y={-120} width={128} height={98} rx={8} fill={INK} /><rect x={-64} y={-50} width={128} height={18} fill={paper.red} /></g> : null}{old ? <path d="M-54,58 Q-24,40 0,60 Q24,40 54,58 Q30,82 0,66 Q-30,82 -54,58 Z" fill={INK} /> : null}</g>;
/** The counter: digits on a dark strip. */
const Digits: React.FC<{children: string; w?: number; size?: number; red?: boolean}> = ({children, w = 760, size = 104, red}) => <g><rect x={-w / 2} y={-80} width={w} height={160} rx={22} fill="#1D2036" {...s} strokeWidth={7} /><T y={36} size={size} font="slab" fill={red ? '#FF8A73' : '#9BF0D0'}>{children}</T></g>;
/** The small box that holds the number, 700 × 420, with a face. `fill` from 0 to 1. */
const Bin: React.FC<{fill: number; mood?: Mood; blink?: boolean; children: string; red?: boolean}> = ({fill, mood, blink, children, red}) => <g><path d="M-330,-190 L-400,-270 M330,-190 L400,-270" {...s} strokeWidth={12} /><rect x={-330} y={-190} width={660} height={400} fill="#D9A95F" {...s} strokeWidth={8} /><clipPath id="binfill"><rect x={-326} y={-186} width={652} height={392} /></clipPath><rect x={-330} y={210 - 400 * fill} width={660} height={410} fill={fill > 0.95 ? '#E4727F' : '#F9C846'} opacity={0.85} clipPath="url(#binfill)" /><rect x={-330} y={-190} width={660} height={400} fill="none" {...s} strokeWidth={8} /><g transform="translate(0 -84)"><Digits w={600} size={children.length > 11 ? 74 : 82} red={red}>{children}</Digits></g><rect x={-90} y={24} width={180} height={156} rx={60} fill="#F1D3A0" /><Face mood={mood} blink={blink} y={96} k={1.25} /></g>;

const Jump: React.FC = () => {
	const {t, said} = useScene(), y = said('1901'), old = t > y - 0.1, glitch = t > y - 0.6 && t < y + 0.15, year = old ? '1901' : glitch ? ['2038', '1970', '1999', '1922'][steps(t, 14) % 4] : '2038', white = Math.max(0, 1 - Math.abs(t - y + 0.1) * 6);
	return (
		<>
			{old ? <div style={{position: 'absolute', inset: 0, background: '#C9A36A', opacity: 0.92}} /> : null}
			<Word x={540} y={360} at={-1} size={330} colour={old ? '#7A4E2B' : paper.red} turn={glitch ? Math.sin(t * 60) * 5 : 0}>{year}</Word>
			<Fig x={540} y={960} w={520} h={560} k={1.5} at={-1} from="none" turn={glitch ? Math.sin(t * 50) * 7 : 0}><Clock spin={old ? -t * 200 : glitch ? -t * 3600 : t * 120} old={old} mood={old ? 'wow' : 'happy'} arms={old ? 140 : 40} blink={blinking(t)} /></Fig>
			<div style={{position: 'absolute', inset: 0, background: '#FFF8E7', opacity: white}} /><Sound name="wrong" at={y - 0.55} volume={0.5} /><Sound name="whoosh" at={y - 0.2} /><Sound name="thud" at={y} volume={0.7} />
		</>
	);
};

const Seconds: React.FC = () => {
	const {t, said} = useScene(), sec = said('seconds'), y = said('1970'), n = Math.max(1, steps(Math.max(0, t - sec + 0.9), 4));
	return (
		<>
			<Ransom x={540} y={260} size={190} width={900} at={sec - 0.1} seed={5} pace={0.03}>TICK TOCK</Ransom>
			<Fig x={640} y={660} w={520} h={520} k={1.12} at={0.15} from="right"><Clock spin={steps(t, 4) * 30} mood="happy" arms={40} blink={blinking(t)} /></Fig>
			<Fig x={640} y={1080} w={780} h={180} k={0.74} at={sec - 0.3} from="bottom"><Digits>{t > y ? String(n).padStart(10, '0') : '. . .'}</Digits></Fig><Sound name="tick" at={sec} volume={0.6} /><Sound name="tick" at={y} volume={0.6} />
			<Label x={640} y={1290} at={y - 0.05} size={62} turn={-2} colour={paper.yellow}>0 = January 1, 1970</Label>
		</>
	);
};

const BoxScene: React.FC = () => {
	const {t, said} = useScene(), box = said('box'), bil = said('billion'), f = go(t, box + 0.1, Math.max(1, bil - box), 0.06, 0.88, inOut);
	return (
		<>
			<Ransom x={540} y={280} size={190} width={920} at={bil - 0.15} seed={3} pace={0.03}>~2.1 BILLION</Ransom>
			<Fig x={540} y={800} w={860} h={580} k={1.08} at={0.25} from="bottom"><Bin fill={f} mood={f > 0.7 ? 'wow' : 'happy'} blink={blinking(t)}>{com(Math.round(f * MAX))}</Bin></Fig>
			{Array.from({length: 14}, (_, i) => { const u = ((t * 0.9 + i / 14) % 1); return t > box + 0.2 ? <div key={i} style={{position: 'absolute', left: 280 + ((i * 173) % 520), top: 330 + u * 270, opacity: Math.min(1, u * 5, (1 - u) * 5), transform: 'translate(-50%,-50%)', fontFamily: fonts.slab, fontSize: 58, color: INK}}>1s</div> : null; })}
			<Label x={540} y={1290} at={box + 0.3} size={62} turn={-2}>32 bits. that’s all.</Label><Sound name="tick" at={box + 0.2} /><Sound name="tick" at={box + 1.1} />
		</>
	);
};

const Full: React.FC = () => {
	const {t, said} = useScene(), full = said('full'), man = said('Manila'), left = Math.max(0, Math.ceil((full - t) * 3)), shake = t > full - 0.6 ? Math.sin(t * 60) * 7 : 0;
	return (
		<>
			<Ransom x={540} y={270} size={170} width={920} at={0.2} seed={8} pace={0.025}>JAN 19, 2038</Ransom>
			<Fig x={540 + shake} y={750} w={860} h={580} k={1.05} at={0.15} from="left"><Bin fill={t > full - 0.1 ? 1 : 0.96} mood={t > full - 0.4 ? 'wow' : 'sad'} red={t > full}>{com(MAX - left)}</Bin></Fig><Label x={790} y={500} at={full} size={110} turn={8} colour={paper.yellow}>FULL</Label><Sound name="wrong" at={full + 0.1} volume={0.5} />
			<Put x={540} y={1220} at={man - 0.1} from="bottom" turn={-1.5}><div style={{width: 700, background: paper.navy, border: `10px solid ${CREAM}`, borderRadius: 28, boxSizing: 'border-box', padding: '26px 30px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: CREAM, fontFamily: fonts.type, fontSize: 58}}><span>Manila</span><span style={{fontFamily: fonts.slab, fontSize: 78, whiteSpace: 'nowrap'}}>11:14 AM</span></div></Put>
		</>
	);
};

const Flip: React.FC = () => {
	const {t, said} = useScene(), neg = said('negative'), back = said('back'), y = said('1901'), flip = t > neg - 0.05, year = Math.round(go(t, back - 0.1, Math.max(0.6, y - back + 0.2), 2038, 1901, inOut));
	return (
		<>
			{t > back ? <div style={{position: 'absolute', inset: 0, background: '#B98F55', opacity: 0.55 * go(t, back, 1)}} /> : null}
			<Fig x={540} y={330} w={900} h={190} k={1.05} at={0.15} from="top"><Digits w={860} size={98} red={flip}>{com(flip ? -MAX - 1 : MAX)}</Digits></Fig>{flip ? <Marker kind="circle" x={168} y={330} width={105} height={130} at={neg} thick={16} colour={paper.yellow} /> : null}<Sound name="thud" at={neg} />
			<Fig x={540} y={820} w={520} h={560} k={1.35} at={0.3} from="bottom" turn={t > back && t < y ? Math.sin(t * 30) * 5 : 0}><Clock spin={t > back ? -t * 2600 : t * 90} old={t > y - 0.1} mood={flip ? 'wow' : 'happy'} arms={flip ? 150 : 40} /></Fig>
			{t > back - 0.2 ? <Word x={540} y={1280} at={back - 0.15} size={230} colour={paper.red}>{year}</Word> : null}<Sound name="whoosh" at={back} /><Sound name="tick" at={back} /><Sound name="ding" at={y + 0.1} volume={0.5} />
		</>
	);
};

const Calm: React.FC = () => {
	const {t, said} = useScene(), pan = said('panic'), big = said('bigger'), upd = said('updated'), grow = spring(t, big - 0.1, 8, 0.6), oldies = t > said('worry') - 0.3;
	return (
		<>
			{!oldies ? <><Ransom x={540} y={260} size={180} width={900} at={pan - 0.15} seed={6} pace={0.03}>DON’T PANIC</Ransom>
				<Fig x={650} y={800} w={600} h={600} k={0.5 + Math.max(0, grow) * 0.5} at={pan - 0.1} from="bottom"><rect x={-270} y={-210} width={540} height={440} fill="#8FCB97" {...s} strokeWidth={8} /><path d="M-270,-210 L-300,-270 M270,-210 L300,-270" {...s} strokeWidth={12} /><T y={-100} size={92} font="slab">64 bits</T><Face mood="smug" y={60} k={1.9} blink={blinking(t)} /></Fig><Label x={650} y={1230} at={big + 0.3} size={54} turn={-2} colour={paper.yellow}>room for ages and ages</Label><Sound name="ding" at={big} volume={0.6} /></> : <>
				<Ransom x={540} y={260} size={170} width={900} at={said('worry') - 0.2} loud seed={2} pace={0.025}>OLD MACHINES</Ransom>
				<Fig x={650} y={770} w={560} h={640} k={1} at={said('worry') - 0.25} from="right"><rect x={-220} y={-280} width={440} height={560} rx={24} fill="#A39A84" {...s} strokeWidth={8} /><rect x={-170} y={-230} width={340} height={210} rx={16} fill="#3A3D52" {...s} /><Face mood="sad" y={-130} k={1.3} blink={blinking(t)} />{[0, 1, 2].map((i) => <path key={i} d={`M-160,${40 + i * 40} H70`} {...s} strokeWidth={9} />)}<circle cx={140} cy={80} r={34} fill={paper.red} {...s} /><path d="M-220,-280 L-120,-280 M-220,-280 V-180 M-220,-280 L-140,-200 M-190,-280 Q-184,-246 -220,-240 M-150,-280 Q-150,-210 -220,-200" fill="none" stroke={CREAM} strokeWidth={5} opacity={0.9} /><path d="M196,-160 q-24,38 0,50 q24,-12 0,-50" fill="#A6ECFF" {...s} strokeWidth={4} transform={`translate(0 ${(t * 60) % 80})`} /></Fig><Label x={650} y={1190} at={upd - 0.1} size={58} turn={-3} colour={paper.red} ink="#FFF8E7">last update: never</Label></>}
		</>
	);
};

const End: React.FC = () => {
	const {t, said} = useScene(), you = said('you');
	return (
		<>
			<Ransom x={420} y={300} size={190} width={640} at={0.3} seed={9}>2038</Ransom>
			<Fig x={640} y={760} w={520} h={520} k={1.2} at={0.15} from="right" turn={Math.sin(t * 3) * 3}><Clock spin={t * 140} mood="happy" arms={130 + Math.sin(t * 8) * 16} blink={blinking(t)} /></Fig>
			<Label x={640} y={1235} at={you + 0.2} size={62} turn={-2} colour={paper.red} ink="#FFF8E7">tell me below</Label><Proof at={you + 0.4}>GNU manual + our own math</Proof>
		</>
	);
};

export default {Jump, Seconds, Box: BoxScene, Full, Flip, Calm, End};
export const Cover: React.FC = () => <Fig x={540} y={1210} w={520} h={560} k={1.35} from="none"><Clock old mood="wow" arms={140} spin={-40} /></Fig>;

