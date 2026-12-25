import React from 'react';
import {CREAM, Cutout, Drawing, fonts, INK, Label, Marker, paper, Put, Ransom, Word} from '../../src/paper/pieces';
import {go, inOut, rand, Sound, steps, useScene} from '../../src/time';
import {Plug, Robot, s, Sheet, Strip, team} from '../inside-the-agent/art';

const blinking = (t: number, seed = 0) => Math.sin(t * 2.7 + seed) > 0.965;
const services = ['calendar', 'e-mail', 'file-folder', 'bar-chart', 'speech-balloon'];
/** A cord from a to b that hangs a little. */
const Cord: React.FC<{d: string; colour?: string; draw?: number; wide?: number}> = ({d, colour = '#3A3D52', draw = 1, wide = 20}) => <g fill="none" strokeLinecap="round" pathLength={1}><path d={d} stroke={INK} strokeWidth={wide + 9} pathLength={1} strokeDasharray="1 1.2" strokeDashoffset={1 - draw} /><path d={d} stroke={colour} strokeWidth={wide} pathLength={1} strokeDasharray="1 1.2" strokeDashoffset={1 - draw} /></g>;
const Full: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', filter: 'drop-shadow(0 8px 6px rgba(50,26,6,.4))'}}>{children}</svg>;

const Calendar: React.FC<{hidden: boolean}> = ({hidden}) => <g><rect x={-190} y={-190} width={380} height={400} rx={26} fill={CREAM} {...s} strokeWidth={6} /><path d="M-190,-90 V-164 Q-190,-190 -164,-190 H164 Q190,-190 190,-164 V-90 Z" fill={paper.red} {...s} strokeWidth={6} />{[-100, 100].map((x) => <rect key={x} x={x - 13} y={-226} width={26} height={70} rx={12} fill="#8C93A8" {...s} />)}{Array.from({length: 12}, (_, i) => <rect key={i} x={-158 + (i % 4) * 82} y={-62 + Math.floor(i / 4) * 86} width={66} height={66} rx={10} fill={hidden ? '#D9D2BD' : i === 6 ? paper.mustard : '#EFE6D0'} {...s} strokeWidth={3} />)}{hidden ? <text y={130} textAnchor="middle" fontFamily={fonts.slab} fontSize={230} fill={INK}>?</text> : null}</g>;

const Loose: React.FC = () => {
	const {t, said} = useScene(), idea = said('idea'), nobody = said('nobody'), down = go(t, nobody - 0.3, 0.6, 0, 1, inOut), plug = said('in', 2);
	return (
		<>
			<div style={{position: 'absolute', inset: 0, transformOrigin: '760px 1330px', transform: `scale(${1 + down * 0.12})`}}>
				<Full><Cord d={`M640,960 C660,1240 480,1420 700,1400 C790,1392 760,1330 ${800 + Math.sin(t * 2) * 4},1325`} colour={paper.mustard} /></Full>
				<Put x={620} y={810} from="none"><Drawing width={400} height={520} box="-160 -350 320 416"><Robot mood={t < idea - 0.4 ? 'happy' : 'wow'} look={t > idea - 0.4 ? 0.7 : -0.2} left={t > idea ? 120 : 30 + Math.max(0, Math.sin(t * 22)) * 40} right={t > idea ? 120 : 30 + Math.max(0, Math.cos(t * 22)) * 40} blink={blinking(t)} /></Drawing></Put>
				<Put x={862} y={1322} turn={82} from="none"><Drawing width={210} height={300} box="-60 -100 120 180"><Plug face={t > nobody} /></Drawing></Put>
			</div>
			{down < 1 ? <div style={{transform: `translateY(${-down * 900}px)`, position: 'absolute', inset: 0}}>{t < idea - 0.35 ? <Put x={560} y={350} at={-1}><div style={{width: 760, background: '#1D2036', borderRadius: 26, border: `6px solid ${INK}`, padding: '34px 40px', fontFamily: fonts.type, fontSize: 52, lineHeight: 1.35, color: '#9BF0D0', height: 294, boxSizing: 'border-box', whiteSpace: 'pre'}}>{'build(app)\nfix(bug)\nship(it)'.slice(0, Math.floor((t + 0.35) * 18))}</div></Put> : <Put x={790} y={380} at={idea - 0.35} from="right"><Drawing width={400} height={440} box="-205 -240 410 465"><Calendar hidden /></Drawing></Put>}{t > idea - 0.2 && t < nobody ? <Ransom x={300} y={360} size={150} width={420} at={idea - 0.1} seed={4}>NO IDEA</Ransom> : null}</div> : null}
			<Ransom x={540} y={330} size={210} width={920} at={plug - 0.75} loud pace={0.025}>UNPLUGGED</Ransom>
			<Sound name="tick" at={0.15} volume={0.6} /><Sound name="wrong" at={idea} volume={0.4} /><Sound name="thud" at={nobody} volume={0.6} />
		</>
	);
};

