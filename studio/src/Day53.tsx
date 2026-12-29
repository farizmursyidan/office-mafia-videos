import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import {wipe} from '@remotion/transitions/wipe';
import {C, s} from './theme';
import {Sfx} from './components';
import {CL, INOUT} from './day53/kit';
import {Hook} from './day53/Hook';
import {Rule} from './day53/Rule';
import {Move1} from './day53/Move1';
import {Move2} from './day53/Move2';
import {End, Punch} from './day53/Outro';

/* Day 53, "The Leadership Program", stick-figure style (built from Day 38).
   Synced to public/voice/day53.wav. Scenes start at frames 0, 166, 328, 507, 765 and 924.
   Every transition is 12 frames, so each sequence (except the last) runs 12 frames past the next scene's start. */
export const DAY53_DURATION = 39.1;
const TR = linearTiming({durationInFrames: 12, easing: INOUT});
export const CUTS53 = [5.533, 10.933, 16.9, 25.5, 30.8];
export const SCENES53 = {Hook: 178, Rule: 174, Move1: 191, Move2: 270, Punch: 171, End: 249};

const Progress: React.FC = () => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', top: 0, left: 0, height: 10, background: C.amber, opacity: 0.9, width: `${interpolate(f, [0, s(DAY53_DURATION)], [0, 100], CL)}%`}} />;
};

export const Day53: React.FC = () => (
  <AbsoluteFill style={{background: C.night}}>
    <Audio src={staticFile('voice/day53.wav')} volume={1} />
    <Audio src={staticFile('sfx/music_day53.wav')} volume={(f) => interpolate(f, [0, s(36.1), s(36.7), s(DAY53_DURATION)], [0.13, 0.13, 0.32, 0.32], CL)} />
    <TransitionSeries>
      <TransitionSeries.Sequence name="Hook" durationInFrames={SCENES53.Hook}>
        <Hook />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-bottom'})} timing={TR} />
      <TransitionSeries.Sequence name="Rule" durationInFrames={SCENES53.Rule}>
        <Rule />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({direction: 'from-left'})} timing={TR} />
      <TransitionSeries.Sequence name="Move 1" durationInFrames={SCENES53.Move1}>
        <Move1 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={TR} />
      <TransitionSeries.Sequence name="Move 2" durationInFrames={SCENES53.Move2}>
        <Move2 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={TR} />
      <TransitionSeries.Sequence name="Punch" durationInFrames={SCENES53.Punch}>
        <Punch />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={TR} />
      <TransitionSeries.Sequence name="End" durationInFrames={SCENES53.End}>
        <End />
      </TransitionSeries.Sequence>
    </TransitionSeries>
    {CUTS53.map((c) => (
      <Sfx key={c} at={c} name="whoosh" volume={0.2} />
    ))}
    <Progress />
  </AbsoluteFill>
);
