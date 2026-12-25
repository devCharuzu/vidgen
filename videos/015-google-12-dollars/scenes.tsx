import React from 'react';
import {CREAM, Cutout, fonts, INK, Label, Marker, paper, Put, Ransom, Stamp, Word} from '../../src/paper/pieces';
import {go, inOut, Sound, spring, steps, useScene} from '../../src/time';
import {blinking, Coin, Confetti, Face, Fig, Limbs, Proof, s, T, type Mood} from '../tech-facts/art';

/** The web address as a price tag with a face, about 420 × 230. */
const Tag: React.FC<{mood?: Mood; look?: number; blink?: boolean; price?: boolean; arms?: number}> = ({mood = 'happy', look, blink, price, arms}) => <g>{arms === undefined ? null : <Limbs w={330} top={10} bottom={90} left={arms} right={arms} long={80} />}<path d="M-200,0 L-140,-100 H184 Q200,-100 200,-84 V84 Q200,100 184,100 H-140 Z" fill={paper.yellow} {...s} strokeWidth={6} /><circle cx={-146} r={16} fill={CREAM} {...s} /><T x={28} y={-38} size={50} font="slab">google.com</T><Face mood={mood} look={look} blink={blink} x={28} y={30} k={0.78} />{price ? <g transform="translate(186 -138) rotate(12)"><circle r={62} fill={paper.red} {...s} /><T y={20} size={56} font="slab" fill={CREAM}>$12</T></g> : null}</g>;
const Cart: React.FC<{children?: React.ReactNode}> = ({children}) => <g><path d="M-250,-170 H-196 L-150,90 H170" fill="none" {...s} strokeWidth={18} />{children}<path d="M-190,-110 H220 L180,50 H-160 Z" fill="#8DB7E8" {...s} strokeWidth={6} opacity={0.94} /><path d="M-90,-110 L-76,50 M10,-110 V50 M112,-110 L96,50 M-178,-56 H206 M-168,-2 H192" {...s} strokeWidth={5} /><circle cx={-110} cy={136} r={30} fill={INK} /><circle cx={130} cy={136} r={30} fill={INK} /><circle cx={-110} cy={136} r={11} fill={CREAM} /><circle cx={130} cy={136} r={11} fill={CREAM} /></g>;

const CartScene: React.FC = () => {
	const {t, said} = useScene(), buy = said('google.com'), twelve = said('twelve'), minute = said('minute'), fall = go(t, buy - 0.15, 0.4, 0, 1, (u) => u * u), left = Math.max(0, 60 - Math.floor(Math.max(0, t - minute + 0.4) * 34));
	return (
		<>
			<Ransom x={540} y={260} size={190} width={900} at={-1} seed={5}>ADD TO CART</Ransom>
			<Put x={530} y={860} from="none" turn={-12}><Cutout of="socks" size={190} /></Put><Put x={860} y={865} from="none" turn={8}><Cutout of="hot-beverage" size={170} /></Put>
			{fall > 0 ? <Fig x={690} y={260 + fall * 510} w={480} h={320} k={1.02} from="none" turn={-7 + Math.sin(t * 5) * 2}><Tag price={t > twelve - 0.05} mood={fall < 1 ? 'wow' : 'happy'} blink={blinking(t)} /></Fig> : null}
			<Fig x={680} y={1050} w={560} h={400} k={1.05} from="none"><Cart /></Fig><Sound name="whistle" at={buy - 0.5} volume={0.35} /><Sound name="thud" at={buy + 0.25} /><Sound name="ding" at={twelve} volume={0.6} />
			{t > minute - 0.45 ? <Word x={690} y={1340} at={minute - 0.4} size={150} colour={left > 12 ? paper.navy : paper.red}>0:{String(left).padStart(2, '0')}</Word> : null}<Sound name="tick" at={minute - 0.3} />
		</>
	);
};

