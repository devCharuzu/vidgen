import React from 'react';
import {CREAM, Cutout, INK, Label, Marker, paper, Put, Ransom, Tape, Word} from '../../src/paper/pieces';
import {go, inOut, Sound, spring, steps, useScene} from '../../src/time';
import {blinking, Face, Fig, Page, Proof, s, T, type Mood} from '../tech-facts/art';

/** The moth, about 440 × 330. `flap` from 0 (wings flat) to 1 (wings up). */
const Moth: React.FC<{flap?: number; mood?: Mood; look?: number; blink?: boolean}> = ({flap = 0, mood = 'happy', look, blink}) => <g>{[-1, 1].map((n) => <g key={n} transform={`scale(${n * (1 - flap * 0.45)} 1)`}><path d="M18,-10 C60,-150 190,-160 210,-110 C222,-60 150,10 24,24 Z" fill="#C98F4E" {...s} strokeWidth={6} /><path d="M20,16 C90,20 170,60 150,116 C130,156 50,130 14,56 Z" fill="#E3B660" {...s} strokeWidth={6} /><circle cx={138} cy={-76} r={27} fill={CREAM} {...s} /><circle cx={138} cy={-76} r={11} fill={INK} /><path d="M52,-50 Q100,-20 170,-28 M50,60 Q90,84 122,96" fill="none" {...s} opacity={0.5} /></g>)}{[-1, 1].map((n) => <path key={n} d={`M${n * 14},-66 C${n * 24},-120 ${n * 64},-138 ${n * 78},-128`} fill="none" {...s} strokeWidth={8} />)}<ellipse cy={52} rx={30} ry={78} fill="#8A5A34" {...s} /><path d="M-28,36 H28 M-29,64 H29 M-24,92 H24" {...s} opacity={0.6} /><circle cy={-28} r={54} fill="#A9723C" {...s} strokeWidth={6} /><Face mood={mood} look={look} blink={blink} y={-26} k={0.68} gap={30} /></g>;
const flapping = (t: number) => Math.abs(Math.sin(t * 9));

const Hook: React.FC = () => {
	const {t, said} = useScene(), bug = said('bug'), half = said('half'), land = go(t, 0, Math.max(0.6, bug - 0.05), 0, 1, inOut), on = t > bug - 0.05;
	return (
		<>
			<Ransom x={540} y={330} size={130} width={900} at={-1} seed={8}>THE FIRST COMPUTER</Ransom><Ransom x={540} y={1060} size={420} width={900} at={-1} loud seed={3}>BUG</Ransom>
			<Fig x={900 - land * 330} y={450 + land * 330 + Math.sin(t * 6) * (on ? 4 : 22)} w={460} h={350} k={1.35} from="none" turn={(1 - land) * -20}><Moth flap={on ? 0.12 : flapping(t)} mood={t > half ? 'smug' : 'happy'} blink={blinking(t)} /></Fig>
			<Sound name="thud" at={bug} volume={0.7} />{t > half ? <Label x={560} y={1330} at={half} size={84} turn={-5} colour={paper.yellow}>half wrong!</Label> : null}
		</>
	);
};

const Machine: React.FC = () => {
	const {t, said} = useScene(), harv = said('Harvard'), moth = said('moth'), lit = go(t, moth - 0.5, 0.4);
	return (
		<>
			<Ransom x={540} y={255} size={200} width={860} at={0.2} seed={6}>1947</Ransom>
			<Fig x={640} y={800} w={720} h={900} k={0.93} at={0.15} from="right"><rect x={-330} y={-400} width={660} height={800} rx={18} fill="#8C93A8" {...s} strokeWidth={7} />{[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => <g key={`${r}${c}`} transform={`translate(${-240 + c * 160} ${-310 + r * 150})`}><rect x={-62} y={-58} width={124} height={116} rx={12} fill="#C9CEDA" {...s} /><circle r={34} fill={CREAM} {...s} /><path d="M0,0 V-24" {...s} strokeWidth={7} transform={`rotate(${Math.sin(t * (2 + c) + r * 2 + c) * 70})`} /></g>))}<rect x={-290} y={130} width={580} height={220} rx={14} fill="#2B2A33" {...s} />{Array.from({length: 7}, (_, i) => <rect key={i} x={-270 + i * 80} y={150} width={56} height={60} rx={6} fill={steps(t, 5) % 7 === i ? paper.yellow : '#6B6F86'} {...s} strokeWidth={3} />)}</Fig>
			<Page>{lit > 0 ? <path d={`M330,1420 L${640 - 200},${1090} L${640 + 210},${1060} Z`} fill="#FFF3B0" opacity={0.55 * lit} /> : null}</Page>
			<Fig x={650} y={1100} w={460} h={350} k={0.62} at={moth - 0.1} from="pop"><Moth flap={t > moth + 0.6 ? flapping(t) * 0.6 : 0} mood="wow" /></Fig>
			<Label x={640} y={1340} at={harv} size={66} turn={-2} colour={paper.red} ink="#FFF8E7">Harvard</Label><Sound name="ding" at={moth} volume={0.6} /><Sound name="tick" at={0.4} volume={0.5} />
		</>
	);
};

