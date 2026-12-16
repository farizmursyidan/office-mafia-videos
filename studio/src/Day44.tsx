import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import {wipe} from '@remotion/transitions/wipe';
import {C, s} from './theme';
import {Sfx} from './components';
import {CL, INOUT} from './day44/kit';
import {Hook} from './day44/Hook';
import {Rule} from './day44/Rule';
import {Move1} from './day44/Move1';
import {Move2} from './day44/Move2';
import {End, Punch} from './day44/Outro';

/* Day 43, "The Five PM Task", stick-figure style (built from Day 38).
   Synced to public/voice/day44.wav. Scenes start at frames 0, 186, 354, 588, 838 and 987.
   Every transition is 12 frames, so each sequence (except the last) runs 12 frames past the next scene's start. */
export const DAY44_DURATION = 41.6;
const TR = linearTiming({durationInFrames: 12, easing: INOUT});
export const CUTS44 = [6.2, 11.8, 19.6, 27.95, 32.9];
export const SCENES44 = {Hook: 198, Rule: 180, Move1: 246, Move2: 262, Punch: 161, End: 261};

const Progress: React.FC = () => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', top: 0, left: 0, height: 10, background: C.amber, opacity: 0.9, width: `${interpolate(f, [0, s(DAY44_DURATION)], [0, 100], CL)}%`}} />;
};

export const Day44: React.FC = () => (
  <AbsoluteFill style={{background: C.night}}>
    <Audio src={staticFile('voice/day44.wav')} volume={1} />
    <Audio src={staticFile('sfx/music_day44.wav')} volume={(f) => interpolate(f, [0, s(38.6), s(39.2), s(DAY44_DURATION)], [0.13, 0.13, 0.32, 0.32], CL)} />
    <TransitionSeries>
      <TransitionSeries.Sequence name="Hook" durationInFrames={SCENES44.Hook}>
        <Hook />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-bottom'})} timing={TR} />
      <TransitionSeries.Sequence name="Rule" durationInFrames={SCENES44.Rule}>
        <Rule />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({direction: 'from-left'})} timing={TR} />
      <TransitionSeries.Sequence name="Move 1" durationInFrames={SCENES44.Move1}>
        <Move1 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={TR} />
      <TransitionSeries.Sequence name="Move 2" durationInFrames={SCENES44.Move2}>
        <Move2 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={TR} />
      <TransitionSeries.Sequence name="Punch" durationInFrames={SCENES44.Punch}>
        <Punch />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={TR} />
      <TransitionSeries.Sequence name="End" durationInFrames={SCENES44.End}>
        <End />
      </TransitionSeries.Sequence>
    </TransitionSeries>
    {CUTS44.map((c) => (
      <Sfx key={c} at={c} name="whoosh" volume={0.2} />
    ))}
    <Progress />
  </AbsoluteFill>
);
