import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import {wipe} from '@remotion/transitions/wipe';
import {C, s} from './theme';
import {Sfx} from './components';
import {CL, INOUT} from './day48/kit';
import {Hook} from './day48/Hook';
import {Rule} from './day48/Rule';
import {Move1} from './day48/Move1';
import {Move2} from './day48/Move2';
import {End, Punch} from './day48/Outro';

/* Day 48, "The New Targets", stick-figure style (built from Day 38).
   Synced to public/voice/day48.wav. Scenes start at frames 0, 186, 303, 507, 765 and 933.
   Every transition is 12 frames, so each sequence (except the last) runs 12 frames past the next scene's start. */
export const DAY48_DURATION = 39.4;
const TR = linearTiming({durationInFrames: 12, easing: INOUT});
export const CUTS48 = [6.2, 10.1, 16.9, 25.5, 31.1];
export const SCENES48 = {Hook: 198, Rule: 129, Move1: 216, Move2: 270, Punch: 180, End: 249};

const Progress: React.FC = () => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', top: 0, left: 0, height: 10, background: C.amber, opacity: 0.9, width: `${interpolate(f, [0, s(DAY48_DURATION)], [0, 100], CL)}%`}} />;
};

export const Day48: React.FC = () => (
  <AbsoluteFill style={{background: C.night}}>
    <Audio src={staticFile('voice/day48.wav')} volume={1} />
    <Audio src={staticFile('sfx/music_day48.wav')} volume={(f) => interpolate(f, [0, s(36.4), s(37.0), s(DAY48_DURATION)], [0.13, 0.13, 0.32, 0.32], CL)} />
    <TransitionSeries>
      <TransitionSeries.Sequence name="Hook" durationInFrames={SCENES48.Hook}>
        <Hook />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-bottom'})} timing={TR} />
      <TransitionSeries.Sequence name="Rule" durationInFrames={SCENES48.Rule}>
        <Rule />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({direction: 'from-left'})} timing={TR} />
      <TransitionSeries.Sequence name="Move 1" durationInFrames={SCENES48.Move1}>
        <Move1 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={TR} />
      <TransitionSeries.Sequence name="Move 2" durationInFrames={SCENES48.Move2}>
        <Move2 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={TR} />
      <TransitionSeries.Sequence name="Punch" durationInFrames={SCENES48.Punch}>
        <Punch />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={TR} />
      <TransitionSeries.Sequence name="End" durationInFrames={SCENES48.End}>
        <End />
      </TransitionSeries.Sequence>
    </TransitionSeries>
    {CUTS48.map((c) => (
      <Sfx key={c} at={c} name="whoosh" volume={0.2} />
    ))}
    <Progress />
  </AbsoluteFill>
);
