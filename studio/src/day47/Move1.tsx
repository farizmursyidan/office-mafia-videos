import React from 'react';
import {interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {POP} from './Hook';
import {Bubble, Check, Person, SK, Scribble, Txt, useT2} from './stick';

/* 3. Move one. Your "Why did I get less?!" gets scribbled out. Then the calm question "Can you walk me through how
   bonuses were decided?" and the boss answers with a card HOW BONUSES WORK: three rules, the middle one highlighted. */
const EX = 240;
const EW = 600;
const ROWS = ['Revenue you moved', 'Wins your boss saw', 'Your rank on the team'];

export const Move1: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const bad = interpolate(t, [3.15, 3.45], [0, 1], {...CL, easing: POP}) * interpolate(t, [4.7, 4.9], [1, 0], CL);
  const strike = interpolate(t, [3.9, 4.4], [0, 1], {...CL, easing: INOUT});
  const good = interpolate(t, [4.98, 5.28], [0, 1], {...CL, easing: POP}) * interpolate(t, [6.75, 6.95], [1, 0], CL);
  const card = interpolate(t, [6.95, 7.35], [0, 1], {...CL, easing: OUT});
  const rows = ROWS.map((_, i) => interpolate(t, [7.2 + i * 0.22, 7.45 + i * 0.22], [0, 1], CL));
  const hl = interpolate(t, [7.9, 8.35], [0, 1], {...CL, easing: INOUT});
  const talk = (t2 > 3.15 && t2 < 4.4) || (t2 > 4.98 && t2 < 7.8) ? Math.sin(t2 * 9) * 22 : 0;
  const bossTalk = t2 > 7.0 ? Math.sin(t2 * 9) * 18 : 0;
  return (
    <>
      <Shell
        label={{n: 'MOVE 1', title: 'Ask how it was decided'}}
        shots={[
          {t: 0, x: 540, y: 800, z: 1.0},
          {t: 3.0, x: 440, y: 800, z: 1.05},
          {t: 6.9, x: 540, y: 790, z: 1.02},
          {t: 8.7, x: 540, y: 800, z: 1.03},
        ]}
        caps={[
          {text: 'Move one: ask how it was decided.', start: 0.4, end: 3.08, key: 'how it was decided.', se: 2.64},
          {text: 'Not, "Why did I get less?"', start: 3.12, end: 4.92, key: 'less?"', se: 4.4},
          {text: 'Say, "Can you walk me through how bonuses were decided this year?"', start: 4.95, end: 8.7, key: 'walk through decided', se: 7.8},
        ]}
      >
        <Person x={170} shirt={SK.red} facing={1} front={{x: 90 + talk * 0.5, y: 160 - talk}} mood={t2 < 3.15 ? 'flat' : t2 < 4.98 ? 'worried' : 'smile'} brow={t2 > 3.15 && t2 < 4.98 ? 0.7 : 0} seed={1} />
        <Person x={910} shirt={SK.navy} facing={-1} front={{x: 90 + bossTalk * 0.5, y: 160 - bossTalk}} mood={t2 < 3.15 ? 'flat' : t2 < 4.98 ? 'worried' : 'smile'} look={-0.2} seed={2} />
        <Bubble x={90} y={444} w={640} h={110} tx={220} ty={580} p={bad}>
          <Txt x={410} y={514} size={42} anchor="middle">
            Why did I get less?!
          </Txt>
          <Scribble x1={150} x2={670} y={500} p={strike} w={12} />
        </Bubble>
        <Bubble x={90} y={438} w={720} h={128} tx={230} ty={580} p={good}>
          <Txt x={450} y={492} size={38} anchor="middle">
            Can you walk me through how
          </Txt>
          <Txt x={450} y={540} size={38} anchor="middle">
            bonuses were decided?
          </Txt>
        </Bubble>
        {card > 0 ? (
          <g opacity={card} transform={`translate(0 ${(1 - card) * 40})`}>
            <rect x={EX + 12} y={452} width={EW} height={300} rx={16} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
            <rect x={EX} y={440} width={EW} height={300} rx={16} fill={SK.white} stroke={SK.ink} strokeWidth={8} />
            <path d={`M${EX + 4},${444} H${EX + EW - 4} V${502} H${EX + 4} Z`} fill={SK.navy} />
            <path d={`M${EX + 4},${504} H${EX + EW - 4}`} stroke={SK.ink} strokeWidth={6} />
            <Txt x={EX + 28} y={486} size={32} color={SK.white}>
              HOW BONUSES WORK
            </Txt>
            {ROWS.map((r, i) => {
              const y = 572 + i * 62;
              return (
                <g key={r} opacity={rows[i]}>
                  {i === 1 ? <rect x={EX + 76} y={y - 38} width={420 * hl} height={50} rx={8} fill={SK.amber} opacity={0.9} /> : null}
                  <Check x={EX + 28} y={y - 14} p={rows[i]} color={SK.green} s={0.8} />
                  <Txt x={EX + 84} y={y} size={36}>
                    {r}
                  </Txt>
                </g>
              );
            })}
          </g>
        ) : null}
      </Shell>
      <Sfx at={3.15} name="pop" volume={0.18} />
      <Sfx at={3.9} name="snip" volume={0.2} />
      <Sfx at={4.98} name="pop" volume={0.18} />
      <Sfx at={6.95} name="whoosh" volume={0.12} />
      <Sfx at={7.9} name="blip" volume={0.14} />
    </>
  );
};
