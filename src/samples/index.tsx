// The five style samples, for choosing the look of the channel: npx remotion studio src/samples/index.tsx
import React from 'react';
import {Audio, Composition, registerRoot, staticFile} from 'remotion';
import {Clay} from './Clay';
import {Comic} from './Comic';
import {Flat} from './Flat';
import {Paper} from './Paper';
import {Pixel} from './Pixel';
import {FPS, H, LENGTH, W} from './scene';

const styles: [string, string, React.FC][] = [['Flat', 'Flat cartoon', Flat], ['Comic', 'Comic book', Comic], ['Paper', 'Paper cut-out', Paper], ['Pixel', 'Pixel game', Pixel], ['Clay', '3D clay', Clay]];
const sample = (id: string, name: string, number: number, Style: React.FC): React.FC => () => (
	<>
		<Style />
		<div style={{position: 'absolute', top: 34, left: 0, right: 0, textAlign: 'center'}}><span style={{display: 'inline-block', padding: '8px 26px 10px', borderRadius: 40, background: 'rgba(15,10,30,.82)', color: '#fff', fontFamily: 'Fredoka, sans-serif', fontWeight: 600, fontSize: 34}}>{number} · {name}</span></div>
		<Audio src={staticFile(`made/samples/${id}.wav`)} />
	</>
);
registerRoot(() => <>{styles.map(([id, name, Style], i) => <Composition key={id} id={id} component={sample(id, name, i + 1, Style)} width={W} height={H} fps={FPS} durationInFrames={LENGTH} />)}</>);
