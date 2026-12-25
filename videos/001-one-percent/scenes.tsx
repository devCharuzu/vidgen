import React from 'react';
import {Clipping, Cutout, Drawing, fonts, INK, Label, Marker, Note, paper, Photo, Put, Ransom, Stamp, Thread, Word} from '../../src/paper/pieces';
import {go, inOut, rand, Sound, spring, steps, useScene} from '../../src/time';
import {Bolt, Buddy, Can, Chip, Phone, Pot} from './art';

/** Yellow paper rays behind something that is found out. */
const Rays: React.FC<{x: number; y: number; at: number}> = ({x, y, at}) => { const {t} = useScene(), p = go(t, at, 0.5), a = steps(t, 6) * 0.07; return p <= 0 ? null : <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, filter: 'drop-shadow(0 4px 4px rgba(50,26,6,.4))'}}><g transform={`translate(${x} ${y})`}>{Array.from({length: 13}, (_, i) => { const w = 0.08 + 0.05 * Math.sin(i * 2.7), k = (i / 13) * Math.PI * 2 + a; return <path key={i} d={`M0,0 L${Math.cos(k - w) * 820 * p},${Math.sin(k - w) * 820 * p} L${Math.cos(k + w) * 820 * p},${Math.sin(k + w) * 820 * p} Z`} fill="#FFE27A" />; })}</g></svg>; };

const Lie: React.FC = () => {
	const {t, said} = useScene(), lying = said('lying'), one = said('one'), power = said('power');
	const nose = go(t, lying + 0.05, 0.9, 0, 1, inOut) * (1 - go(t, power - 0.12, 0.2)), door = go(t, power - 0.42, 0.3, 0, 0.14, inOut) + 0.86 * spring(t, power - 0.05, 9.5, 0.6), pulse = t > one ? Math.exp(-(t - one) * 4) * Math.cos((t - one) * 16) : 0;
	return (
		<>
			<Rays x={690} y={1010} at={power - 0.02} />
			<Ransom x={540} y={262} size={150} width={900} at={-1} out={power - 0.5} pace={0.03}>YOUR PHONE</Ransom><Ransom x={540} y={440} size={196} width={860} at={lying - 0.12} out={power - 0.44} loud pace={0.03} seed={12}>IS LYING</Ransom>
			<Ransom x={540} y={330} size={220} width={940} at={power + 0.02} turn={-3} seed={31} pace={0.03}>BUSTED!</Ransom>
			<Sound name="whistle" at={lying + 0.05} volume={0.7} /><Sound name="wrong" at={one} volume={0.45} /><Sound name="thud" at={power - 0.05} volume={0.8} /><Sound name="ding" at={power + 0.02} volume={0.8} />
			<Put x={690} y={1036} from="none"><Drawing width={830} height={862} box="-332 -690 664 690"><g transform={`rotate(${Math.sin(t * 2.6) * 0.8})`}><Phone nose={nose} door={door} pulse={pulse} t={t} /></g></Drawing></Put>
			{[0, 1, 2].map((i) => { const u = t - power - 0.06 - i * 0.09, side = [-1, 0.25, 1][i], far = [190, 150, 215][i], fly = Math.min(1, u / 0.62); return u <= 0 ? null : <div key={i} style={{position: 'absolute', left: 690 + side * far * fly, top: 1418 + [6, 34, 16][i] - 4 * fly * (1 - fly) * [430, 560, 380][i] - 260 * (1 - fly), transform: `translate(-50%, -100%) rotate(${(1 - fly) * side * -260}deg)`, filter: 'drop-shadow(0 7px 5px rgba(70,38,12,.42))'}}><Drawing width={112} height={172} box="-52 -146 104 152"><Buddy blink={Math.sin(t * 4 + i * 2) > 0.95} /></Drawing></div>; })}
		</>
	);
};

