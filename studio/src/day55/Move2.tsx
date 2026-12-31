import React from 'react';
import {interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, useT} from './kit';
import {Shell} from './shell';
import {POP} from './Hook';
import {Bubble, Check, Loop, Person, SK, Txt, useT2} from './stick';

/* 4. Move two. A NEXT HIRE sheet on the wall with an empty "Trainer:" line. You turn to the boss and say
   "When we hire again, I'd like to train them." On "Keep me in mind?" your name is written on the line,
   circled in amber, and the boss gives a green tick. */
const CX = 70;
const CY = 640;
const CW = 340;

const Sheet: React.FC<{p: number; name: number; ring: number}> = ({p, name, ring}) => (
  <g opacity={p}>
    <rect x={CX + 14} y={CY + 16} width={CW} height={360} rx={12} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
    <rect x={CX} y={CY} width={CW} height={360} rx={12} fill={SK.white} stroke={SK.ink} strokeWidth={9} />
    <path d={`M${CX + 5},${CY + 5} H${CX + CW - 5} V${CY + 70} H${CX + 5} Z`} fill={SK.navy} />
    <path d={`M${CX},${CY + 70} H${CX + CW}`} stroke={SK.ink} strokeWidth={8} />
    <Txt x={CX + CW / 2} y={CY + 50} size={38} anchor="middle" color={SK.white}>
      NEXT HIRE
    </Txt>
    {[0, 1].map((i) => (
      <path key={i} d={`M${CX + 30},${CY + 114 + i * 40} H${CX + CW - 30 - i * 60}`} stroke={SK.shade} strokeWidth={8} strokeLinecap="round" />
    ))}
    <Txt x={CX + 30} y={CY + 250} size={32} weight={800}>
      Trainer:
    </Txt>
    <path d={`M${CX + 30},${CY + 312} H${CX + CW - 30}`} stroke={SK.ink} strokeWidth={5} strokeLinecap="round" />
    <g opacity={name}>
      <Txt x={CX + CW / 2} y={CY + 302} size={44} anchor="middle" color={SK.red}>
        ME
      </Txt>
    </g>
    <Loop cx={CX + CW / 2} cy={CY + 288} rx={80} ry={40} p={ring} color={SK.amber} w={8} />
  </g>
);

export const Move2: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const sheet = interpolate(t, [0.45, 0.8], [0, 1], {...CL, easing: POP});
  const say = interpolate(t, [3.17, 3.5], [0, 1], {...CL, easing: POP});
  const name = interpolate(t, [5.56, 5.9], [0, 1], CL);
  const ring = interpolate(t, [5.9, 6.4], [0, 1], {...CL, easing: INOUT});
  const tick = interpolate(t, [6.1, 6.45], [0, 1], CL);
  const nod = t2 > 6.0 && t2 < 6.6 ? Math.sin(t2 * 20) * 0.5 : 0;
  const youFacing: 1 | -1 = t2 < 2.8 ? -1 : 1;
  return (
    <>
      <Shell
        label={{n: 'MOVE 2', title: 'Claim the next one'}}
        shots={[
          {t: 0, x: 320, y: 820, z: 1.06},
          {t: 2.6, x: 340, y: 820, z: 1.04},
          {t: 3.6, x: 560, y: 810, z: 1.0},
          {t: 6.6, x: 540, y: 810, z: 1.03},
        ]}
        caps={[
          {text: 'Move two: put your name on the next one.', start: 0.46, end: 3.1, key: 'next one.', se: 2.98},
          {text: "\"When we hire again, I'd like to train them.", start: 3.17, end: 5.5, key: 'train them.', se: 5.16},
          {text: 'Keep me in mind?"', start: 5.56, end: 6.63, key: 'mind?"', se: 6.08},
        ]}
      >
        <Sheet p={sheet} name={name} ring={ring} />
        <Person x={590} shirt={SK.red} facing={youFacing} mood={t2 < 2.8 ? 'flat' : 'smile'} look={youFacing === -1 ? 0.5 : 0.3} seed={1} />
        <Person x={900} shirt={SK.navy} facing={-1} mood={t2 < 6.0 ? 'flat' : 'smile'} look={nod} brow={t2 > 3.6 && t2 < 6.0 ? 0.4 : 0} seed={2} />
        <Bubble x={120} y={432} w={760} h={150} tx={580} ty={588} p={say}>
          <Txt x={500} y={494} size={40} anchor="middle">
            When we hire again,
          </Txt>
          <Txt x={500} y={552} size={40} anchor="middle" color={SK.red}>
            I'd like to train them.
          </Txt>
        </Bubble>
        <g transform="translate(960 470)">
          {tick > 0 ? <circle r={44} fill={SK.white} stroke={SK.ink} strokeWidth={7} opacity={tick} /> : null}
          <Check x={-24} y={6} p={tick} s={1.1} />
        </g>
      </Shell>
      <Sfx at={0.45} name="pop" volume={0.16} />
      <Sfx at={2.8} name="whoosh" volume={0.12} />
      <Sfx at={3.17} name="pop" volume={0.2} />
      <Sfx at={5.56} name="snip" volume={0.16} />
      <Sfx at={6.1} name="ping" volume={0.2} />
    </>
  );
};
