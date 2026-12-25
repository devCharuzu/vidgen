import React from 'react';
import {CREAM, Cutout, Drawing, fonts, INK, Label, Marker, paper, Put, Ransom, Word} from '../../src/paper/pieces';
import {go, inOut, rand, Sound, spring, useScene} from '../../src/time';
import {Desk, heap, Meter, Robot, s, Sheet, team} from '../inside-the-agent/art';

const blinking = (t: number, seed = 0) => Math.sin(t * 2.7 + seed) > 0.965;
type RobotLook = React.ComponentProps<typeof Robot>;
const Bot: React.FC<RobotLook & {size: number}> = ({size, ...look}) => <Drawing width={size} height={size * 1.32} box="-140 -350 280 370"><Robot {...look} /></Drawing>;
const Folder: React.FC<{open?: boolean; size?: number}> = ({open, size = 150}) => <Drawing width={size} height={size * 0.82} box="-80 -64 160 130"><path d="M-74,-56 H-20 L-4,-38 H74 V56 H-74 Z" fill="#D9A33A" {...s} />{open ? <rect x={-50} y={-50} width={100} height={70} fill={CREAM} {...s} strokeWidth={4} /> : null}<path d={open ? 'M-74,56 L-58,-8 H92 L74,56 Z' : 'M-74,-24 H74 V56 H-74 Z'} fill={paper.yellow} {...s} /></Drawing>;
const Card: React.FC<{size?: number}> = ({size = 110}) => <div style={{width: size, height: size * 0.72, background: CREAM, borderTop: `${size * 0.09}px solid ${paper.red}`, boxSizing: 'border-box', padding: size * 0.1}}>{[90, 70, 80].map((w) => <div key={w} style={{height: size * 0.06, width: `${w}%`, background: '#A79F8C', marginBottom: size * 0.09}} />)}</div>;

const Versus: React.FC = () => {
	const {t, said} = useScene(), five = said('five'), wins = said('wins'), bump = (at: number) => (t > at ? Math.exp(-(t - at) * 7) * Math.sin((t - at) * 50) * 14 : 0);
	return (
		<div style={{position: 'absolute', inset: 0, transform: `translateX(${bump(five)}px)`}}>
			<svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, filter: 'drop-shadow(0 0 10px rgba(50,26,6,.5))'}}><path d="M-20,-20 H1100 V730 L-20,1010 Z" fill="#E4572E" stroke={CREAM} strokeWidth={16} /></svg>
			<Put x={320} y={620} from="left" at={-1}><Bot size={400} mood="smug" left={60} right={60} blink={blinking(t)} /></Put>
			<Ransom x={740} y={430} size={330} width={300} at={-1} seed={3}>1</Ransom>
			{team.map((c, i) => <Put key={c} x={330 + i * 135} y={1195 + (i % 2) * 48} at={five - 0.3 + i * 0.07} from="right" sound="slide"><Bot size={225} colour={c} mood="work" left={40} right={40} blink={blinking(t, i)} /></Put>)}
			<Ransom x={170} y={1180} size={300} width={260} at={five - 0.05} seed={8}>5</Ransom>
			<Word x={540} y={880} at={said('versus') - 0.05} size={270} turn={-8} colour={paper.yellow} font={fonts.slab}>VS</Word><Sound name="stamp" at={said('versus')} /><Sound name="thud" at={five} volume={0.7} />
			<Label x={620} y={225} at={wins - 0.3} size={84} turn={-2} colour={paper.yellow}>place your bet</Label>
		</div>
	);
};