const Case: React.FC = () => {
	const {t, said} = useScene(), opened = said('opened'), number = said('number'), lie = said('lie'), flip = go(t, opened, 0.5, 0, 1, inOut);
	return (
		<>
			<Put x={540} y={820} from="bottom" at={0.1} turn={-1}>
				<div style={{position: 'relative', width: 900, height: 1080}}>
					<div style={{position: 'absolute', left: 0, top: -54, width: 380, height: 90, background: '#D9A954', borderRadius: '22px 22px 0 0', fontFamily: fonts.type, fontSize: 44, lineHeight: '66px', textAlign: 'center', color: INK}}>CASE FILE #001</div>
					<div style={{position: 'absolute', inset: 0, background: '#E3B660', boxShadow: 'inset 0 0 0 6px rgba(120,80,20,.25)'}} /><div style={{position: 'absolute', inset: '34px 30px 30px', background: '#FBF5E6', transform: 'rotate(.8deg)', boxShadow: '0 4px 8px rgba(70,38,12,.3)'}} />
				</div>
			</Put>
			{flip > 0.5 ? <>
				<Photo x={318} y={640} turn={-5} width={330} height={400} caption="the suspect" tape at={opened + 0.3} colour="#7FB7A6"><svg width={330} height={400} viewBox="0 0 330 400"><path d="M0,250 L330,200 V400 H0 Z" fill="#4F9483" /><g transform="translate(180 610) scale(.92) rotate(3)"><Phone nose={0.75} t={9} /></g></svg></Photo>
				{[['NAME', 'your phone'], ['SAYS', '1% left'], ['TRUTH', '???']].map(([k, v], i) => { const at = opened + 0.75 + i * 0.42; return <React.Fragment key={k}><Sound name="letters" at={at} volume={0.35} /><div style={{position: 'absolute', left: 150, top: 930 + i * 78, width: 470, borderBottom: `4px dotted ${INK}`, fontFamily: fonts.type, fontSize: 48, lineHeight: '66px', color: INK, whiteSpace: 'pre', visibility: t > at ? 'visible' : 'hidden'}}><span style={{opacity: 0.55}}>{k}: </span><span style={{color: i === 2 ? paper.red : INK}}>{v.slice(0, Math.max(0, Math.floor((t - at) * 26)))}</span></div></React.Fragment>; })}
				<Clipping x={744} y={560} turn={3} headline="IT SAYS 1%" sub="…but does it?" width={430} at={number} lines={3} />
				<Marker kind="circle" x={742} y={492} width={390} height={120} at={number + 0.4} turn={3} />
				<Note x={800} y={880} turn={-4} width={250} size={76} at={said('percent') - 0.05}>who is<br />hiding<br />it?</Note>
				<Ransom x={540} y={1240} size={168} width={800} at={said('the') - 0.1} turn={-2} seed={6} loud>1% LIE</Ransom>
				<Stamp x={392} y={836} at={lie + 0.12} size={110} turn={-11}>LIAR</Stamp>
			</> : null}
			{flip < 1 && t > 0.1 ? <div style={{position: 'absolute', left: 90, top: 280, width: 900, height: 1080, transformOrigin: '0 50%', transform: `rotate(-1deg) perspective(2600px) rotateY(${-flip * 172}deg)`, background: flip > 0.52 ? '#D9A954' : 'linear-gradient(100deg, #E9BF6C, #DFAF57)', boxShadow: '0 10px 18px rgba(70,38,12,.4)', opacity: go(t, 0.1, 0.02)}}>{flip < 0.52 ? <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonts.slab, fontSize: 120, color: '#A3322B', transform: 'rotate(-12deg)', opacity: 0.8}}><span style={{border: '12px solid', padding: '10px 36px 0', borderRadius: 18, fontSize: 92, whiteSpace: 'nowrap'}}>TOP SECRET</span></div> : null}</div> : null}
			<Sound name="slide" at={opened} volume={0.8} />
		</>
	);
};

