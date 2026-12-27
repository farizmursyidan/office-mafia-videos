import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import {wipe} from '@remotion/transitions/wipe';
import {C, s} from './theme';
import {Sfx} from './components';
import {CL, INOUT} from './day51/kit';
import {Hook} from './day51/Hook';
import {Rule} from './day51/Rule';
import {Move1} from './day51/Move1';
import {Move2} from './day51/Move2';
import {End, Punch} from './day51/Outro';

/* Day 51, "The Remote Day", stick-figure style (built from Day 38).
   Synced to public/voice/day51.wav. Scenes start at frames 0, 162, 320, 528, 707 and 869.
   Every transition is 12 frames, so each sequence (except the last) runs 12 frames past the next scene's start. */
export const DAY51_DURATION = 37.3;
const TR = linearTiming({durationInFrames: 12, easing: INOUT});
export const CUTS51 = [5.4, 10.667, 17.6, 23.567, 28.967];
export const SCENES51 = {Hook: 174, Rule: 170, Move1: 220, Move2: 191, Punch: 174, End: 250};

const Progress: React.FC = () => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', top: 0, left: 0, height: 10, background: C.amber, opacity: 0.9, width: `${interpolate(f, [0, s(DAY51_DURATION)], [0, 100], CL)}%`}} />;
};

export const Day51: React.FC = () => (
  <AbsoluteFill style={{background: C.night}}>
    <Audio src={staticFile('voice/day51.wav')} volume={1} />
    <Audio src={staticFile('sfx/music_day51.wav')} volume={(f) => interpolate(f, [0, s(34.4), s(35.0), s(DAY51_DURATION)], [0.13, 0.13, 0.32, 0.32], CL)} />
    <TransitionSeries>
      <TransitionSeries.Sequence name="Hook" durationInFrames={SCENES51.Hook}>
        <Hook />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-bottom'})} timing={TR} />
      <TransitionSeries.Sequence name="Rule" durationInFrames={SCENES51.Rule}>
        <Rule />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({direction: 'from-left'})} timing={TR} />
      <TransitionSeries.Sequence name="Move 1" durationInFrames={SCENES51.Move1}>
        <Move1 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={TR} />
      <TransitionSeries.Sequence name="Move 2" durationInFrames={SCENES51.Move2}>
        <Move2 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={TR} />
      <TransitionSeries.Sequence name="Punch" durationInFrames={SCENES51.Punch}>
        <Punch />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={TR} />
      <TransitionSeries.Sequence name="End" durationInFrames={SCENES51.End}>
        <End />
      </TransitionSeries.Sequence>
    </TransitionSeries>
    {CUTS51.map((c) => (
      <Sfx key={c} at={c} name="whoosh" volume={0.2} />
    ))}
    <Progress />
  </AbsoluteFill>
);
