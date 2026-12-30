import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import {wipe} from '@remotion/transitions/wipe';
import {C, s} from './theme';
import {Sfx} from './components';
import {CL, INOUT} from './day54/kit';
import {Hook} from './day54/Hook';
import {Rule} from './day54/Rule';
import {Move1} from './day54/Move1';
import {Move2} from './day54/Move2';
import {End, Punch} from './day54/Outro';

/* Day 54, "The Conference Trip", stick-figure style (built from Day 38).
   Synced to public/voice/day54.wav. Scenes start at frames 0, 219, 430, 666, 870 and 1000.
   Every transition is 12 frames, so each sequence (except the last) runs 12 frames past the next scene's start. */
export const DAY54_DURATION = 41.5;
const TR = linearTiming({durationInFrames: 12, easing: INOUT});
export const CUTS54 = [7.3, 14.333, 22.2, 29.0, 33.333];
export const SCENES54 = {Hook: 231, Rule: 223, Move1: 248, Move2: 216, Punch: 142, End: 245};

const Progress: React.FC = () => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', top: 0, left: 0, height: 10, background: C.amber, opacity: 0.9, width: `${interpolate(f, [0, s(DAY54_DURATION)], [0, 100], CL)}%`}} />;
};

export const Day54: React.FC = () => (
  <AbsoluteFill style={{background: C.night}}>
    <Audio src={staticFile('voice/day54.wav')} volume={1} />
    <Audio src={staticFile('sfx/music_day54.wav')} volume={(f) => interpolate(f, [0, s(39.1), s(39.7), s(DAY54_DURATION)], [0.13, 0.13, 0.32, 0.32], CL)} />
    <TransitionSeries>
      <TransitionSeries.Sequence name="Hook" durationInFrames={SCENES54.Hook}>
        <Hook />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-bottom'})} timing={TR} />
      <TransitionSeries.Sequence name="Rule" durationInFrames={SCENES54.Rule}>
        <Rule />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({direction: 'from-left'})} timing={TR} />
      <TransitionSeries.Sequence name="Move 1" durationInFrames={SCENES54.Move1}>
        <Move1 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={TR} />
      <TransitionSeries.Sequence name="Move 2" durationInFrames={SCENES54.Move2}>
        <Move2 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={TR} />
      <TransitionSeries.Sequence name="Punch" durationInFrames={SCENES54.Punch}>
        <Punch />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={TR} />
      <TransitionSeries.Sequence name="End" durationInFrames={SCENES54.End}>
        <End />
      </TransitionSeries.Sequence>
    </TransitionSeries>
    {CUTS54.map((c) => (
      <Sfx key={c} at={c} name="whoosh" volume={0.2} />
    ))}
    <Progress />
  </AbsoluteFill>
);
