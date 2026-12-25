import React from 'react';
import {CREAM, Cutout, Drawing, fonts, INK, Label, Marker, paper, Photo, Put, Ransom, Word} from '../../src/paper/pieces';
import {go, inOut, rand, Sound, spring, useScene} from '../../src/time';
import {Desk, Engine, heap, Robot, s, Sheet, Strip, team, Track} from '../inside-the-agent/art';

const Wheel: React.FC<{x: number; r: number; turn: number; rally?: boolean}> = ({x, r, turn, rally}) => <g transform={`translate(${x} ${-r}) rotate(${turn})`}><circle r={r} fill="#2F313D" {...s} strokeWidth={6} />{rally ? Array.from({length: 12}, (_, i) => <rect key={i} x={-9} y={-r - 7} width={18} height={20} rx={4} fill={INK} transform={`rotate(${i * 30})`} />) : null}<circle r={r * 0.55} fill="#C9CEDA" {...s} />{[0, 72, 144, 216, 288].map((a) => <path key={a} d={`M0,0 V${-r * 0.5}`} {...s} strokeWidth={8} transform={`rotate(${a})`} />)}<circle r={9} fill={INK} /></g>;
/** A part that flies in: `p` from 0 (far away) to 1 (in place). */
const Fly: React.FC<{p: number; from: [number, number]; children: React.ReactNode}> = ({p, from, children}) => p <= 0 ? null : <g transform={`translate(${from[0] * (1 - p)} ${from[1] * (1 - p)}) rotate(${(1 - p) * 25})`}>{children}</g>;
/** The car, standing on y = 0, facing right, 900 wide. Its engine shows, because the hood is open or off. `put` says how far each part has arrived: wheels, body, cabin, hood. */
const Car: React.FC<{t: number; put?: number[]; turn?: number; colour?: string; rally?: boolean; mood?: 'happy' | 'smug' | 'sad'; /** How far the hood is open, in degrees. Left out, there is no hood. */ hood?: number}> = ({t, put = [1, 1, 1, 1], turn = 0, colour = '#2C69D1', rally, mood, hood}) => (
	<g>
		<Fly p={put[1]} from={[0, 700]}><path d="M-440,-90 V-190 Q-436,-226 -400,-232 L-280,-246 H70 V-120 H404 V-200 Q440,-190 440,-150 V-90 Z" fill={colour} {...s} strokeWidth={6} />{rally ? <><path d="M-438,-160 H70" stroke={CREAM} strokeWidth={22} /><circle cx={-120} cy={-168} r={44} fill={CREAM} {...s} /><text x={-120} y={-148} textAnchor="middle" fontFamily={fonts.slab} fontSize={58} fill={INK}>5</text><path d="M-430,-232 L-452,-318 H-340 L-350,-240" fill={paper.red} {...s} strokeWidth={6} /></> : null}<rect x={408} y={-176} width={34} height={40} rx={9} fill={paper.yellow} {...s} /></Fly>
		<g transform="translate(232 -266) scale(.8)"><Engine t={t} mood={mood} /></g>
		<Fly p={put[2]} from={[-900, -500]}><path d="M-300,-242 L-226,-396 Q-214,-416 -190,-416 H-30 Q-8,-416 6,-396 L72,-242 Z" fill={colour} {...s} strokeWidth={6} /><path d="M-250,-256 L-198,-374 H-112 V-256 Z M-86,-256 V-374 H-24 L28,-256 Z" fill="#CFE8F2" {...s} /></Fly>
		{hood === undefined ? null : <Fly p={put[3]} from={[700, -700]}><g transform={`translate(66 -262) rotate(${-hood})`}><path d="M0,0 L330,34 Q362,40 360,66 L4,26 Z" fill={colour} {...s} strokeWidth={6} /></g></Fly>}
		<Fly p={put[0]} from={[-900, 0]}><Wheel x={-270} r={88} turn={turn} rally={rally} /></Fly><Fly p={put[0]} from={[900, 0]}><Wheel x={270} r={88} turn={turn} rally={rally} /></Fly>
	</g>
);
/** A go-kart with the same engine at its back. It stands on y = 0, 700 wide. */
const Kart: React.FC<{t: number; turn: number}> = ({t, turn}) => <g><path d="M-330,-60 H300 L360,-90 V-50 H-330 Z" fill={paper.mustard} {...s} strokeWidth={6} /><path d="M-10,-70 L-50,-210 H-10 L30,-100 H110 V-70 Z" fill={paper.red} {...s} strokeWidth={6} /><path d="M210,-80 L150,-190" {...s} strokeWidth={14} /><path d="M118,-176 L180,-208" {...s} strokeWidth={18} /><g transform="translate(-200 -206) scale(.82)"><Engine t={t} mood="sad" /></g><Wheel x={-230} r={56} turn={turn} /><Wheel x={250} r={56} turn={turn} /></g>;
const Full: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>{children}</svg>;

