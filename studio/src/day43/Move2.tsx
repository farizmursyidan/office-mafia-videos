import React from 'react';
import {interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {POP} from './Hook';
import {Person, SK, Scribble, Txt, useT2} from './stick';

/* 4. Move two. A sticky note on the wall says "QUICK TASK: 1 HOUR". You size it: an amber stamp "1 FULL DAY"
   lands, the "1 HOUR" gets scribbled out, then a JANUARY 5 calendar page drops in with "READY" and the boss nods. */
export const Move2: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const stamp = interpolate(t, [3.1, 3.45], [0, 1], {...CL, easing: POP});
  const strike = interpolate(t, [4.0, 4.45], [0, 1], {...CL, easing: INOUT});
  const cal = interpolate(t, [5.1, 5.6], [0, 1], {...CL, easing: POP});
  const ready = interpolate(t, [5.95, 6.3], [0, 1], {...CL, easing: POP});
  const talk = t2 > 3.05 && t2 < 6.4 ? Math.sin(t2 * 9) * 26 : 0;
  const nod = t2 > 5.7 && t2 < 6.6 ? Math.sin(t2 * 14) * 0.5 : 0;
  const point = interpolate(t2, [0.6, 1.0], [0, 1], {...CL, easing: OUT}) * interpolate(t2, [2.6, 3.0], [1, 0], CL);
  return (
    <>
      <Shell
        label={{n: 'MOVE 2', title: 'Put a real size on it'}}
        shots={[
          {t: 0, x: 540, y: 760, z: 1.07},
          {t: 2.8, x: 540, y: 800, z: 1.0},
          {t: 5.0, x: 540, y: 820, z: 1.0},
          {t: 7.3, x: 540, y: 820, z: 1.04},
        ]}
        caps={[
          {text: 'Move two: put a real size on it.', start: 0.46, end: 3.0, key: 'real size', se: 2.55},
          {text: '"That\'s a full day, not an hour.', start: 3.08, end: 5.0, key: 'full day,', se: 4.65},
          {text: 'I\'ll have it ready January fifth."', start: 5.05, end: 7.25, key: 'January fifth."', se: 6.4},
        ]}
      >
        {/* sticky note on the wall */}
        <g transform="rotate(-2 540 560)">
          <rect x={362} y={482} width={380} height={170} rx={8} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
          <rect x={350} y={468} width={380} height={170} rx={8} fill={SK.glow} stroke={SK.ink} strokeWidth={8} />
          <Txt x={540} y={520} size={30} anchor="middle" weight={800}>
            QUICK TASK
          </Txt>
          <Txt x={540} y={610} size={78} anchor="middle" color={SK.ink}>
            1 HOUR
          </Txt>
          <Scribble x1={400} x2={680} y={584} p={strike} w={13} />
        </g>
        {stamp > 0 ? (
          <g transform={`translate(540 742) rotate(-5) scale(${0.6 + 0.4 * stamp})`} opacity={stamp}>
            <rect x={-215} y={-50} width={430} height={100} rx={16} fill={SK.amber} stroke={SK.ink} strokeWidth={9} />
            <Txt x={0} y={18} size={54} anchor="middle">
              1 FULL DAY
            </Txt>
          </g>
        ) : null}
        <Person x={200} shirt={SK.red} facing={1} front={point > 0 ? {x: 74 + 180 * point, y: 270 - 330 * point} : {x: 120 + talk, y: 140 - talk}} mood="smile" seed={1} />
        <Person x={890} shirt={SK.navy} facing={-1} mood={t2 < 3.1 ? 'flat' : t2 < 5.6 ? 'shock' : 'smile'} brow={t2 > 3.1 && t2 < 5.6 ? 0.8 : 0} look={nod} seed={2} />
        {/* calendar page for the new deadline */}
        {cal > 0 ? (
          <g transform={`translate(545 ${980 + (1 - cal) * -500}) rotate(${interpolate(cal, [0, 1], [-12, 3])})`}>
            <rect x={-118} y={-96} width={250} height={230} rx={14} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
            <rect x={-130} y={-110} width={250} height={230} rx={14} fill={SK.white} stroke={SK.ink} strokeWidth={9} />
            <path d="M-126,-106 H116 V-40 H-126 Z" fill={SK.navy} />
            <path d="M-130,-40 H120" stroke={SK.ink} strokeWidth={8} />
            <Txt x={-5} y={-58} size={40} anchor="middle" color={SK.white}>
              JANUARY
            </Txt>
            <Txt x={-5} y={86} size={110} anchor="middle">
              5
            </Txt>
            <circle cx={-70} cy={-112} r={12} fill={SK.white} stroke={SK.ink} strokeWidth={7} />
            <circle cx={60} cy={-112} r={12} fill={SK.white} stroke={SK.ink} strokeWidth={7} />
          </g>
        ) : null}
        {ready > 0 ? (
          <g transform={`translate(735 1085) rotate(8) scale(${ready})`}>
            <rect x={-82} y={-30} width={164} height={58} rx={12} fill={SK.green} stroke={SK.ink} strokeWidth={7} />
            <Txt x={0} y={13} size={36} anchor="middle" color={SK.white}>
              READY
            </Txt>
          </g>
        ) : null}
      </Shell>
      <Sfx at={0.6} name="whoosh" volume={0.1} />
      <Sfx at={3.1} name="hit" volume={0.22} />
      <Sfx at={4.0} name="snip" volume={0.2} />
      <Sfx at={5.1} name="whoosh" volume={0.14} />
      <Sfx at={5.5} name="pop" volume={0.2} />
      <Sfx at={5.95} name="ping" volume={0.18} />
    </>
  );
};
