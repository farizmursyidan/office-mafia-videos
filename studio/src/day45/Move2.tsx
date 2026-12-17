import React from 'react';
import {interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {POP} from './Hook';
import {Stamp} from './Rule';
import {Bubble, Check, Person, SK, Scribble, Txt, useT2} from './stick';

/* 4. Move two. The boss's "What have you been doing?" pops up and gets scribbled out. A FRIDAY NOTE drops onto the
   wall with two lines: "Done: checkout bug fixed" and "Next: the client demo". The boss goes from worried to smiling
   and the note gets the amber SEEN stamp. */
const HX = 260;
const HW = 560;

export const Move2: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const worry = interpolate(t, [0.9, 1.2], [0, 1], {...CL, easing: POP}) * interpolate(t, [3.95, 4.15], [1, 0], CL);
  const strike = interpolate(t, [3.4, 3.85], [0, 1], {...CL, easing: INOUT});
  const sheet = interpolate(t, [4.15, 4.6], [0, 1], {...CL, easing: POP});
  const c1 = interpolate(t, [5.88, 6.2], [0, 1], CL);
  const c2 = interpolate(t, [8.16, 8.5], [0, 1], CL);
  const seen = interpolate(t, [9.4, 9.7], [0, 1], {...CL, easing: POP});
  const talk = t2 > 3.9 && t2 < 9.6 ? Math.sin(t2 * 9) * 22 : 0;
  return (
    <>
      <Shell
        label={{n: 'MOVE 2', title: 'Two lines every Friday'}}
        shots={[
          {t: 0, x: 600, y: 800, z: 1.05},
          {t: 4.1, x: 540, y: 800, z: 1.0},
          {t: 8.0, x: 540, y: 790, z: 1.04},
          {t: 10.4, x: 540, y: 800, z: 1.04},
        ]}
        caps={[
          {text: 'Move two: make your work visible while it happens.', start: 0.39, end: 3.85, key: 'visible', se: 3.39},
          {text: 'Every Friday, send two lines.', start: 3.93, end: 5.8, key: 'Every Friday,', se: 5.61},
          {text: '"Done this week: the checkout bug is fixed.', start: 5.88, end: 8.08, key: 'fixed.', se: 7.81},
          {text: 'Next week: the client demo."', start: 8.16, end: 10.4, key: 'Next week:', se: 9.6},
        ]}
      >
        <Person x={170} shirt={SK.red} facing={1} front={{x: 90 + talk * 0.5, y: 160 - talk}} mood={t2 < 3.9 ? 'flat' : 'smile'} seed={1} />
        <Person x={910} shirt={SK.navy} facing={-1} mood={t2 < 1.0 ? 'flat' : t2 < 9.4 ? 'worried' : 'smile'} brow={t2 > 1.0 && t2 < 6.0 ? 0.7 : 0} look={-0.2} seed={2} />
        <Bubble x={310} y={450} w={640} h={110} tx={880} ty={590} p={worry}>
          <Txt x={630} y={520} size={42} anchor="middle">
            What have you been doing?
          </Txt>
          <Scribble x1={350} x2={910} y={506} p={strike} w={12} />
        </Bubble>
        {sheet > 0 ? (
          <g transform={`translate(0 ${(1 - sheet) * -420}) rotate(${(1 - sheet) * -8} 540 640)`}>
            <rect x={HX + 12} y={452} width={HW} height={340} rx={14} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
            <rect x={HX} y={440} width={HW} height={340} rx={14} fill={SK.white} stroke={SK.ink} strokeWidth={8} />
            <path d={`M${HX + 4},${444} H${HX + HW - 4} V${516} H${HX + 4} Z`} fill={SK.amber} />
            <path d={`M${HX + 4},${518} H${HX + HW - 4}`} stroke={SK.ink} strokeWidth={6} />
            <Txt x={HX + HW / 2} y={496} size={44} anchor="middle">
              FRIDAY NOTE
            </Txt>
            <Check x={HX + 30} y={592} p={c1} color={SK.green} s={0.85} />
            <Txt x={HX + 92} y={606} size={36} opacity={c1}>
              Done: checkout bug fixed
            </Txt>
            <path d={`M${HX + 36},${674} l26,0 m-10,-12 l12,12 l-12,12`} stroke={SK.navy} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={c2} />
            <Txt x={HX + 92} y={688} size={36} opacity={c2}>
              Next: the client demo
            </Txt>
          </g>
        ) : null}
        {seen > 0 ? <Stamp x={HX + HW - 110} y={770} text="SEEN" s={0.8 * (1.5 - 0.5 * seen)} rot={-7} /> : null}
      </Shell>
      <Sfx at={0.9} name="pop" volume={0.18} />
      <Sfx at={3.4} name="snip" volume={0.2} />
      <Sfx at={4.15} name="whoosh" volume={0.14} />
      <Sfx at={5.88} name="blip" volume={0.14} />
      <Sfx at={8.16} name="blip" volume={0.14} />
      <Sfx at={9.4} name="hit" volume={0.24} />
    </>
  );
};
