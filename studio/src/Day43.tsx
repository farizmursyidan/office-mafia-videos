import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import {wipe} from '@remotion/transitions/wipe';
import {C, s} from './theme';
import {Sfx} from './components';
import {CL, INOUT} from './day43/kit';
import {Hook} from './day43/Hook';
import {Rule} from './day43/Rule';
import {Move1} from './day43/Move1';
import {Move2} from './day43/Move2';
import {End, Punch} from './day43/Outro';

/* Day 43, "The Five PM Task", stick-figure style (built from Day 38).
   Synced to public/voice/day43.wav. Scenes start at frames 0, 173, 342, 588, 794 and 975.
   Every transition is 12 frames, so each sequence (except the last) runs 12 frames past the next scene's start. */
export const DAY43_DURATION = 41.8;
const TR = linearTiming({durationInFrames: 12, easing: INOUT});
export const CUTS43 = [5.77, 11.4, 19.6, 26.47, 32.5];
export const SCENES43 = {Hook: 185, Rule: 181, Move1: 258, Move2: 218, Punch: 193, End: 279};

const Progress: React.FC = () => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', top: 0, left: 0, height: 10, background: C.amber, opacity: 0.9, width: `${interpolate(f, [0, s(DAY43_DURATION)], [0, 100], CL)}%`}} />;
};

export const Day43: React.FC = () => (
  <AbsoluteFill style={{background: C.night}}>
    <Audio src={staticFile('voice/day43.wav')} volume={1} />
    <Audio src={staticFile('sfx/music_day43.wav')} volume={(f) => interpolate(f, [0, s(38.5), s(39.1), s(DAY43_DURATION)], [0.13, 0.13, 0.32, 0.32], CL)} />
    <TransitionSeries>
      <TransitionSeries.Sequence name="Hook" durationInFrames={SCENES43.Hook}>
        <Hook />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-bottom'})} timing={TR} />
      <TransitionSeries.Sequence name="Rule" durationInFrames={SCENES43.Rule}>
        <Rule />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({direction: 'from-left'})} timing={TR} />
      <TransitionSeries.Sequence name="Move 1" durationInFrames={SCENES43.Move1}>
        <Move1 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={TR} />
      <TransitionSeries.Sequence name="Move 2" durationInFrames={SCENES43.Move2}>
        <Move2 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={TR} />
      <TransitionSeries.Sequence name="Punch" durationInFrames={SCENES43.Punch}>
        <Punch />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={TR} />
      <TransitionSeries.Sequence name="End" durationInFrames={SCENES43.End}>
        <End />
      </TransitionSeries.Sequence>
    </TransitionSeries>
    {CUTS43.map((c) => (
      <Sfx key={c} at={c} name="whoosh" volume={0.2} />
    ))}
    <Progress />
  </AbsoluteFill>
);