const Twins: React.FC = () => {
	const {t, said} = useScene(), two = said('Two'), genius = said('genius'), why = said('Why'), g = t > genius - 0.1;
	return (
		<>
			{t < genius - 0.15 ? <Ransom x={540} y={280} size={210} width={900} at={-1} seed={3}>SAME AI</Ransom> : <Ransom x={540} y={280} size={210} width={900} at={genius - 0.1} loud pace={0.03} seed={6}>GENIUS?</Ransom>}
			{[0, 1].map((i) => <Put key={i} x={i ? 735 : 345} y={680} from="none"><Drawing width={360} height={330} box="-190 -190 380 330"><Engine t={t + i} run={i && g ? 1.5 : 0.8} mood={g ? (i ? 'smug' : 'sad') : 'happy'} /></Drawing></Put>)}
			<Word x={540} y={650} at={-1} size={170} colour={paper.red}>=</Word>
			{(['tool A', 'tool B'] as const).map((n, i) => <Label key={n} x={i ? 750 : 440} y={i ? 905 : 925} at={two - 0.05 + i * 0.25} size={66} turn={i ? 3 : -3} colour={i ? paper.green : paper.navy} ink="#FFF8E7">{n}</Label>)}
			<Put x={735} y={455} at={genius} from="top" sound="sparkle" turn={5}><Cutout of="crown" size={180} /></Put>
			<Word x={650} y={1270} at={why - 0.05} size={210} turn={-4}>why?</Word>
		</>
	);
};

