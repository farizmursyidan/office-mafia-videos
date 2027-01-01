import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import {wipe} from '@remotion/transitions/wipe';
import {C, s} from './theme';
import {Sfx} from './components';
import {CL, INOUT} from './day56/kit';
import {Hook} from './day56/Hook';
import {Rule} from './day56/Rule';
import {Move1} from './day56/Move1';
import {Move2} from './day56/Move2';
import {End, Punch} from './day56/Outro';

/* Day 56, "The Planning Chat", stick-figure style (built from Day 38, two-move layout).
   Synced to public/voice/day56.wav. Scenes start at frames 0, 162, 399, 585, 786 and 932.
   Every transition is 12 frames, so each sequence (except the last) runs 12 frames past the next scene's start. */
export const DAY56_DURATION = 39.2;
const TR = linearTiming({durationInFrames: 12, easing: INOUT});
export const CUTS56 = [5.4, 13.3, 19.5, 26.2, 31.067];
export const SCENES56 = {Hook: 174, Rule: 249, Move1: 198, Move2: 213, Punch: 158, End: 244};

const Progress: React.FC = () => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', top: 0, left: 0, height: 10, background: C.amber, opacity: 0.9, width: `${interpolate(f, [0, s(DAY56_DURATION)], [0, 100], CL)}%`}} />;
};

export const Day56: React.FC = () => (
  <AbsoluteFill style={{background: C.night}}>
    <Audio src={staticFile('voice/day56.wav')} volume={1} />
    <Audio src={staticFile('sfx/music_day56.wav')} volume={(f) => interpolate(f, [0, s(36.0), s(36.6), s(DAY56_DURATION)], [0.13, 0.13, 0.32, 0.32], CL)} />
    <TransitionSeries>
      <TransitionSeries.Sequence name="Hook" durationInFrames={SCENES56.Hook}>
        <Hook />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-bottom'})} timing={TR} />
      <TransitionSeries.Sequence name="Rule" durationInFrames={SCENES56.Rule}>
        <Rule />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({direction: 'from-left'})} timing={TR} />
      <TransitionSeries.Sequence name="Move 1" durationInFrames={SCENES56.Move1}>
        <Move1 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={TR} />
      <TransitionSeries.Sequence name="Move 2" durationInFrames={SCENES56.Move2}>
        <Move2 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={TR} />
      <TransitionSeries.Sequence name="Punch" durationInFrames={SCENES56.Punch}>
        <Punch />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={TR} />
      <TransitionSeries.Sequence name="End" durationInFrames={SCENES56.End}>
        <End />
      </TransitionSeries.Sequence>
    </TransitionSeries>
    {CUTS56.map((c) => (
      <Sfx key={c} at={c} name="whoosh" volume={0.2} />
    ))}
    <Progress />
  </AbsoluteFill>
);
