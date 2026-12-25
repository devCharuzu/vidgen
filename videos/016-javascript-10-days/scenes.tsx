import React from 'react';
import {CREAM, Cutout, fonts, INK, Label, Marker, paper, Put, Ransom, Stamp, Word} from '../../src/paper/pieces';
import {go, inOut, rand, Sound, steps, useScene} from '../../src/time';
import {blinking, Face, Fig, Limbs, OldComputer, Proof, s, T, type Mood} from '../tech-facts/art';

type PotLook = {mood?: Mood; look?: number; blink?: boolean; t: number; boil?: number; name?: string; hat?: boolean};
/** The pot where the language is cooked, about 520 × 520 with its hat. */
const Pot: React.FC<PotLook> = ({mood = 'happy', look, blink, t, boil = 1, name, hat = true}) => <g transform={`rotate(${Math.sin(t * 13) * 1.3 * boil})`}>{Array.from({length: 7}, (_, i) => { const u = (t * 0.8 + i / 7) % 1; return boil > 0 ? <T key={i} x={-120 + ((i * 97) % 250)} y={-90 - u * 170} size={56} font="slab" fill={[paper.red, paper.blue, '#2E7D4F'][i % 3]} opacity={Math.min(1, u * 5, (1 - u) * 3)}>{['{', '}', '( )', ';', '=', '" "', '[ ]'][i]}</T> : null; })}{[-1, 1].map((n) => <path key={n} d={`M${n * 190},-20 h${n * 54} v60 h${-n * 54}`} fill="none" {...s} strokeWidth={22} />)}<path d="M-200,-80 H200 L184,150 Q180,190 140,190 H-140 Q-180,190 -184,150 Z" fill={paper.mustard} {...s} strokeWidth={8} /><ellipse cy={-80} rx={206} ry={34} fill={paper.yellow} {...s} strokeWidth={8} /><ellipse cy={-78} rx={172} ry={21} fill="#C9742E" />{[-90, 0, 90].map((x, i) => <circle key={x} cx={x} cy={-80 - Math.abs(Math.sin(t * 6 + i)) * 12 * boil} r={15} fill="#E9A15E" {...s} strokeWidth={3} />)}<Face mood={mood} look={look} blink={blink} y={name ? 20 : 50} k={1.35} />{name ? <g transform="translate(0 138)"><rect x={-150} y={-40} width={300} height={72} rx={12} fill={CREAM} {...s} /><T y={14} size={name.length > 8 ? 44 : 50} font="slab">{name}</T></g> : null}{hat ? <g transform="translate(150 -128) rotate(16)"><path d="M-54,30 V-10 Q-100,-24 -74,-66 Q-50,-96 -22,-74 Q0,-112 34,-78 Q72,-92 78,-54 Q88,-18 54,-10 V30 Z" fill={CREAM} {...s} strokeWidth={6} /><path d="M-54,10 H54" {...s} /></g> : null}</g>;
const Fire: React.FC<{x: number; y: number; t: number; k?: number}> = ({x, y, t, k = 1}) => <>{[-130, 0, 130].map((dx, i) => <div key={dx} style={{position: 'absolute', left: x + dx * k, top: y, transform: `translate(-50%,-80%) scaleY(${1 + Math.sin(t * 13 + i * 2) * 0.13})`}}><Cutout of="fire" size={150 * k} edge={4} /></div>)}</>;

const PotScene: React.FC = () => {
	const {t, said} = useScene(), ten = said('ten'), web = said('websites'), d = Math.max(1, Math.min(10, Math.ceil(go(t, 0.1, Math.max(0.6, ten - 0.1), 0, 10, (u) => u))));
	return (
		<>
			<Word x={540} y={300} at={-1} size={205} colour={paper.yellow}>{t < ten - 0.02 ? `DAY ${d}` : '10 DAYS'}</Word>{t < ten ? <Sound name="tick" at={0.1} /> : null}<Sound name="ding" at={ten} volume={0.7} />
			<Fire x={540} y={1290} t={t} k={1.25} /><Fig x={540} y={890} w={560} h={620} k={1.4} at={-1} from="none"><Pot t={t} mood={t > ten ? 'smug' : 'angry'} name="JavaScript" blink={blinking(t)} /></Fig>
			{Array.from({length: 6}, (_, i) => <Put key={i} x={[130, 950, 120, 960, 190, 890][i]} y={[620, 640, 900, 900, 1180, 1180][i]} at={web - 0.2 + i * 0.09} from="pop" sound={i % 2 ? false : 'pop'} turn={(rand(i) - 0.5) * 16}><Cutout of="globe-with-meridians" size={150} /></Put>)}
		</>
	);
};

