import React from 'react';
import {CREAM, Cutout, fonts, INK, Label, Marker, paper, Put, Ransom, Word} from '../../src/paper/pieces';
import {go, inOut, rand, Sound, spring, steps, useScene} from '../../src/time';
import {blinking, Confetti, Face, Fig, Limbs, Proof, s, T, type Mood} from '../tech-facts/art';

/** The tiny block with a big job, 200 × 130. */
const Tiny: React.FC<{mood?: Mood; look?: number; blink?: boolean; arms?: number; ghost?: boolean}> = ({mood = 'happy', look, blink, arms, ghost}) => <g opacity={ghost ? 0.35 : 1}>{arms === undefined ? null : <Limbs w={190} top={0} bottom={62} left={arms} right={arms} long={56} />}<rect x={-100} y={-65} width={200} height={130} rx={18} fill={paper.yellow} {...s} strokeWidth={7} strokeDasharray={ghost ? '18 14' : undefined} /><T y={-28} size={35} font="slab">left-pad</T><Face mood={mood} look={look} blink={blink} y={20} k={0.68} /></g>;
const BLOCKS = [[0, 0, 300, 'project'], [-95, -120, 190, 'tests'], [95, -120, 190, 'tool'], [0, -240, 330, 'build'], [-85, -360, 170, 'tool '], [90, -360, 170, 'tests '], [0, -480, 230, 'build '], [0, -600, 170, 'app']] as const;
/** The tower on top of the tiny block. `fall` from 0 to 1. */
const Tower: React.FC<{fall?: number; lean?: number}> = ({fall = 0, lean = 0}) => <g transform={`rotate(${lean} 0 60)`}>{BLOCKS.map(([x, y, w, n], i) => <g key={n} transform={`translate(${x + fall * ((i % 4) * 190 - 330 - x)} ${y + fall * fall * (190 - Math.floor(i / 4) * 105 - y)}) rotate(${fall * (rand(i + 4) - 0.5) * 60})`}><rect x={-w / 2} y={-58} width={w} height={116} rx={12} fill={['#E98A6B', '#8DB7E8', '#8FCB97', '#B79AD9', '#F0A9B8', '#7FB7A6', '#E9BE76', '#C9CEDA'][i]} {...s} strokeWidth={6} /><T y={17} size={48} font="slab">{n}</T></g>)}</g>;

const TowerScene: React.FC = () => {
	const {t, said} = useScene(), eleven = said('eleven'), stop = said('stopped'), pull = go(t, eleven - 0.1, 0.35, 0, 1, inOut), fall = go(t, stop - 0.15, 0.9, 0, 1, (u) => u), lean = t > eleven && fall === 0 ? Math.sin((t - eleven) * 7) * 5 * go(t, eleven, 1) : 0;
	return (
		<>
			{t < stop - 0.2 ? <Ransom x={540} y={270} size={190} width={900} at={-1} seed={4}>11 LINES</Ransom> : <Ransom x={540} y={270} size={210} width={900} at={stop - 0.15} loud seed={7} pace={0.03}>CRASH!</Ransom>}
			<Fig x={540} y={840} w={1000} h={1100} k={1} from="none"><g transform="translate(0 270)"><Tower fall={fall} lean={lean} /></g></Fig>
			<Fig x={540 + pull * 330} y={1236 + pull * 20} w={260} h={190} k={1} from="none"><Tiny mood={pull > 0.4 ? 'wow' : 'happy'} look={pull > 0 ? -1 : 0} blink={blinking(t)} /></Fig>
			<Sound name="whoosh" at={eleven} volume={0.7} /><Sound name="thud" at={stop + 0.35} /><Sound name="thud" at={stop + 0.6} volume={0.8} /><Sound name="thud" at={stop + 0.8} volume={0.6} />
		</>
	);
};

const What: React.FC = () => {
	const {t, said} = useScene(), name = said('left-pad'), right = said('right'), n = Math.floor(go(t, right - 0.35, 1.1, 0, 6, (u) => u));
	return (
		<>
			<Ransom x={540} y={260} size={190} width={900} at={name - 0.1} seed={6} pace={0.03}>LEFT-PAD</Ransom>
			<Put x={640} y={650} at={0.2} from="right"><div style={{width: 660, height: 420, background: '#1D2036', borderRadius: 26, border: `7px solid ${INK}`, boxSizing: 'border-box', padding: '46px 40px', fontFamily: fonts.type, color: CREAM}}><div style={{fontSize: 42, color: '#8C93A8'}}>before</div><div style={{fontSize: 84, lineHeight: 1.1, color: '#9BF0D0'}}>|hi</div><div style={{fontSize: 42, color: '#8C93A8', marginTop: 24}}>after</div><div style={{fontSize: 84, lineHeight: 1.1, color: '#9BF0D0', whiteSpace: 'pre', display: 'flex'}}>|{Array.from({length: n}, (_, i) => <span key={i} style={{display: 'inline-block', width: 58, height: 70, margin: '6px 4px', background: paper.yellow, opacity: 0.85, borderRadius: 8}} />)}<span>{t > right - 0.35 ? 'hi' : ''}</span></div></div></Put>
			{Array.from({length: 6}, (_, i) => <Sound key={i} name="pin" at={right - 0.35 + i * 0.18} volume={0.45} />)}
			<Fig x={640} y={1130} w={360} h={280} k={1.25} at={name} from="bottom"><Tiny mood={t > right ? 'smug' : 'happy'} arms={t > right ? 100 : 30} look={t > right ? 1 : 0} blink={blinking(t)} /></Fig><Label x={640} y={1370} at={right + 0.7} size={54} turn={-2}>that’s it. that’s the job.</Label>
		</>
	);
};

