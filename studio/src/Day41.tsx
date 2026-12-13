import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import {wipe} from '@remotion/transitions/wipe';
import {C, s} from './theme';
import {Sfx} from './components';
import {CL, INOUT} from './day41/kit';
import {Hook} from './day41/Hook';
import {Rule} from './day41/Rule';
import {Move1} from './day41/Move1';
import {Move2} from './day41/Move2';
import {Move3} from './day41/Move3';
import {End, Punch} from './day41/Outro';

/* Day 41: The Cancelled One on One. Stick-figure style (built from the Day 38 kit).
   Synced to public/voice/day41.wav. Scenes start at frames 0, 165, 396, 609, 862, 1137 and 1276.
   Every transition is 12 frames, so each sequence (except the last) runs 12 frames past the next scene's start. */
export const DAY41_DURATION = 51.0;
const TR = linearTiming({durationInFrames: 12, easing: INOUT});
export const CUTS41 = [5.5, 13.2, 20.3, 28.73, 37.9, 42.53];
export const SCENES41 = {Hook: 177, Rule: 243, Move1: 225, Move2: 265, Move3: 287, Punch: 151, End: 254};

const Progress: React.FC = () => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', top: 0, left: 0, height: 10, background: C.amber, opacity: 0.9, width: `${interpolate(f, [0, s(DAY41_DURATION)], [0, 100], CL)}%`}} />;
};

export const Day41: React.FC = () => (
  <AbsoluteFill style={{background: C.night}}>
    <Audio src={staticFile('voice/day41.wav')} volume={1} />
    <Audio src={staticFile('sfx/music_day41.wav')} volume={(f) => interpolate(f, [0, s(47.6), s(48.2), s(DAY41_DURATION)], [0.13, 0.13, 0.32, 0.32], CL)} />
    <TransitionSeries>
      <TransitionSeries.Sequence name="Hook" durationInFrames={SCENES41.Hook}>
        <Hook />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-bottom'})} timing={TR} />
      <TransitionSeries.Sequence name="Rule" durationInFrames={SCENES41.Rule}>
        <Rule />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({direction: 'from-left'})} timing={TR} />
      <TransitionSeries.Sequence name="Move 1" durationInFrames={SCENES41.Move1}>
        <Move1 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={TR} />
      <TransitionSeries.Sequence name="Move 2" durationInFrames={SCENES41.Move2}>
        <Move2 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={TR} />
      <TransitionSeries.Sequence name="Move 3" durationInFrames={SCENES41.Move3}>
        <Move3 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={TR} />
      <TransitionSeries.Sequence name="Punch" durationInFrames={SCENES41.Punch}>
        <Punch />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={TR} />
      <TransitionSeries.Sequence name="End" durationInFrames={SCENES41.End}>
        <End />
      </TransitionSeries.Sequence>
    </TransitionSeries>
    {CUTS41.map((c) => (
      <Sfx key={c} at={c} name="whoosh" volume={0.2} />
    ))}
    <Progress />
  </AbsoluteFill>
);