const Night: React.FC = () => {
	const {t, said} = useScene(), work = said('work'), url = said('google.com'), av = said('available'), typed = 'google.com'.slice(0, Math.max(0, Math.floor((t - url + 0.5) * 14)));
	return (
		<>
			<Ransom x={420} y={300} size={180} width={640} at={0.3} seed={8}>2015</Ransom>
			<Fig x={540} y={800} w={820} h={600} k={1.1} at={0.2} from="bottom"><path d="M-330,190 H330 L390,260 H-390 Z" fill="#8C93A8" {...s} strokeWidth={6} /><rect x={-330} y={-250} width={660} height={440} rx={26} fill="#3A4470" {...s} strokeWidth={7} /><rect x={-300} y={-222} width={600} height={384} rx={10} fill={CREAM} /><T y={-150} size={50} font="slab">find a domain</T><rect x={-260} y={-112} width={520} height={92} rx={46} fill="#fff" {...s} /><T x={-225} y={-48} size={54} anchor="start">{typed}{steps(t, 3) % 2 ? '|' : ''}</T>{t > av - 0.08 ? <g transform={`translate(0 76) scale(${spring(t, av - 0.08, 14, 0.5)})`}><rect x={-240} y={-56} width={480} height={112} rx={24} fill="#5BB36B" {...s} /><T y={18} size={56} font="slab" fill={CREAM}>available ✓</T></g> : <T y={92} size={42} opacity={0.4}>{t > url ? 'checking…' : 'try any name'}</T>}</Fig>
			<Label x={540} y={1175} at={work - 0.6} size={54} turn={-3}>Sanmay Ved</Label><Label x={540} y={1300} at={work} size={50} turn={2} colour={paper.yellow}>used to work at Google</Label>
			<Sound name="tick" at={url - 0.4} /><Sound name="ding" at={av} />{t > av ? <Word x={870} y={600} at={av + 0.15} size={230} turn={14} colour={paper.red}>?!</Word> : null}
		</>
	);
};

const Pay: React.FC = () => {
	const {t, said} = useScene(), pays = said('pays'), thr = said('through'), can = said('cancels'), then = said('Then'), gone = t > can, secs = Math.floor(go(t, then - 0.2, Math.max(0.6, can - then), 0, 60, (u) => u));
	return (
		<>
			{Array.from({length: 4}, (_, i) => { const u = go(t, pays - 0.1 + i * 0.12, 0.55, 0, 1, inOut); return u <= 0 || u >= 1 ? null : <div key={i} style={{position: 'absolute', left: 130 + u * 400, top: 1200 - Math.sin(u * 3.1) * 420 - u * 380, transform: 'translate(-50%,-50%)'}}><svg width={110} height={110} viewBox="-55 -55 110 110" style={{overflow: 'visible'}}><Coin /></svg></div>; })}
			<Fig x={540} y={770} w={520} h={700} k={1.02} at={0.2} from="top" turn={-1.5}><path d={`M-220,-310 H220 V300 ${Array.from({length: 11}, (_, i) => `L${220 - (i + 0.5) * 40},${i % 2 ? 300 : 272}`).join(' ')} L-220,300 Z`} fill={CREAM} {...s} /><T y={-230} size={64} font="slab">RECEIPT</T><path d="M-180,-196 H180 M-180,70 H180" {...s} strokeDasharray="14 14" /><T x={-180} y={-116} size={37} anchor="start">google.com</T><T x={180} y={-116} size={37} anchor="end">$12.00</T><T x={-180} y={0} size={46} anchor="start">total</T><T x={180} y={0} size={46} anchor="end">$12.00</T>{t > thr - 0.1 ? <T y={150} size={60} font="slab" fill="#2E7D4F">PAID</T> : null}</Fig>
			<Sound name="ding" at={thr} volume={0.7} />{t > thr ? <Marker kind="check" x={760} y={905} width={110} height={90} at={thr} colour="#2E7D4F" thick={22} /> : null}
			<Stamp x={540} y={760} at={can} size={124} turn={-16}>CANCELLED</Stamp>
			<Word x={540} y={270} at={then - 0.25} size={220} colour={secs > 45 ? paper.red : paper.navy}>{secs >= 60 ? '1:00' : `0:${String(secs).padStart(2, '0')}`}</Word><Sound name="tick" at={then} />
			<Fig x={790} y={1260} w={520} h={320} k={0.85} at={thr + 0.15} from="right"><Tag mood={gone ? 'dead' : 'happy'} arms={gone ? 25 : 140} /></Fig>
		</>
	);
};

