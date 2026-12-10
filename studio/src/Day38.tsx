import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import {wipe} from '@remotion/transitions/wipe';
import {C, s} from './theme';
import {Sfx} from './components';
import {CL, INOUT} from './day38/kit';
import {Hook} from './day38/Hook';
import {Rule} from './day38/Rule';
import {Move1} from './day38/Move1';
import {Move2} from './day38/Move2';
import {Move3} from './day38/Move3';
import {End, Punch} from './day38/Outro';

/* Day 38, the first video in the stick-figure style (animation-styles skill, style 22, adapted to 9:16).
   Synced to public/voice/day38.wav. Scenes start at frames 0, 212, 426, 648, 924, 1203 and 1344.
   Every transition is 12 frames, so each sequence (except the last) runs 12 frames past the next scene's start. */
export const DAY38_DURATION = 53.6;
const TR = linearTiming({durationInFrames: 12, easing: INOUT});
export const CUTS38 = [7.05, 14.2, 21.6, 30.8, 40.1, 44.8];
export const SCENES38 = {Hook: 224, Rule: 226, Move1: 234, Move2: 288, Move3: 291, Punch: 153, End: 264};

const Progress: React.FC = () => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', top: 0, left: 0, height: 10, background: C.amber, opacity: 0.9, width: `${interpolate(f, [0, s(DAY38_DURATION)], [0, 100], CL)}%`}} />;
};

export const Day38: React.FC = () => (
  <AbsoluteFill style={{background: C.night}}>
    <Audio src={staticFile('voice/day38.wav')} volume={1} />
    <Audio src={staticFile('sfx/music_day38.wav')} volume={(f) => interpolate(f, [0, s(50.3), s(50.9), s(DAY38_DURATION)], [0.13, 0.13, 0.32, 0.32], CL)} />
    <TransitionSeries>
      <TransitionSeries.Sequence name="Hook" durationInFrames={SCENES38.Hook}>
        <Hook />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-bottom'})} timing={TR} />
      <TransitionSeries.Sequence name="Rule" durationInFrames={SCENES38.Rule}>
        <Rule />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({direction: 'from-left'})} timing={TR} />
      <TransitionSeries.Sequence name="Move 1" durationInFrames={SCENES38.Move1}>
        <Move1 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={TR} />
      <TransitionSeries.Sequence name="Move 2" durationInFrames={SCENES38.Move2}>
        <Move2 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={TR} />
      <TransitionSeries.Sequence name="Move 3" durationInFrames={SCENES38.Move3}>
        <Move3 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={TR} />
      <TransitionSeries.Sequence name="Punch" durationInFrames={SCENES38.Punch}>
        <Punch />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={TR} />
      <TransitionSeries.Sequence name="End" durationInFrames={SCENES38.End}>
        <End />
      </TransitionSeries.Sequence>
    </TransitionSeries>
    {CUTS38.map((c) => (
      <Sfx key={c} at={c} name="whoosh" volume={0.2} />
    ))}
    <Progress />
  </AbsoluteFill>
);