const RoundOne: React.FC = () => {
	const {t, said} = useScene(), one = said('one'), find = said('Find'), pay = said('payments');
	return (
		<>
			<Ransom x={540} y={270} size={200} width={900} at={0.15} loud pace={0.03} seed={2}>ROUND 1</Ransom><Sound name="ding" at={one} volume={0.6} />
			{['shop', 'cart', 'e-mail', 'admin', 'app'].map((n, i) => { const x = [250, 560, 850, 520, 810][i], y = [590, 560, 600, 900, 920][i]; return <React.Fragment key={n}><Put x={x} y={y} at={0.45 + i * 0.13} from="pop" sound="pop"><Folder size={250} open={t > pay + 0.05} /></Put><Label x={x} y={y + 135} at={0.6 + i * 0.13} size={44} turn={(rand(i) - 0.5) * 6}>{n}</Label>{t > pay ? <Put x={x + 90} y={y - 80} at={pay + i * 0.07} from="pop" sound={false}><Cutout of="credit-card" size={110} edge={4} /></Put> : null}</React.Fragment>; })}
			<Sound name="sparkle" at={pay} volume={0.5} />
			<Put x={650} y={1260} at={find} from="right" turn={-14}><Cutout of="magnifying-glass-tilted-left" size={230} /></Put>
		</>
	);
};

const Race: React.FC = () => {
	const {t, said} = useScene(), solo = said('solo'), up = said('up'), split = said('split'), clean = said('clean'), sum = said('summary'), n = 13;
	const land = (i: number) => solo + 0.35 + (i / n) * Math.max(1, up - solo - 0.2), level = Math.min(0.97, 0.06 + Array.from({length: n}, (_, i) => go(t, land(i), 0.25)).reduce((a, b) => a + b, 0) / n * 0.91);
	return (
		<>
			<svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}><rect y={0} width={1080} height={790} fill="#E9BE76" /><path d="M0,790 H1080" stroke={CREAM} strokeWidth={14} strokeDasharray="60 30" /></svg>
			<Label x={215} y={210} at={0.15} size={66} turn={-3} colour={paper.red} ink="#FFF8E7">1 agent</Label>
			<Put x={210} y={560} at={0.2} from="left"><Bot size={290} mood={t > up - 0.2 ? 'sad' : 'work'} look={0.7} right={90 + Math.sin(t * 18) * (t < up ? 25 : 0)} blink={blinking(t)} /></Put>
			<Put x={620} y={510} at={0.25} from="bottom"><Drawing width={520} height={520} box="-330 -470 660 660"><Desk width={600} tall={150} />{Array.from({length: n}, (_, i) => { const p = go(t, land(i), 0.25, 0, 1, (u) => u * u), h = heap(i, 600); return p <= 0 ? null : <g key={i} transform={`translate(${h.x} ${-76 - i * 22 - (1 - p) * 500}) rotate(${h.turn}) scale(.95)`}><Sheet kind="file" seed={i} /></g>; })}</Drawing></Put>
			{Array.from({length: n}, (_, i) => <Sound key={i} name="place" at={land(i) + 0.2} volume={0.3} />)}
			<Put x={940} y={500} at={0.3} from="right"><Drawing width={90} height={440} box="-45 -220 90 440"><Meter level={level} /></Drawing></Put>
			<Label x={270} y={895} at={0.35} size={66} turn={-2} colour={paper.green} ink="#FFF8E7">5 agents</Label>
			{team.map((c, i) => { const x = 145 + i * 182, done = go(t, sum - 0.35 + i * 0.1, 0.5, 0, 1, inOut), away = Math.sin(done * 3.1) * 60; return <React.Fragment key={c}>
				<Put x={x} y={1080} at={0.4 + i * 0.09} from="bottom" sound="slide"><Bot size={165} colour={c} mood={done > 0.1 || t < split ? 'happy' : 'work'} left={30} right={30 + (t > clean && done < 0.1 ? Math.abs(Math.sin(t * 15 + i)) * 60 : 0)} blink={blinking(t, i)} /></Put>
				<Put x={x} y={1225} at={clean - 0.25 + i * 0.07} from="pop" sound="pop"><Drawing width={168} height={104} box="-180 -10 360 220"><Desk width={340} tall={170} /></Drawing></Put>
				{t > clean + 0.35 + i * 0.05 ? <div style={{position: 'absolute', left: x + (485 - x + (i - 2) * 62) * done, top: 1172 + done * 210 - away, transform: `translate(-50%,-50%) rotate(${(i - 2) * 4 * done}deg)`, filter: 'drop-shadow(0 5px 4px rgba(70,38,12,.42))'}}><Card size={96 + done * 40} /></div> : null}
			</React.Fragment>; })}
			<Sound name="whoosh" at={sum - 0.3} volume={0.7} /><Sound name="ding" at={sum + 0.25} volume={0.6} />
		</>
	);
};