const CarScene: React.FC = () => {
	const {t, said} = useScene(), engine = said('engine'), all = said('Everything'), car = said('car'), har = said('harness'), room = go(t, all - 0.2, 0.7, 0, 1, inOut);
	const put = [car - 0.05, all + 0.15, all + 0.55, car + 0.25].map((a) => spring(t, a, 9, 0.8) * (t > a ? 1 : 0));
	// The engine starts big in the middle, then shrinks into its place in the car.
	const size = 2.1 - room * 1.1, x = 540 + (1 - room) * -232 * size, y = 1080 + (1 - room) * (266 * size - 270);
	return (
		<>
			<Ransom x={540} y={300} size={210} width={860} at={engine - 0.15} out={har - 0.6} seed={5} pace={0.03}>ENGINE</Ransom><Ransom x={540} y={300} size={210} width={900} at={har - 0.05} loud pace={0.03} seed={2}>HARNESS</Ransom>
			<div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${size * 0.98})`, filter: 'drop-shadow(0 9px 7px rgba(70,38,12,.42))'}}><svg width={960} height={960} viewBox="-480 -480 960 960" style={{overflow: 'visible', display: 'block', filter: 'url(#cut7)'}}><Car t={t} put={put} hood={52} mood={t > har ? 'smug' : 'happy'} /></svg></div>
			<Label x={540} y={1290} at={engine + 0.1} out={all - 0.2} size={84} turn={-3}>the model</Label>
			{t > har - 0.1 ? <><Marker kind="circle" x={530} y={885} width={1010} height={640} at={har} colour={paper.yellow} thick={18} /><Label x={500} y={1330} at={har + 0.35} size={52} turn={-2}>everything around the model</Label></> : null}
			{[all + 0.15, all + 0.55, car - 0.05, car + 0.25].map((a) => <Sound key={a} name="thud" at={a + 0.12} volume={0.45} />)}<Sound name="ding" at={har} volume={0.5} />
		</>
	);
};

const Parts: React.FC = () => {
	const {t, said} = useScene(), beats = [said('tools'), said('see'), said('permission')], names = ['tools', 'what it sees', 'permission'], art = ['toolbox', 'eyes', 'key'], back = ['#E98A6B', '#8DB7E8', '#F9C846'];
	return (
		<>
			<Put x={510} y={430} at={0.15} from="left"><Drawing width={760} height={450} box="-470 -450 940 480"><Car t={t} hood={52} /></Drawing></Put>
			{beats.map((b, i) => <React.Fragment key={i}><Photo x={[245, 510, 785][i]} y={[880, 990, 880][i]} turn={[-5, 2, 5][i]} at={b - 0.2} from="bottom" width={245} height={270} colour={back[i]} caption={names[i]} pin><div style={{position: 'absolute', left: 32, top: 44, transform: `rotate(${Math.sin(t * 4 + i) * 5}deg)`}}><Cutout of={art[i]} size={180} /></div></Photo></React.Fragment>)}
			{t > beats[2] + 0.35 ? <Label x={500} y={1330} at={beats[2] + 0.4} size={64} turn={-2} colour={paper.red} ink="#FFF8E7">the harness controls it</Label> : null}
		</>
	);
};

const Drive: React.FC = () => {
	const {t, said} = useScene(), car = said('car'), drive = said('drive'), go2 = Math.max(0, t - drive + 0.15), far = go2 * go2 * 210, hop = Math.abs(Math.sin(t * 11)) * 10;
	return (
		<>
			<Ransom x={540} y={260} size={170} width={900} at={0.2} seed={9} pace={0.025}>SAME ENGINE</Ransom>
			<svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, filter: 'drop-shadow(0 6px 5px rgba(50,26,6,.4))'}}>{[790, 1330].map((y) => <g key={y}><rect x={-20} y={y} width={1120} height={64} fill="#4A4C5C" stroke={CREAM} strokeWidth={8} />{Array.from({length: 9}, (_, i) => <rect key={i} x={((i * 150 - t * 260) % 1350 + 1350) % 1350 - 130} y={y + 27} width={74} height={10} fill={CREAM} />)}</g>)}</svg>
			<Put x={470 + Math.min(60, go2 * 40)} y={620 - hop * 0.6} at={0.3} from="left"><Drawing width={620} height={400} box="-380 -340 760 400"><Kart t={t} turn={t * 260} /></Drawing></Put>
			<Put x={490 + far} y={1105 - hop} at={car - 0.4} from="left"><Drawing width={860} height={470} box="-470 -440 940 460"><Car t={t} turn={t * 420 + far} colour={paper.red} rally mood="smug" /></Drawing></Put>
			{go2 > 0.15 ? [0, 1, 2, 3].map((i) => <div key={i} style={{position: 'absolute', left: 130 + i * 120 - go2 * 120, top: 1270 - i * 14, transform: `translate(-50%,-50%) scale(${0.6 + go2 * 0.7})`, opacity: Math.max(0, 1 - go2 * 0.7)}}><Cutout of="dashing-away" size={150} flip /></div>) : null}
			<Sound name="whoosh" at={drive - 0.1} /><Sound name="whistle" at={drive} volume={0.3} />
		</>
	);
};

const Check: React.FC = () => {
	const {t, said} = useScene(), blame = said('blame'), check = said('check'), ticks = [said('files'), said('tests'), said('down')], open = go(t, check - 0.3, 0.5, 38, 58, inOut);
	return (
		<>
			{t < said('Can') - 0.2 ? <>
				<Ransom x={540} y={290} size={200} width={900} at={check - 0.1} loud pace={0.03} seed={3}>CHECK IT</Ransom>
				<Put x={620} y={690} at={0.15} from="right"><Drawing width={780} height={520} box="-470 -560 940 600"><Car t={t} hood={open} mood={t > check ? 'happy' : 'sad'} /></Drawing></Put>
				{t > blame && t < check - 0.1 ? <Label x={770} y={380} at={blame} size={76} turn={5}>“bad AI!”</Label> : null}<Sound name="slide" at={check - 0.2} />
			</> : <>
				<Put x={630} y={640} at={said('Can') - 0.2} from="top" turn={1.5}><div style={{width: 660, height: 800, background: CREAM, border: `16px solid #A9723C`, borderRadius: 30, boxSizing: 'border-box', padding: '80px 40px', fontFamily: fonts.type, color: INK}}><div style={{fontFamily: fonts.slab, fontSize: 68, marginBottom: 46}}>Harness check</div>{['finds the files?', 'runs the tests?', 'rules written?'].map((q, i) => <div key={q} style={{display: 'flex', alignItems: 'center', gap: 26, height: 150, fontSize: 52, opacity: t > ticks[i] - 1 ? 1 : 0.25, whiteSpace: 'nowrap'}}><div style={{width: 76, height: 76, border: `8px solid ${INK}`, borderRadius: 14, boxSizing: 'border-box', flex: 'none'}} />{q}</div>)}</div></Put>
				{ticks.map((k, i) => <React.Fragment key={k}><Marker kind="check" x={398 - i * 4} y={553 + i * 150} width={92} height={80} at={k + 0.1} colour="#2E7D4F" thick={22} /><Sound name="pin" at={k + 0.1} /></React.Fragment>)}
				<Put x={630} y={1255} at={said('Can')} from="bottom"><Drawing width={310} height={285} box="-190 -185 380 330"><Engine t={t} mood={t > ticks[2] ? 'smug' : 'happy'} /></Drawing></Put>
			</>}
		</>
	);
};