const Rush: React.FC = () => {
	const {t, said} = useScene(), fast = said('Fast'), cook = said('cooks'), days = said('days'), p = go(t, cook - 0.1, Math.max(0.8, days - cook + 0.2), 0, 10, (u) => u);
	return (
		<>
			{t < cook - 0.35 ? <><Ransom x={540} y={255} size={180} width={900} at={0.2} seed={4} pace={0.03}>MAY 1995</Ransom><Fig x={640} y={720} w={500} h={480} k={1.25} at={0.3} from="right"><OldComputer glow="#DCEBE4"><T y={-118} size={34}>a browser</T><Face y={-50} mood={t > fast ? 'wow' : 'sad'} k={0.9} /><T y={48} size={32} opacity={0.7}>needs: a language</T></OldComputer></Fig><Word x={650} y={1170} at={fast - 0.05} size={210} turn={-6} >FAST!</Word></> : <>
				<Ransom x={540} y={255} size={180} width={900} at={cook - 0.2} seed={7} pace={0.03}>COOKING…</Ransom><Fire x={640} y={1090} t={t} k={0.9} /><Fig x={640} y={790} w={560} h={620} k={0.95} at={cook - 0.3} from="bottom"><Pot t={t} mood="angry" blink={blinking(t)} /></Fig>
				{Array.from({length: 10}, (_, i) => <div key={i} style={{position: 'absolute', left: 402 + (i % 5) * 119, top: 1195 + Math.floor(i / 5) * 122, transform: `translate(-50%,-50%) scale(${p > i ? 1 : 0.92})`, width: 108, height: 108, background: p > i ? paper.red : CREAM, border: `6px solid ${INK}`, borderRadius: 14, boxSizing: 'border-box', fontFamily: fonts.slab, fontSize: 54, lineHeight: '104px', textAlign: 'center', color: p > i ? '#FFF8E7' : INK}}>{i + 1}</div>)}<Sound name="tick" at={cook} /><Sound name="ding" at={days + 0.1} volume={0.6} /></>}
		</>
	);
};

const Names: React.FC = () => {
	const {t, said} = useScene(), js = said('JavaScript'), mo = said('Mocha'), li = said('LiveScript'), name = t < mo - 0.1 ? 'JavaScript' : t < li - 0.1 ? 'Mocha' : 'LiveScript', since = t - (t < mo - 0.1 ? -9 : t < li - 0.1 ? mo - 0.1 : li - 0.1), sq = 1 + Math.max(0, 0.16 - since * 0.8);
	return (
		<>
			<Ransom x={540} y={290} size={200} width={920} at={t < mo - 0.1 ? 0.3 : t < li - 0.1 ? mo - 0.1 : li - 0.1} seed={name.length} pace={0.025}>{t < mo - 0.1 ? 'NAME?' : name.toUpperCase()}</Ransom>
			<div style={{position: 'absolute', inset: 0, transform: `scale(${sq}, ${2 - sq})`, transformOrigin: '540px 1200px'}}><Fig x={540} y={880} w={560} h={620} k={1.5} at={0.15} from="top"><Pot t={t} name={name} boil={0.6} mood={t < mo ? 'smug' : 'happy'} look={Math.sin(t * 2)} blink={blinking(t)} /></Fig></div>
			{t > js + 0.1 && t < mo - 0.1 ? <Marker kind="cross" x={540} y={1090} width={430} height={110} at={js + 0.15} thick={22} /> : null}<Sound name="wrong" at={js + 0.15} volume={0.4} /><Sound name="stamp" at={mo} volume={0.7} /><Sound name="stamp" at={li} volume={0.7} />
			{t > mo && t < li ? <Put x={870} y={1220} at={mo + 0.1} from="pop" sound="pop"><Cutout of="hot-beverage" size={230} /></Put> : null}
		</>
	);
};