const TeamWins: React.FC = () => {
	const {t, said} = useScene(), win = said('wins'), name = said('subagents');
	return (
		<>
			<Ransom x={540} y={270} size={190} width={900} at={said('Team') - 0.1} loud pace={0.03} seed={5}>TEAM WINS</Ransom><Sound name="ding" at={win} /><Sound name="sparkle" at={win + 0.1} volume={0.6} />
			<Put x={640} y={620} at={win - 0.25} from="top" sound="thud"><Cutout of="trophy" size={330} edge={11} /></Put>
			{team.map((c, i) => <Put key={c} x={410 + i * 117} y={1050 + (i % 2) * 70 - Math.abs(Math.sin(t * 6 + i * 1.3)) * 34} at={0.1 + i * 0.06} from="bottom" sound={false}><Bot size={235} colour={c} mood="happy" left={150} right={150} /></Put>)}
			<Label x={640} y={1335} at={name - 0.1} size={88} turn={-2}>subagents</Label>
			{Array.from({length: 26}, (_, i) => { const u = t - win - rand(i) * 0.4; return u <= 0 ? null : <div key={i} style={{position: 'absolute', left: 60 + rand(i + 5) * 960, top: -60 + u * (430 + rand(i + 9) * 300), width: 24, height: 36, background: [...team, paper.red][i % 6], transform: `rotate(${u * 300 + i * 40}deg) scaleX(${Math.cos(u * 8 + i)})`}} />; })}
		</>
	);
};

const RoundTwo: React.FC = () => {
	const {t, said} = useScene(), two = said('two'), file = said('file'), needs = said('needs'), last = said('last');
	return (
		<>
			<Ransom x={540} y={270} size={200} width={900} at={0.15} loud pace={0.03} seed={9}>ROUND 2</Ransom><Sound name="ding" at={two} volume={0.6} />
			<Put x={640} y={830} at={0.4} from="bottom" turn={1}><Drawing width={620} height={860} box="-310 -430 620 860"><path d="M-300,-420 H200 L300,-320 V420 H-300 Z" fill={CREAM} {...s} strokeWidth={6} /><path d="M200,-420 V-320 H300" fill="#D9D2BD" {...s} strokeWidth={6} /><text x={-255} y={-335} fontFamily={fonts.type} fontSize={62} fill={INK}>one file</text></Drawing></Put>
			{[1, 2, 3, 4, 5].map((n, i) => { const at = file + 0.1 + i * 0.16; return <React.Fragment key={n}>{i ? <Put x={478} y={582 + i * 134 - 67} at={needs - 0.2 + i * 0.13} from="pop" sound="pin"><Cutout of="link" size={92} edge={7} /></Put> : null}<Put x={640} y={582 + i * 134} at={at} from="pop" sound="pop"><div style={{width: 440, height: 84, borderRadius: 20, background: team[i], border: `6px solid ${INK}`, boxSizing: 'border-box', fontFamily: fonts.type, fontSize: 52, lineHeight: '82px', textAlign: 'center', color: INK}}>step {n}</div></Put></React.Fragment>; })}
			<Marker kind="arrow" x={925} y={850} width={420} height={110} turn={-90} at={last} thick={18} /><Sound name="slide" at={last} />
		</>
	);
};

