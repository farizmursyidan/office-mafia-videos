import React from 'react';
import {interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, useT} from './kit';
import {Shell} from './shell';
import {POP, Pile} from './Hook';
import {Bubble, Person, SK, Scribble, Txt, useT2} from './stick';

/* 2. The rule. The boss (navy) says "Just for a few weeks, OK?". The pile of Alex's folders next to you has a
   TEMPORARY tag that gets scribbled out, then an amber YOUR JOB stamp lands on the pile. */

/** Amber stamp tag, e.g. YOUR JOB */
export const Stamp: React.FC<{x: number; y: number; text: string; s?: number; rot?: number; color?: string; ink?: string; w?: number}> = ({x, y, text, s = 1, rot = 0, color = SK.amber, ink = SK.ink, w = 180}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-w / 2} y={-30} width={w} height={60} rx={12} fill={color} stroke={SK.ink} strokeWidth={7} />
    <Txt x={0} y={13} size={36} anchor="middle" color={ink}>
      {text}
    </Txt>
  </g>
);

const PX = 330;

export const Rule: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const say = interpolate(t, [0.3, 0.6], [0, 1], {...CL, easing: POP});
  const strike = interpolate(t, [1.9, 2.5], [0, 1], {...CL, easing: INOUT});
  const job = interpolate(t, [3.6, 3.9], [0, 1], {...CL, easing: POP});
  const talk = t2 > 0.3 && t2 < 1.6 ? Math.sin(t2 * 9) * 18 : 0;
  return (
    <>
      <Shell
        label={{n: 'THE RULE', title: 'Quiet extra work sticks'}}
        shots={[
          {t: 0, x: 540, y: 800, z: 1.0},
          {t: 2.0, x: 520, y: 810, z: 1.04},
          {t: 4.6, x: 500, y: 820, z: 1.06},
        ]}
        caps={[
          {text: 'Work you take on quietly never stays temporary.', start: 0.4, end: 3.55, key: 'temporary.', se: 3.21},
          {text: 'It becomes your job.', start: 3.61, end: 5.4, key: 'your job.', se: 4.82},
        ]}
      >
        <Bubble x={300} y={450} w={640} h={110} tx={880} ty={590} p={say}>
          <Txt x={620} y={520} size={42} anchor="middle">
            Just for a few weeks, OK?
          </Txt>
        </Bubble>
        <Pile x={PX} n={7} />
        {/* TEMPORARY tag on the side of the pile */}
        <g transform="rotate(-3 425 850)">
          <rect x={300} y={822} width={250} height={54} rx={8} fill={SK.glow} stroke={SK.ink} strokeWidth={6} />
          <Txt x={425} y={862} size={30} anchor="middle">
            TEMPORARY
          </Txt>
          <Scribble x1={318} x2={532} y={850} p={strike} w={10} />
        </g>
        {job > 0 ? <Stamp x={428} y={980} text="YOUR JOB" s={0.8 * (1.5 - 0.5 * job)} rot={-7} w={230} /> : null}
        <Person x={210} shirt={SK.red} facing={1} mood={t2 < 1.9 ? 'flat' : t2 < 3.6 ? 'worried' : 'sad'} brow={t2 > 1.9 ? 0.6 : 0} look={0.3} seed={1} />
        <Person x={880} shirt={SK.navy} facing={-1} front={{x: 90 + talk * 0.5, y: 160 - talk}} mood={t2 < 3.6 ? 'smile' : 'smug'} look={-0.3} seed={2} />
      </Shell>
      <Sfx at={0.3} name="pop" volume={0.18} />
      <Sfx at={1.9} name="snip" volume={0.2} />
      <Sfx at={3.6} name="hit" volume={0.24} />
    </>
  );
};