const COL = [160, 345, 530, 715, 900], TOP = 610, LOW = 1230;
/** The two rows: AI apps above, services below. */
const Rows: React.FC<{t: number; first: number; second: number; sad?: boolean; top?: number; low?: number}> = ({t, first, second, sad, top = TOP, low = LOW}) => <>{COL.map((x, i) => <React.Fragment key={x}><Put x={x} y={top - 75} at={first + i * 0.09} from="pop" sound="pop"><Drawing width={160} height={210} box="-125 -345 250 345"><Robot colour={team[i]} mood={sad ? 'sad' : 'happy'} blink={blinking(t, i)} /></Drawing></Put><Put x={x} y={low + 65} at={second + i * 0.09} from="pop" sound="pop"><Cutout of={services[i]} size={128} /></Put></React.Fragment>)}</>;

const Tangle: React.FC = () => {
	const {t, said} = useScene(), custom = said('custom'), apps = said('apps'), serv = said('services'), up = said('up'), count = said('twenty-five'), n = Math.floor(go(t, up - 0.1, Math.max(0.5, count - up + 0.45), 1, 25, (u) => u)), shown = t < up - 0.1 ? (t > serv + 0.3 ? 1 : 0) : n;
	return (
		<>
			{t < apps - 0.15 ? <><Ransom x={540} y={330} size={190} width={860} at={0.3} seed={6} pace={0.03}>THE OLD WAY</Ransom>
				<Put x={250} y={900} at={0.25} from="left"><Drawing width={330} height={440} box="-125 -345 250 345"><Robot colour={team[0]} mood="work" look={1} right={92} /></Drawing></Put><Put x={840} y={920} at={0.35} from="right"><Cutout of="calendar" size={270} /></Put>
				{t > custom - 0.4 ? <Full><Cord d="M395,930 C520,700 480,1170 590,930 S660,760 720,920" colour={paper.orange} draw={go(t, custom - 0.35, 0.8)} wide={26} /></Full> : null}<Label x={550} y={1190} at={custom} size={70} turn={-3}>custom made</Label></> : null}
			{t > apps - 0.2 ? <>
				<Full>{Array.from({length: shown}, (_, k) => { const i = (k * 7) % 25, a = i % 5, b = Math.floor(i / 5), bend = (rand(i) - 0.5) * 260; return <Cord key={k} d={`M${COL[a]},${TOP + 40} C${COL[a] + bend},${TOP + 260} ${COL[b] - bend},${LOW - 260} ${COL[b]},${LOW - 10}`} colour={[...team, paper.red][(i * 5 + Math.floor(i / 5)) % 6]} wide={11} />; })}</Full>
				<Rows t={t} first={apps - 0.15} second={serv - 0.2} sad={shown > 12} />
				<Word x={540} y={300} at={up - 0.1} size={300} colour={shown > 20 ? paper.red : paper.navy}>{Math.max(1, shown)}</Word><Label x={860} y={330} at={up + 0.3} size={50} turn={4}>to build</Label><Sound name="tick" at={up} /><Sound name="wrong" at={count + 0.4} volume={0.5} />
			</> : null}
		</>
	);
};