const Idle: React.FC = () => {
	const {t, said} = useScene(), standing = said('standing'), solo = said('Solo'), wins = said('wins'), swap = t > solo - 0.15;
	return (
		<>
			{!swap ? <Ransom x={540} y={280} size={180} width={900} at={standing - 0.1} seed={12} pace={0.03}>WAITING…</Ransom> : <Ransom x={540} y={280} size={190} width={900} at={solo - 0.1} loud seed={4} pace={0.03}>SOLO WINS</Ransom>}
			<div style={{position: 'absolute', inset: 0, transform: `translateY(${240 * (1 - go(t, solo - 0.35, 0.35, 0, 1, inOut))}px)`}}>{team.map((c, i) => { const busy = i === 0, x = busy ? 220 : 420 + (i - 1) * 165; return <React.Fragment key={c}><Put x={x} y={busy ? 700 : 690 + (i % 2) * 34} at={0.1 + i * 0.07} from="left" sound={false}><Bot size={busy ? 280 : 215} colour={c} mood={busy ? 'work' : i % 2 ? 'sleep' : 'sad'} look={busy ? 0.3 : Math.sin(t * 1.6 + i) * 0.8} left={busy ? 50 + Math.sin(t * 20) * 25 : 12} right={busy ? 50 - Math.sin(t * 20) * 25 : i === 2 || i === 4 ? 128 : 12} /></Put>{!busy && t > standing ? <Put x={x + 10} y={500 + (i % 2) * 34} at={standing + i * 0.1} from="pop" sound="pop"><Cutout of={i === 1 ? 'hourglass-not-done' : i === 3 ? 'zzz' : 'mantelpiece-clock'} size={96} edge={4} /></Put> : null}</React.Fragment>; })}</div>
			<Sound name="tick" at={standing} volume={0.7} />
			{swap ? <><Put x={420} y={1160} at={solo - 0.1} from="bottom"><Bot size={400} mood="smug" left={150} right={150} /></Put><Put x={760} y={1150} at={wins - 0.15} from="top" sound="thud"><Cutout of="trophy" size={300} edge={11} /></Put><Sound name="ding" at={wins} /></> : null}
		</>
	);
};

const Box: React.FC<{colour: string}> = ({colour}) => <Drawing width={170} height={150} box="-68 -60 136 120"><rect x={-60} y={-52} width={120} height={104} rx={14} fill={colour} {...s} /><path d="M-60,-16 H60 M-14,-52 V-16 H14 V-52" fill="none" {...s} /></Drawing>;
const Rule: React.FC = () => {
	const {t, said} = useScene(), split = said('split'), depend = said('depend'), keep = said('Keep'), together = said('together'), apart = spring(t, split + 0.1, 9, 0.6), snap = go(t, together - 0.1, 0.25, 0, 1, inOut);
	return (
		<>
			<Put x={500} y={500} at={0.2} from="left" turn={-1}><div style={{width: 820, height: 560, background: '#DCEBE4', boxShadow: `inset 0 0 0 10px ${CREAM}`}} /></Put>
			<Ransom x={480} y={315} size={140} width={640} at={split - 0.1} seed={6} pace={0.03}>SPLIT IT</Ransom>
			{[0, 1, 2].map((i) => <Put key={i} x={500 + (i - 1) * (165 + apart * 85)} y={530} at={0.35 + i * 0.05} from="pop" sound={i ? false : 'pop'}><Box colour={team[i]} /></Put>)}
			{[0, 1, 2].map((i) => <Put key={i} x={500 + (i - 1) * 250} y={680} at={depend - 0.2 + i * 0.12} from="pop" sound="pop"><Bot size={118} colour={team[i]} mood="happy" /></Put>)}
			<Put x={500} y={1120} at={0.3} from="right" turn={1}><div style={{width: 820, height: 560, background: '#F5D7C4', boxShadow: `inset 0 0 0 10px ${CREAM}`}} /></Put>
			<Ransom x={500} y={940} size={140} width={740} at={keep - 0.05} loud pace={0.03} seed={2}>TOGETHER</Ransom>
			{[0, 1, 2].map((i) => <Put key={i} x={500 + (i - 1) * (260 - snap * 78)} y={1150} at={0.6 + i * 0.05} from="pop" sound={false}><Box colour={team[i + 2]} /></Put>)}
			{[0, 1].map((i) => <Put key={i} x={409 + i * 182} y={1150} at={together + 0.1} from="pop" sound={i ? false : 'pin'} turn={-45}><Cutout of="link" size={100} edge={4} /></Put>)}
			<Put x={500} y={1310} at={together + 0.2} from="pop" sound="pop"><Bot size={118} mood="happy" /></Put>
		</>
	);
};

