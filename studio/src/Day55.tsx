import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import {wipe} from '@remotion/transitions/wipe';
import {C, s} from './theme';
import {Sfx} from './components';
import {CL, INOUT} from './day55/kit';
import {Hook} from './day55/Hook';
import {Rule} from './day55/Rule';
import {Move1} from './day55/Move1';
import {Move2} from './day55/Move2';
import {End, Punch} from './day55/Outro';

/* Day 54, "The New Hire", stick-figure style (built from Day 38).
   Synced to public/voice/day55.wav. Scenes start at frames 0, 170, 326, 518, 717 and 858.
   Every transition is 12 frames, so each sequence (except the last) runs 12 frames past the next scene's start. */
export const DAY55_DURATION = 37.0;
const TR = linearTiming({durationInFrames: 12, easing: INOUT});
export const CUTS55 = [5.667, 10.867, 17.267, 23.9, 28.6];
export const SCENES55 = {Hook: 182, Rule: 168, Move1: 204, Move2: 211, Punch: 153, End: 252};

const Progress: React.FC = () => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', top: 0, left: 0, height: 10, background: C.amber, opacity: 0.9, width: `${interpolate(f, [0, s(DAY55_DURATION)], [0, 100], CL)}%`}} />;
};

export const Day55: React.FC = () => (
  <AbsoluteFill style={{background: C.night}}>
    <Audio src={staticFile('voice/day55.wav')} volume={1} />
    <Audio src={staticFile('sfx/music_day55.wav')} volume={(f) => interpolate(f, [0, s(34.5), s(35.1), s(DAY55_DURATION)], [0.13, 0.13, 0.32, 0.32], CL)} />
    <TransitionSeries>
      <TransitionSeries.Sequence name="Hook" durationInFrames={SCENES55.Hook}>
        <Hook />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-bottom'})} timing={TR} />
      <TransitionSeries.Sequence name="Rule" durationInFrames={SCENES55.Rule}>
        <Rule />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({direction: 'from-left'})} timing={TR} />
      <TransitionSeries.Sequence name="Move 1" durationInFrames={SCENES55.Move1}>
        <Move1 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={TR} />
      <TransitionSeries.Sequence name="Move 2" durationInFrames={SCENES55.Move2}>
        <Move2 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={TR} />
      <TransitionSeries.Sequence name="Punch" durationInFrames={SCENES55.Punch}>
        <Punch />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={TR} />
      <TransitionSeries.Sequence name="End" durationInFrames={SCENES55.End}>
        <End />
      </TransitionSeries.Sequence>
    </TransitionSeries>
    {CUTS55.map((c) => (
      <Sfx key={c} at={c} name="whoosh" volume={0.2} />
    ))}
    <Progress />
  </AbsoluteFill>
);