const Strips: React.FC = () => {
	const {t, said} = useScene(), power = said('power'), model = said('Model'), open = said('open'), land = power - 0.1, on = t > land + 0.35;
	return (
		<>
			{t < land + 0.35 ? <Full>{Array.from({length: 14}, (_, i) => { const gone = go(t, land - 0.05, 0.35); return <Cord key={i} d={`M${100 + rand(i) * 880},${520} C${rand(i + 9) * 1080},${800} ${rand(i + 20) * 1080},${1000} ${100 + rand(i + 30) * 880},${1330}`} colour={[...team, paper.red][i % 6]} wide={12 * (1 - gone)} draw={1 - gone} />; })}</Full> : null}
			<Put x={510} y={890} at={land} from="top" sound="thud"><Drawing width={900} height={270} box="-450 -135 900 270"><Strip on={on ? 1 : 0} /></Drawing></Put>
			{on ? <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>{Array.from({length: 18}, (_, i) => { const u = ((t * 0.7 + i / 18) % 1), side = i % 2 ? 1 : -1, x = 130 + ((i * 97) % 780); return <path key={i} d={`M${x},${890 + side * (150 + u * 90)} v${side * 34}`} stroke="#F9C846" strokeWidth={11} strokeLinecap="round" opacity={(1 - u) * 0.9} />; })}</svg> : null}
			<Ransom x={430} y={330} size={190} width={620} at={land + 0.3} seed={8} pace={0.04}>MCP</Ransom>
			{(['Model', 'Context', 'Protocol'] as const).map((w, i) => <Label key={w} x={[200, 485, 780][i]} y={[1170, 1190, 1165][i]} at={said(w)} size={54} turn={[-3, 2, -2][i]}>{w}</Label>)}
			{t > model ? <Label x={500} y={1350} at={open - 0.05} size={74} turn={-2} colour={paper.green} ink="#FFF8E7">open to everyone</Label> : null}<Sound name="ding" at={land + 0.35} volume={0.6} />
		</>
	);
};

const Ten: React.FC = () => {
	const {t, said} = useScene(), plug = said('plug'), server = said('server'), socket = said('socket'), plus = said('plus'), Y = 910, gap = 148;
	const line = (i: number, low: boolean) => { const at = (low ? plug - 0.25 : socket - 0.35) + i * 0.13, p = go(t, at, 0.32, 0, 1, inOut), sx = 530 + (i - 2) * gap, from = low ? LOW + 25 : TOP - 10, end = low ? Y + 150 : Y - 150, away = (1 - p) * 120; return {at, p, sx, d: `M${COL[i]},${from} C${COL[i]},${(from + end) / 2} ${sx},${(from + end) / 2} ${sx},${end + (low ? away : -away)}`, y: low ? Y + 112 + away : Y - 112 - away}; };
	const wires = [0, 1, 2, 3, 4].flatMap((i) => [{...line(i, true), low: true, i}, {...line(i, false), low: false, i}]), n = t < plus - 0.5 ? 25 : Math.round(go(t, plus - 0.5, 0.7, 25, 10));
	return (
		<>
			<Rows t={t} first={-1} second={-1} low={LOW + 30} />
			<Full>{wires.map((w) => t > w.at ? <Cord key={`${w.i}${w.low}`} d={w.d} colour={w.low ? paper.mustard : team[w.i]} wide={13} /> : null)}</Full>
			<Put x={530} y={Y} from="none"><Drawing width={900} height={270} box="-450 -135 900 270"><Strip /></Drawing></Put>
			{wires.map((w) => t > w.at ? <div key={`${w.i}${w.low}`} style={{position: 'absolute', left: w.sx, top: w.y, transform: `translate(-50%,-50%) rotate(${w.low ? 0 : 180}deg)`}}><Drawing width={84} height={132} box="-52 -96 104 176" edge={4}><Plug colour={w.low ? paper.mustard : team[w.i]} /></Drawing></div> : null)}
			{wires.map((w) => <Sound key={`${w.i}${w.low}`} name="pin" at={w.at + 0.28} volume={0.5} />)}
			{t < plus - 0.5 ? <Label x={540} y={300} at={server - 0.05} size={84} turn={-2}>1 plug = 1 “server”</Label> : <Word x={540} y={300} at={plus - 0.5} size={300} colour={n === 10 ? '#5BB36B' : paper.red}>{n}</Word>}
			<Label x={860} y={330} at={plus - 0.2} size={50} turn={4}>to build</Label><Sound name="ding" at={plus + 0.25} volume={0.7} />
		</>
	);
};

