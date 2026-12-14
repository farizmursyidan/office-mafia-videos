import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import {wipe} from '@remotion/transitions/wipe';
import {C, s} from './theme';
import {Sfx} from './components';
import {CL, INOUT} from './day42/kit';
import {Hook} from './day42/Hook';
import {Rule} from './day42/Rule';
import {Move1} from './day42/Move1';
import {Move2} from './day42/Move2';
import {Move3} from './day42/Move3';
import {End, Punch} from './day42/Outro';

/* Day 42: The Hallway Promise, stick-figure style (built from the Day 38 kit).
   Synced to public/voice/day42.wav. Scenes start at frames 0, 189, 464, 731, 929, 1110 and 1260.
   Every transition is 12 frames, so each sequence (except the last) runs 12 frames past the next scene's start. */
export const DAY42_DURATION = 50.6;
const TR = linearTiming({durationInFrames: 12, easing: INOUT});
export const CUTS42 = [189 / 30, 464 / 30, 731 / 30, 929 / 30, 1110 / 30, 1260 / 30];
export const SCENES42 = {Hook: 201, Rule: 287, Move1: 279, Move2: 210, Move3: 193, Punch: 162, End: 258};

const Progress: React.FC = () => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', top: 0, left: 0, height: 10, background: C.amber, opacity: 0.9, width: `${interpolate(f, [0, s(DAY42_DURATION)], [0, 100], CL)}%`}} />;
};

export const Day42: React.FC = () => (
  <AbsoluteFill style={{background: C.night}}>
    <Audio src={staticFile('voice/day42.wav')} volume={1} />
    <Audio src={staticFile('sfx/music_day42.wav')} volume={(f) => interpolate(f, [0, s(47.4), s(48.0), s(DAY42_DURATION)], [0.13, 0.13, 0.32, 0.32], CL)} />
    <TransitionSeries>
      <TransitionSeries.Sequence name="Hook" durationInFrames={SCENES42.Hook}>
        <Hook />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-bottom'})} timing={TR} />
      <TransitionSeries.Sequence name="Rule" durationInFrames={SCENES42.Rule}>
        <Rule />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({direction: 'from-left'})} timing={TR} />
      <TransitionSeries.Sequence name="Move 1" durationInFrames={SCENES42.Move1}>
        <Move1 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={TR} />
      <TransitionSeries.Sequence name="Move 2" durationInFrames={SCENES42.Move2}>
        <Move2 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={TR} />
      <TransitionSeries.Sequence name="Move 3" durationInFrames={SCENES42.Move3}>
        <Move3 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={TR} />
      <TransitionSeries.Sequence name="Punch" durationInFrames={SCENES42.Punch}>
        <Punch />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={TR} />
      <TransitionSeries.Sequence name="End" durationInFrames={SCENES42.End}>
        <End />
      </TransitionSeries.Sequence>
    </TransitionSeries>
    {CUTS42.map((c) => (
      <Sfx key={c} at={c} name="whoosh" volume={0.2} />
    ))}
    <Progress />
  </AbsoluteFill>
);