const Tokens: React.FC = () => {
	const {t, said} = useScene(), extra = said('extra'), tokens = said('tokens');
	return (
		<>
			<Ransom x={410} y={300} size={160} width={600} at={tokens - 0.1} seed={7} pace={0.03}>TOKENS</Ransom>
			{[paper.mint, ...team].map((c, i) => { const x = 440 + (i % 3) * 220, y = i < 3 ? 610 : 1060, start = i ? extra - 0.25 + i * 0.1 : 0.2, n = Math.floor(Math.max(0, t - start - 0.2) * (3.2 + rand(i) * 1.5)); return <React.Fragment key={c}><Put x={x - 40} y={y} at={start} from="pop" sound="pop"><Bot size={175} colour={c} mood={i ? 'happy' : 'work'} blink={blinking(t, i)} /></Put>{Array.from({length: Math.min(n, 11)}, (_, k) => <div key={k} style={{position: 'absolute', left: x + 72 + (rand(k + i) - 0.5) * 8, top: y + 100 - k * 21 - Math.max(0, 1 - (t - start - 0.2 - k / 4) * 6) * 40, transform: 'translate(-50%,-50%)', filter: 'drop-shadow(0 3px 2px rgba(0,0,0,.4))'}}><svg width={78} height={40} viewBox="-39 -20 78 40"><ellipse cy={5} rx={34} ry={13} fill="#C98A12" {...s} strokeWidth={4} /><ellipse cy={-2} rx={34} ry={13} fill={paper.yellow} {...s} strokeWidth={4} /></svg></div>)}</React.Fragment>; })}
			<Sound name="tick" at={extra} volume={0.7} /><Sound name="tick" at={tokens} volume={0.8} />
			<Label x={650} y={1290} at={tokens + 0.15} size={56} turn={-2} colour={paper.red} ink="#FFF8E7">6 agents, 6 meters</Label>
		</>
	);
};

const Next: React.FC = () => {
	const {t, said} = useScene(), smarter = said('smarter'), you = said('you');
	return (
		<>
			<Ransom x={540} y={280} size={200} width={860} at={0.3} seed={11} pace={0.035}>SAME AI?</Ransom>
			{[490, 820].map((x, i) => <Put key={x} x={x} y={870} at={0.2 + i * 0.15} from={i ? 'right' : 'bottom'}><Bot size={300} mood={t > smarter ? (i ? 'smug' : 'wow') : 'happy'} look={i ? 0 : t > smarter ? 0.8 : 0} left={i && t > smarter ? 60 : 20} right={i && t > smarter ? 60 : 20} blink={blinking(t, i)} /></Put>)}
			<Put x={820} y={630} at={smarter - 0.1} from="top" sound="sparkle" turn={4}><Cutout of="crown" size={190} /></Put>
			<Label x={640} y={1230} at={you - 0.05} size={72} turn={-2} colour={paper.red} ink="#FFF8E7">1 or 5?</Label>
		</>
	);
};

export default {Versus, RoundOne, Race, TeamWins, RoundTwo, Idle, Rule, Tokens, Next};
export const Cover: React.FC = () => <><Put x={270} y={1230} from="none"><Bot size={400} mood="smug" left={60} right={50} /></Put>{team.map((c, i) => <Put key={c} x={[600, 760, 920, 680, 850][i]} y={[1130, 1110, 1130, 1310, 1320][i]} from="none"><Bot size={225} colour={c} mood="work" left={40} right={40} /></Put>)}</>;