const Through: React.FC = () => {
	const {t, said} = useScene(), words = [said('tools'), said('data'), said('prompts')], got = words.filter((w) => t > w + 0.55).length;
	const things = [<Cutout key={0} of="wrench" size={150} />, <Drawing key={1} width={130} height={164} box="-76 -98 152 196"><Sheet seed={4} /></Drawing>, <Drawing key={2} width={170} height={130} box="-100 -62 200 148"><Sheet kind="message" seed={2} /></Drawing>];
	return (
		<>
			<Full><Cord d="M650,1130 C660,1010 640,900 650,780" colour={paper.mustard} wide={34} />{Array.from({length: 5}, (_, i) => { const u = (t * 0.9 + i / 5) % 1; return <circle key={i} cx={650} cy={1120 - u * 330} r={9} fill="#FFF3B0" />; })}</Full>
			<Put x={650} y={1265} at={0.1} from="bottom"><Drawing width={560} height={280} box="-280 -140 560 280"><Strip width={540} sockets={3} /></Drawing></Put>
			<Put x={650} y={620} at={0.2} from="top"><Drawing width={360} height={450} box="-150 -350 300 372"><Robot mood={got > 0 ? 'happy' : 'wow'} left={got > 0 ? 150 : 40} right={got > 1 ? 150 : 40} blink={blinking(t)} /></Drawing></Put>
			{things.map((thing, i) => { const w = words[i], p = go(t, w - 0.15, 0.7, 0, 1, inOut), end = [[400, 600], [900, 590], [650, 285]][i]; return p <= 0 ? null : <div key={i} style={{position: 'absolute', left: 650 + (end[0] - 650) * Math.max(0, p * 2 - 1), top: 1120 + (end[1] - 1120) * p, transform: `translate(-50%,-50%) scale(${0.6 + p * 0.5}) rotate(${(1 - p) * 40}deg)`, filter: 'drop-shadow(0 9px 7px rgba(70,38,12,.42))'}}>{thing}</div>; })}
			{(['tools', 'data', 'prompts'] as const).map((w, i) => <React.Fragment key={w}><Sound name="whoosh" at={words[i] - 0.1} volume={0.6} /><Label x={[400, 890, 650][i]} y={[740, 740, 400][i]} at={words[i] + 0.4} size={60} turn={[-4, 3, -1][i]}>{w}</Label></React.Fragment>)}
		</>
	);
};

