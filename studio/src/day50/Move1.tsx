import React from 'react';
import {interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {POP} from './Hook';
import {Bubble, Check, FLOOR, Person, SK, Scribble, Txt, useT2} from './stick';

export const ROWS = ['Owns clients', 'Runs the report', 'Trains new hires', 'Presents to VP', 'Sets targets'];

/** The job description for the title, on a flip chart stand between the two characters. */
export const JobPage: React.FC<{p: number; rp?: number[]; ticks?: number[]; empty?: number; hl?: number}> = ({p, rp = [], ticks = [], empty = 0, hl = 0}) => {
  if (p <= 0) return null;
  const X = 320;
  const W = 440;
  const Y = 650;
  const H = 86 + ROWS.length * 66;
  return (
    <g opacity={p} transform={`translate(${(1 - p) * 120} 0)`}>
      <path d={`M${X + 90},${FLOOR + 2} L${X + 130},${Y + H - 10} M${X + W - 90},${FLOOR + 2} L${X + W - 130},${Y + H - 10}`} stroke={SK.ink} strokeWidth={12} strokeLinecap="round" />
      <rect x={X + 12} y={Y + 12} width={W} height={H} rx={14} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
      <rect x={X} y={Y} width={W} height={H} rx={14} fill={SK.white} stroke={SK.ink} strokeWidth={8} />
      <path d={`M${X + 4},${Y + 4} H${X + W - 4} V${Y + 60} H${X + 4} Z`} fill={SK.amber} />
      <path d={`M${X + 4},${Y + 62} H${X + W - 4}`} stroke={SK.ink} strokeWidth={6} />
      <Txt x={X + W / 2} y={Y + 44} size={32} anchor="middle">
        SENIOR ANALYST
      </Txt>
      {ROWS.map((r, i) => {
        const y = Y + 116 + i * 66;
        return (
          <g key={r} opacity={rp[i] ?? 1}>
            {i < 4 && hl > 0 ? <rect x={X + 70} y={y - 36} width={320 * hl} height={48} rx={8} fill={SK.amber} opacity={0.55} /> : null}
            <rect x={X + 22} y={y - 34} width={38} height={38} rx={6} fill="none" stroke={i === 4 && empty > 0 ? SK.red : SK.ink} strokeWidth={5} />
            <Check x={X + 26} y={y - 18} p={ticks[i] ?? 0} color={SK.green} s={0.7} />
            <Txt x={X + 76} y={y} size={32} weight={800}>
              {r}
            </Txt>
          </g>
        );
      })}
    </g>
  );
};

/* 3. Move one. Your "Why did Sam get it?" gets scribbled out. Then "Can you send me what a senior analyst is
   expected to do?"; the boss nods and the SENIOR ANALYST job description slides in between you, row by row. */
export const Move1: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const bad = interpolate(t, [0.6, 0.9], [0, 1], {...CL, easing: POP}) * interpolate(t, [2.3, 2.5], [1, 0], CL);
  const strike = interpolate(t, [1.3, 1.8], [0, 1], {...CL, easing: INOUT});
  const q = interpolate(t, [2.55, 2.85], [0, 1], {...CL, easing: POP});
  const page = interpolate(t, [4.4, 4.9], [0, 1], {...CL, easing: OUT});
  const rp = ROWS.map((_, i) => interpolate(t, [4.8 + i * 0.15, 5.0 + i * 0.15], [0, 1], CL));
  const talk = (t2 > 0.6 && t2 < 1.8) || (t2 > 2.55 && t2 < 5.3) ? Math.sin(t2 * 9) * 22 : 0;
  const nod = t2 > 4.3;
  return (
    <>
      <Shell
        label={{n: 'MOVE 1', title: 'Ask what the title means'}}
        shots={[
          {t: 0, x: 540, y: 800, z: 1.0},
          {t: 2.5, x: 500, y: 800, z: 1.04},
          {t: 4.4, x: 540, y: 820, z: 1.02},
          {t: 6.2, x: 540, y: 820, z: 1.03},
        ]}
        caps={[
          {text: 'Move one: ask what the title means.', start: 0.3, end: 2.45, key: 'title means.', se: 2.14},
          {text: '"Can you send me what a senior analyst is expected to do?"', start: 2.5, end: 6.2, key: 'senior analyst expected', se: 5.36},
        ]}
      >
        <JobPage p={page} rp={rp} />
        <Person x={170} shirt={SK.red} facing={1} front={{x: 90 + talk * 0.5, y: 160 - talk}} mood={t2 < 2.5 ? 'worried' : 'smile'} brow={t2 < 2.5 ? 0.5 : 0} seed={1} />
        <Person x={910} shirt={SK.navy} facing={-1} front={nod ? {x: 150, y: 150} : undefined} mood={nod ? 'smile' : 'flat'} look={-0.2} seed={2} />
        <Bubble x={90} y={444} w={500} h={110} tx={220} ty={580} p={bad}>
          <Txt x={340} y={514} size={42} anchor="middle">
            Why did Sam get it?
          </Txt>
          <Scribble x1={130} x2={550} y={500} p={strike} w={12} />
        </Bubble>
        <Bubble x={70} y={438} w={760} h={128} tx={230} ty={580} p={q}>
          <Txt x={450} y={492} size={38} anchor="middle">
            Can you send me what a senior
          </Txt>
          <Txt x={450} y={540} size={38} anchor="middle">
            analyst is expected to do?
          </Txt>
        </Bubble>
      </Shell>
      <Sfx at={0.6} name="pop" volume={0.18} />
      <Sfx at={1.3} name="snip" volume={0.2} />
      <Sfx at={2.55} name="pop" volume={0.18} />
      <Sfx at={4.4} name="whoosh" volume={0.12} />
    </>
  );
};