const Hidden: React.FC = () => {
	const {t, said} = useScene(), thou = said('thousands'), ins = said('inside'), oth = said('other', 2), open = [ins - 0.2, oth - 0.6, oth], sizes = [900, 660, 440], cols = ['#E98A6B', '#8DB7E8', '#8FCB97'];
	return (
		<>
			<Ransom x={540} y={260} size={190} width={920} at={thou - 0.1} seed={2} pace={0.03}>THOUSANDS</Ransom>
			{sizes.map((w, i) => { const lid = i === 0 ? 1 : go(t, open[i - 1], 0.3), o = go(t, open[i], 0.35, 0, 1, inOut); return lid <= 0 ? null : <div key={w} style={{position: 'absolute', left: 540, top: 870, transform: `translate(-50%,-50%) scale(${i ? 0.6 + 0.4 * lid : 1})`, filter: 'drop-shadow(0 9px 7px rgba(70,38,12,.42))'}}><svg width={w} height={w} viewBox={`${-w / 2} ${-w / 2} ${w} ${w}`} style={{overflow: 'visible'}}><rect x={-w / 2} y={-w / 2} width={w} height={w} rx={40} fill={cols[i]} stroke={CREAM} strokeWidth={14} /><rect x={-w / 2 + 40} y={-w / 2 + 80} width={w - 80} height={w - 120} rx={26} fill={o > 0 ? '#29335C' : cols[i]} opacity={o > 0 ? 0.85 : 0} />{o < 1 ? <g opacity={1 - o}><T y={20} size={w * 0.13} font="slab">{['your app', 'a tool', 'a tool'][i]}</T></g> : null}<T y={-w / 2 + 62} size={44} opacity={o}>{['your app', 'a tool', 'another tool'][i]}</T></svg></div>; })}
			<Fig x={540} y={890} w={260} h={190} k={1.15} at={oth + 0.1} from="pop" sound="pop"><Tiny mood="smug" blink={blinking(t)} /></Fig>{open.map((o) => <Sound key={o} name="slide" at={o} volume={0.6} />)}<Sound name="ding" at={oth + 0.2} volume={0.6} />
		</>
	);
};

const Fight: React.FC = () => {
	const {t, said} = useScene(), pulled = said('pulled'), fight = said('fight'), p = go(t, pulled, 0.4, 0, 1, inOut), shake = t > fight ? Math.sin(t * 34) * 7 : 0;
	return (
		<>
			<Ransom x={540} y={260} size={190} width={900} at={fight - 0.1} loud seed={5} pace={0.03}>THE FIGHT</Ransom>
			<Put x={640 + shake} y={640} at={fight - 0.45} from="top"><div style={{width: 420, background: CREAM, border: `8px solid ${INK}`, borderRadius: 24, boxSizing: 'border-box', padding: '40px 10px 26px', textAlign: 'center', fontFamily: fonts.type, fontSize: 48, color: INK}}>package name<div style={{fontFamily: fonts.slab, fontSize: 110, lineHeight: 1.1}}>???</div></div></Put>
			{t > fight - 0.3 ? <><Put x={400 + shake} y={690} at={fight - 0.3} from="left"><Cutout of="backhand index pointing right" size={180} /></Put><Put x={880 + shake} y={690} at={fight - 0.2} from="right"><Cutout of="backhand index pointing left" size={180} /></Put><Put x={640} y={470} at={fight} from="pop" sound="thud"><Cutout of="collision" size={190} /></Put></> : null}
			<Fig x={560 + p * 240} y={1140} w={360} h={280} k={1.1} at={0.2} from="bottom"><Tiny mood={p > 0.5 ? 'sad' : 'happy'} arms={p > 0.5 ? 15 : 40} /></Fig>{p > 0 ? <Fig x={450} y={1130} w={260} h={190} k={1.05} at={pulled} from="none"><Tiny ghost mood="sleep" /></Fig> : null}
			<Label x={650} y={1370} at={pulled + 0.3} size={58} turn={-2} colour={paper.red} ink="#FFF8E7">unpublished</Label>
		</>
	);
};

