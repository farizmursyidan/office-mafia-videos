import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import {wipe} from '@remotion/transitions/wipe';
import {C, s} from './theme';
import {Sfx} from './components';
import {CL, INOUT} from './day45/kit';
import {Hook} from './day45/Hook';
import {Rule} from './day45/Rule';
import {Move1} from './day45/Move1';
import {Move2} from './day45/Move2';
import {End, Punch} from './day45/Outro';

/* Day 45, "The Thank You Email", stick-figure style (built from Day 38).
   Synced to public/voice/day45.wav. Scenes start at frames 0, 189, 327, 569, 870 and 999.
   Every transition is 12 frames, so each sequence (except the last) runs 12 frames past the next scene's start. */
export const DAY45_DURATION = 41.8;
const TR = linearTiming({durationInFrames: 12, easing: INOUT});
export const CUTS45 = [6.3, 10.9, 18.97, 29.0, 33.3];
export const SCENES45 = {Hook: 201, Rule: 150, Move1: 254, Move2: 313, Punch: 141, End: 255};

const Progress: React.FC = () => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', top: 0, left: 0, height: 10, background: C.amber, opacity: 0.9, width: `${interpolate(f, [0, s(DAY45_DURATION)], [0, 100], CL)}%`}} />;
};

export const Day45: React.FC = () => (
  <AbsoluteFill style={{background: C.night}}>
    <Audio src={staticFile('voice/day45.wav')} volume={1} />
    <Audio src={staticFile('sfx/music_day45.wav')} volume={(f) => interpolate(f, [0, s(38.8), s(39.4), s(DAY45_DURATION)], [0.13, 0.13, 0.32, 0.32], CL)} />
    <TransitionSeries>
      <TransitionSeries.Sequence name="Hook" durationInFrames={SCENES45.Hook}>
        <Hook />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-bottom'})} timing={TR} />
      <TransitionSeries.Sequence name="Rule" durationInFrames={SCENES45.Rule}>
        <Rule />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({direction: 'from-left'})} timing={TR} />
      <TransitionSeries.Sequence name="Move 1" durationInFrames={SCENES45.Move1}>
        <Move1 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={TR} />
      <TransitionSeries.Sequence name="Move 2" durationInFrames={SCENES45.Move2}>
        <Move2 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={TR} />
      <TransitionSeries.Sequence name="Punch" durationInFrames={SCENES45.Punch}>
        <Punch />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={TR} />
      <TransitionSeries.Sequence name="End" durationInFrames={SCENES45.End}>
        <End />
      </TransitionSeries.Sequence>
    </TransitionSeries>
    {CUTS45.map((c) => (
      <Sfx key={c} at={c} name="whoosh" volume={0.2} />
    ))}
    <Progress />
  </AbsoluteFill>
);