const Warning: React.FC = () => {
	const {t, said} = useScene(), warn = said('warning'), real = said('real'), trust = said('trust'), need = said('need'), flip = go(t, need - 0.35, 0.25, 0, 1, inOut), spark = t > real - 0.1 && t < trust;
	return (
		<>
			<Ransom x={540} y={290} size={200} width={900} at={warn - 0.05} loud pace={0.03}>WARNING</Ransom>
			<Full><Cord d="M540,900 C540,1100 700,1150 1140,1120" colour={paper.mustard} wide={36} /></Full>
			<Put x={540} y={730} at={0.15} from="bottom"><div style={{transform: `rotate(${spark ? Math.sin(t * 60) * 3 : 0}deg)`}}><Drawing width={330} height={490} box="-60 -100 120 180"><Plug face /></Drawing></div></Put>
			{spark ? Array.from({length: 9}, (_, i) => { const a = -Math.PI + (i / 8) * Math.PI, k = 260 + ((steps(t, 12) * 37 + i * 53) % 70); return <div key={i} style={{position: 'absolute', left: 540 + Math.cos(a) * k, top: 640 + Math.sin(a) * k * 0.7, transform: `translate(-50%,-50%) rotate(${(a * 180) / Math.PI + 90}deg)`}}><Cutout of="high-voltage" size={86 + (i % 3) * 26} edge={4} /></div>; }) : null}
			<Sound name="wrong" at={warn} volume={0.6} /><Sound name="ice" at={real} volume={0.7} />
			{t > trust - 0.15 ? <><Put x={245} y={680} at={trust - 0.1} from="pop" sound="pop" turn={-8}><Cutout of="shield" size={230} /></Put><Marker kind="check" x={245} y={680} width={100} height={84} at={trust + 0.1} colour="#2E7D4F" thick={22} /><Label x={250} y={850} at={trust + 0.1} size={56} turn={-3}>trusted?</Label></> : null}
			<Put x={500} y={1290} at={said('access') - 0.7} from="bottom"><div style={{position: 'relative', width: 700, height: 210, borderRadius: 105, background: flip > 0.5 ? paper.green : paper.red, border: `8px solid ${CREAM}`, boxSizing: 'border-box'}}><div style={{position: 'absolute', top: 12, left: 12 + (1 - flip) * 490, width: 170, height: 170, borderRadius: 90, background: CREAM, border: `6px solid ${INK}`, boxSizing: 'border-box'}} /><div style={{position: 'absolute', top: 56, left: flip > 0.5 ? 210 : 60, fontFamily: fonts.type, fontSize: 74, color: '#FFF8E7', whiteSpace: 'nowrap'}}>{flip > 0.5 ? 'read only' : 'full access'}</div></div></Put><Sound name="pin" at={need - 0.2} />
		</>
	);
};

const Next: React.FC = () => {
	const {t, said} = useScene(), you = said('you'), five = said('five'), ep = said('Next');
	return (
		<>
			{t < ep - 0.1 ? <><Ransom x={540} y={270} size={170} width={900} at={0.2} seed={2} pace={0.025}>YOUR PLUG?</Ransom><Put x={660} y={860} at={0.2} from="bottom"><div style={{transform: `translateY(${Math.sin(t * 5) * 14}px)`}}><Drawing width={360} height={540} box="-60 -100 120 180"><Plug face /></Drawing></div></Put><Label x={660} y={1290} at={you + 0.3} size={60} turn={-2}>tell me below</Label></> : <>
				<Ransom x={540} y={300} size={260} width={860} at={ep} loud seed={3}>1 VS 5</Ransom>
				<Put x={640} y={690} at={ep + 0.1} from="left"><Drawing width={330} height={430} box="-130 -345 260 360"><Robot mood="smug" blink={blinking(t)} left={50} right={50} /></Drawing></Put>
				{team.map((c, i) => <Put key={c} x={410 + i * 118} y={1190 + (i % 2) * 40} at={five - 0.35 + i * 0.12} from="right"><Drawing width={190} height={250} box="-125 -345 250 345"><Robot colour={c} mood="work" look={-0.4} walk={t * 9 + i} /></Drawing></Put>)}</>}
			<Sound name="whoosh" at={five - 0.3} />
		</>
	);
};

export default {Loose, Tangle, Strip: Strips, Ten, Through, Warning, Next};
export const Cover: React.FC = () => <><Full><Cord d="M420,1420 C470,1640 640,1560 640,1440 C640,1330 700,1300 770,1300" colour={paper.mustard} wide={24} /></Full><Put x={370} y={1190} from="none"><Drawing width={450} height={560} box="-150 -350 300 372"><Robot mood="sad" look={0.8} left={24} right={24} /></Drawing></Put><Put x={860} y={1290} turn={78} from="none"><Drawing width={230} height={340} box="-60 -100 120 180"><Plug face /></Drawing></Put></>;