const Tape_: React.FC = () => {
	const {t, said} = useScene(), tape = said('tape'), first = said('first'), act = said('actual'), found = said('found'), text = 'First actual case of bug being found.', n = Math.floor(go(t, first - 0.1, Math.max(1, found - first + 0.3), 0, text.length, (u) => u)), shown = text.slice(0, n);
	return (
		<>
			<Put x={540} y={820} from="bottom" at={0.1} turn={-2}><div style={{position: 'relative', width: 900, height: 1120, background: '#F5EBD0', boxShadow: 'inset 0 0 0 8px rgba(120,80,20,.25)', backgroundImage: 'repeating-linear-gradient(transparent 0 78px, #BFD0CF 78px 82px)'}}><div style={{position: 'absolute', left: 110, top: 0, bottom: 0, width: 5, background: '#E98A6B'}} /><div style={{position: 'absolute', left: 140, top: 26, fontFamily: '"Special Elite"', fontSize: 52, color: INK}}>9 Sept. 1947</div><div style={{position: 'absolute', left: 60, right: 50, top: 730, fontFamily: '"Caveat Brush"', fontSize: 104, lineHeight: '122px', color: '#29335C'}}>{shown}</div></div></Put>
			<Fig x={540} y={640} w={460} h={350} k={1.05} at={tape - 0.35} from="top" turn={-4}><Moth mood={t > tape ? 'wow' : 'happy'} flap={t < tape ? flapping(t) : 0} /></Fig>
			{t > tape ? <div style={{transform: `scale(${1 + (1 - go(t, tape, 0.12)) * 0.6})`, transformOrigin: '540px 640px', position: 'absolute', inset: 0}}><Tape x={540} y={690} turn={-6} width={620} /></div> : null}<Sound name="stamp" at={tape} /><Sound name="marker" at={first} volume={0.6} /><Sound name="marker" at={first + 0.7} volume={0.6} />
			{t > act + 0.1 ? <Marker kind="circle" x={502} y={1052} width={260} height={120} at={act + 0.15} thick={14} /> : null}
		</>
	);
};

const Joke: React.FC = () => {
	const {t, said} = useScene(), joke = said('joke'), bugs = said('bugs');
	return (
		<>
			<Ransom x={540} y={260} size={200} width={900} at={joke - 0.1} loud seed={5} pace={0.03}>GET IT?</Ransom>
			<Fig x={640} y={660} w={460} h={350} k={1.35} at={0.15} from="right"><Moth mood={t > joke ? 'smug' : 'happy'} flap={flapping(t) * 0.5} blink={blinking(t)} /></Fig>
			{(['loose wire', 'bad switch', 'wrong sum'] as const).map((w, i) => <Put key={w} x={[500, 800, 640][i]} y={[1010, 1030, 1200][i]} at={bugs - 0.75 + i * 0.22} from="pop" sound="pop" turn={[-5, 4, -2][i]}><div style={{background: '#FFE169', padding: '30px 26px 20px', fontFamily: '"Caveat Brush"', fontSize: 56, color: INK, textAlign: 'center', lineHeight: 1}}>{w}<br /><span style={{color: paper.red}}>{t > bugs ? '= a bug' : ''}</span></div></Put>)}
			<Sound name="marker" at={bugs} />
		</>
	);
};

