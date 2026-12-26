import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import {wipe} from '@remotion/transitions/wipe';
import {C, s} from './theme';
import {Sfx} from './components';
import {CL, INOUT} from './day50/kit';
import {Hook} from './day50/Hook';
import {Rule} from './day50/Rule';
import {Move1} from './day50/Move1';
import {Move2} from './day50/Move2';
import {End, Punch} from './day50/Outro';

/* Day 50, "The New Title", stick-figure style (built from Day 38).
   Synced to public/voice/day50.wav. Scenes start at frames 0, 138, 297, 471, 705 and 813.
   Every transition is 12 frames, so each sequence (except the last) runs 12 frames past the next scene's start. */
export const DAY50_DURATION = 35.3;
const TR = linearTiming({durationInFrames: 12, easing: INOUT});
export const CUTS50 = [4.6, 9.9, 15.7, 23.5, 27.1];
export const SCENES50 = {Hook: 150, Rule: 171, Move1: 186, Move2: 246, Punch: 120, End: 246};

const Progress: React.FC = () => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', top: 0, left: 0, height: 10, background: C.amber, opacity: 0.9, width: `${interpolate(f, [0, s(DAY50_DURATION)], [0, 100], CL)}%`}} />;
};

export const Day50: React.FC = () => (
  <AbsoluteFill style={{background: C.night}}>
    <Audio src={staticFile('voice/day50.wav')} volume={1} />
    <Audio src={staticFile('sfx/music_day50.wav')} volume={(f) => interpolate(f, [0, s(32.3), s(32.9), s(DAY50_DURATION)], [0.13, 0.13, 0.32, 0.32], CL)} />
    <TransitionSeries>
      <TransitionSeries.Sequence name="Hook" durationInFrames={SCENES50.Hook}>
        <Hook />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-bottom'})} timing={TR} />
      <TransitionSeries.Sequence name="Rule" durationInFrames={SCENES50.Rule}>
        <Rule />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({direction: 'from-left'})} timing={TR} />
      <TransitionSeries.Sequence name="Move 1" durationInFrames={SCENES50.Move1}>
        <Move1 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={TR} />
      <TransitionSeries.Sequence name="Move 2" durationInFrames={SCENES50.Move2}>
        <Move2 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={TR} />
      <TransitionSeries.Sequence name="Punch" durationInFrames={SCENES50.Punch}>
        <Punch />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={TR} />
      <TransitionSeries.Sequence name="End" durationInFrames={SCENES50.End}>
        <End />
      </TransitionSeries.Sequence>
    </TransitionSeries>
    {CUTS50.map((c) => (
      <Sfx key={c} at={c} name="whoosh" volume={0.2} />
    ))}
    <Progress />
  </AbsoluteFill>
);
