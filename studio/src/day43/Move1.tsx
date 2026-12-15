import React from 'react';
import {interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {POP} from './Hook';
import {Bubble, Check, FLOOR, Person, SK, Scribble, Txt, useT2} from './stick';

/* 3. Move one. Your quick "Yes, no problem!" gets scribbled out. A balance scale appears between you and the boss:
   QUICK TASK on one pan, CLIENT REPORT on the other. You say the trade-off line; the scale rocks while the boss
   thinks, then he picks the client report (it drops, amber check). */
const CX = 580;

const Folder: React.FC<{x: number; y: number; l1: string; l2?: string; color?: string}> = ({x, y, l1, l2, color = SK.ink}) => (
  <g>
    <path d={`M${x - 95},${y} v-120 h50 l14,-18 h40 l14,18 h72 v120 Z`} fill="#e3c47c" stroke={SK.ink} strokeWidth={8} strokeLinejoin="round" />
    <Txt x={x} y={l2 ? y - 66 : y - 46} size={30} anchor="middle" color={color}>
      {l1}
    </Txt>
    {l2 ? (
      <Txt x={x} y={y - 30} size={30} anchor="middle" color={color}>
        {l2}
      </Txt>
    ) : null}
  </g>
);

const Scale: React.FC<{p: number; tilt: number; pick: number}> = ({p, tilt, pick}) => {
  if (p <= 0) return null;
  const a = (tilt * Math.PI) / 180;
  const L = 130;
  const top = 760;
  const lx = CX - Math.cos(a) * L;
  const ly = top - Math.sin(a) * L;
  const rx = CX + Math.cos(a) * L;
  const ry = top + Math.sin(a) * L;
  const pan = (x: number, y: number) => (
    <g>
      <path d={`M${x},${y} L${x - 70},${y + 120} M${x},${y} L${x + 70},${y + 120}`} stroke={SK.ink} strokeWidth={5} />
      <path d={`M${x - 100},${y + 120} Q${x},${y + 160} ${x + 100},${y + 120} Z`} fill={SK.white} stroke={SK.ink} strokeWidth={8} strokeLinejoin="round" />
    </g>
  );
  return (
    <g opacity={p} transform={`translate(0 ${(1 - p) * 40})`}>
      <rect x={CX - 70} y={FLOOR - 20} width={140} height={22} rx={6} fill={SK.ink} />
      <path d={`M${CX},${FLOOR - 20} V${top}`} stroke={SK.ink} strokeWidth={12} strokeLinecap="round" />
      <path d={`M${lx},${ly} L${rx},${ry}`} stroke={SK.ink} strokeWidth={12} strokeLinecap="round" />
      <circle cx={CX} cy={top} r={14} fill={SK.amber} stroke={SK.ink} strokeWidth={6} />
      {pan(lx, ly)}
      {pan(rx, ry)}
      <Folder x={lx} y={ly + 122} l1="QUICK" l2="TASK" color={SK.red} />
      <Folder x={rx} y={ry + 122} l1="CLIENT" l2="REPORT" />
      <Check x={rx - 24} y={ry + 172} p={pick} color={SK.amber} s={1.4} />
    </g>
  );
};

export const Move1: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const yes = interpolate(t, [0.7, 1.0], [0, 1], {...CL, easing: POP}) * interpolate(t, [2.55, 2.75], [1, 0], CL);
  const strike = interpolate(t, [1.5, 2.0], [0, 1], {...CL, easing: INOUT});
  const scale = interpolate(t, [2.85, 3.3], [0, 1], {...CL, easing: OUT});
  const b1 = interpolate(t, [3.96, 4.3], [0, 1], {...CL, easing: POP}) * interpolate(t, [6.75, 6.9], [1, 0], CL);
  const b2 = interpolate(t, [6.9, 7.2], [0, 1], {...CL, easing: POP});
  const pick = interpolate(t, [7.95, 8.35], [0, 1], {...CL, easing: INOUT});
  const rock = t2 > 3.3 && t2 < 7.9 ? Math.sin(t2 * 3.2) * 7 : 0;
  const tilt = rock + interpolate(t, [7.9, 8.3], [0, 16], {...CL, easing: POP});
  const point = interpolate(t2, [7.8, 8.1], [0, 1], {...CL, easing: OUT});
  const bossFront = {x: interpolate(point, [0, 1], [74, 210]), y: interpolate(point, [0, 1], [270, 120])};
  const talk = (t2 > 3.96 && t2 < 6.7) || (t2 > 6.95 && t2 < 7.8) ? Math.sin(t2 * 9) * 26 : 0;
  return (
    <>
      <Shell
        label={{n: 'MOVE 1', title: 'Give the trade-off'}}
        shots={[
          {t: 0, x: 380, y: 800, z: 1.06},
          {t: 2.6, x: 540, y: 810, z: 1.0},
          {t: 7.6, x: 560, y: 810, z: 1.0},
          {t: 8.7, x: 600, y: 820, z: 1.04},
        ]}
        caps={[
          {text: "Move one: don't just say yes.", start: 0.58, end: 2.8, key: "don't yes.", se: 2.52},
          {text: 'Give the trade-off.', start: 2.86, end: 3.9, key: 'trade-off.', se: 3.63},
          {text: '"Sure, but the client report slips to January.', start: 3.96, end: 6.9, key: 'January.', se: 6.59},
          {text: 'Which one matters more?"', start: 6.95, end: 8.6, key: 'matters', se: 7.78},
        ]}
      >
        <Person x={230} shirt={SK.red} facing={1} front={{x: 90 + talk * 0.5, y: 150 - talk}} mood={t2 < 1.5 ? 'smile' : t2 < 3.9 ? 'worried' : 'smile'} seed={1} />
        <Person x={900} shirt={SK.navy} facing={-1} front={bossFront} mood={t2 < 2.6 ? 'smug' : t2 < 6.9 ? 'flat' : t2 < 7.9 ? 'worried' : 'smile'} brow={t2 > 6.9 && t2 < 7.9 ? 0.7 : 0} look={t2 > 6.9 && t2 < 7.9 ? Math.sin(t2 * 5) * 0.8 : 0} seed={2} />
        <Scale p={scale} tilt={tilt} pick={pick} />
        <Bubble x={70} y={440} w={560} h={110} tx={250} ty={588} p={yes}>
          <Txt x={350} y={510} size={42} anchor="middle">
            Yes, no problem!
          </Txt>
          <Scribble x1={110} x2={590} y={496} p={strike} w={12} />
        </Bubble>
        <Bubble x={60} y={438} w={760} h={140} tx={250} ty={590} p={b1}>
          <Txt x={440} y={496} size={38} anchor="middle">
            Sure, but the client report
          </Txt>
          <Txt x={440} y={548} size={38} anchor="middle" color={SK.red}>
            slips to January.
          </Txt>
        </Bubble>
        <Bubble x={60} y={448} w={680} h={110} tx={250} ty={590} p={b2}>
          <rect x={112} y={478} width={576} height={54} rx={8} fill={SK.amber} opacity={0.85 * b2} />
          <Txt x={400} y={518} size={42} anchor="middle">
            Which one matters more?
          </Txt>
        </Bubble>
      </Shell>
      <Sfx at={0.7} name="pop" volume={0.18} />
      <Sfx at={1.5} name="snip" volume={0.2} />
      <Sfx at={2.85} name="whoosh" volume={0.12} />
      <Sfx at={3.96} name="pop" volume={0.2} />
      <Sfx at={6.9} name="pop" volume={0.2} />
      <Sfx at={7.95} name="ping" volume={0.2} />
    </>
  );
};
