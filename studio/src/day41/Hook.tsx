import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {Bubble, FLOOR, Loop, Person, SK, Scribble, Txt, useT2} from './stick';

/* 1. Hook. Frame 0: a "1:1 WITH BOSS" wall calendar, weeks 1 and 2 already crossed out; the boss (navy) is drawing
   the red X on week 3. "Third week in a row": the three X's get circled and a "3 IN A ROW" tag drops in.
   "And you replied, No worries.": you (red) answer with a too-cheerful bubble while the boss looks smug. */
const POP = Easing.bezier(0.3, 1.4, 0.5, 1);
const BX = 905;
const K = 0.62;
const ROWS = [668, 758, 848];
const XC = 750;

const toRel = (hx: number, hy: number) => ({x: (BX - hx) / K, y: (hy - FLOOR + 10) / K + 744});

const RedX: React.FC<{cx: number; cy: number; a: number; b: number}> = ({cx, cy, a, b}) => (
  <g>
    {a > 0 ? <path d={`M${cx - 26},${cy - 26} L${cx - 26 + 52 * a},${cy - 26 + 52 * a}`} stroke={SK.red} strokeWidth={10} strokeLinecap="round" /> : null}
    {b > 0 ? <path d={`M${cx + 26},${cy - 26} L${cx + 26 - 52 * b},${cy - 26 + 52 * b}`} stroke={SK.red} strokeWidth={10} strokeLinecap="round" /> : null}
  </g>
);

const Board: React.FC<{t: number; a3: number; b3: number}> = ({t, a3, b3}) => {
  const strike3 = interpolate(t, [1.45, 1.8], [0, 1], {...CL, easing: INOUT});
  const ring = interpolate(t, [2.25, 2.9], [0, 1], {...CL, easing: INOUT});
  return (
    <g>
      <path d={`M340,950 L300,${FLOOR + 2} M750,950 L790,${FLOOR + 2}`} stroke={SK.ink} strokeWidth={13} strokeLinecap="round" />
      <rect x={326} y={486} width={470} height={480} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
      <rect x={300} y={460} width={490} height={490} rx={8} fill={SK.white} stroke={SK.ink} strokeWidth={10} />
      <rect x={290} y={446} width={510} height={30} rx={8} fill={SK.ink} />
      <Txt x={545} y={548} size={52} anchor="middle">
        1:1 WITH BOSS
      </Txt>
      <path d="M370,572 Q545,562 720,574" fill="none" stroke={SK.ink} strokeWidth={6} strokeLinecap="round" />
      {ROWS.map((y, i) => (
        <g key={y}>
          <Txt x={330} y={y} size={40} weight={900}>
            {`Week ${i + 1}`}
          </Txt>
          <Txt x={500} y={y} size={34} weight={700} color="#6b665c">
            Tue 10am
          </Txt>
          <Scribble x1={496} x2={666} y={y - 12} p={i < 2 ? 1 : strike3} w={7} />
          {i < 2 ? <RedX cx={XC} cy={y - 14} a={1} b={1} /> : <RedX cx={XC} cy={y - 14} a={a3} b={b3} />}
        </g>
      ))}
      <Loop cx={XC} cy={ROWS[1] - 14} rx={58} ry={150} p={ring} color={SK.red} w={8} />
    </g>
  );
};

export const Hook: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  // the boss draws the X on week 3: stroke one 0 to 0.6 s, stroke two 0.7 to 1.3 s
  const a3 = interpolate(t, [0, 0.6], [0.15, 1], {...CL, easing: INOUT});
  const b3 = interpolate(t, [0.7, 1.3], [0, 1], {...CL, easing: INOUT});
  const cy = ROWS[2] - 14;
  const tip =
    t2 < 0.65
      ? {x: XC - 26 + 52 * a3, y: cy - 26 + 52 * a3}
      : t2 < 0.7
        ? {x: XC + 26, y: cy - 26}
        : {x: XC + 26 - 52 * b3, y: cy - 26 + 52 * b3};
  const down = interpolate(t2, [1.5, 1.9], [0, 1], {...CL, easing: OUT});
  const rel = toRel(tip.x, tip.y);
  const front = {x: interpolate(down, [0, 1], [rel.x, 74]), y: interpolate(down, [0, 1], [rel.y, 270])};
  const marker = {x: BX - K * front.x, y: FLOOR - 10 + K * (front.y - 744)};
  const tag = interpolate(t, [2.4, 2.75], [0, 1], {...CL, easing: POP});
  const reply = interpolate(t, [4.4, 4.7], [0, 1], {...CL, easing: POP});
  const youMood = t2 < 2.3 ? 'flat' : t2 < 4.4 ? 'worried' : 'smile';
  const sweat = interpolate(t, [4.9, 5.2], [0, 1], {...CL, easing: OUT});
  return (
    <>
      <Shell
        shots={[
          {t: 0, x: 600, y: 780, z: 1.06},
          {t: 2.2, x: 540, y: 800, z: 1.0},
          {t: 3.4, x: 540, y: 800, z: 1.0},
          {t: 5.0, x: 300, y: 760, z: 1.05},
        ]}
        caps={[
          {text: 'Your boss just cancelled your one on one.', start: 0.05, end: 2.1, key: 'cancelled', se: 1.64},
          {text: 'Third week in a row.', start: 2.15, end: 3.35, key: 'Third row.', se: 2.92},
          {text: 'And you replied, "No worries."', start: 3.4, end: 5.9, key: '"No worries."', se: 5.21},
        ]}
      >
        <Board t={t} a3={a3} b3={b3} />
        <Person x={150} shirt={SK.red} facing={1} mood={youMood} look={0.6} brow={t2 > 2.3 && t2 < 4.4 ? 0.5 : 0} seed={1} />
        {sweat > 0 ? <path d={`M228,${600 + sweat * 14} q-12,22 0,30 q12,-8 0,-30 Z`} fill="#9fd0ea" stroke={SK.ink} strokeWidth={4} opacity={sweat} /> : null}
        <Person x={BX} shirt={SK.navy} facing={-1} front={front} mood={t2 > 2.4 ? 'smug' : 'flat'} look={t2 > 4.4 ? 0.8 : 0} seed={2} />
        {down < 0.5 ? <rect x={marker.x - 8} y={marker.y - 42} width={16} height={50} rx={5} fill={SK.red} stroke={SK.ink} strokeWidth={4} transform={`rotate(-25 ${marker.x} ${marker.y})`} /> : null}
        {tag > 0 ? (
          <g transform={`translate(800 430) rotate(${interpolate(tag, [0, 1], [-20, 7])}) scale(${tag})`}>
            <rect x={-142} y={-40} width={284} height={80} rx={14} fill={SK.red} stroke={SK.ink} strokeWidth={8} />
            <Txt x={0} y={15} size={42} anchor="middle" color={SK.white}>
              3 IN A ROW
            </Txt>
          </g>
        ) : null}
        <Bubble x={50} y={318} w={420} h={118} tx={190} ty={572} p={reply}>
          <Txt x={260} y={394} size={52} anchor="middle">
            No worries!
          </Txt>
        </Bubble>
      </Shell>
      <Sfx at={0.1} name="snip" volume={0.16} />
      <Sfx at={0.75} name="snip" volume={0.16} />
      <Sfx at={2.4} name="hit" volume={0.2} />
      <Sfx at={4.4} name="pop" volume={0.2} />
    </>
  );
};
