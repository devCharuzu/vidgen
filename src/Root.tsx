import React from 'react';
import {AbsoluteFill, Composition, Freeze} from 'remotion';
import {Cutout, fonts, INK, Label, Put, Ransom, Scissors, Thread} from './paper/pieces';
import {Place} from './paper/places';
import {frame, type Timeline} from './spec';
import {SceneTime} from './time';
import {makeVideo, Texture, type Pictures, type Props} from './Video';

/** The cover: the small words on a tag, the big ones cut out of magazines, and the video's own drawing if it has one. */
const Cover: React.FC<{timeline: Timeline; Art?: React.FC}> = ({timeline, Art}) => {
	const {cover} = timeline.script, lines = cover.big.split('\n');
	return (
		<AbsoluteFill><Scissors /><Place name="board" />
			<SceneTime scene={{...timeline.scenes[0], start: -9, end: 99}} t={9}>
				<Label x={540} y={300} turn={-3} size={76} sound={false}>{cover.small}</Label>
				{lines.map((l, i) => <Ransom key={i} x={540} y={500 + i * 210} size={210} width={950} turn={i % 2 ? 1.5 : -1.5} seed={i * 9 + 2} loud={i === lines.length - 1} still>{l}</Ransom>)}
				{Art ? <Art /> : <><Thread points={[[210, 960], [540, 1040], [870, 950]]} at={-9} /><Put x={540} y={1210} from="none"><Cutout of="magnifying-glass-tilted-left" size={420} edge={11} /></Put></>}
			</SceneTime><Texture />
		</AbsoluteFill>
	);
};
/** Many moments of a video on one page, to look at before (and after) rendering it. */
const Look: React.FC<Props & {at: number[]; Video: React.FC<Props>}> = ({timeline, edges, at, Video}) => <AbsoluteFill style={{background: '#17131F', display: 'grid', gridTemplateColumns: 'repeat(6, 324px)', gap: 16, padding: 16, alignContent: 'start'}}>{at.map((t) => <div key={t} style={{position: 'relative', width: 324, height: 576, overflow: 'hidden'}}><div style={{width: frame.width, height: frame.height, transform: 'scale(.3)', transformOrigin: '0 0', position: 'absolute'}}><Freeze frame={Math.round(t * frame.fps)}><Video timeline={timeline} edges={edges} /></Freeze></div><div style={{position: 'absolute', left: 6, top: 4, padding: '2px 10px', background: INK, color: '#fff', fontFamily: fonts.type, fontSize: 24}}>{t.toFixed(1)}</div></div>)}</AbsoluteFill>;

export const root = (pictures: Pictures, Art?: React.FC): React.FC => {
	const Video = makeVideo(pictures), empty = {timeline: {slug: '', length: 1, script: {} as Timeline['script'], scenes: []}} satisfies Props;
	return () => (
		<>
			<Composition id="Video" component={Video} width={frame.width} height={frame.height} fps={frame.fps} durationInFrames={1} defaultProps={empty as Props} calculateMetadata={({props}) => ({durationInFrames: Math.max(1, Math.round(props.timeline.length * frame.fps))})} />
			<Composition id="Cover" component={({timeline}: Props) => <Cover timeline={timeline} Art={Art} />} width={frame.width} height={frame.height} fps={frame.fps} durationInFrames={1} defaultProps={empty as Props} />
			<Composition id="Look" component={(p: Props & {at: number[]}) => <Look {...p} Video={Video} />} width={2056} height={576} fps={frame.fps} durationInFrames={1} defaultProps={{...(empty as Props), at: [0]}} calculateMetadata={({props}) => ({height: 16 + Math.ceil(props.at.length / 6) * 592, durationInFrames: Math.max(1, Math.round(props.timeline.length * frame.fps))})} />
		</>
	);
};