const Recap: React.FC = () => {
	const {t, said} = useScene(), thinks = said('thinks'), act = said('act'), start = 0.25, gap = Math.max(0.3, (said('model') - 0.5) / 4), move = go(t, said('model') - 0.35, 0.4, 0, 1, inOut);
	const shots = [<g key={0} transform="translate(170 170) scale(.4)"><Track r={270} spin={t * 120} /></g>, <g key={1} transform="translate(170 235) scale(.42)"><Desk width={640} tall={180} />{Array.from({length: 9}, (_, i) => { const h = heap(i); return <g key={i} transform={`translate(${h.x} ${h.y}) rotate(${h.turn})`}><Sheet kind={h.kind} seed={i} /></g>; })}</g>, <g key={2} transform="translate(170 170) scale(.36)"><Strip /></g>, <g key={3}>{team.map((c, i) => <g key={c} transform={`translate(${54 + i * 58} ${i % 2 ? 300 : 260}) scale(.5)`}><Robot colour={c} mood="work" /></g>)}</g>];
	return (
		<>
			<div style={{position: 'absolute', inset: 0, transform: `translateY(${-move * 1500}px)`}}>{shots.map((shot, i) => <Photo key={i} x={i % 2 ? 760 : 320} y={i < 2 ? 500 : 1000} turn={[-4, 3, 3, -4][i]} width={340} height={340} caption={['1. the loop', '2. the desk', '3. the plug', '4. the team'][i]} colour={['#7FB7A6', '#F5D7C4', '#F3C46B', '#8DB7E8'][i]} pin at={start + i * gap}><svg width={340} height={340}>{shot}</svg></Photo>)}</div>
			{t > said('model') - 0.4 ? <>
				<Put x={320} y={640} at={thinks - 0.45} from="left"><Drawing width={400} height={360} box="-190 -190 380 330"><Engine t={t} /></Drawing></Put><Put x={690} y={460} at={thinks - 0.1} from="pop" sound="pop"><Cutout of="light-bulb" size={210} /></Put><Label x={725} y={690} at={thinks} size={92} turn={-3}>thinks</Label>
				<Put x={430} y={1090} at={act - 0.55} from="right"><Drawing width={700} height={420} box="-470 -450 940 480"><Car t={t} turn={t * 200} /></Drawing></Put><Label x={820} y={930} at={act} size={92} turn={4} colour={paper.red} ink="#FFF8E7">acts</Label><Sound name="ding" at={act} volume={0.6} />
			</> : null}
		</>
	);
};

const End: React.FC = () => {
	const {t, said, length} = useScene(), next = said('next'), which = said('which'), wide = 50 + spring(t, next, 9, 0.35) * 12;
	return (
		<>
			<Ransom x={540} y={270} size={200} width={880} at={said('Follow') - 0.1} loud pace={0.03} seed={4}>FOLLOW</Ransom>
			<Put x={640} y={790} at={0.2} from="right"><Drawing width={760} height={510} box="-470 -560 940 600"><Car t={t} hood={wide} mood={t > next ? 'smug' : 'happy'} /></Drawing></Put><Sound name="pop" at={next} />
			{[0, 1, 2].map((i) => <Word key={i} x={450 + i * 190} y={1190 + (i % 2) * 30} at={which + i * 0.2} size={190} turn={(i - 1) * 8} colour={[paper.yellow, paper.navy, paper.mint][i]}>?</Word>)}
			{length > next + 0.5 ? <Label x={640} y={1375} at={next + 0.45} size={58} turn={-2}>Inside the Agent 5/5</Label> : null}
		</>
	);
};

export default {Twins, Car: CarScene, Parts, Drive, Check, Recap, End};
export const Cover: React.FC = () => <><Put x={540} y={1240} from="none"><Drawing width={920} height={620} box="-470 -590 940 630"><Car t={1} hood={58} mood="smug" /></Drawing></Put></>;
