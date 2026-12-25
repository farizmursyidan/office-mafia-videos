import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import {wipe} from '@remotion/transitions/wipe';
import {C, s} from './theme';
import {Sfx} from './components';
import {CL, INOUT} from './day49/kit';
import {Hook} from './day49/Hook';
import {Rule} from './day49/Rule';
import {Move1} from './day49/Move1';
import {Move2} from './day49/Move2';
import {End, Punch} from './day49/Outro';

/* Day 48, "The New Targets", stick-figure style (built from Day 38).
   Synced to public/voice/day49.wav. Scenes start at frames 0, 186, 303, 507, 765 and 933.
   Every transition is 12 frames, so each sequence (except the last) runs 12 frames past the next scene's start. */
export const DAY49_DURATION = 41.2;
const TR = linearTiming({durationInFrames: 12, easing: INOUT});
export const CUTS49 = [5.27, 12.3, 20.4, 28.93, 32.87];
export const SCENES49 = {Hook: 170, Rule: 223, Move1: 255, Move2: 268, Punch: 130, End: 250};

const Progress: React.FC = () => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', top: 0, left: 0, height: 10, background: C.amber, opacity: 0.9, width: `${interpolate(f, [0, s(DAY49_DURATION)], [0, 100], CL)}%`}} />;
};

export const Day49: React.FC = () => (
  <AbsoluteFill style={{background: C.night}}>
    <Audio src={staticFile('voice/day49.wav')} volume={1} />
    <Audio src={staticFile('sfx/music_day49.wav')} volume={(f) => interpolate(f, [0, s(38.2), s(38.8), s(DAY49_DURATION)], [0.13, 0.13, 0.32, 0.32], CL)} />
    <TransitionSeries>
      <TransitionSeries.Sequence name="Hook" durationInFrames={SCENES49.Hook}>
        <Hook />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-bottom'})} timing={TR} />
      <TransitionSeries.Sequence name="Rule" durationInFrames={SCENES49.Rule}>
        <Rule />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({direction: 'from-left'})} timing={TR} />
      <TransitionSeries.Sequence name="Move 1" durationInFrames={SCENES49.Move1}>
        <Move1 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={TR} />
      <TransitionSeries.Sequence name="Move 2" durationInFrames={SCENES49.Move2}>
        <Move2 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={TR} />
      <TransitionSeries.Sequence name="Punch" durationInFrames={SCENES49.Punch}>
        <Punch />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={TR} />
      <TransitionSeries.Sequence name="End" durationInFrames={SCENES49.End}>
        <End />
      </TransitionSeries.Sequence>
    </TransitionSeries>
    {CUTS49.map((c) => (
      <Sfx key={c} at={c} name="whoosh" volume={0.2} />
    ))}
    <Progress />
  </AbsoluteFill>
);
