import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {Check, Desk, Laptop, Person, SK, Scribble, Txt, useT2} from './stick';

/* 3. Move one. Your thought cloud "They'll remember." gets scribbled out. An email slides in, stamped TODAY,
   and its lines type in with the voice: Thanks for today. To confirm: senior in March, if I lead the launch.
   An amber SENT stamp lands. */
const POP = Easing.bezier(0.3, 1.4, 0.5, 1);
const LX = 400;
const LINES = [
  {y: 720, text: 'Thanks for today.', at: 4.66, c: SK.ink},
  {y: 800, text: 'To confirm: senior in March,', at: 5.75, c: SK.ink},
  {y: 868, text: 'if I lead the launch.', at: 7.3, c: SK.red},
];

const Email: React.FC<{t: number}> = ({t}) => {
  const p = interpolate(t, [3.45, 3.9], [0, 1], {...CL, easing: OUT});
  if (p <= 0) return null;
  const today = interpolate(t, [3.9, 4.2], [0, 1], {...CL, easing: POP});
  return (
    <g transform={`translate(${(1 - p) * 700} 0)`}>
      <rect x={396} y={486} width={640} height={450} rx={14} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
      <rect x={370} y={460} width={650} height={450} rx={14} fill={SK.white} stroke={SK.ink} strokeWidth={9} />
      <path d="M374,464 H1016 V518 H374 Z" fill={SK.ink} />
      <Txt x={LX} y={502} size={30} color={SK.white} weight={800}>
        New email
      </Txt>
      <Txt x={LX} y={568} size={30} weight={700} color="#6b665c">
        To: Boss
      </Txt>
      <Txt x={LX} y={612} size={30} weight={700} color="#6b665c">
        Subject: Today's chat
      </Txt>
      <path d={`M${LX},632 H990`} stroke="#cfc8b8" strokeWidth={4} />
      {today > 0 ? (
        <g transform={`translate(905 586) rotate(6) scale(${today})`}>
          <rect x={-74} y={-26} width={148} height={52} rx={26} fill={SK.green} stroke={SK.ink} strokeWidth={6} />
          <Txt x={0} y={11} size={30} anchor="middle" color={SK.white}>
            TODAY
          </Txt>
        </g>
      ) : null}
      {LINES.map((l, i) => {
        const o = interpolate(t, [l.at, l.at + 0.35], [0, 1], {...CL, easing: OUT});
        return (
          <g key={i} opacity={o} transform={`translate(${(1 - o) * -16} 0)`}>
            <Txt x={LX} y={l.y} size={38} weight={800} color={l.c}>
              {l.text}
            </Txt>
          </g>
        );
      })}
    </g>
  );
};

export const Move1: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const cloud = interpolate(t, [0.6, 0.95], [0, 1], {...CL, easing: POP}) * interpolate(t, [3.0, 3.3], [1, 0], CL);
  const strike = interpolate(t, [2.0, 2.45], [0, 1], {...CL, easing: INOUT});
  const typing = t2 > 3.9 && t2 < 8.6;
  const tap = typing ? Math.sin(t2 * 26) * 10 : 0;
  const stamp = interpolate(t, [8.6, 8.9], [0, 1], {...CL, easing: POP});
  return (
    <>
      <Shell
        label={{n: 'MOVE 1', title: 'Write it the same day'}}
        shots={[
          {t: 0, x: 400, y: 800, z: 1.04},
          {t: 3.3, x: 540, y: 800, z: 1.0},
          {t: 6.5, x: 620, y: 780, z: 1.03},
          {t: 9.3, x: 620, y: 780, z: 1.03},
        ]}
        caps={[
          {text: 'Move one: write it down the same day.', start: 0.71, end: 3.4, key: 'same day.', se: 3.14},
          {text: 'Send a short email:', start: 3.47, end: 4.6, key: 'email:', se: 4.19},
          {text: '"Thanks for today.', start: 4.66, end: 5.55, key: 'today.', se: 5.44},
          {text: "To confirm, I'm up for senior in March if I lead the launch.\"", start: 5.6, end: 9.3, key: 'senior March lead', se: 8.47},
        ]}
      >
        <Person x={150} shirt={SK.red} facing={1} front={typing ? {x: 150, y: 196 + tap} : undefined} back={typing ? {x: 110, y: 200 - tap} : undefined} mood={t2 < 2.0 ? 'smile' : t2 < 3.5 ? 'worried' : t2 < 8.6 ? 'flat' : 'smug'} look={0.5} seed={1} />
        <Desk x={40} w={250} top={980} />
        <Laptop x={170} y={976} w={170} />
        {cloud > 0 ? (
          <g opacity={cloud} transform={`translate(330 500) scale(${0.85 + 0.15 * cloud})`}>
            <rect x={-246} y={-54} width={500} height={110} rx={55} fill="#000" opacity={0.25} filter="url(#sk-shadow)" />
            <rect x={-256} y={-66} width={500} height={110} rx={55} fill={SK.white} stroke={SK.ink} strokeWidth={8} />
            <circle cx={-150} cy={62} r={13} fill={SK.white} stroke={SK.ink} strokeWidth={6} />
            <circle cx={-168} cy={80} r={8} fill={SK.white} stroke={SK.ink} strokeWidth={5} />
            <Txt x={-6} y={4} size={42} anchor="middle">
              They'll remember.
            </Txt>
            <Scribble x1={-216} x2={204} y={-10} p={strike} w={12} />
          </g>
        ) : null}
        <Email t={t} />
        <Check x={940} y={850} p={interpolate(t, [8.0, 8.3], [0, 1], CL)} color={SK.green} s={0.8} />
        {stamp > 0 ? (
          <g transform={`translate(860 960) rotate(-6) scale(${0.6 + 0.4 * stamp})`} opacity={stamp}>
            <rect x={-110} y={-44} width={220} height={88} rx={14} fill={SK.amber} stroke={SK.ink} strokeWidth={8} />
            <Txt x={0} y={18} size={50} anchor="middle">
              SENT
            </Txt>
          </g>
        ) : null}
      </Shell>
      <Sfx at={0.6} name="pop" volume={0.16} />
      <Sfx at={2.0} name="snip" volume={0.2} />
      <Sfx at={3.45} name="whoosh" volume={0.16} />
      <Sfx at={4.66} name="click" volume={0.14} />
      <Sfx at={5.75} name="click" volume={0.14} />
      <Sfx at={7.3} name="click" volume={0.14} />
      <Sfx at={8.6} name="send" volume={0.2} />
    </>
  );
};
