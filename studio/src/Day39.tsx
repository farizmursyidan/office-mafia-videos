import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import {wipe} from '@remotion/transitions/wipe';
import {C, s} from './theme';
import {Sfx} from './components';
import {CL, INOUT} from './day39/kit';
import {Hook} from './day39/Hook';
import {Rule} from './day39/Rule';
import {Move1} from './day39/Move1';
import {Move2} from './day39/Move2';
import {Move3} from './day39/Move3';
import {End, Punch} from './day39/Outro';

/* Day 39: The Holiday Shift, stick-figure style. Synced to public/voice/day39.wav (45.6 s).
   Scenes start at frames 0, 188, 440, 668, 900, 1101 and 1226. Every transition is 12 frames,
   so each sequence (except the last) runs 12 frames past the next scene's start. */
export const DAY39_DURATION = 49.0;
const TR = linearTiming({durationInFrames: 12, easing: INOUT});
export const CUTS39 = [6.27, 14.67, 22.27, 30.0, 36.7, 40.87];
export const SCENES39 = {Hook: 200, Rule: 264, Move1: 240, Move2: 244, Move3: 213, Punch: 137, End: 244};

const Progress: React.FC = () => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', top: 0, left: 0, height: 10, background: C.amber, opacity: 0.9, width: `${interpolate(f, [0, s(DAY39_DURATION)], [0, 100], CL)}%`}} />;
};

export const Day39: React.FC = () => (
  <AbsoluteFill style={{background: C.night}}>
    <Audio src={staticFile('voice/day39.wav')} volume={1} />
    <Audio src={staticFile('sfx/music_day39.wav')} volume={(f) => interpolate(f, [0, s(45.6), s(46.2), s(DAY39_DURATION)], [0.13, 0.13, 0.32, 0.32], CL)} />
    <TransitionSeries>
      <TransitionSeries.Sequence name="Hook" durationInFrames={SCENES39.Hook}>
        <Hook />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-bottom'})} timing={TR} />
      <TransitionSeries.Sequence name="Rule" durationInFrames={SCENES39.Rule}>
        <Rule />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({direction: 'from-left'})} timing={TR} />
      <TransitionSeries.Sequence name="Move 1" durationInFrames={SCENES39.Move1}>
        <Move1 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={TR} />
      <TransitionSeries.Sequence name="Move 2" durationInFrames={SCENES39.Move2}>
        <Move2 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={TR} />
      <TransitionSeries.Sequence name="Move 3" durationInFrames={SCENES39.Move3}>
        <Move3 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={TR} />
      <TransitionSeries.Sequence name="Punch" durationInFrames={SCENES39.Punch}>
        <Punch />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={TR} />
      <TransitionSeries.Sequence name="End" durationInFrames={SCENES39.End}>
        <End />
      </TransitionSeries.Sequence>
    </TransitionSeries>
    {CUTS39.map((c) => (
      <Sfx key={c} at={c} name="whoosh" volume={0.2} />
    ))}
    <Progress />
  </AbsoluteFill>
);