const Reward: React.FC = () => {
	const {t, said} = useScene(), rew = said('rewarded'), sum = said('$6,006.13');
	return (
		<>
			<Ransom x={540} y={260} size={190} width={900} at={rew - 0.1} seed={2} pace={0.035}>REWARD</Ransom>
			<Fig x={640} y={690} w={680} h={420} k={0.95} at={0.2} from="right" turn={2}><rect x={-310} y={-170} width={620} height={340} rx={14} fill="#DCEBD8" {...s} strokeWidth={6} /><rect x={-288} y={-148} width={576} height={296} fill="none" stroke={paper.green} strokeWidth={5} /><T x={-260} y={-90} size={42} anchor="start">pay to: Sanmay Ved</T><path d="M-260,-64 H250" {...s} strokeWidth={4} />{t > sum - 0.05 ? <T y={56} size={112} font="slab" fill="#2E6E4E">$6,006.13</T> : <T y={56} size={112} font="slab" opacity={0.25}>$ ? ? ?</T>}<T x={-260} y={122} size={34} anchor="start" opacity={0.7}>for: finding the problem</T></Fig>
			<Sound name="sparkle" at={sum} volume={0.6} /><Sound name="stamp" at={sum} volume={0.6} />
			{Array.from({length: 12}, (_, i) => <Fig key={i} x={470 + (i % 4) * 128} y={1370 - Math.floor(i / 4) * 78} w={100} h={100} k={1.15} at={sum + 0.1 + i * 0.06} from="top" sound={i % 3 ? false : 'place'}><Coin /></Fig>)}
		</>
	);
};

const Spell: React.FC = () => {
	const {t, said} = useScene(), close = said('closely'), sp = said('spells'), a = ['6', '0', '0', '6', '1', '3'], b = ['G', 'o', 'o', 'g', 'l', 'e'];
	return (
		<>
			<Ransom x={540} y={330} size={170} width={900} at={close - 0.1} seed={7} pace={0.03}>LOOK CLOSELY</Ransom>
			{a.map((n, i) => { const turn = go(t, sp - 0.1 + i * 0.11, 0.3, 0, 1, inOut), x = 125 + i * 166; return <Put key={i} x={x} y={760} at={0.15 + i * 0.05} from="top" sound={i % 2 ? false : 'place'}><div style={{width: 152, height: 250, background: turn > 0.5 ? paper.yellow : CREAM, borderRadius: 18, border: `6px solid ${INK}`, boxSizing: 'border-box', transform: `scaleX(${Math.max(0.03, Math.abs(1 - turn * 2))})`, fontFamily: fonts.slab, fontSize: 170, lineHeight: '252px', textAlign: 'center', color: INK}}>{turn > 0.5 ? b[i] : n}</div></Put>; })}
			{a.map((_, i) => <Sound key={i} name="pin" at={sp + i * 0.11} volume={0.5} />)}
			<Put x={540 + Math.sin(t * 2) * 260} y={1080} at={close - 0.3} from="bottom" turn={-18}><Cutout of="magnifying-glass-tilted-left" size={300} /></Put><Label x={540} y={1330} at={sp + 0.9} size={64} turn={-2} colour={paper.red} ink="#FFF8E7">6006.13 = Google</Label><Sound name="ding" at={sp + 0.8} />
		</>
	);
};

