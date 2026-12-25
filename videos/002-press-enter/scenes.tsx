import React from 'react';
import {CREAM, Cutout, Drawing, fonts, INK, Label, Marker, Note, paper, Put, Ransom, Word} from '../../src/paper/pieces';
import {go, inOut, rand, Sound, spring, steps, useScene} from '../../src/time';
import {Icon, Key, onTrack, Robot, s, Screen, Sheet, Track} from '../inside-the-agent/art';

const Return: React.FC<{size?: number}> = ({size = 1}) => <path d="M84,-78 V26 H-70 M-24,-24 L-74,26 L-24,76" fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" transform={`scale(${size})`} />;
const blinking = (t: number, seed = 0) => Math.sin(t * 2.7 + seed) > 0.965;
/** The robot, running on the track at `angle`. */
const Runner: React.FC<{angle: number; r: number; t: number; mood?: React.ComponentProps<typeof Robot>['mood']; size?: number; walking?: boolean; flip?: boolean}> = ({angle, r, t, mood = 'work', size = 0.62, walking = true, flip}) => { const [x, y] = onTrack(angle, r); return <g transform={`translate(${x} ${y + 26}) scale(${size})`}><Robot mood={mood} look={walking ? (flip ? -1 : 1) : 0} walk={walking ? t * 16 : 0} left={walking ? 40 + Math.sin(t * 16) * 30 : 24} right={walking ? 40 - Math.sin(t * 16) * 30 : 24} blink={blinking(t)} /></g>; };

const Enter: React.FC = () => {
	const {t, said} = useScene(), hit = said('Enter'), quiet = said('busy'), doing = said('doing'), press = go(t, hit - 0.12, 0.09) * (1 - go(t, hit + 0.3, 0.35)), shake = t > hit && t < hit + 0.35 ? Math.sin(t * 90) * 12 * (1 - (t - hit) / 0.35) : 0, up = go(t, quiet - 0.5, 0.5, 0, 1, inOut), peek = go(t, doing - 0.15, 0.5, 0, 1, inOut);
	return (
		<div style={{position: 'absolute', inset: 0, transform: `translate(${shake}px, ${-shake * 0.6}px)`}}>
			<Ransom x={540} y={250} size={140} width={900} at={-1} out={quiet - 0.5} pace={0.02}>YOU PRESS</Ransom><Ransom x={540} y={430} size={200} width={860} at={hit - 0.1} out={quiet - 0.45} loud pace={0.02} seed={4}>ENTER</Ransom>
			<Sound name="thud" at={hit} /><Sound name="ding" at={hit + 0.05} volume={0.4} />
			{up > 0 ? <div style={{position: 'absolute', left: 0, top: (1 - up) * -1000}}>
				<Put x={560} y={530} from="none"><Drawing width={860} height={600} box="-430 -300 860 600"><Screen width={840} height={580} title="your agent">
					<text x={-372} y={-150} fontFamily={fonts.type} fontSize={52} fill="#9BF0D0">&gt; fix the login bug</text>
					{steps(t, 2.4) % 2 ? <rect x={-372} y={-104} width={30} height={52} fill="#9BF0D0" /> : null}
					{peek > 0 ? <g><clipPath id="hole"><ellipse cx={90} cy={100} rx={250 * peek} ry={165 * peek} /></clipPath><ellipse cx={90} cy={100} rx={250 * peek} ry={165 * peek} fill={paper.mustard} {...s} strokeWidth={6} /><g clipPath="url(#hole)"><g transform={`translate(${90 + Math.sin(t * 3) * 60} 300) scale(1.05)`}><Robot mood="work" look={Math.sin(t * 3) > 0 ? 1 : -1} walk={t * 14} left={60 + Math.sin(t * 14) * 40} right={60 - Math.sin(t * 14) * 40} /></g></g></g> : null}
				</Screen></Drawing></Put>
				{t > quiet - 0.1 && t < doing - 0.1 ? [0, 1, 2].map((i) => <Word key={i} x={470 + i * 110} y={620} at={quiet + i * 0.18} size={170} colour={CREAM}>.</Word>) : null}
			</div> : null}
			<Put x={650} y={up > 0 ? 1090 + (1 - up) * -70 : 1020} scale={1.12 - up * 0.27} from="none"><Drawing width={620} height={560} box="-310 -240 620 560"><Key press={press} colour={t > hit && t < hit + 0.3 ? '#FFE27A' : CREAM}><Return /></Key></Drawing></Put>
			{t > hit && t < hit + 0.45 ? <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>{Array.from({length: 14}, (_, i) => { const a = (i / 14) * Math.PI * 2, u = go(t, hit, 0.4); return <path key={i} d={`M${650 + Math.cos(a) * (330 + u * 60)},${1020 + Math.sin(a) * (300 + u * 60)} L${650 + Math.cos(a) * (380 + u * 150)},${1020 + Math.sin(a) * (340 + u * 150)}`} stroke={paper.orange} strokeWidth={18 * (1 - u) + 2} strokeLinecap="round" />; })}</svg> : null}
		</div>
	);
};

