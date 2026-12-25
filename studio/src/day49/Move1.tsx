import React from 'react';
import {interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {POP} from './Hook';
import {Bubble, Check, FLOOR, Person, SK, Scribble, Txt, useT2} from './stick';

/** A flip chart on a stand between the two characters, with a coloured header and rows. */
export const Chart: React.FC<{p: number; head: string; hdr: string; rows: string[]; rp: number[]; hl?: number; hlp?: number; ticks?: number[]}> = ({p, head, hdr, rows, rp, hl = -1, hlp = 0, ticks = []}) => {
  if (p <= 0) return null;
  const X = 300;
  const W = 480;
  const Y = 760;
  const H = 80 + rows.length * 76;
  return (
    <g opacity={p} transform={`translate(0 ${(1 - p) * 40})`}>
      <path d={`M${X + 90},${FLOOR + 2} L${X + 140},${Y + H - 10} M${X + W - 90},${FLOOR + 2} L${X + W - 140},${Y + H - 10}`} stroke={SK.ink} strokeWidth={12} strokeLinecap="round" />
      <rect x={X + 12} y={Y + 12} width={W} height={H} rx={14} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
      <rect x={X} y={Y} width={W} height={H} rx={14} fill={SK.white} stroke={SK.ink} strokeWidth={8} />
      <path d={`M${X + 4},${Y + 4} H${X + W - 4} V${Y + 60} H${X + 4} Z`} fill={hdr} />
      <path d={`M${X + 4},${Y + 62} H${X + W - 4}`} stroke={SK.ink} strokeWidth={6} />
      <Txt x={X + W / 2} y={Y + 45} size={32} anchor="middle" color={SK.white}>
        {head}
      </Txt>
      {rows.map((r, i) => {
        const y = Y + 122 + i * 76;
        return (
          <g key={r} opacity={rp[i] ?? 1}>
            {i === hl ? <rect x={X + 66} y={y - 40} width={390 * hlp} height={54} rx={8} fill={SK.amber} opacity={0.9} /> : null}
            <Check x={X + 22} y={y - 16} p={ticks[i] ?? rp[i] ?? 1} color={SK.green} s={0.8} />
            <Txt x={X + 74} y={y} size={36}>
              {r}
            </Txt>
          </g>
        );
      })}
    </g>
  );
};

/* 3. Move one. The launch plan sits on a flip chart with two rows, both Sam's. Your "Okay, no problem." gets
   scribbled out. Then "The launch runs through billing, and billing's mine." and "Can I own that part?"; the boss
   nods and a third row, Billing: you, appears with the amber highlight. */
const ROWS = ['Design: Sam', 'Rollout: Sam', 'Billing: you'];

export const Move1: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const chart = interpolate(t, [0.3, 0.7], [0, 1], {...CL, easing: OUT});
  const bad = interpolate(t, [0.9, 1.2], [0, 1], {...CL, easing: POP}) * interpolate(t, [3.3, 3.5], [1, 0], CL);
  const strike = interpolate(t, [1.7, 2.2], [0, 1], {...CL, easing: INOUT});
  const q1 = interpolate(t, [3.7, 4.0], [0, 1], {...CL, easing: POP}) * interpolate(t, [6.45, 6.6], [1, 0], CL);
  const q2 = interpolate(t, [6.6, 6.9], [0, 1], {...CL, easing: POP});
  const rp = [1, 1, interpolate(t, [7.1, 7.4], [0, 1], CL)];
  const hl = interpolate(t, [7.35, 7.75], [0, 1], {...CL, easing: INOUT});
  const talk = (t2 > 0.9 && t2 < 2.2) || (t2 > 3.7 && t2 < 7.7) ? Math.sin(t2 * 9) * 22 : 0;
  const nod = t2 > 7.1;
  return (
    <>
      <Shell
        label={{n: 'MOVE 1', title: 'Ask for one piece'}}
        shots={[
          {t: 0, x: 540, y: 800, z: 1.0},
          {t: 3.7, x: 480, y: 800, z: 1.05},
          {t: 7.0, x: 540, y: 820, z: 1.03},
          {t: 8.5, x: 540, y: 820, z: 1.04},
        ]}
        caps={[
          {text: 'Move one: ask for one piece of the launch.', start: 0.4, end: 3.7, key: 'one piece', se: 3.13},
          {text: '"The launch runs through billing, and billing\'s mine.', start: 3.72, end: 6.6, key: 'billing mine.', se: 6.27},
          {text: 'Can I own that part?"', start: 6.62, end: 8.5, key: 'own part?"', se: 7.68},
        ]}
      >
        <Chart p={chart} head="LAUNCH PLAN" hdr={SK.navy} rows={ROWS} rp={rp} hl={2} hlp={hl} />
        <Person x={170} shirt={SK.red} facing={1} front={{x: 90 + talk * 0.5, y: 160 - talk}} mood={t2 < 3.7 ? 'flat' : 'smile'} seed={1} />
        <Person x={910} shirt={SK.navy} facing={-1} front={nod ? {x: 150, y: 120} : undefined} mood={nod ? 'smile' : 'flat'} look={-0.2} seed={2} />
        <Bubble x={90} y={444} w={520} h={110} tx={220} ty={580} p={bad}>
          <Txt x={350} y={514} size={42} anchor="middle">
            Okay, no problem.
          </Txt>
          <Scribble x1={140} x2={560} y={500} p={strike} w={12} />
        </Bubble>
        <Bubble x={70} y={438} w={760} h={128} tx={230} ty={580} p={q1}>
          <Txt x={450} y={492} size={38} anchor="middle">
            The launch runs through billing,
          </Txt>
          <Txt x={450} y={540} size={38} anchor="middle">
            and billing's mine.
          </Txt>
        </Bubble>
        <Bubble x={90} y={444} w={540} h={110} tx={230} ty={580} p={q2}>
          <Txt x={360} y={514} size={42} anchor="middle">
            Can I own that part?
          </Txt>
        </Bubble>
      </Shell>
      <Sfx at={0.3} name="whoosh" volume={0.1} />
      <Sfx at={0.9} name="pop" volume={0.18} />
      <Sfx at={1.7} name="snip" volume={0.2} />
      <Sfx at={3.7} name="pop" volume={0.18} />
      <Sfx at={6.6} name="pop" volume={0.16} />
      <Sfx at={7.35} name="ring" volume={0.14} />
    </>
  );
};
