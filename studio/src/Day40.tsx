import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import {wipe} from '@remotion/transitions/wipe';
import {C, s} from './theme';
import {Sfx} from './components';
import {CL, INOUT} from './day40/kit';
import {Hook} from './day40/Hook';
import {Rule} from './day40/Rule';
import {Move1} from './day40/Move1';
import {Move2} from './day40/Move2';
import {Move3} from './day40/Move3';
import {End, Punch} from './day40/Outro';

/* Day 40: The Agenda, stick-figure style. Synced to public/voice/day40.wav (51.5 s).
   Scenes start at frames 0, 194, 399, 636, 918, 1260 and 1392.
   Every transition is 12 frames, so each sequence (except the last) runs 12 frames past the next scene's start. */
export const DAY40_DURATION = 54.8;
const TR = linearTiming({durationInFrames: 12, easing: INOUT});
export const CUTS40 = [6.47, 13.3, 21.2, 30.6, 42.0, 46.4];
export const SCENES40 = {Hook: 206, Rule: 217, Move1: 249, Move2: 294, Move3: 354, Punch: 144, End: 252};

const Progress: React.FC = () => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', top: 0, left: 0, height: 10, background: C.amber, opacity: 0.9, width: `${interpolate(f, [0, s(DAY40_DURATION)], [0, 100], CL)}%`}} />;
};

export const Day40: React.FC = () => (
  <AbsoluteFill style={{background: C.night}}>
    <Audio src={staticFile('voice/day40.wav')} volume={1} />
    <Audio src={staticFile('sfx/music_day40.wav')} volume={(f) => interpolate(f, [0, s(51.5), s(52.1), s(DAY40_DURATION)], [0.13, 0.13, 0.32, 0.32], CL)} />
    <TransitionSeries>
      <TransitionSeries.Sequence name="Hook" durationInFrames={SCENES40.Hook}>
        <Hook />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-bottom'})} timing={TR} />
      <TransitionSeries.Sequence name="Rule" durationInFrames={SCENES40.Rule}>
        <Rule />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({direction: 'from-left'})} timing={TR} />
      <TransitionSeries.Sequence name="Move 1" durationInFrames={SCENES40.Move1}>
        <Move1 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={TR} />
      <TransitionSeries.Sequence name="Move 2" durationInFrames={SCENES40.Move2}>
        <Move2 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={TR} />
      <TransitionSeries.Sequence name="Move 3" durationInFrames={SCENES40.Move3}>
        <Move3 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={TR} />
      <TransitionSeries.Sequence name="Punch" durationInFrames={SCENES40.Punch}>
        <Punch />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={TR} />
      <TransitionSeries.Sequence name="End" durationInFrames={SCENES40.End}>
        <End />
      </TransitionSeries.Sequence>
    </TransitionSeries>
    {CUTS40.map((c) => (
      <Sfx key={c} at={c} name="whoosh" volume={0.2} />
    ))}
    <Progress />
  </AbsoluteFill>
);