const Java: React.FC = () => {
	const {t, said} = useScene(), ja = said('Java'), dif = said('different'), step = go(t, dif - 0.15, 0.35, 0, 1, inOut);
	return (
		<>
			{t < dif - 0.2 ? <Ransom x={540} y={260} size={170} width={900} at={0.35} seed={6} pace={0.03}>DEC. 1995</Ransom> : <Ransom x={540} y={260} size={190} width={900} at={dif - 0.1} loud seed={3} pace={0.03}>NOT THE SAME</Ransom>}
			<Fig x={835 + step * 20} y={690} w={400} h={460} k={0.78} at={ja - 0.25} from="right"><Limbs w={210} top={30} bottom={170} left={40} right={40} long={70} /><path d="M-110,-110 H110 V130 Q110,176 60,176 H-60 Q-110,176 -110,130 Z" fill="#8DB7E8" {...s} strokeWidth={7} /><path d="M110,-60 C180,-60 180,80 108,80" fill="none" {...s} strokeWidth={20} /><Face y={0} mood={t > dif ? 'smug' : 'happy'} look={t > dif ? 1 : 0} k={1.1} /><T y={118} size={62} font="slab">Java</T>{[-46, 0, 46].map((x, i) => <path key={x} d={`M${x},-130 q16,-20 0,-40`} fill="none" {...s} strokeWidth={9} opacity={0.5 + Math.sin(t * 5 + i) * 0.4} />)}</Fig>
			<Fig x={470 - step * 30} y={700} w={560} h={620} k={0.72} at={0.2} from="left"><Pot t={t} boil={0.5} name={t > ja - 0.2 ? 'JavaScript' : 'LiveScript'} mood={t > dif ? 'smug' : 'happy'} look={t > dif ? -1 : 1} /></Fig>
			<Sound name="stamp" at={ja - 0.2} volume={0.6} /><Label x={650} y={1080} at={dif + 0.05} size={47} turn={-2} colour={paper.yellow}>two different languages</Label>{t > dif + 0.4 ? <Label x={650} y={1240} at={dif + 0.4} size={50} turn={2}>like car and carpet</Label> : null}
		</>
	);
};

const Fair: React.FC = () => {
	const {t, said} = useScene(), pro = said('prototype'), since = said('since'), add = said('adding'), n = 9, tops = ['cheese-wedge', 'tomato', 'broccoli', 'shrimp', 'hot-pepper', 'egg', 'mushroom', 'pineapple', 'cherries'], year = Math.round(go(t, add - 0.1, Math.max(0.8, since - add + 0.5), 1995, 2026, inOut));
	return (
		<>
			<Word x={540} y={280} at={add - 0.2} size={270} colour={paper.red}>{year}</Word>
			<Fig x={540} y={1080} w={560} h={620} k={1.25} at={0.15} from="bottom"><Pot t={t} name="JavaScript" boil={0.4} hat={false} mood={t > add ? 'wow' : 'smug'} blink={blinking(t)} /></Fig><Stamp x={540} y={690} at={pro} size={96} turn={-7}>PROTOTYPE</Stamp>
			{tops.map((o, i) => { const at = add + i * 0.15, r = Math.floor(i / 3); return <Put key={o} x={400 + (i % 3) * 140 + (r % 2) * 24} y={900 - r * 130} at={at} from="top" sound={i % 2 ? false : 'place'} turn={(rand(i) - 0.5) * 30}><Cutout of={o} size={180} /></Put>; })}<Sound name="tick" at={add} />
		</>
	);
};

const End: React.FC = () => {
	const {t, said} = useScene(), you = said('you'), n = 1 + (steps(t, 3) % 10);
	return (
		<>
			<Ransom x={540} y={260} size={180} width={900} at={0.3} seed={12} pace={0.03}>YOUR 10 DAYS?</Ransom>
			<Fire x={640} y={1030} t={t} k={0.95} /><Fig x={640} y={720} w={560} h={620} k={1.02} at={0.15} from="right"><Pot t={t} name={`day ${n}`} mood="happy" blink={blinking(t)} /></Fig>
			<Label x={640} y={1235} at={you + 0.2} size={62} turn={-2} colour={paper.red} ink="#FFF8E7">tell me below</Label><Proof at={you + 0.4}>Speaking JavaScript, O’Reilly</Proof>
		</>
	);
};

export default {Pot: PotScene, Rush, Names, Java, Fair, End};
export const Cover: React.FC = () => <><Fire x={540} y={1490} t={0.4} k={1.15} /><Fig x={540} y={1180} w={560} h={620} k={1.2} from="none"><Pot t={0.35} name="JavaScript" mood="smug" /></Fig></>;
