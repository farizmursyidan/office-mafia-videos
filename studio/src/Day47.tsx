import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import {wipe} from '@remotion/transitions/wipe';
import {C, s} from './theme';
import {Sfx} from './components';
import {CL, INOUT} from './day47/kit';
import {Hook} from './day47/Hook';
import {Rule} from './day47/Rule';
import {Move1} from './day47/Move1';
import {Move2} from './day47/Move2';
import {End, Punch} from './day47/Outro';

/* Day 47, "The Bonus Letter", stick-figure style (built from Day 38).
   Synced to public/voice/day47.wav. Scenes start at frames 0, 153, 387, 636, 828 and 978.
   Every transition is 12 frames, so each sequence (except the last) runs 12 frames past the next scene's start. */
export const DAY47_DURATION = 39.6;
const TR = linearTiming({durationInFrames: 12, easing: INOUT});
export const CUTS47 = [5.1, 12.9, 21.2, 27.6, 32.6];
export const SCENES47 = {Hook: 165, Rule: 246, Move1: 261, Move2: 204, Punch: 162, End: 210};

const Progress: React.FC = () => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', top: 0, left: 0, height: 10, background: C.amber, opacity: 0.9, width: `${interpolate(f, [0, s(DAY47_DURATION)], [0, 100], CL)}%`}} />;
};

export const Day47: React.FC = () => (
  <AbsoluteFill style={{background: C.night}}>
    <Audio src={staticFile('voice/day47.wav')} volume={1} />
    <Audio src={staticFile('sfx/music_day47.wav')} volume={(f) => interpolate(f, [0, s(37.2), s(37.8), s(DAY47_DURATION)], [0.13, 0.13, 0.32, 0.32], CL)} />
    <TransitionSeries>
      <TransitionSeries.Sequence name="Hook" durationInFrames={SCENES47.Hook}>
        <Hook />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-bottom'})} timing={TR} />
      <TransitionSeries.Sequence name="Rule" durationInFrames={SCENES47.Rule}>
        <Rule />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({direction: 'from-left'})} timing={TR} />
      <TransitionSeries.Sequence name="Move 1" durationInFrames={SCENES47.Move1}>
        <Move1 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={TR} />
      <TransitionSeries.Sequence name="Move 2" durationInFrames={SCENES47.Move2}>
        <Move2 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={TR} />
      <TransitionSeries.Sequence name="Punch" durationInFrames={SCENES47.Punch}>
        <Punch />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={TR} />
      <TransitionSeries.Sequence name="End" durationInFrames={SCENES47.End}>
        <End />
      </TransitionSeries.Sequence>
    </TransitionSeries>
    {CUTS47.map((c) => (
      <Sfx key={c} at={c} name="whoosh" volume={0.2} />
    ))}
    <Progress />
  </AbsoluteFill>
);
