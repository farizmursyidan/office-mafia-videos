import React from 'react';
import {interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, useT} from './kit';
import {Shell} from './shell';
import {POP} from './Hook';
import {Bubble, Check, FLOOR, Person, SK, Txt, useT2} from './stick';

/* 3. Move one. A TRAINING PLAN board on an easel between you and the boss, with three parts:
   TOOLS, TEAM, CLIENTS. You ask for the client side in a bubble; the CLIENTS row gets an amber highlight
   and your name, and the boss nods with a green tick. */
const BX = 340;
const BY = 650;
const BW = 400;
const ROWS = ['TOOLS', 'TEAM', 'CLIENTS'];

const Plan: React.FC<{p: number; hl: number; name: number}> = ({p, hl, name}) => {
  if (p <= 0) return null;
  return (
    <g opacity={p} transform={`translate(${BX + BW / 2} ${BY + 330}) scale(${0.8 + 0.2 * p}) translate(${-(BX + BW / 2)} ${-(BY + 330)})`}>
      <path d={`M${BX + 70},${BY + 320} L${BX + 40},${FLOOR + 2} M${BX + BW - 70},${BY + 320} L${BX + BW - 40},${FLOOR + 2}`} stroke={SK.ink} strokeWidth={12} strokeLinecap="round" />
      <rect x={BX + 14} y={BY + 16} width={BW} height={320} rx={12} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
      <rect x={BX} y={BY} width={BW} height={320} rx={12} fill={SK.white} stroke={SK.ink} strokeWidth={9} />
      <Txt x={BX + BW / 2} y={BY + 58} size={36} anchor="middle">
        TRAINING PLAN
      </Txt>
      <path d={`M${BX + 30},${BY + 78} H${BX + BW - 30}`} stroke={SK.ink} strokeWidth={5} strokeLinecap="round" />
      {hl > 0 ? <rect x={BX + 22} y={BY + 236} width={(BW - 44) * hl} height={62} rx={10} fill={SK.amber} opacity={0.85} /> : null}
      {ROWS.map((r, i) => (
        <g key={r}>
          <rect x={BX + 36} y={BY + 112 + i * 76} width={30} height={30} rx={5} fill="none" stroke={SK.ink} strokeWidth={5} />
          <Txt x={BX + 84} y={BY + 139 + i * 76} size={32} weight={800}>
            {r}
          </Txt>
        </g>
      ))}
      <Txt x={BX + BW - 34} y={BY + 291} size={32} anchor="end" color={SK.red} opacity={name}>
        ME
      </Txt>
    </g>
  );
};

export const Move1: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const plan = interpolate(t, [0.4, 0.8], [0, 1], {...CL, easing: POP});
  const ask = interpolate(t, [2.84, 3.15], [0, 1], {...CL, easing: POP});
  const line2 = interpolate(t, [4.86, 5.1], [0, 1], CL);
  const hl = interpolate(t, [3.6, 4.3], [0, 1], {...CL, easing: INOUT});
  const name = interpolate(t, [5.0, 5.3], [0, 1], CL);
  const nod = t2 > 5.5 && t2 < 6.2 ? Math.sin(t2 * 20) * 0.5 : 0;
  const tick = interpolate(t, [5.6, 5.95], [0, 1], CL);
  return (
    <>
      <Shell
        label={{n: 'MOVE 1', title: 'Ask for a piece of it'}}
        shots={[
          {t: 0, x: 540, y: 830, z: 1.02},
          {t: 2.6, x: 540, y: 820, z: 1.0},
          {t: 5.0, x: 560, y: 820, z: 1.03},
          {t: 6.4, x: 560, y: 820, z: 1.05},
        ]}
        caps={[
          {text: 'Move one: ask for a piece of it.', start: 0.38, end: 2.78, key: 'a piece of it.', se: 2.17},
          {text: 'Can I walk them through the client side?', start: 2.84, end: 4.8, key: 'client side?', se: 4.57},
          {text: 'I know those accounts best.', start: 4.86, end: 6.4, key: 'accounts best.', se: 5.88},
        ]}
      >
        <Plan p={plan} hl={hl} name={name} />
        <Person x={190} shirt={SK.red} facing={1} front={ask > 0 ? {x: 160, y: 30} : undefined} mood={t2 < 2.8 ? 'flat' : 'smile'} look={0.4} seed={1} />
        <Person x={900} shirt={SK.navy} facing={-1} mood={t2 < 5.5 ? 'flat' : 'smile'} look={nod} brow={t2 > 3.0 && t2 < 5.5 ? 0.4 : 0} seed={2} />
        <Bubble x={60} y={432} w={760} h={150} tx={230} ty={590} p={ask}>
          <Txt x={440} y={494} size={40} anchor="middle">
            Can I take the client side?
          </Txt>
          <Txt x={440} y={552} size={40} anchor="middle" color={SK.red} opacity={line2}>
            I know those accounts best.
          </Txt>
        </Bubble>
        <g transform="translate(960 470)">
          {tick > 0 ? <circle r={44} fill={SK.white} stroke={SK.ink} strokeWidth={7} opacity={tick} /> : null}
          <Check x={-24} y={6} p={tick} s={1.1} />
        </g>
      </Shell>
      <Sfx at={0.4} name="pop" volume={0.16} />
      <Sfx at={2.84} name="pop" volume={0.2} />
      <Sfx at={3.6} name="snip" volume={0.14} />
      <Sfx at={5.6} name="ping" volume={0.2} />
    </>
  );
};