const Loop: React.FC = () => {
	const {t, said} = useScene(), loop = said('loop'), three = said('three'), draw = go(t, 0.15, Math.max(0.6, loop), 0, 1, inOut), angle = -90 + Math.max(0, t - loop * 0.5) * 150;
	return (
		<>
			<Ransom x={440} y={300} size={210} width={560} at={loop - 0.1} loud seed={3} pace={0.05}>LOOP</Ransom>
			<Put x={540} y={915} from="none"><Drawing width={960} height={960} box="-480 -480 960 960"><Track r={310} draw={draw} spin={t * 90} lit={[0, 1, 2].map((i) => (t > three - 0.15 + i * 0.17 ? 0.9 * spring(t, three - 0.15 + i * 0.17) : -1))}><Runner angle={angle} r={310} t={t} mood="happy" size={0.7} /></Track></Drawing></Put>
			{[0, 1, 2].map((i) => <Sound key={i} name="pop" at={three - 0.15 + i * 0.17} volume={0.7} />)}
			<Label x={540} y={1380} at={three + 0.75} size={52} turn={-2}>(in real life they blend)</Label>
		</>
	);
};

/** The station of the track at the top of a step scene. */
const Step: React.FC<{n: number; word: string; at: number}> = ({n, word, at}) => <><Put x={150} y={260} from="pop" sound="pop" at={0.15}><Drawing width={190} height={190} box="-76 -76 152 152"><circle r={66} fill={[paper.mustard, '#6FA8EA', '#7CCB86'][n]} {...s} /><circle r={50} fill={CREAM} /><Icon of={n} /></Drawing></Put><Ransom x={620} y={262} size={170} width={740} at={at} seed={n * 7 + 2} pace={0.035}>{word}</Ransom></>;
const TestLine: React.FC<{y: number; name: string; state: 'run' | 'red' | 'green'; t: number}> = ({y, name, state, t}) => <g transform={`translate(0 ${y})`}><text x={-300} y={16} fontFamily={fonts.type} fontSize={48} fill={CREAM}>{name}</text>{state === 'run' ? <circle cx={290} r={24} fill="none" stroke={paper.yellow} strokeWidth={10} strokeDasharray="95 60" transform={`rotate(${t * 420} 290 0)`} /> : <g transform="translate(290 0)"><circle r={32} fill={state === 'red' ? paper.red : '#5BB36B'} /><path d={state === 'red' ? 'M-13,-13 L13,13 M13,-13 L-13,13' : 'M-15,1 L-4,13 L16,-12'} fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" /></g>}</g>;

const Gather: React.FC = () => {
	const {t, said} = useScene(), tests = said('tests'), error = said('error'), files = said('files'), finds = said('finds');
	return (
		<>
			<Step n={0} word="CONTEXT" at={said('gather') - 0.05} />
			<Put x={540} y={620} at={said('gather') + 0.55} from="left" turn={-1.5}><Drawing width={800} height={410} box="-400 -205 800 410"><Screen width={780} height={390} title="tests">{['sign up', 'log in', 'log out'].map((n, i) => <TestLine key={n} y={-74 + i * 88} name={n} t={t} state={t < tests + 0.25 + i * 0.16 ? 'run' : i === 1 ? 'red' : 'green'} />)}</Screen></Drawing></Put><Sound name="wrong" at={tests + 0.41} volume={0.5} />
			<Label x={540} y={900} at={error - 0.35} turn={2} size={56} colour={paper.red} ink="#FFF8E7">Error: wrong password check</Label>
			<Put x={250} y={1230} at={0.5} from="left"><Drawing width={330} height={400} box="-130 -340 260 350"><Robot mood={t > files ? 'happy' : 'work'} look={1} blink={blinking(t)} left={20} right={t > finds ? 95 : 30} /></Drawing></Put>
			{['login', 'users', 'check'].map((n, i) => <Put key={n} x={475 + i * 185} y={1180 + (i % 2) * 46} at={finds + 0.1 + i * 0.25} from="right" turn={[-7, 3, 8][i]} sound="slide"><div style={{position: 'relative'}}><Drawing width={190} height={240} box="-76 -98 152 196"><Sheet seed={i + 2} /></Drawing><div style={{position: 'absolute', left: -10, right: -10, bottom: -40, textAlign: 'center', fontFamily: fonts.type, fontSize: 42, background: CREAM, color: INK, paddingTop: 8}}>{n}</div></div></Put>)}
			<Put x={405} y={1110} at={finds - 0.1} from="pop" turn={-10}><Cutout of="magnifying-glass-tilted-left" size={150} /></Put>
		</>
	);
};

const Act: React.FC = () => {
	const {t, said} = useScene(), action = said('action'), edits = said('edits'), code = said('code'), gone = go(t, edits, 0.4), typed = Math.floor(Math.max(0, t - edits - 0.2) * 40), right = 'if (hash(typed) === saved)';
	return (
		<>
			<Step n={1} word="ACTION" at={action - 0.1} />
			<Put x={560} y={640} at={0.25} from="right" turn={1}><Drawing width={880} height={520} box="-440 -260 880 520"><Screen width={860} height={500} title="login">
				<g fontFamily={fonts.type} fontSize={50}><text x={-380} y={-110} fill="#8C93A8">// check the password</text><rect x={-400} y={-62} width={800} height={86} rx={10} fill={typed > 0 ? '#28523F' : '#5C2A33'} /><text x={-380} y={0} fill="#FFB3A8" opacity={1 - gone}>if (hash(typed) !== saved)</text><text x={-380} y={0} fill="#9BF0D0">{right.slice(0, typed)}</text><path d={`M-384,-16 h${660 * go(t, action, 0.35)}`} stroke={paper.red} strokeWidth={9} opacity={1 - gone} /><text x={-320} y={96} fill={CREAM}>open the door</text><text x={-380} y={188} fill="#8C93A8">// done</text></g>
			</Screen></Drawing></Put>
			<Put x={690} y={1240} at={0.4} from="bottom"><Drawing width={420} height={500} box="-160 -350 320 372"><Robot mood="work" look={-0.4} blink={blinking(t)} left={24} right={t > edits - 0.2 ? 128 + Math.sin(t * 22) * 14 : 40} /></Drawing></Put>
			<Put x={860} y={990 + (t > edits - 0.2 ? Math.sin(t * 22) * 14 : 0)} at={edits - 0.35} from="pop"><Drawing width={170} height={210} box="-54 -56 108 112"><Icon of={1} /></Drawing></Put>
			<Sound name="marker" at={action} volume={0.6} /><Sound name="tick" at={edits + 0.3} volume={0.7} /><Sound name="sparkle" at={code + 0.45} volume={0.5} />
		</>
	);
};

const Verify: React.FC = () => {
	const {t, said, length} = useScene(), verify = said('verify'), runs = said('runs');
	return (
		<>
			<Step n={2} word="VERIFY" at={verify - 0.1} />
			<Put x={550} y={620} at={0.3} from="top" turn={-1}><Drawing width={800} height={410} box="-400 -205 800 410"><Screen width={780} height={390} title="tests, again">{['sign up', 'log in', 'log out'].map((n, i) => <TestLine key={n} y={-74 + i * 88} name={n} t={t} state={i === 1 || t < runs + 0.3 + i * 0.2 ? 'run' : 'green'} />)}</Screen></Drawing></Put>
			<Put x={690} y={1200} at={0.5} from="bottom"><Drawing width={440} height={540} box="-160 -350 320 372"><Robot mood="wow" look={-0.3} left={150} right={150 + Math.sin(t * 20) * 4} /></Drawing></Put>
			{t > runs + 0.6 ? <Marker kind="circle" x={550} y={634} width={790} height={120} at={runs + 0.6} colour={paper.yellow} /> : null}<Sound name="tick" at={runs + 0.2} /><Sound name="tick" at={Math.min(length - 0.9, runs + 1.1)} volume={0.7} />
		</>
	);
};

const Again: React.FC = () => {
	const {t, said} = useScene(), red = said('red'), back = said('Back'), learned = said('learned'), green = said('Green'), stops = said('wraps'), changed = said('changed'), run = Math.max(0, Math.min(t, stops) - back + 0.1), angle = 150 + run * run * 40 + run * 200, end = 150 + (Math.min(stops, 99) - back + 0.1) ** 2 * 40 + (stops - back + 0.1) * 200, rest = go(t, stops, 0.4, 0, 1, inOut), final = angle + (t > stops ? rest * (Math.ceil((end - 90) / 360) * 360 + 90 - end) : 0), off = t > stops + 0.25;
	return (
		<>
			{t < green - 0.15 ? <><Word x={540} y={285} at={red - 0.05} size={250} colour={paper.red} out={green - 0.4}>RED?</Word></> : <Word x={540} y={285} at={green} size={250} colour="#5BB36B">GREEN!</Word>}
			<Sound name="wrong" at={red} volume={0.6} /><Sound name="whoosh" at={back} /><Sound name="whoosh" at={back + 0.9} volume={0.8} /><Sound name="ding" at={green} />
			<Put x={540} y={900} from="none"><Drawing width={900} height={900} box="-450 -450 900 900"><Track r={300} spin={run * 260} power={off ? 0 : 1} lit={[0, 1, 2].map((i) => (off ? 0 : Math.max(0, 1 - Math.abs((((angle + 90 - i * 120) % 360) + 540) % 360 - 180) / 60)))}><Runner angle={final} r={300} t={t * 1.3} walking={!off} mood={off ? 'happy' : t < back ? 'sad' : 'work'} size={0.72} /></Track></Drawing></Put>
			{Array.from({length: 3}, (_, i) => t < green - 0.1 ? <Put key={i} x={540 + (i - 1) * 96} y={850 - (i % 2) * 34} turn={(i - 1) * 9} at={learned - 0.7 + i * 0.25} from="pop"><Drawing width={130} height={164} box="-76 -98 152 196" edge={4}><Sheet seed={i} /></Drawing></Put> : null)}
			<Note x={540} y={830} at={changed - 0.6} width={350} size={54} turn={-3}><span>Fixed: log in.<br />Tests: all pass.</span></Note>
		</>
	);
};

const Versus: React.FC = () => {
	const {t, said} = useScene(), talk = said('talk'), agent = said('agent'), act = said('act'), again = said('again'), blah = steps(t, 3) % 3;
	return (
		<>
			<svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, filter: 'drop-shadow(0 -6px 8px rgba(50,26,6,.4))'}}><path d={`M-30,${815 + (1 - go(t, agent - 0.4, 0.45, 0, 1, inOut)) * 1200} L1110,${775 + (1 - go(t, agent - 0.4, 0.45, 0, 1, inOut)) * 1200} V1960 H-30 Z`} fill="#F3A712" stroke={CREAM} strokeWidth={14} /></svg>
			<Label x={400} y={215} at={0.2} size={66} turn={-3}>chatbot, no tools</Label>
			<Put x={230} y={570} at={0.25} from="left"><Drawing width={330} height={430} box="-130 -345 260 360"><Robot colour="#C9CEDA" mood={t > act ? 'sad' : 'happy'} blink={blinking(t, 2)} left={14} right={14} /></Drawing></Put>
			<Put x={670} y={490} at={0.7} from="pop" sound="pop"><Drawing width={560} height={340} box="-280 -170 560 340"><path d="M-220,-140 H220 Q256,-140 256,-104 V64 Q256,100 220,100 H-150 L-250,150 L-206,96 Q-256,96 -256,64 V-104 Q-256,-140 -220,-140 Z" fill={CREAM} {...s} /><text y={16} textAnchor="middle" fontFamily={fonts.hand} fontSize={110} fill={INK}>{['you could…', 'try maybe…', 'I suggest…'][blah]}</text></Drawing></Put>
			<Label x={760} y={905} at={agent - 0.1} size={66} turn={3} colour={paper.red} ink="#FFF8E7">agent</Label>
			<Put x={400} y={1170} at={agent - 0.05} from="bottom"><Drawing width={570} height={570} box="-440 -440 880 880"><Track r={290} spin={t * 120} lit={[t > act - 0.2 ? 1 : 0, t > said('look') - 0.1 ? 1 : 0, t > again - 0.2 ? 1 : 0].map((v, i, a) => [a[2], a[0], a[1]][i])}><Runner angle={-90 + (t - agent) * 170} r={290} t={t} mood="work" size={0.85} /></Track></Drawing></Put>
			{([['acts', act], ['looks', said('look')], ['tries again', again - 0.25]] as const).map(([w, at], i) => <Label key={w} x={775} y={1055 + i * 125} at={at} size={54} turn={(i - 1) * 2}>{w}</Label>)}
		</>
	);
};

