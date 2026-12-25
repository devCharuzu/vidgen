import React from 'react';
import {CREAM, Cutout, Drawing, fonts, INK, Label, Marker, Note, paper, Put, Ransom, Word} from '../../src/paper/pieces';
import {go, inOut, rand, Sound, spring, steps, useScene} from '../../src/time';
import {Database, Desk, heap, Meter, Robot, s, Sheet} from '../inside-the-agent/art';

const blinking = (t: number, seed = 0) => Math.sin(t * 2.7 + seed) > 0.965;
/** The papers on a desk. `show(i)` runs from 0 to 1 as paper `i` lands. */
const Heap: React.FC<{n: number; width?: number; show: (i: number) => number}> = ({n, width, show}) => <>{Array.from({length: n}, (_, i) => { const p = show(i), h = heap(i, width); return p <= 0 ? null : <g key={i} transform={`translate(${h.x} ${h.y - (1 - p) * 900}) rotate(${h.turn + (1 - p) * 40}) scale(.92)`}><Sheet kind={h.kind} seed={i} /></g>; })}</>;
const RULE = <>never<br />touch the<br />database</>;

const Fire: React.FC = () => {
	const {t, said} = useScene(), touched = said('touched'), burn = t > touched - 0.05, flash = burn ? Math.max(0, 1 - (t - touched + 0.05) * 5) : 0, shake = burn ? Math.sin(t * 80) * 14 * flash : 0, reach = go(t, touched - 0.75, 0.7, 0, 1, inOut);
	return (
		<div style={{position: 'absolute', inset: 0, transform: `translate(${shake}px, ${shake}px)`}}>
			{burn ? <Ransom x={540} y={300} size={230} width={900} at={touched} loud pace={0.02} seed={7}>TOUCHED</Ransom> : <Ransom x={540} y={300} size={230} width={900} at={-1} pace={0.02} seed={3}>DON’T TOUCH</Ransom>}
			{burn ? [[560, 930, 290], [815, 925, 340], [690, 900, 430]].map(([x, y, size], i) => <div key={i} style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -78%) scale(${spring(t, touched + i * 0.05, 14)}, ${spring(t, touched + i * 0.05, 14) * (1 + Math.sin(t * 13 + i * 2) * 0.09)}) skewX(${Math.sin(t * 9 + i) * 5}deg)`}}><Cutout of="fire" size={size} /></div>) : null}
			<Put x={680} y={1130} from="none"><Drawing width={500} height={590} box="-180 -400 360 425"><Database mood={burn ? 'hurt' : reach > 0.1 ? 'scared' : 'happy'} t={t} dark={burn} /></Drawing></Put>
			{burn ? <Put x={440} y={1230} from="pop" at={touched}><Cutout of="fire" size={210} /></Put> : <Note x={690} y={850} turn={-5} width={330} size={84} at={-1}>{RULE}</Note>}
			{reach > 0 && !burn ? <div style={{position: 'absolute', left: 1180 - reach * 330, top: 1080, transform: 'translate(-50%,-50%)'}}><Drawing width={420} height={130} box="-60 -60 420 130"><path d="M20,0 H400" stroke={INK} strokeWidth={62} /><path d="M20,0 H400" stroke="#C9CEDA" strokeWidth={48} /><circle r={48} fill={paper.mint} {...s} /></Drawing></div> : null}
			<Sound name="thud" at={touched - 0.05} /><Sound name="wrong" at={touched + 0.05} volume={0.6} /><Sound name="whistle" at={touched - 0.8} volume={0.35} />
			<div style={{position: 'absolute', inset: 0, background: '#FFE27A', opacity: flash * 0.8}} />
		</div>
	);
};

const Small: React.FC = () => {
	const {t, said} = useScene(), ran = said('ran'), desk = said('desk'), everything = said('Everything'), window = said('window'), back = go(t, ran - 0.4, 0.8, 0, 1, inOut);
	return (
		<>
			<div style={{position: 'absolute', inset: 0, transformOrigin: '540px 960px', transform: `scale(${2.1 - back * 1.1})`}}>
				<Put x={540} y={1190} from="none"><Drawing width={900} height={560} box="-450 -60 900 560"><Desk width={760} tall={340} sign={t > window - 0.75 ? 'context window' : undefined} /></Drawing></Put>
				<Note x={540} y={870} from="none" width={250} size={62} turn={-4}>{RULE}</Note>
				{t > everything ? (['message', 'file', 'command'] as const).map((k, i) => <Put key={k} x={[270, 790, 800][i]} y={[895, 875, 760][i]} at={everything + 0.45 + i * 0.4} from="top" turn={[-6, 5, -4][i]}><Drawing width={210} height={210} box="-105 -105 210 210"><Sheet kind={k} seed={i + 1} /></Drawing></Put>) : null}
			</div>
			<Ransom x={540} y={300} size={180} width={900} at={desk - 0.15} seed={5} pace={0.03}>OUT OF DESK</Ransom>
			<Label x={540} y={520} at={window - 0.05} size={84} turn={-4} colour={paper.yellow}>one space</Label>
			{t > window - 0.3 ? <Marker kind="circle" x={540} y={1086} width={720} height={150} at={window - 0.1} colour={paper.yellow} thick={16} /> : null}
		</>
	);
};

const Fill: React.FC = () => {
	const {t, said} = useScene(), beats = [said('messages'), said('file'), said('output')], same = said('Same'), total = 15;
	const when = (i: number) => beats[Math.floor(i / 5)] - 0.12 + (i % 5) * 0.17, kinds = ['message', 'file', 'command'] as const, landed = Array.from({length: total}, (_, i) => go(t, when(i), 0.28)).reduce((a, b) => a + b, 0), level = 0.06 + (landed / total) * 0.9, shiver = level > 0.85 ? Math.sin(t * 50) * 4 : 0;
	return (
		<>
			{(['messages', 'files', 'output'] as const).map((w, i) => { const next = beats[i + 1] ?? same; return t > beats[i] - 0.1 && t < next - 0.1 ? <Ransom key={w} x={540} y={270} size={190} width={860} at={beats[i] - 0.1} seed={i * 5 + 1} pace={0.02}>{w.toUpperCase()}</Ransom> : null; })}
			<Ransom x={540} y={270} size={190} width={900} at={same - 0.05} loud pace={0.02}>SAME DESK</Ransom>
			<Put x={470} y={940} from="none"><Drawing width={820} height={1040} box="-410 -700 820 1040"><g transform={`translate(${shiver} 0)`}><Desk width={720} tall={290} sign="context window" /><g transform="translate(-230 -84) rotate(-6)"><rect x={-86} y={-80} width={172} height={160} fill="#FFE169" {...s} strokeWidth={4} /><text textAnchor="middle" fontFamily={fonts.hand} fontSize={37} fill={INK} y={-8}>never touch<tspan x={0} dy={42}>the DB</tspan></text></g>
				{Array.from({length: total}, (_, i) => { const p = go(t, when(i), 0.28, 0, 1, (u) => u * u), h = heap(i, 720); return p <= 0 ? null : <g key={i} transform={`translate(${h.x * 1.05} ${-80 - i * 27 - rand(i) * 14 - (1 - p) * 900}) rotate(${h.turn})`}><Sheet kind={kinds[Math.floor(i / 5)]} seed={i} /></g>; })}
			</g></Drawing></Put>
			{Array.from({length: total}, (_, i) => <Sound key={i} name="place" at={when(i) + 0.22} volume={0.4} />)}
			<Put x={885} y={850} at={0.2} from="right"><Drawing width={130} height={720} box="-50 -230 100 520"><Meter level={level} /></Drawing></Put>
			<Label x={840} y={1280} at={0.5} size={42} turn={-3}>{Math.round(level * 100)}% full</Label>{level > 0.9 ? <Sound name="wrong" at={beats[2] + 0.75} volume={0.45} /> : null}
		</>
	);
};

const Sweep: React.FC = () => {
	const {t, said} = useScene(), up = said('full'), sweeps = said('sweeps'), summary = said('summary'), p = go(t, sweeps - 0.05, 0.75, 0, 1, inOut), n = 14;
	return (
		<>
			<Put x={650} y={950} from="none"><Drawing width={820} height={1080} box="-410 -720 820 1080"><Desk width={600} tall={300} sign="context window" />
				{Array.from({length: n}, (_, i) => { const h = heap(i, 600), swept = Math.max(0, p * 1.7 - (h.x + 300) / 600 * 0.7); return <g key={i} transform={`translate(${h.x + swept * 1000} ${-84 - i * 24 - Math.sin(Math.min(1, swept) * 3.1) * 200}) rotate(${h.turn + swept * 260})`}><Sheet kind={h.kind} seed={i} /></g>; })}
			</Drawing></Put>
			{t > up - 0.2 && p < 0.6 ? <Word x={530} y={330} at={up - 0.1} size={128} turn={-3}>almost full!</Word> : null}
			{p > 0 && p < 1 ? <div style={{position: 'absolute', left: -240 + p * 1500, top: 830, transform: `translate(-50%,-50%) rotate(${-14 + p * 20}deg)`}}><Drawing width={900} height={240} box="-860 -120 960 240"><path d="M-840,40 L0,0" stroke={INK} strokeWidth={92} strokeLinecap="round" /><path d="M-840,40 L0,0" stroke="#C9CEDA" strokeWidth={76} strokeLinecap="round" /><circle r={78} fill={paper.mint} {...s} /></Drawing></div> : null}
			<Sound name="whoosh" at={sweeps - 0.05} /><Sound name="slide" at={sweeps + 0.2} /><Sound name="ding" at={summary} volume={0.6} />
			<Put x={650} y={1022} at={summary - 0.12} from="top" turn={-2}><div style={{width: 420, background: CREAM, padding: '26px 30px 22px', boxSizing: 'border-box', borderTop: `14px solid ${paper.red}`, fontFamily: fonts.type, color: INK}}><div style={{fontSize: 58, lineHeight: 1.1}}>Summary</div>{[90, 76, 84].map((w) => <div key={w} style={{height: 9, width: `${w}%`, background: '#A79F8C', marginTop: 22}} />)}</div></Put>
			{t > summary ? <Ransom x={600} y={330} size={170} width={780} at={summary} seed={11} pace={0.03}>SUMMARY</Ransom> : null}
		</>
	);
};

const Lost: React.FC = () => {
	const {t, said} = useScene(), big = said('big'), survives = said('survives'), small = said('Small'), lost = said('lost'), drift = go(t, small, Math.max(1, lost - small + 0.3), 0, 1, inOut);
	return (
		<>
			<Put x={480} y={700} at={0.1} from="bottom" turn={-1.5}><div style={{width: 760, background: CREAM, borderTop: `24px solid ${paper.red}`, padding: '40px 50px 50px', boxSizing: 'border-box', fontFamily: fonts.type, color: INK}}><div style={{fontSize: 92, lineHeight: 1.1}}>Summary</div>{['goal: fix the login', 'key code: login file', 'your rule'].map((x, i) => <div key={x} style={{fontSize: 54, height: 110, display: 'flex', alignItems: 'center', gap: 24, borderBottom: '4px dotted #A79F8C'}}><span style={{width: 50, height: 50, border: `6px solid ${INK}`, borderRadius: 10, flex: 'none', boxSizing: 'border-box', borderStyle: i === 2 ? 'dashed' : 'solid', opacity: i === 2 ? 0.45 : 1}} /><span style={{opacity: i === 2 ? 0.25 + 0.5 * (1 - drift) : 1}}>{i === 2 && drift > 0.6 ? '. . .' : x}</span></div>)}</div></Put>
			<Marker kind="check" x={172} y={646} width={66} height={56} at={survives - 0.3} colour="#2E7D4F" thick={17} /><Marker kind="check" x={176} y={756} width={66} height={56} at={survives} colour="#2E7D4F" thick={17} /><Sound name="ding" at={survives} volume={0.4} />
			{t > small - 0.25 ? <Note x={620 + Math.sin(t * 2.2) * 60 * (1 - drift * 0.3) + drift * 60} y={960 + drift * 230} turn={-8 + Math.sin(t * 2.2) * 14} scale={1.05 - drift * 0.35} at={small - 0.2} width={270} size={66}>{RULE}</Note> : null}
			<Word x={300} y={1250} at={lost - 0.05} size={150} turn={-6}>lost?</Word><Sound name="whistle" at={small + 0.3} volume={0.3} />
			{t > big ? <Label x={400} y={300} at={big} size={66} turn={-3} colour={paper.green} ink="#FFF8E7">the big picture</Label> : null}
		</>
	);
};

const Pinned: React.FC = () => {
	const {t, said} = useScene(), chat = said('chat'), file = said('file'), session = said('session'), name = said('CLAUDE.md'), swap = go(t, file - 0.75, 0.4, 0, 1, inOut);
	return (
		<>
			{swap < 1 ? <div style={{position: 'absolute', inset: 0, transform: `translateX(${swap * 1200}px)`}}><Put x={650} y={670} at={0.2} from="right"><div style={{width: 600, height: 720, background: '#DCEBE4', border: `10px solid ${INK}`, borderRadius: 50, boxSizing: 'border-box', padding: 34, fontFamily: fonts.hand, fontSize: 58, color: INK, lineHeight: 1}}>{['never touch the database', 'fix the login', 'now the tests', 'and the button…'].map((m, i) => <div key={m} style={{background: i ? CREAM : '#FFE169', padding: '26px 28px 18px', borderRadius: 30, marginBottom: 24, width: 'fit-content', marginLeft: i % 2 ? 'auto' : 0, opacity: t > 0.4 + i * 0.2 ? 1 : 0}}>{m}</div>)}</div></Put>{t > chat ? <Marker kind="cross" x={650} y={680} width={480} height={520} at={chat} thick={30} /> : null}</div> : null}
			{t > file - 0.4 ? <Put x={650} y={690} at={file - 0.35} from="top" turn={2} sound="pin"><div style={{position: 'relative', width: 560, height: 640, background: CREAM, padding: '60px 46px', boxSizing: 'border-box', clipPath: 'polygon(0 0, 82% 0, 100% 15%, 100% 100%, 0 100%)', fontFamily: fonts.type, color: INK, fontSize: 48, lineHeight: 1.25}}><div style={{fontFamily: fonts.slab, fontSize: 70, marginBottom: 34}}># Rules</div>{['never touch the database', 'run the tests first', 'keep it simple'].map((r, i) => <div key={r} style={{marginBottom: 24, background: i ? undefined : 'linear-gradient(transparent 5%, #FFE169 5%, #FFE169 92%, transparent 92%)', width: 'fit-content'}}>- {r}</div>)}</div></Put> : null}
			{t > file ? <svg width={60} height={60} viewBox="-30 -30 60 60" style={{position: 'absolute', left: 610, top: 360}}><circle r={26} fill="#8E1712" /><circle r={21} cx={-3} cy={-4} fill="#E8433A" /><circle r={6} cx={-9} cy={-12} fill="#fff" /></svg> : null}
			{t > session - 0.5 ? <Label x={680} y={1075} at={session - 0.4} size={50} turn={-3} colour={paper.green} ink="#FFF8E7">loads every session</Label> : null}
			<Ransom x={620} y={250} size={150} width={800} at={name - 0.1} loud pace={0.025} seed={3}>CLAUDE.md</Ransom>
			<Put x={690} y={1290} at={session} from="bottom"><Drawing width={300} height={330} box="-150 -345 300 330"><Robot mood="happy" look={0} blink={blinking(t)} left={150} right={150} /></Drawing></Put>
		</>
	);
};

const Lock: React.FC = () => {
	const {t, said} = useScene(), never = said('never'), perms = said('permissions'), ask = said('ask'), login = said('login'), shut = go(t, perms, 0.12), tug = t > perms + 0.1 ? Math.max(0, Math.sin((t - perms) * 6)) * 24 : 0;
	return (
		<>
			<Ransom x={540} y={280} size={190} width={860} at={never - 0.1} out={perms - 0.4} seed={9} pace={0.03}>NEVER EVER</Ransom><Ransom x={540} y={280} size={170} width={920} at={perms - 0.05} loud pace={0.02}>PERMISSIONS</Ransom>
			<Put x={390} y={930} at={0.15} from="bottom"><Drawing width={680} height={800} box="-180 -400 360 425"><Database mood={shut > 0.5 ? 'happy' : 'scared'} t={t} /></Drawing></Put>
			<Put x={390} y={1255} at={perms - 0.4} from="top" sound={false}><Drawing width={290} height={350} box="-120 -170 240 290"><path d={`M-62,-10 V-80 A62,62 0 0 1 62,-80 V${-10 - (1 - shut) * 46}`} fill="none" stroke={INK} strokeWidth={42} /><path d={`M-62,-10 V-80 A62,62 0 0 1 62,-80 V${-10 - (1 - shut) * 46}`} fill="none" stroke="#C9CEDA" strokeWidth={28} /><rect x={-104} y={-24} width={208} height={136} rx={24} fill={paper.mustard} {...s} /><circle cy={32} r={19} fill={INK} /><path d="M-9,36 L-14,80 H14 L9,36 Z" fill={INK} /></Drawing></Put><Sound name="stamp" at={perms} />
			<Put x={812 - tug * 0.6} y={1190} at={never + 0.2} from="right"><Drawing width={330} height={430} box="-130 -345 260 360"><Robot mood={shut > 0.5 ? 'wow' : 'work'} look={-1} left={shut > 0.5 ? 130 : 90} right={shut > 0.5 ? 130 : 20} blink={blinking(t)} /></Drawing></Put>
			<Note x={790} y={610} at={0.7} width={240} size={62} turn={7}>please don’t</Note>{t > ask - 0.1 ? <Marker kind="cross" x={790} y={610} width={220} height={190} at={ask} thick={22} /> : null}<Label x={390} y={500} at={login - 0.3} size={66} turn={-3} colour={paper.green} ink="#FFF8E7">login: read only</Label>
		</>
	);
};

const Ask: React.FC = () => {
	const {t, said} = useScene(), forget = said('forgetting'), tell = said('Tell');
	return (
		<>
			<Note x={640} y={600} at={0.2} width={620} size={120} turn={-3} colour="#FFE169"><div style={{textAlign: 'left', padding: '0 24px', height: 380, fontSize: 96}}>it always forgets<br /><span style={{color: '#B08A1E'}}>{'______'.slice(0, Math.max(0, Math.floor((t - forget) * 9)))}</span><span style={{display: 'inline-block', width: 14, height: 90, background: steps(t, 2.4) % 2 ? INK : 'transparent', verticalAlign: 'middle'}} /></div></Note>
			<Put x={680} y={1150} at={0.5} from="bottom"><Drawing width={360} height={460} box="-150 -350 300 372"><Robot mood={t > tell ? 'happy' : 'wow'} look={-0.3} left={t > forget - 0.4 && t < tell ? 160 : 24} right={24} blink={blinking(t)} /></Drawing></Put>
			<Label x={630} y={1390} at={tell} size={50} turn={-2} colour={paper.red} ink="#FFF8E7">next: the power strip</Label>
		</>
	);
};

export default {Fire, Small, Fill, Sweep, Lost, Pinned, Lock, Ask};
export const Cover: React.FC = () => <><Put x={680} y={1060} from="none"><Cutout of="fire" size={380} /></Put><Put x={540} y={1290} from="none"><Drawing width={900} height={860} box="-410 -540 820 780"><Desk width={680} tall={190} /><Heap n={12} width={680} show={() => 1} /></Drawing></Put><Note x={320} y={1120} from="none" width={330} size={86} turn={-10}>{RULE}</Note></>;