const Guess: React.FC = () => {
	const {t, said, line} = useScene(), guess = said('guess'), chip = line(1), room = go(t, chip - 0.35, 0.45, 0, 1, inOut), going = said('in'), out = said('out'), wrong = said('wrong'), drift = go(t, said('Over'), 1.4, 0, 1, inOut);
	const shown = t < guess ? [63, 61, 64, 62][steps(t, 5) % 4] : 63 - Math.round(drift * 7);
	/** Power on the move: it comes in from the left, or leaves to the right. */
	const flow = (from: number, to: number, start: number, colour: string) => Array.from({length: 7}, (_, i) => { const u = (t - start - i * 0.26) / 1.05; return u <= 0 || u >= 1 ? null : <div key={`${from}-${i}`} style={{position: 'absolute', left: from + (to - from) * u, top: 1010 + Math.sin(u * 6 + i) * 34, transform: `translate(-50%, -50%) rotate(${Math.sin(u * 8 + i) * 16}deg) scale(${Math.min(1, u * 7, (1 - u) * 6)})`, filter: 'drop-shadow(0 6px 5px rgba(0,30,40,.4))'}}><Drawing width={84} height={120} box="-34 -52 68 104" edge={4}><Bolt colour={colour} /></Drawing></div>; });
	return (
		<>
			<div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transformOrigin: '540px 410px', transform: `translateY(${(1 - room) * 330}px) scale(${1.16 - room * 0.16})`}}>
				<Word x={540} y={410} at={0.3} size={330} colour={paper.yellow} turn={Math.sin(t * 2) * 1.2}>{shown}%</Word>
				<Marker kind="circle" x={540} y={410} width={840} height={400} at={guess - 0.05} colour="#FFF8E7" thick={15} /><Label x={716} y={640} turn={-5} at={guess + 0.16} size={66} colour={paper.red} ink="#FFF8E7">it’s a guess!</Label>
			</div>
			<Put x={540} y={1010} at={chip - 0.1} from="pop" sound="pop"><Drawing width={420} height={420} box="-160 -160 320 320"><g transform={`rotate(${Math.sin(t * 3) * 2 + drift * Math.sin(t * 7) * 5})`}><Chip look={t > out - 0.1 ? 1 : t > going - 0.2 ? -1 : 0} blink={Math.sin(t * 3.1) > 0.96} dizzy={t > wrong - 0.5 ? 0.6 + (t - wrong) * 0.2 : 0} /></g></Drawing></Put>
			{flow(-40, 400, going - 0.35, '#8FD694')}{flow(690, 1130, out - 0.35, '#F08A6B')}
			<Label x={250} y={1246} at={going - 0.1} from="left" size={56} turn={-3}>power in</Label><Label x={786} y={1246} at={out - 0.1} from="right" size={56} turn={3}>power out</Label>
			<Put x={520} y={1356} at={said('counts') - 0.05} from="bottom"><div style={{background: '#FFFDF4', padding: '20px 46px 10px', fontFamily: fonts.hand, fontSize: 82, lineHeight: 1, color: INK, whiteSpace: 'nowrap'}}>{['+1', '+2', '−1', '+3', '−2', '−1'].slice(0, 1 + (steps(t - said('counts'), 3) % 6)).join('  ')}</div></Put>
			{t > wrong - 0.05 ? <Marker kind="arrow" x={832} y={236} width={150} height={90} at={wrong - 0.05} colour="#FFF8E7" turn={64} /> : null}<Sound name="tick" at={said('counts')} volume={0.6} />
		</>
	);
};