const Steer: React.FC = () => {
	const {t, said} = useScene(), too = said('too'), stop = said('stop'), steer = said('steer'), press = go(t, stop - 0.1, 0.09) * (1 - go(t, stop + 0.4, 0.3)), going = Math.min(t, stop), held = t > stop && t < steer - 0.1, angle = -30 + going * 130 - Math.max(0, t - steer + 0.1) * 170, back = t >= steer - 0.1;
	return (
		<>
			<Put x={570} y={625} from="none"><Drawing width={760} height={760} box="-440 -440 880 880"><g><Track r={300} flip={back} power={held ? 0 : 1} spin={going * 120 + (back ? (steer - t) * 160 : 0)} lit={[0.4, 0.4, 0.4]} /></g><Runner angle={angle} r={300} t={held ? 0 : t} walking={!held} flip={back} mood={held ? 'wow' : 'happy'} size={0.8} /></Drawing></Put>
			<Label x={570} y={625} at={too - 0.1} size={92} turn={-4} colour={paper.blue} ink="#FFF8E7">+ you</Label>
			<Put x={680} y={1220} at={said('You') - 0.15} from="bottom"><Drawing width={400} height={350} box="-250 -210 500 440"><Key press={press} colour={paper.red} side="#8E1712" width={400} height={300}><text y={38} textAnchor="middle" fontFamily={fonts.slab} fontSize={140} fill="#FFF8E7">Esc</text></Key></Drawing></Put>
			<Put x={840} y={1130 + press * 34 - go(t, stop - 0.5, 0.4) * 30} at={stop - 0.55} from="right" turn={-24}><Cutout of="backhand index pointing down" size={210} /></Put>
			<Sound name="thud" at={stop} /><Sound name="whoosh" at={steer} /><Label x={650} y={1395} at={stop + 0.2} size={42} turn={-2}>the key in Claude Code</Label>
			{t > steer ? <Marker kind="arrow" x={570} y={225} width={330} height={110} at={steer} flip colour={paper.red} thick={18} /> : null}
		</>
	);
};