const Charity: React.FC = () => {
	const {t, said} = useScene(), ch = said('charity'), dbl = said('doubled'), v = go(t, dbl, 0.8, 6006.13, 12012.26), big = t > dbl - 0.1;
	return (
		<>
			<Ransom x={540} y={300} size={200} width={900} at={big ? dbl - 0.1 : ch - 0.1} seed={big ? 4 : 9} loud={big} pace={0.03}>{big ? 'DOUBLED' : 'CHARITY'}</Ransom>
			<Fig x={540} y={1010} w={620} h={560} k={1.1} at={0.2} from="bottom"><rect x={-230} y={-90} width={460} height={330} rx={20} fill="#E98A6B" {...s} strokeWidth={7} /><rect x={-250} y={-130} width={500} height={60} rx={16} fill="#C9604A" {...s} strokeWidth={7} /><rect x={-90} y={-112} width={180} height={22} rx={11} fill={INK} /><g transform={`translate(0 66) scale(${2.2 + Math.sin(t * 6) * 0.08})`}><path d="M0,34 C-46,2 -40,-36 -14,-36 C-4,-36 0,-26 0,-22 C0,-26 4,-36 14,-36 C40,-36 46,2 0,34 Z" fill={paper.red} {...s} /><Face k={0.34} y={-4} mood={big ? 'wow' : 'happy'} gap={36} /></g></Fig>
			{Array.from({length: 16}, (_, i) => { const at = (i < 6 ? ch - 0.5 + i * 0.14 : dbl - 0.1 + (i - 6) * 0.08), u = go(t, at, 0.5, 0, 1, (q) => q * q); return u <= 0 || u >= 1 ? null : <div key={i} style={{position: 'absolute', left: 540 + (((i * 97) % 200) - 100) * (1 - u), top: 420 + u * 455, transform: 'translate(-50%,-50%)'}}><svg width={110} height={110} viewBox="-55 -55 110 110" style={{overflow: 'visible'}}><Coin /></svg></div>; })}
			<Word x={540} y={560} at={ch + 0.1} size={150} colour={big ? paper.yellow : paper.navy}>${v.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</Word><Sound name="tick" at={dbl} /><Sound name="ding" at={dbl + 0.8} />{big ? <Confetti at={dbl + 0.3} /> : null}
		</>
	);
};

const End: React.FC = () => {
	const {t, said} = useScene(), minute = said('minute'), what = said('What'), left = Math.max(0, 60 - Math.floor(Math.max(0, t - minute) * 9));
	return (
		<>
			<Ransom x={540} y={260} size={190} width={900} at={0.3} seed={12} pace={0.03}>YOUR TURN</Ransom>
			<Fig x={640} y={690} w={560} h={380} k={1.08} at={0.25} from="right" turn={Math.sin(t * 3) * 3}><Tag arms={130 + Math.sin(t * 9) * 20} mood={left < 40 ? 'wow' : 'happy'} blink={blinking(t)} /></Fig>
			<Word x={640} y={1040} at={minute - 0.1} size={220} colour={paper.red}>{left === 60 ? '1:00' : `0:${String(left).padStart(2, '0')}`}</Word><Sound name="tick" at={minute} />
			<Label x={640} y={1270} at={what + 0.1} size={62} turn={-2} colour={paper.red} ink="#FFF8E7">tell me below</Label><Proof at={what + 0.3}>CNBC, NBC News</Proof>
		</>
	);
};

export default {Cart: CartScene, Night, Pay, Reward, Spell, Charity, End};
export const Cover: React.FC = () => <><Fig x={560} y={1085} w={480} h={320} k={1.25} from="none" turn={-7}><Tag price mood="wow" /></Fig><Fig x={540} y={1310} w={560} h={400} k={1.35} from="none"><Cart /></Fig></>;

