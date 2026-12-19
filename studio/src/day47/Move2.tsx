import React from 'react';
import {interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, useT} from './kit';
import {Shell} from './shell';
import {POP} from './Hook';
import {Stamp} from './Rule';
import {Bubble, Check, Person, SK, Txt, useT2} from './stick';

/* 4. Move two. An empty "NEXT YEAR'S TARGET" card drops in between you and the boss. You ask "What puts me in the
   top group by June?", then the card fills in (top group by June highlighted, signed by both) and an amber
   IN WRITING stamp lands on it. */
const CX = 290;
const CW = 500;
const CY = 640;
const ROWS = ['Top group by June', 'Lead the Q1 launch', 'Signed: you + boss'];

export const Move2: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const card = interpolate(t, [0.6, 1.05], [0, 1], {...CL, easing: POP});
  const ask = interpolate(t, [3.28, 3.58], [0, 1], {...CL, easing: POP}) * interpolate(t, [5.2, 5.4], [1, 0], CL);
  const rows = ROWS.map((_, i) => interpolate(t, [5.4 + i * 0.22, 5.65 + i * 0.22], [0, 1], CL));
  const hl = interpolate(t, [5.6, 6.0], [0, 1], {...CL, easing: INOUT});
  const stamp = interpolate(t, [6.1, 6.4], [0, 1], {...CL, easing: POP});
  const talk = t2 > 3.28 && t2 < 5.95 ? Math.sin(t2 * 9) * 22 : 0;
  const nod = t2 > 5.4 ? Math.sin(t2 * 14) * 0.5 : 0;
  return (
    <>
      <Shell
        label={{n: 'MOVE 2', title: "Lock in next year's target"}}
        shots={[
          {t: 0, x: 540, y: 800, z: 1.0},
          {t: 3.2, x: 500, y: 800, z: 1.04},
          {t: 5.4, x: 540, y: 810, z: 1.05},
          {t: 6.8, x: 540, y: 810, z: 1.05},
        ]}
        caps={[
          {text: "Move two: lock in next year's target.", start: 0.4, end: 3.2, key: "next year's target.", se: 2.58},
          {text: '"What puts me in the top group by June?', start: 3.24, end: 5.32, key: 'top group June?', se: 4.78},
          {text: 'Let\'s write it down."', start: 5.36, end: 6.8, key: 'down."', se: 5.95},
        ]}
      >
        <Person x={170} shirt={SK.red} facing={1} front={{x: 90 + talk * 0.5, y: 160 - talk}} mood="smile" seed={1} />
        <Person x={910} shirt={SK.navy} facing={-1} mood={t2 < 5.4 ? 'flat' : 'smile'} look={nod - 0.2} seed={2} />
        {card > 0 ? (
          <g transform={`translate(0 ${(1 - card) * -360}) rotate(${(1 - card) * -7} 540 ${CY + 160})`}>
            <rect x={CX + 12} y={CY + 12} width={CW} height={330} rx={14} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
            <rect x={CX} y={CY} width={CW} height={330} rx={14} fill={SK.white} stroke={SK.ink} strokeWidth={8} />
            <path d={`M${CX + 4},${CY + 4} H${CX + CW - 4} V${CY + 66} H${CX + 4} Z`} fill={SK.amber} />
            <path d={`M${CX + 4},${CY + 68} H${CX + CW - 4}`} stroke={SK.ink} strokeWidth={6} />
            <Txt x={CX + CW / 2} y={CY + 48} size={36} anchor="middle">
              {"NEXT YEAR'S TARGET"}
            </Txt>
            {ROWS.map((r, i) => {
              const y = CY + 140 + i * 72;
              return (
                <g key={r}>
                  <path d={`M${CX + 80},${y + 14} H${CX + CW - 30}`} stroke={SK.shade} strokeWidth={4} strokeDasharray="12 10" opacity={1 - rows[i]} />
                  <g opacity={rows[i]}>
                    {i === 0 ? <rect x={CX + 72} y={y - 38} width={330 * hl} height={50} rx={8} fill={SK.amber} opacity={0.9} /> : null}
                    <Check x={CX + 26} y={y - 14} p={rows[i]} color={SK.green} s={0.8} />
                    <Txt x={CX + 80} y={y} size={34}>
                      {r}
                    </Txt>
                  </g>
                </g>
              );
            })}
          </g>
        ) : null}
        <Bubble x={90} y={438} w={720} h={128} tx={230} ty={580} p={ask}>
          <Txt x={450} y={492} size={40} anchor="middle">
            What puts me in the
          </Txt>
          <Txt x={450} y={540} size={40} anchor="middle">
            top group by June?
          </Txt>
        </Bubble>
        {stamp > 0 ? <Stamp x={CX + CW / 2 + 90} y={CY + 334} text="IN WRITING" s={0.72 * (1.5 - 0.5 * stamp)} rot={7} w={250} /> : null}
      </Shell>
      <Sfx at={0.6} name="whoosh" volume={0.14} />
      <Sfx at={3.28} name="pop" volume={0.18} />
      <Sfx at={5.4} name="blip" volume={0.14} />
      <Sfx at={5.85} name="blip" volume={0.14} />
      <Sfx at={6.1} name="hit" volume={0.24} />
    </>
  );
};
