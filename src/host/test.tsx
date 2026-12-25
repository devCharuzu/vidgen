// Shows every pose, and every move between them: npx remotion studio src/host/test.tsx
import React from 'react';
import {AbsoluteFill, Composition, registerRoot, staticFile, useCurrentFrame} from 'remotion';
import {Host} from './Host';
import {poses, type Cue, type PoseName} from './poses';

const names = Object.keys(poses) as PoseName[], every = 1.25, cues: Cue[] = names.map((pose, i) => ({at: i * every, pose}));
const paper = <AbsoluteFill style={{backgroundImage: `url(${staticFile('paper/paper.png')})`, mixBlendMode: 'multiply'}} />;
const All: React.FC = () => <AbsoluteFill style={{background: '#EADBBB'}}><svg width={2240} height={1240}>{names.map((pose, i) => <g key={pose} transform={`translate(${160 + (i % 7) * 320} ${590 + Math.floor(i / 7) * 610}) scale(.56)`} style={{filter: 'drop-shadow(0 8px 6px rgba(70,38,12,.4))'}}><Host t={9} cues={[{at: 0, pose}]} /><text y={62} textAnchor="middle" fontSize={44} fontFamily="Arial" fill="#2B2A33">{pose}</text></g>)}</svg>{paper}</AbsoluteFill>;
const Moves: React.FC = () => { const t = useCurrentFrame() / 30; return <AbsoluteFill style={{background: '#EADBBB'}}><svg width={720} height={1100}><g transform="translate(360 1040)" style={{filter: 'drop-shadow(0 8px 6px rgba(70,38,12,.4))'}}><Host t={t} cues={cues} /></g></svg><div style={{position: 'absolute', top: 20, left: 30, font: '40px Arial', color: '#2B2A33'}}>{names[Math.min(names.length - 1, Math.floor(t / every))]}</div>{paper}</AbsoluteFill>; };
registerRoot(() => <><Composition id="All" component={All} width={2240} height={1240} fps={30} durationInFrames={1} /><Composition id="Moves" component={Moves} width={720} height={1100} fps={30} durationInFrames={Math.round((names.length + 0.6) * every * 30)} /></>);