const Empty: React.FC = () => {
	const {t, said} = useScene(), zero = said('Zero'), not = said('not'), five = said('five'), off = go(t, said('shuts'), 0.25), level = go(t, 0.35, Math.max(0.6, zero - 0.35), 0.86, 0, inOut), peel = go(t, five - 0.3, 0.6, 0, 1, inOut), top = 346, tall = 920, floor = 150;
	return (
		<>
			<Put x={690} y={top + tall / 2} from="right" at={0.05}>
				<div style={{position: 'relative', width: 470, height: tall}}>
					<svg width={470} height={tall} style={{position: 'absolute', overflow: 'visible', filter: 'url(#cut11)'}}>
						<rect x={150} y={-52} width={170} height={74} rx={18} fill="#8C93A8" stroke={INK} strokeWidth={6} /><rect width={470} height={tall} rx={52} fill="#29335C" stroke={INK} strokeWidth={6} /><rect x={28} y={28} width={414} height={tall - 56} rx={32} fill="#EFE6D0" stroke={INK} strokeWidth={5} />
						<clipPath id="tank"><rect x={30} y={30} width={410} height={tall - 60} rx={30} /></clipPath>
						<g clipPath="url(#tank)">
							<rect x={0} y={tall - 28 - floor} width={470} height={floor + 40} fill="#F7D046" />{[92, 188, 284, 380].map((x, i) => <g key={x} transform={`translate(${x} ${tall - 38 - Math.abs(Math.sin(t * 6 + i)) * 7 * peel}) scale(.88)`}><Buddy mood={peel > 0.6 ? 'happy' : 'sleep'} blink={Math.sin(t * 4 + i * 1.7) > 0.95} /></g>)}
							<g opacity={off}><rect width={470} height={tall - 28 - floor} fill="#1D2036" /><g fill="#C9CEE6" fontFamily={fonts.hand}>{[[250, 300, 120], [320, 210, 84], [372, 142, 58]].map(([x, y, size], i) => <text key={i} x={x} y={y - ((t * 26 + i * 9) % 24)} fontSize={size}>z</text>)}</g><path d="M110,430 q34,26 68,0 M290,430 q34,26 68,0 M205,540 h58" fill="none" stroke="#C9CEE6" strokeWidth={13} strokeLinecap="round" /></g>
							<g transform={`translate(0 ${tall - 28 - floor}) rotate(${peel * 34}) translate(0 ${peel * 60})`} style={{transformOrigin: '30px 0'}}><path d={`M-20,0 L490,0 L490,${floor + 60} L-20,${floor + 60} Z`} fill="#EFE6D0" /><path d="M-20,0 L490,0" stroke={INK} strokeWidth={5} strokeDasharray="20 14" /></g>
							<rect x={0} y={28 + (tall - 56 - floor) * (1 - level)} width={470} height={(tall - 56 - floor) * level} fill={level > 0.2 ? '#6FBF73' : paper.red} />
						</g>
					</svg>
					<div style={{position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center', fontFamily: fonts.slab, fontSize: 150, color: INK, opacity: 1 - off}}>{Math.round(level * 100)}%</div>
				</div>
			</Put>
			<Ransom x={540} y={232} size={128} width={900} at={zero - 0.05} seed={14} pace={0.03}>0% ≠ EMPTY</Ransom>
			{off < 1 ? <div style={{opacity: 1 - off}}><Marker kind="cross" x={690} y={722} width={250} height={190} at={not} thick={20} /></div> : null}
			<Label x={322} y={806} turn={-4} at={five} size={47} colour={paper.red} ink="#FFF8E7">hidden: about 5%</Label><Marker kind="arrow" x={440} y={968} width={190} height={150} at={five + 0.25} turn={46} /><Sound name="tear" at={five - 0.3} volume={0.7} /><Sound name="sparkle" at={five + 0.1} volume={0.6} />
		</>
	);
};

const Hurt: React.FC = () => {
	const {t, said} = useScene(), fully = said('fully'), hurt = said('hurt'), drain = said('Drain'), good = said('good'), level = go(t, fully - 0.1, Math.max(0.4, hurt - fully), 1, 0.04, inOut), lost = go(t, drain + 0.3, good - drain, 0, 1, inOut);
	return (
		<>
			<Ransom x={415} y={330} size={150} width={720} at={0.3} seed={22} pace={0.035}>WHY HIDE IT?</Ransom>
			<Put x={540} y={1010} from="bottom" at={0.2}>
				<Drawing width={960} height={720} box="-480 -470 960 720">
					<rect x={-450} y={-300} width={40} height={520} rx={12} fill="#8C93A8" stroke={INK} strokeWidth={5} /><rect x={410} y={-130} width={36} height={350} rx={12} fill="#8C93A8" stroke={INK} strokeWidth={5} /><rect x={-430} y={40} width={860} height={92} rx={20} fill="#C9D3E8" stroke={INK} strokeWidth={5} /><rect x={-400} y={-110} width={300} height={160} rx={50} fill={paper.cream} stroke={INK} strokeWidth={5} />
					<g transform={`translate(74 52) rotate(-90) scale(2.6) rotate(${Math.sin(t * 2) * 1.5})`}><Buddy mood={t > hurt - 0.1 ? 'hurt' : t > fully ? 'sad' : 'wow'} level={level} blink={Math.sin(t * 3) > 0.96} /></g>
					<path d="M60,-170 C190,-206 400,-150 420,-60 L424,100 L20,100 C36,10 20,-120 60,-170 Z" fill="#2C69D1" stroke={INK} strokeWidth={5} /><path d="M56,-168 C190,-206 330,-172 380,-124 L360,-84 C280,-130 180,-150 50,-116 Z" fill={paper.cream} stroke={INK} strokeWidth={5} />
				</Drawing>
			</Put>
			<Put x={520} y={1000} turn={-24} at={hurt} from="lay" sound="place"><Cutout of="adhesive-bandage" size={148} edge={4} /></Put>
			<Put x={826} y={690} from="right" at={drain - 0.1} turn={2}><div style={{width: 380, height: 250, background: '#17332E', border: '16px solid #C9D3E8', borderRadius: 18, boxSizing: 'border-box'}}><svg width={348} height={218}><path d={`M0,110 H70 l16,-${54 * (1 - lost)} l22,${98 * (1 - lost)} l18,-${44 * (1 - lost)} H200 l16,-${54 * (1 - lost)} l22,${98 * (1 - lost)} l18,-${44 * (1 - lost)} H348`} fill="none" stroke="#7CF09A" strokeWidth={7} strokeLinejoin="round" pathLength={1} strokeDasharray=".72 .28" strokeDashoffset={-(t * 0.7) % 1} /></svg></div></Put>
			{Array.from({length: 7}, (_, i) => { const u = (t - drain - 0.35 - i * 0.24) / 1.7; return u <= 0 || u >= 1 ? null : <div key={i} style={{position: 'absolute', left: 440 + (rand(i) - 0.5) * 300 + Math.sin(u * 7 + i) * 34, top: 880 - u * 560, opacity: 1 - u ** 2, transform: `translate(-50%, -50%) scale(${0.7 + rand(i + 4) * 0.5}) rotate(${Math.sin(u * 5 + i) * 20}deg)`}}><Drawing width={84} height={120} box="-34 -52 68 104" edge={4}><Bolt colour="#D9DDF0" /></Drawing></div>; })}
			<Label x={540} y={1330} turn={-2} at={good - 0.2} size={70} colour={paper.red} ink="#FFF8E7">gone for good</Label>
		</>
	);
};

const Cold: React.FC = () => {
	const {t, said} = useScene(), cold = said('cold'), freezing = said('freezing'), die = said('die'), showing = said('showing'), dead = t > die, shiver = dead ? 0 : (steps(t, 24) % 2 ? 1 : -1) * go(t, cold, 0.8) * 5;
	return (
		<>
			{Array.from({length: 24}, (_, i) => { const y = ((rand(i) * 1700 + t * (120 + rand(i + 5) * 150)) % 1700) - 120, size = 46 + rand(i + 9) * 74; return <div key={i} style={{position: 'absolute', left: rand(i + 30) * 1080 + Math.sin(t * 1.3 + i) * 26, top: y, transform: `translate(-50%, -50%) rotate(${t * 30 * (i % 2 ? 1 : -1)}deg)`, opacity: go(t, cold - 0.3 + (i % 6) * 0.08, 0.3), filter: 'drop-shadow(0 5px 4px rgba(20,50,80,.35))'}}><Cutout of="snowflake" size={size} edge={4} /></div>; })}
			<Ransom x={540} y={266} size={190} width={860} at={cold - 0.12} seed={8} pace={0.05}>THE COLD</Ransom><Sound name="ice" at={cold} volume={0.8} />
			<Put x={590} y={930} from="bottom" at={0.15}><div style={{transform: `translateX(${shiver}px) rotate(${dead ? go(t, die, 0.5, 0, 7) : 0}deg)`, transformOrigin: '80% 100%'}}><Drawing width={740} height={990} box="-250 -720 500 690"><Phone number="20%" cold dark={dead} t={t} legs={false} />
				<g opacity={go(t, freezing, 0.4)}><path d="M-176,-694 C-120,-730 120,-730 176,-694 L172,-640 L150,-586 L132,-642 L104,-600 L84,-648 L44,-574 L16,-646 L-20,-606 L-46,-648 L-90,-570 L-112,-644 L-144,-604 L-172,-640 Z" fill="#EAF7FD" stroke={INK} strokeWidth={4} strokeLinejoin="round" /></g></Drawing></div></Put>
			<Put x={190} y={920} from="left" at={freezing - 0.3} turn={-3}><Drawing width={190} height={640} box="-60 -300 120 420"><path d="M-30,-270 a30,30 0 0 1 60,0 V40 a52,52 0 1 1 -60,0 Z" fill={paper.cream} stroke={INK} strokeWidth={6} /><circle cy={74} r={34} fill={paper.red} /><rect x={-11} y={-230 + 230 * go(t, freezing - 0.1, 1.1, 0, 1, inOut)} width={22} height={300 - 230 * go(t, freezing - 0.1, 1.1, 0, 1, inOut)} fill={paper.red} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M30,${-240 + i * 56} h-18`} stroke={INK} strokeWidth={5} />)}</Drawing></Put>
			<Label x={214} y={1300} at={freezing + 0.5} size={62} turn={-3}>below 0°C</Label>
			{t > showing - 0.1 ? <Word x={760} y={720} at={showing - 0.05} size={210} turn={8} colour={paper.green}>20%</Word> : null}<Marker kind="arrow" x={796} y={912} width={170} height={110} at={showing + 0.2} turn={118} />
			<Sound name="wrong" at={die} volume={0.6} />
		</>
	);
};

const Fix: React.FC = () => {
	const {t, said} = useScene(), full = said('full'), small = said('Small'), ups = said('top-ups'), easier = said('easier'), tip = go(t, small + 0.1, 0.45, 0, 1, inOut), grow = go(t, ups + 0.2, 1.6, 0.18, 0.92, inOut), old = go(t, small - 0.3, 0.3, 0, 1, inOut);
	return (
		<>
			<Ransom x={540} y={238} size={176} width={900} at={0.35} seed={17} pace={0.035}>THE FIX</Ransom>
			{old < 1 ? <div style={{position: 'absolute', inset: 0, transform: `translateX(${old * 1200}px)`}}><Put x={690} y={760} from="right" at={full - 0.7}><Drawing width={430} height={680} box="-62 -146 124 156"><Buddy mood={t > full ? 'sad' : 'happy'} level={go(t, full - 0.2, 0.8, 0.95, 0.05, inOut)} /></Drawing></Put><Marker kind="cross" x={690} y={770} width={470} height={560} at={said('drain')} thick={30} /></div> : null}
			{t > small - 0.6 ? <>
				<Put x={650} y={1130} from="bottom" at={small - 0.42}><Drawing width={620} height={860} box="-190 -330 380 520"><g transform={`translate(0 6) scale(1.7) rotate(${Math.sin(t * 3) * 1.6})`}><Buddy mood="happy" level={grow} blink={Math.sin(t * 4) > 0.95} /></g>{[[-1, 0], [1, 0.16]].map(([n, late]) => { const p = spring(t, ups + 0.5 + late, 9, 0.6); return <path key={n} d={`M0,-10 C${n * 40},-50 ${n * 96},-50 ${n * 128},-110 C${n * 60},-130 ${n * 20},-70 0,-10 Z`} fill="#5B9E6F" stroke={INK} strokeWidth={5} transform={`scale(${p})`} />; })}<Pot /></Drawing></Put>
				<Put x={832} y={540} from="right" at={small - 0.22}><div style={{transform: `rotate(${-tip * 27}deg)`, transformOrigin: '60% 60%'}}><Drawing width={430} height={310} box="-215 -120 360 236"><Can /></Drawing></div></Put>
				{Array.from({length: 14}, (_, i) => { const u = (((t - small - 0.5) * 1.5 + i / 14) % 1), on = t > small + 0.5 + i * 0.05; return on ? <div key={i} style={{position: 'absolute', left: 664 - u * 26 + (rand(i) - 0.5) * 60, top: 560 + u * u * 270, transform: `translate(-50%, -50%) scale(.52) rotate(${rand(i) * 40 - 20}deg)`, opacity: Math.min(1, (1 - u) * 6)}}><Drawing width={84} height={120} box="-34 -52 68 104" edge={4}><Bolt /></Drawing></div> : null; })}
				<Label x={420} y={470} turn={-4} at={ups - 0.05} size={74} colour={paper.green} ink="#FFF8E7">small top-ups</Label><Marker kind="check" x={330} y={700} width={150} height={130} at={easier} colour="#2E7D4F" thick={26} /><Sound name="sparkle" at={easier} volume={0.6} />
			</> : null}
		</>
	);
};

const Closed: React.FC = () => {
	const {t, said} = useScene(), closed = said('closed'), itself = said('itself'), next = said('next'), move = go(t, said('What') - 0.1, 0.4, 0, 1, inOut);
	return (
		<>
			<Ransom x={540} y={246} size={150} width={900} at={0.3} seed={3} pace={0.03}>CASE</Ransom><Ransom x={540} y={430} size={190} width={900} at={closed - 0.05} seed={9} loud pace={0.03}>CLOSED</Ransom><Sound name="stamp" at={closed} volume={0.8} />
			{t > said('Your') - 0.2 ? <Photo x={690} y={860 - move * 34} turn={3 - move * 5} width={470} height={470} caption="just being careful" pin at={said('Your') - 0.1} colour="#7FB7A6"><svg width={470} height={470} viewBox="0 0 470 470"><path d="M0,300 L470,250 V470 H0 Z" fill="#4F9483" /><g transform="translate(236 520) scale(.66)"><Phone happy={t > itself - 0.3} number="5%" t={t} legs={false} caught={t <= itself - 0.3} /></g>{[[70, 1], [408, -1]].map(([x, n], i) => <g key={x} transform={`translate(${x} ${462 - Math.abs(Math.sin(t * 5 + i)) * 12}) scale(1.25) rotate(${n * 6})`}><Buddy blink={Math.sin(t * 4 + i) > 0.95} /></g>)}</svg></Photo> : null}
			{t > itself - 0.1 ? <Put x={892} y={620} at={itself} from="pop" sound="pop" turn={12}><Cutout of="red-heart" size={150} /></Put> : null}
			<Note x={438} y={1210} turn={-6} at={next - 0.35} width={200} size={130} colour="#FFE169">?</Note><Note x={640} y={1226} turn={3} at={next - 0.2} width={200} size={130} colour="#F5B7A0">?</Note><Note x={842} y={1206} turn={-3} at={next - 0.05} width={200} size={130} colour="#A9D6C5">?</Note>
			{t > next + 0.25 ? <Label x={640} y={1396} turn={-1.5} at={next + 0.25} size={58} colour={paper.red} ink="#FFF8E7">comment your case</Label> : null}<Thread points={[[438, 1118], [640, 1134], [842, 1114]]} at={next + 0.1} />
		</>
	);
};

export default {Lie, Case, Guess, Empty, Hurt, Cold, Fix, Closed};

export const Cover: React.FC = () => <><Put x={540} y={1230} from="none"><Drawing width={760} height={790} box="-332 -690 664 690"><Phone nose={1} t={3} /></Drawing></Put><Stamp x={800} y={1010} at={0} size={130} turn={-12}>LIAR</Stamp></>;