const Edison: React.FC = () => {
	const {t, said} = useScene(), ed = said('Edison'), yr = said('1878'), sev = said('seventy'), year = Math.round(go(t, ed - 0.1, Math.max(0.5, yr - ed + 0.3), 1947, 1878, inOut));
	return (
		<>
			<Word x={540} y={300} at={0.15} size={290} colour={paper.red}>{year}</Word><Sound name="tick" at={ed} />
			<Fig x={540} y={820} w={620} h={680} k={1.05} at={0.3} from="top" turn={-2}><path d="M-270,-300 H270 V300 H-270 Z" fill="#F5EBD0" {...s} strokeWidth={6} /><T x={-230} y={-226} size={46} anchor="start" font="hand">Dear friend,</T>{[0, 1].map((i) => <path key={i} d={`M-230,${-170 + i * 50} H${230 - i * 60}`} stroke="#8C8470" strokeWidth={9} strokeLinecap="round" />)}<T y={0} size={112} font="hand" fill="#29335C">“Bugs”</T>{[0, 1, 2].map((i) => <path key={i} d={`M-230,${70 + i * 50} H${230 - i * 90}`} stroke="#8C8470" strokeWidth={9} strokeLinecap="round" />)}<T x={220} y={252} size={64} anchor="end" font="hand">T. Edison</T></Fig>
			<Marker kind="circle" x={530} y={792} width={370} height={170} at={yr + 0.1} thick={15} /><Put x={870} y={560} at={ed} from="pop" sound="pop" turn={10}><Cutout of="light-bulb" size={230} /></Put>
			<Label x={540} y={1330} at={sev - 0.05} size={62} turn={-2} colour={paper.red} ink="#FFF8E7">69 years before the moth</Label>
		</>
	);
};

const Museum: React.FC = () => {
	const {t, said} = useScene(), smi = said('Smithsonian'), moth = said('moth');
	return (
		<>
			<Ransom x={430} y={300} size={160} width={680} at={smi - 0.1} seed={9} pace={0.025}>SMITHSONIAN</Ransom>
			<Page><path d="M340,480 L170,1330 H910 L740,480 Z" fill="#FFF3B0" opacity={0.22 * spring(t, smi, 6, 0.9)} /></Page>
			<Fig x={540} y={960} w={760} h={820} k={1.02} at={0.2} from="bottom"><rect x={-250} y={150} width={500} height={220} fill="#8A5A34" {...s} strokeWidth={7} /><rect x={-290} y={120} width={580} height={50} rx={10} fill="#C98F4E" {...s} strokeWidth={7} /><path d="M0,80 Q-120,30 -230,64 V-130 Q-120,-164 0,-116 Q120,-164 230,-130 V64 Q120,30 0,80 Z" fill="#F5EBD0" {...s} strokeWidth={6} /><path d="M0,-116 V80" {...s} /><path d="M40,-90 H200 M40,-60 H180" stroke="#8C8470" strokeWidth={7} /><g transform="translate(-116 -34) scale(.36)"><Moth mood={t > moth - 0.1 ? 'smug' : 'sleep'} flap={t > moth ? flapping(t) * 0.4 : 0} /></g><rect x={-270} y={-330} width={540} height={450} rx={16} fill="#CFE8F2" opacity={0.28} stroke={INK} strokeWidth={7} /><path d="M-230,-290 L-120,-290 L-230,-130 Z" fill="#fff" opacity={0.55} /><rect x={-120} y={220} width={240} height={80} rx={8} fill={paper.yellow} {...s} /><T y={276} size={46}>the moth</T></Fig>
			<Sound name="sparkle" at={moth} volume={0.5} />{t > moth ? <Marker kind="circle" x={420} y={926} width={230} height={190} at={moth} thick={14} /> : null}
		</>
	);
};

const End: React.FC = () => {
	const {t, said} = useScene(), weird = said('weirdest');
	return (
		<>
			<Ransom x={540} y={280} size={190} width={900} at={weird - 0.1} seed={7} pace={0.03}>YOUR BUG?</Ransom>
			<Fig x={640 + Math.sin(t * 1.8) * 40} y={760 + Math.sin(t * 3) * 34} w={460} h={350} k={1.4} at={0.15} from="right"><Moth mood="happy" flap={flapping(t)} blink={blinking(t)} /></Fig>
			<Label x={640} y={1250} at={weird + 0.5} size={62} turn={-2} colour={paper.red} ink="#FFF8E7">tell me below</Label><Proof at={weird + 0.7}>Smithsonian, IEEE Spectrum</Proof>
		</>
	);
};

export default {Hook, Machine, Tape: Tape_, Joke, Edison, Museum, End};
export const Cover: React.FC = () => <Fig x={540} y={1180} w={460} h={350} k={2.05} from="none"><Moth mood="smug" flap={0.05} /></Fig>;