const Next: React.FC = () => {
	const {t, said} = useScene(), forgets = said('forget'), told = said('told'), fall = go(t, forgets, 0.9, 0, 1, (u) => u * u), stuck = said('stuck');
	return (
		<>
			<Ransom x={540} y={250} size={170} width={880} at={0.25} seed={5} pace={0.03}>NEXT UP</Ransom>
			<Put x={660} y={960} at={0.3} from="right"><Drawing width={500} height={640} box="-165 -400 330 422"><Robot mood={t > told + 0.4 ? 'wow' : 'happy'} look={t > forgets ? -0.8 : 0} blink={blinking(t)} left={20} right={t > stuck ? 140 : 20} /></Drawing></Put>
			{fall < 1 ? <Note x={660 - fall * 240} y={600 + fall * 900} turn={-6 - fall * 80} at={0.5} width={250} size={62}>never touch the database</Note> : null}
			{t > told ? <Word x={800} y={530} at={told} size={210} turn={10}>?</Word> : null}<Word x={920} y={650} at={told + 0.15} size={140} turn={18} colour={paper.mustard}>?</Word>
			<Sound name="whistle" at={forgets - 0.1} volume={0.4} />
			<Label x={640} y={1385} at={stuck - 0.1} size={62} turn={-2} colour={paper.red} ink="#FFF8E7">tell me below</Label>
		</>
	);
};

export default {Enter, Loop, Gather, Act, Verify, Again, Versus, Steer, Next};
export const Cover: React.FC = () => <><Put x={540} y={1250} from="none"><Drawing width={760} height={760} box="-440 -440 880 880"><Track r={300} spin={8} lit={[0.6, 0.6, 0.6]}><g transform="translate(0 160) scale(1.05)"><Robot mood="work" look={0.4} walk={1} left={70} right={110} /></g></Track></Drawing></Put></>;
