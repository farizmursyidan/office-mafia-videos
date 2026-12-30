import React from 'react';
import {interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, useT} from './kit';
import {Shell} from './shell';
import {POP} from './Hook';
import {Bubble, Check, Loop, Person, SK, Txt, useT2} from './stick';

/* 3. Move one. A JANUARY calendar on the wall: week one gets circled in red.
   You turn to your boss and ask in a bubble: "Can we decide by the 15th? Early tickets end then."
   The 15th gets an amber ring and the boss nods with a green tick. */
const CX = 70;
const CY = 640;
const CW = 330;

const Calendar: React.FC<{week: number; mid: number}> = ({week, mid}) => {
  const cell = (CW - 30) / 7;
  return (
    <g>
      <rect x={CX + 14} y={CY + 16} width={CW} height={380} rx={12} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
      <rect x={CX} y={CY} width={CW} height={380} rx={12} fill={SK.white} stroke={SK.ink} strokeWidth={9} />
      <path d={`M${CX + 5},${CY + 5} H${CX + CW - 5} V${CY + 70} H${CX + 5} Z`} fill={SK.red} />
      <path d={`M${CX},${CY + 70} H${CX + CW}`} stroke={SK.ink} strokeWidth={8} />
      <Txt x={CX + CW / 2} y={CY + 50} size={40} anchor="middle" color={SK.white}>
        JANUARY
      </Txt>
      {week > 0 ? <rect x={CX + 10} y={CY + 84} width={(CW - 20) * week} height={50} rx={10} fill={SK.red} opacity={0.22} stroke={SK.red} strokeWidth={6} /> : null}
      {Array.from({length: 28}, (_, i) => {
        const r = Math.floor(i / 7);
        const c = i % 7;
        const d = i + 1;
        return (
          <Txt key={i} x={CX + 15 + cell * c + cell / 2} y={CY + 120 + r * 70} size={d === 15 ? 32 : 26} anchor="middle" weight={d === 15 ? 900 : 700} color={d === 15 ? SK.red : SK.ink}>
            {String(d)}
          </Txt>
        );
      })}
      <Loop cx={CX + 15 + cell * 0 + cell / 2} cy={CY + 120 + 2 * 70 - 10} rx={30} ry={30} p={mid} color={SK.amber} w={8} />
    </g>
  );
};

export const Move1: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const week = interpolate(t, [1.5, 2.2], [0, 1], {...CL, easing: INOUT});
  const mid = interpolate(t, [5.2, 5.7], [0, 1], {...CL, easing: INOUT});
  const ask = interpolate(t, [3.75, 4.1], [0, 1], {...CL, easing: POP});
  const line2 = interpolate(t, [6.45, 6.75], [0, 1], CL);
  const nod = t2 > 7.0 && t2 < 7.7 ? Math.sin(t2 * 20) * 0.5 : 0;
  const tick = interpolate(t, [7.2, 7.55], [0, 1], CL);
  const youFacing: 1 | -1 = t2 < 3.0 ? -1 : 1;
  return (
    <>
      <Shell
        label={{n: 'MOVE 1', title: 'Ask the first week'}}
        shots={[
          {t: 0, x: 300, y: 820, z: 1.06},
          {t: 2.8, x: 330, y: 820, z: 1.04},
          {t: 4.0, x: 560, y: 810, z: 1.0},
          {t: 8.2, x: 560, y: 810, z: 1.03},
        ]}
        caps={[
          {text: 'Move one: ask the first week of January.', start: 0.45, end: 3.3, key: 'first week', se: 2.94},
          {text: 'Can we decide on the March conference by the fifteenth?', start: 3.76, end: 6.4, key: 'fifteenth?', se: 6.13},
          {text: 'Early tickets end then.', start: 6.46, end: 8.2, key: 'end then.', se: 7.38},
        ]}
      >
        <Calendar week={week} mid={mid} />
        <Person x={580} shirt={SK.red} facing={youFacing} mood={t2 < 3.0 ? 'flat' : 'smile'} look={youFacing === -1 ? 0.5 : 0.3} seed={1} />
        <Person x={900} shirt={SK.navy} facing={-1} mood={t2 < 7.0 ? 'flat' : 'smile'} look={nod} brow={t2 > 4.2 && t2 < 7.0 ? 0.5 : 0} seed={2} />
        <Bubble x={120} y={432} w={760} h={150} tx={570} ty={588} p={ask}>
          <Txt x={500} y={494} size={40} anchor="middle">
            Can we decide by the 15th?
          </Txt>
          <Txt x={500} y={552} size={40} anchor="middle" color={SK.red} opacity={line2}>
            Early tickets end then.
          </Txt>
        </Bubble>
        <g transform="translate(960 470)">
          {tick > 0 ? <circle r={44} fill={SK.white} stroke={SK.ink} strokeWidth={7} opacity={tick} /> : null}
          <Check x={-24} y={6} p={tick} s={1.1} />
        </g>
      </Shell>
      <Sfx at={1.5} name="snip" volume={0.16} />
      <Sfx at={3.0} name="whoosh" volume={0.12} />
      <Sfx at={3.75} name="pop" volume={0.2} />
      <Sfx at={5.2} name="snip" volume={0.14} />
      <Sfx at={7.2} name="ping" volume={0.2} />
    </>
  );
};
