import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import {wipe} from '@remotion/transitions/wipe';
import {C, s} from './theme';
import {Sfx} from './components';
import {CL, INOUT} from './day52/kit';
import {Hook} from './day52/Hook';
import {Rule} from './day52/Rule';
import {Move1} from './day52/Move1';
import {Move2} from './day52/Move2';
import {End, Punch} from './day52/Outro';

/* Day 52, "The January Raise", stick-figure style (built from Day 38).
   Synced to public/voice/day52.wav. Scenes start at frames 0, 172, 381, 576, 830 and 977.
   Every transition is 12 frames, so each sequence (except the last) runs 12 frames past the next scene's start. */
export const DAY52_DURATION = 40.6;
const TR = linearTiming({durationInFrames: 12, easing: INOUT});
export const CUTS52 = [5.733, 12.7, 19.2, 27.667, 32.567];
export const SCENES52 = {Hook: 184, Rule: 221, Move1: 207, Move2: 266, Punch: 159, End: 241};

const Progress: React.FC = () => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', top: 0, left: 0, height: 10, background: C.amber, opacity: 0.9, width: `${interpolate(f, [0, s(DAY52_DURATION)], [0, 100], CL)}%`}} />;
};

export const Day52: React.FC = () => (
  <AbsoluteFill style={{background: C.night}}>
    <Audio src={staticFile('voice/day52.wav')} volume={1} />
    <Audio src={staticFile('sfx/music_day52.wav')} volume={(f) => interpolate(f, [0, s(37.6), s(38.2), s(DAY52_DURATION)], [0.13, 0.13, 0.32, 0.32], CL)} />
    <TransitionSeries>
      <TransitionSeries.Sequence name="Hook" durationInFrames={SCENES52.Hook}>
        <Hook />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-bottom'})} timing={TR} />
      <TransitionSeries.Sequence name="Rule" durationInFrames={SCENES52.Rule}>
        <Rule />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({direction: 'from-left'})} timing={TR} />
      <TransitionSeries.Sequence name="Move 1" durationInFrames={SCENES52.Move1}>
        <Move1 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={TR} />
      <TransitionSeries.Sequence name="Move 2" durationInFrames={SCENES52.Move2}>
        <Move2 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={TR} />
      <TransitionSeries.Sequence name="Punch" durationInFrames={SCENES52.Punch}>
        <Punch />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={TR} />
      <TransitionSeries.Sequence name="End" durationInFrames={SCENES52.End}>
        <End />
      </TransitionSeries.Sequence>
    </TransitionSeries>
    {CUTS52.map((c) => (
      <Sfx key={c} at={c} name="whoosh" volume={0.2} />
    ))}
    <Progress />
  </AbsoluteFill>
);
