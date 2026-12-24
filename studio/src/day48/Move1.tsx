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

/* 3. Move one. Your quiet "Okay, sure." gets scribbled out. Then "Before I sign off, what's behind the jump?" and
   "Is it the new accounts?"; the boss flips up a chart BEHIND THE +33% with two rows, the first highlighted. */
const ROWS = ['3 new accounts', 'Price rise'];

export const Move1: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const bad = interpolate(t, [0.9, 1.2], [0, 1], {...CL, easing: POP}) * interpolate(t, [2.75, 2.95], [1, 0], CL);
  const strike = interpolate(t, [1.7, 2.2], [0, 1], {...CL, easing: INOUT});
  const q1 = interpolate(t, [3.05, 3.35], [0, 1], {...CL, easing: POP}) * interpolate(t, [5.3, 5.45], [1, 0], CL);
  const q2 = interpolate(t, [5.45, 5.75], [0, 1], {...CL, easing: POP});
  const chart = interpolate(t, [5.9, 6.3], [0, 1], {...CL, easing: OUT});
  const rp = ROWS.map((_, i) => interpolate(t, [6.1 + i * 0.25, 6.35 + i * 0.25], [0, 1], CL));
  const hl = interpolate(t, [6.6, 7.0], [0, 1], {...CL, easing: INOUT});
  const talk = (t2 > 0.9 && t2 < 2.2) || (t2 > 3.05 && t2 < 6.3) ? Math.sin(t2 * 9) * 22 : 0;
  return (
    <>
      <Shell
        label={{n: 'MOVE 1', title: 'Ask where it came from'}}
        shots={[
          {t: 0, x: 540, y: 800, z: 1.0},
          {t: 2.8, x: 470, y: 800, z: 1.05},
          {t: 5.9, x: 540, y: 820, z: 1.03},
          {t: 7.2, x: 540, y: 820, z: 1.04},
        ]}
        caps={[
          {text: 'Move one: ask where the number came from.', start: 0.4, end: 3.05, key: 'where came from.', se: 2.38},
          {text: '"Before I sign off, what\'s behind the jump?', start: 3.1, end: 5.4, key: 'behind jump?', se: 5.13},
          {text: 'Is it the new accounts?"', start: 5.42, end: 7.2, key: 'new accounts?"', se: 6.3},
        ]}
      >
        <Chart p={chart} head="BEHIND THE +33%" hdr={SK.navy} rows={ROWS} rp={rp} hl={0} hlp={hl} />
        <Person x={170} shirt={SK.red} facing={1} front={{x: 90 + talk * 0.5, y: 160 - talk}} mood={t2 < 3.05 ? 'flat' : 'smile'} seed={1} />
        <Person x={910} shirt={SK.navy} facing={-1} front={t2 > 5.9 ? {x: 150, y: 120} : undefined} mood={t2 < 3.05 ? 'smile' : t2 < 5.9 ? 'flat' : 'smile'} look={-0.2} seed={2} />
        <Bubble x={90} y={444} w={500} h={110} tx={220} ty={580} p={bad}>
          <Txt x={340} y={514} size={42} anchor="middle">
            Okay, sure.
          </Txt>
          <Scribble x1={170} x2={510} y={500} p={strike} w={12} />
        </Bubble>
        <Bubble x={90} y={438} w={720} h={128} tx={230} ty={580} p={q1}>
          <Txt x={450} y={492} size={38} anchor="middle">
            Before I sign off, what's
          </Txt>
          <Txt x={450} y={540} size={38} anchor="middle">
            behind the jump?
          </Txt>
        </Bubble>
        <Bubble x={90} y={444} w={600} h={110} tx={230} ty={580} p={q2 * interpolate(t, [7.0, 7.2], [1, 1], CL)}>
          <Txt x={390} y={514} size={42} anchor="middle">
            Is it the new accounts?
          </Txt>
        </Bubble>
      </Shell>
      <Sfx at={0.9} name="pop" volume={0.18} />
      <Sfx at={1.7} name="snip" volume={0.2} />
      <Sfx at={3.05} name="pop" volume={0.18} />
      <Sfx at={5.45} name="pop" volume={0.16} />
      <Sfx at={5.9} name="whoosh" volume={0.12} />
      <Sfx at={6.6} name="blip" volume={0.14} />
    </>
  );
};