const Red: React.FC = () => {
	const {t, said} = useScene(), fail = said('failing'), hours = said('hours'), k = Math.max(0, Math.floor((t - fail + 0.8) * 9)), m = Math.round(go(t, said('two') - 0.2, 1.1, 0, 150, inOut));
	return (
		<>
			{Array.from({length: Math.min(18, k)}, (_, i) => { const x = 210 + (i % 3) * 330 + (rand(i) - 0.5) * 50, y = 480 + Math.floor(i / 3) * 158, p = spring(t, fail - 0.8 + i / 9, 16, 0.6); return <div key={i} style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${p}) rotate(${(rand(i + 7) - 0.5) * 9}deg)`, width: 320, height: 138, background: '#F7C6BC', border: `7px solid ${paper.red}`, borderRadius: 18, boxSizing: 'border-box', fontFamily: fonts.type, fontSize: 40, color: INK, textAlign: 'center', lineHeight: 1.1, paddingTop: 22, willChange: 'transform'}}><span style={{color: paper.red, fontFamily: fonts.slab}}>✗ failed</span><br />left-pad?</div>; })}
			<Ransom x={540} y={265} size={190} width={900} at={fail - 0.6} loud seed={9} pace={0.03}>FAILED</Ransom>{[0, 1, 2, 3].map((i) => <Sound key={i} name="wrong" at={fail - 0.6 + i * 0.45} volume={0.35} />)}
			<Word x={540} y={900} at={said('two') - 0.25} size={250} colour={paper.yellow}>{Math.floor(m / 60)}:{String(m % 60).padStart(2, '0')}</Word><Label x={540} y={1090} at={hours} size={70} turn={-2}>hours</Label><Sound name="tick" at={hours - 0.8} />
		</>
	);
};

const Back: React.FC = () => {
	const {t, said} = useScene(), back = said('back'), before = said('before'), p = go(t, back - 0.25, 0.4, 0, 1, inOut), fix = t > back + 0.15;
	return (
		<>
			<Ransom x={540} y={265} size={190} width={900} at={back + 0.1} seed={8} pace={0.03}>IT’S BACK</Ransom>
			<Fig x={540} y={850} w={1000} h={1100} k={0.95} at={0.15} from="top"><g transform={`translate(0 270) ${fix ? '' : `rotate(${9 + Math.sin(t * 9) * 2.5} 0 60)`}`}><Tower /></g></Fig>
			<Fig x={-150 + p * 690} y={1226} w={260} h={190} k={0.98} from="none"><Tiny mood={fix ? 'smug' : 'happy'} blink={blinking(t)} /></Fig><Sound name="slide" at={back - 0.2} /><Sound name="thud" at={back + 0.12} /><Sound name="sparkle" at={back + 0.2} volume={0.6} />{fix ? <Confetti at={back + 0.2} /> : null}
			<Label x={540} y={1370} at={before - 0.05} size={76} turn={-2} colour={paper.red} ink="#FFF8E7">a first for them</Label>
		</>
	);
};

const End: React.FC = () => {
	const {t, said} = useScene(), your = said('your');
	return (
		<>
			<Ransom x={540} y={250} size={170} width={900} at={0.3} seed={11} pace={0.03}>YOUR TOWER?</Ransom>
			<Fig x={650} y={700} w={760} h={1000} k={0.72} at={0.15} from="right" turn={Math.sin(t * 2.4) * 2.2}><g transform="translate(0 260)"><Tower /><g transform="translate(0 122) scale(.98)"><Tiny mood={steps(t, 1) % 2 ? 'sad' : 'smug'} /></g></g></Fig>
			{t > your ? <Marker kind="circle" x={650} y={978} width={220} height={150} at={your} thick={15} /> : null}<Label x={640} y={1230} at={your + 0.2} size={64} turn={-2} colour={paper.red} ink="#FFF8E7">name it below</Label><Proof at={your + 0.4}>npm blog, The Register</Proof>
		</>
	);
};

export default {Tower: TowerScene, What, Hidden, Fight, Red, Back, End};
export const Cover: React.FC = () => <><Fig x={540} y={1110} w={900} h={760} k={0.82} from="none"><g transform="translate(0 260) rotate(7 0 60)">{BLOCKS.slice(0, 6).map(([x, y, w, n], i) => <g key={n} transform={`translate(${x} ${y})`}><rect x={-w / 2} y={-58} width={w} height={116} rx={12} fill={['#E98A6B', '#8DB7E8', '#8FCB97', '#B79AD9', '#F0A9B8', '#7FB7A6'][i]} {...s} strokeWidth={6} /><T y={17} size={48} font="slab">{n}</T></g>)}</g></Fig><Fig x={650} y={1470} w={260} h={190} k={1.25} from="none"><Tiny mood="wow" look={-1} /></Fig></>;
