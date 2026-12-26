import React from 'react';
import {CREAM, Cutout, fonts, INK, Label, Marker, paper, Put, Ransom, Stamp, Word} from '../../src/paper/pieces';
import {go, inOut, rand, Sound, steps, useScene} from '../../src/time';
import {blinking, Confetti, Face, Fig, Limbs, Page, Proof, s, T, type Mood} from '../tech-facts/art';

/** A word that wobbles, as in the old tests. */
const Wobble: React.FC<{children: string; size?: number; amount?: number; ink?: string; font?: string}> = ({children, size = 84, amount = 1, ink = INK, font = fonts.type}) => { const {t} = useScene(); return <g>{[...children].map((c, i) => { const n = children.length, x = (i - (n - 1) / 2) * size * 0.6; return <text key={i} x={x} y={size * 0.32 + Math.sin(i * 1.1 + t * 2.4) * size * 0.2 * amount} transform={`rotate(${Math.sin(i * 1.7 + t * 1.6) * 12 * amount} ${x} 0)`} fontSize={size} fontFamily={font} fill={ink} textAnchor="middle">{c}</text>; })}{amount > 0.3 ? <path d={`M${-children.length * size * 0.33},${8} q${children.length * size * 0.16},-34 ${children.length * size * 0.33},0 t${children.length * size * 0.33},0`} fill="none" stroke={ink} strokeWidth={5} /> : null}</g>; };
/** The hero: a scrap of an old page with a word on it, a face and limbs, about 460 × 330. */
const Scrap: React.FC<{word: string; mood?: Mood; look?: number; blink?: boolean; arms?: number; walk?: number; clean?: boolean}> = ({word, mood = 'happy', look, blink, arms = 40, walk, clean}) => <g><Limbs w={400} top={10} bottom={130} left={arms} right={arms} long={76} walk={walk} /><path d="M-206,-130 L-120,-140 L-40,-128 L50,-141 L130,-129 L208,-136 L200,-40 L210,50 L202,136 L110,128 L20,140 L-70,129 L-150,138 L-210,128 L-200,30 L-211,-50 Z" fill={clean ? '#FFF8E2' : '#E3D2A6'} {...s} strokeWidth={7} />{clean ? null : [[-150, -90, 24], [140, 80, 34], [150, -100, 16]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#C4A768" opacity={0.6} />)}<g transform="translate(0 -72)"><Wobble size={Math.min(84, 640 / word.length)} amount={clean ? 0 : 1}>{word}</Wobble></g><Face mood={mood} look={look} blink={blink} y={52} k={1.2} /></g>;
const Laptop: React.FC<{children?: React.ReactNode}> = ({children}) => <g><rect x={-300} y={-220} width={600} height={390} rx={26} fill="#59607A" {...s} strokeWidth={8} /><rect x={-270} y={-190} width={540} height={330} rx={12} fill="#F4F6FB" {...s} />{children}<path d="M-350,170 H350 L390,226 H-390 Z" fill="#AEB6C8" {...s} strokeWidth={8} /></g>;
const Paper: React.FC<{seed?: number}> = ({seed = 1}) => <g><rect x={-90} y={-120} width={180} height={240} rx={4} fill="#E3D2A6" {...s} strokeWidth={5} /><T y={-78} size={36} font="slab">NEWS</T><rect x={-70} y={-62} width={66} height={56} fill="#A89361" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${i < 3 ? 8 : -70},${-54 + i * 19} H${70 - rand(i + seed) * 20}`} stroke="#6B5B38" strokeWidth={6} />)}</g>;

const Job: React.FC = () => {
	const {t, said} = useScene(), se = said('secret'), n = said('newspapers');
	return (
		<>
			<Ransom x={540} y={330} size={190} width={920} at={-1} loud seed={3}>SECRET JOB</Ransom>
			{Array.from({length: 7}, (_, i) => { const at = 0.2 + i * 0.36, p = go(t, at, 0.8, 0, 1, (u) => u), x = i % 2 ? 860 : 220; return p <= 0 ? null : <Fig key={i} x={540 + (x - 540) * p} y={760 - Math.sin(p * 3.14) * 220 + p * (480 - i * 12)} w={200} h={260} k={0.86} from="none" turn={p * (i % 2 ? 18 : -18) + i * 3}><Paper seed={i} /></Fig>; })}
			<Fig x={540} y={840} w={820} h={480} k={1.02} at={-1} from="none"><Laptop><g transform="translate(0 -70)"><Wobble size={96}>overlook</Wobble></g><rect x={-200} y={30} width={400} height={76} rx={10} fill="#fff" {...s} strokeWidth={5} /><T x={-180} y={82} size={48} anchor="start">{'overlook'.slice(0, Math.min(8, Math.max(0, steps(t, 6) - 1))) + (steps(t, 4) % 2 ? '|' : '')}</T></Laptop></Fig>
			<Put x={540} y={1250} at={-1} from="none"><Cutout of="person" size={330} edge={11} /></Put><Put x={540} y={1246} at={se - 0.1} from="top"><Cutout of="sunglasses" size={170} edge={4} /></Put>{[0.3, 1, 1.7].map((a) => <Sound key={a} name="swish" at={a} volume={0.4} />)}<Label x={540} y={1410} at={n - 0.1} size={56} turn={-2} colour={paper.yellow}>newspaper typist</Label>
		</>
	);
};

const Two: React.FC = () => {
	const {t, said} = useScene(), w = said('wobbly'), h = said('human'), o = said('One'), te = said('test');
	return (
		<>
			<Ransom x={540} y={260} size={180} width={900} at={h - 0.2} seed={6} pace={0.03}>HUMAN?</Ransom>
			<Put x={650} y={800} at={0.1} from="right"><svg width={720} height={640} viewBox="-360 -320 720 640" style={{overflow: 'visible'}}><rect x={-340} y={-300} width={680} height={600} rx={24} fill="#B5432E" {...s} strokeWidth={8} /><rect x={-304} y={-264} width={608} height={270} rx={12} fill={CREAM} {...s} />{t > w - 0.2 ? <><g transform="translate(-150 -130)"><Wobble size={74}>river</Wobble></g><g transform="translate(140 -130)"><Wobble size={74}>upon</Wobble></g></> : null}<rect x={-304} y={40} width={608} height={90} rx={12} fill="#fff" {...s} /><T x={-280} y={104} size={56} anchor="start">{'river upon'.slice(0, Math.max(0, Math.floor((t - w - 0.2) * 9))) + (steps(t, 4) % 2 ? '|' : '')}</T><rect x={-304} y={160} width={608} height={100} rx={18} fill={paper.yellow} {...s} /><T y={228} size={56} font="slab">I’M HUMAN</T></svg></Put>
			<Marker kind="circle" x={500} y={672} width={290} height={190} at={o} thick={16} colour={paper.blue} /><Label x={500} y={510} at={te - 0.2} size={58} turn={-3} colour={paper.blue} ink="#FFF8E7">the test</Label><Put x={880} y={1220} at={h - 0.1} from="bottom"><Cutout of="robot" size={220} /></Put><Marker kind="cross" x={880} y={1220} width={200} height={200} at={h + 0.2} thick={18} />
		</>
	);
};

const Other: React.FC = () => {
	const {t, said} = useScene(), n = said('newspaper'), r = said('read');
	return (
		<>
			<Ransom x={540} y={290} size={180} width={920} at={0.1} seed={8} pace={0.03}>THE OTHER ONE</Ransom>
			<Fig x={330} y={760} w={200} h={260} k={2.3} at={0.2} from="left" turn={-5}><Paper /></Fig><Fig x={720} y={750} w={600} h={360} k={1.02} at={n - 0.7} from="pop" sound="tear"><Scrap word="upon" mood={t > r ? 'sad' : 'happy'} look={-1} blink={blinking(t)} /></Fig>
			<Put x={700} y={1190} at={r - 0.8} from="bottom" turn={Math.sin(t * 8) * 4}><Cutout of="robot" size={330} edge={11} /></Put><Put x={510} y={1130} at={r - 0.6} from="left" turn={Math.sin(t * 4) * 10}><Cutout of="magnifying-glass-tilted-left" size={200} /></Put><Label x={270} y={1330} at={r - 0.05} size={64} turn={-3} colour={paper.yellow}>“up0m?”</Label><Word x={920} y={1040} at={r} size={170} colour={paper.red}>?</Word><Sound name="wrong" at={r} volume={0.45} />
		</>
	);
};

const Same: React.FC = () => {
	const {t, said} = useScene(), sa = said('same'), so = said('solved'), ok = t > so - 0.05;
	return (
		<>
			<Ransom x={540} y={290} size={200} width={900} at={so - 0.15} seed={2} pace={0.03}>SOLVED!</Ransom>
			<Fig x={540} y={890} w={620} h={380} k={1.2} at={0.05} from="bottom"><Scrap word="upon" clean={ok} mood={ok ? 'happy' : 'wow'} arms={ok ? 140 + Math.sin(t * 9) * 14 : 40} blink={blinking(t)} /></Fig>
			{['girl', 'man', 'old-woman', 'woman', 'boy', 'old-man'].map((of, i) => { const x = 170 + (i % 3) * 370, up = i < 3, at = Math.max(0.2, sa - 1) + i * 0.17; return <React.Fragment key={of}><Put x={x} y={up ? 500 : 1300} at={at} from={up ? 'top' : 'bottom'}><Cutout of={of} size={190} /></Put><Label x={x + 20} y={up ? 615 : 1185} at={at + 0.2} size={44} turn={i % 2 ? 3 : -3} colour={paper.yellow} sound="pop">upon</Label></React.Fragment>; })}
			{ok ? <Confetti at={so} n={20} /> : null}<Sound name="ding" at={so} />
		</>
	);
};

const Books: React.FC = () => {
	const {t, said} = useScene(), m = said('million'), b = said('books'), n = go(t, 0.3, b - 0.1, 0, 26, (u) => u), cols = [paper.red, paper.blue, paper.yellow, paper.green, paper.purple, paper.orange], bk = t > b - 0.9;
	return (
		<>
			<Page>{Array.from({length: Math.floor(n)}, (_, i) => { const c = i % 2, y = 1390 - Math.floor(i / 2) * 58, x = (c ? 830 : 520) + (rand(i) - 0.5) * 50, w = 250 + rand(i + 9) * 50; return <g key={i}><rect x={x - w / 2} y={y - 54} width={w} height={54} rx={8} fill={cols[(i * 5 + c) % 6]} {...s} strokeWidth={6} /><rect x={x - w / 2 + 14} y={y - 42} width={w - 14} height={30} fill="#F6E9C8" {...s} strokeWidth={3} /></g>; })}</Page>{[0.5, 1.2, 1.9, 2.6, 3.3].map((a) => <Sound key={a} name="place" at={a} volume={0.6} />)}
			{n > 3 ? <Fig x={675} y={1390 - Math.ceil(Math.floor(n) / 2) * 58 - 100} w={620} h={380} k={0.66} from="none"><Scrap word="upon" clean arms={130 + Math.sin(t * 9) * 16} mood="wow" blink={blinking(t)} /></Fig> : null}
			{!bk ? <Word x={600} y={280} at={m - 0.7} size={118} colour={paper.red}>440 million</Word> : <Word x={600} y={280} at={b - 0.9} size={108} colour={paper.navy}>17,600 books</Word>}
		</>
	);
};

const Bird: React.FC = () => {
	const {t, said} = useScene(), a = said('Ahn'), d = said('Duolingo'), op = go(t, d - 0.5, 0.5, 0, 1, inOut), mv = go(t, d - 1.1, 0.5, 0, 1, inOut);
	return (
		<>
			<Label x={540} y={300} at={a - 0.3} size={86} turn={-2}>Luis von Ahn</Label>
			<Fig x={540 - 240 * mv} y={830} w={620} h={380} k={1.3 - 0.4 * mv} at={0.1} from="left"><Scrap word="reCAPTCHA" mood="smug" look={1} clean blink={blinking(t)} /></Fig><Marker kind="arrow" x={560} y={650} width={230} height={110} at={d - 0.6} colour={paper.yellow} thick={20} />
			<Fig x={790} y={900} w={400} h={640} k={0.85 + op * 0.3} at={d - 0.55} from="right"><rect x={-170} y={-290} width={340} height={580} rx={44} fill={INK} {...s} strokeWidth={8} /><rect x={-148} y={-262} width={296} height={524} rx={26} fill="#CDEBC4" /><circle cy={-60} r={92} fill="#6DBB6A" {...s} /><path d="M-92,-60 H92 M0,-152 V32 M-74,-110 Q0,-70 74,-110 M-74,-10 Q0,-50 74,-10" fill="none" {...s} strokeWidth={4} opacity={0.5} /><Face y={-60} k={1.05} blink={blinking(t, 1)} /><rect x={-110} y={90} width={220} height={60} rx={16} fill="#fff" {...s} /><rect x={-110} y={168} width={220} height={60} rx={16} fill="#fff" {...s} /><path d="M-80,120 H60 M-80,198 H30" {...s} strokeWidth={9} /></Fig>
			{([['¡hola!', 620, 560], ['kumusta?', 830, 480], ['bonjour!', 330, 1130]] as [string, number, number][]).map(([w, x, y], i) => <Label key={w} x={x} y={y} at={d + 0.05 + i * 0.13} size={52} turn={i * 4 - 4} sound="pop">{w}</Label>)}<Ransom x={540} y={1350} size={150} width={800} at={d - 0.05} seed={5} pace={0.03}>DUOLINGO</Ransom>
		</>
	);
};

const End: React.FC = () => {
	const {t, said} = useScene(), you = said('you');
	return (
		<>
			<Ransom x={420} y={300} size={170} width={640} at={0.15} seed={9}>UNPAID JOB</Ransom>
			<Fig x={660} y={790} w={620} h={400} k={1.2} at={0.1} from="right"><Scrap word="thanks" arms={130 + Math.sin(t * 8) * 16} walk={t * 6} look={-1} blink={blinking(t)} /></Fig>
			<Label x={640} y={1235} at={you + 0.2} size={62} turn={-2} colour={paper.red} ink="#FFF8E7">guess below</Label><Proof at={you + 0.4}>Carnegie Mellon, Science 2008</Proof>
		</>
	);
};
void Stamp;
export default {Job, Two, Other, Same, Books, Bird, End};
export const Cover: React.FC = () => <Fig x={540} y={1180} w={620} h={400} k={1.6} from="none"><Scrap word="overlook" mood="wow" arms={140} /></Fig>;
