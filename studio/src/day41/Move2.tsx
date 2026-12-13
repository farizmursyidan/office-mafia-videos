import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {Check, Desk, Laptop, Person, SK, Scribble, Txt, useT2} from './stick';

/* 4. Move two. A sticky note "Wait for next week..." gets scribbled out. An email to the boss slides in and its
   three lines type in with the voice (launch on track, a call on pricing, next year). An amber SENT stamp lands. */
const POP = Easing.bezier(0.3, 1.4, 0.5, 1);
const LX = 350;
const LINES = [
  {y: 700, text: 'Launch is on track.', at: 4.39, c: SK.green},
  {y: 790, text: 'I need a call on pricing.', at: 5.47, c: SK.amber},
  {y: 880, text: 'I want to talk about next year.', at: 6.84, c: SK.red},
];

const Email: React.FC<{t: number}> = ({t}) => {
  const p = interpolate(t, [2.8, 3.25], [0, 1], {...CL, easing: OUT});
  if (p <= 0) return null;
  return (
    <g transform={`translate(${(1 - p) * 700} 0)`}>
      <rect x={346} y={466} width={650} height={500} rx={14} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
      <rect x={320} y={440} width={660} height={500} rx={14} fill={SK.white} stroke={SK.ink} strokeWidth={9} />
      <path d="M324,444 H976 V500 H324 Z" fill={SK.ink} />
      <Txt x={350} y={484} size={30} color={SK.white} weight={800}>
        New email
      </Txt>
      <Txt x={LX} y={552} size={30} weight={700} color="#6b665c">
        To: Boss
      </Txt>
      <Txt x={LX} y={598} size={30} weight={700} color="#6b665c">
        Subject: Quick update
      </Txt>
      <path d={`M${LX},${618} H950`} stroke="#cfc8b8" strokeWidth={4} />
      {LINES.map((l, i) => {
        const o = interpolate(t, [l.at, l.at + 0.35], [0, 1], {...CL, easing: OUT});
        return (
          <g key={i} opacity={o} transform={`translate(${(1 - o) * -16} 0)`}>
            <circle cx={LX + 16} cy={l.y - 12} r={16} fill={l.c} stroke={SK.ink} strokeWidth={5} />
            <Txt x={LX + 48} y={l.y} size={34} weight={800}>
              {l.text}
            </Txt>
          </g>
        );
      })}
      <Check x={900} y={690} p={interpolate(t, [4.8, 5.1], [0, 1], CL)} color={SK.green} s={0.8} />
    </g>
  );
};

export const Move2: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const note = interpolate(t, [0.45, 0.8], [0, 1], {...CL, easing: POP}) * interpolate(t, [2.55, 2.8], [1, 0], CL);
  const strike = interpolate(t, [1.5, 1.95], [0, 1], {...CL, easing: INOUT});
  const typing = t2 > 3.0 && t2 < 8.0;
  const tap = typing ? Math.sin(t2 * 26) * 10 : 0;
  const stamp = interpolate(t, [8.05, 8.35], [0, 1], {...CL, easing: POP});
  return (
    <>
      <Shell
        label={{n: 'MOVE 2', title: 'Send the update anyway'}}
        shots={[
          {t: 0, x: 540, y: 800, z: 1.04},
          {t: 2.8, x: 540, y: 800, z: 1.0},
          {t: 6.0, x: 640, y: 760, z: 1.03},
          {t: 8.8, x: 640, y: 760, z: 1.03},
        ]}
        caps={[
          {text: 'Move two: send the update anyway.', start: 0.4, end: 2.75, key: 'update anyway.', se: 2.32},
          {text: 'Three lines by email:', start: 2.82, end: 4.33, key: 'Three email:', se: 3.95},
          {text: '"Launch is on track."', start: 4.39, end: 5.42, key: 'track."', se: 5.25},
          {text: '"I need a call on pricing."', start: 5.47, end: 6.8, key: 'pricing."', se: 6.57},
          {text: '"I want to talk about next year."', start: 6.84, end: 8.9, key: 'next year."', se: 8.04},
        ]}
      >
        <Person x={150} shirt={SK.red} facing={1} front={{x: 150, y: 196 + tap}} back={{x: 110, y: 200 - tap}} mood={t2 < 1.5 ? 'flat' : t2 < 2.8 ? 'worried' : 'smile'} look={0.5} seed={1} />
        <Desk x={40} w={250} top={980} />
        <Laptop x={170} y={976} w={170} />
        {note > 0 ? (
          <g opacity={note} transform={`translate(570 640) rotate(-4) scale(${0.8 + 0.2 * note})`}>
            <rect x={-196} y={-76} width={400} height={150} rx={6} fill="#000" opacity={0.3} filter="url(#sk-shadow)" />
            <rect x={-200} y={-80} width={400} height={150} fill="#f3df8a" stroke={SK.ink} strokeWidth={7} />
            <Txt x={0} y={-10} size={38} anchor="middle">
              Wait for
            </Txt>
            <Txt x={0} y={40} size={38} anchor="middle">
              next week...
            </Txt>
            <Scribble x1={-170} x2={170} y={0} p={strike} w={12} />
          </g>
        ) : null}
        <Email t={t} />
        {stamp > 0 ? (
          <g transform={`translate(850 958) rotate(-6) scale(${0.6 + 0.4 * stamp})`} opacity={stamp}>
            <rect x={-110} y={-44} width={220} height={88} rx={14} fill={SK.amber} stroke={SK.ink} strokeWidth={8} />
            <Txt x={0} y={18} size={50} anchor="middle">
              SENT
            </Txt>
          </g>
        ) : null}
      </Shell>
      <Sfx at={0.45} name="pop" volume={0.18} />
      <Sfx at={1.5} name="snip" volume={0.2} />
      <Sfx at={2.8} name="whoosh" volume={0.16} />
      <Sfx at={4.39} name="click" volume={0.14} />
      <Sfx at={5.47} name="click" volume={0.14} />
      <Sfx at={6.84} name="click" volume={0.14} />
      <Sfx at={8.05} name="hit" volume={0.2} />
    </>
  );
};
