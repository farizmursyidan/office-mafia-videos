import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {Bubble, Person, SK, Txt, useT2} from './stick';

/* 3. Move one. You raise your hand first while the boss holds the cover list. Two calendar pages on the wall:
   DEC "last week" and JAN "first week". You make the offer in a bubble; DEC gets a red YOU stamp,
   JAN gets an amber OFF stamp, a trade arrow links them and the boss smiles. */
const POP = Easing.bezier(0.3, 1.4, 0.5, 1);

const CalPage: React.FC<{x: number; head: string; color: string; l1: string; l2: string; stamp: string; sColor: string; sp: number}> = ({x, head, color, l1, l2, stamp, sColor, sp}) => (
  <g>
    <rect x={x + 14} y={676} width={180} height={210} rx={12} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
    <rect x={x} y={660} width={180} height={210} rx={12} fill={SK.white} stroke={SK.ink} strokeWidth={8} />
    <path d={`M${x + 4},${664} H${x + 176} V${724} H${x + 4} Z`} fill={color} />
    <path d={`M${x},724 H${x + 180}`} stroke={SK.ink} strokeWidth={7} />
    <Txt x={x + 90} y={708} size={38} anchor="middle" color={SK.white}>
      {head}
    </Txt>
    <Txt x={x + 90} y={786} size={36} anchor="middle" weight={800}>
      {l1}
    </Txt>
    <Txt x={x + 90} y={832} size={36} anchor="middle" weight={800}>
      {l2}
    </Txt>
    <circle cx={x + 50} cy={658} r={10} fill={SK.white} stroke={SK.ink} strokeWidth={6} />
    <circle cx={x + 130} cy={658} r={10} fill={SK.white} stroke={SK.ink} strokeWidth={6} />
    {sp > 0 ? (
      <g transform={`translate(${x + 90} 800) rotate(-10) scale(${1.6 - 0.6 * sp})`} opacity={sp}>
        <rect x={-74} y={-34} width={148} height={68} rx={10} fill={sColor} stroke={SK.ink} strokeWidth={7} />
        <Txt x={0} y={15} size={42} anchor="middle" color={sColor === SK.red ? SK.white : SK.ink}>
          {stamp}
        </Txt>
      </g>
    ) : null}
  </g>
);

export const Move1: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const raise = interpolate(t2, [0.5, 0.9], [0, 1], {...CL, easing: OUT}) * interpolate(t2, [2.8, 3.2], [1, 0], CL);
  const youF = {x: interpolate(raise, [0, 1], [74, 190]), y: interpolate(raise, [0, 1], [270, -230])};
  const cards = interpolate(t, [1.0, 1.4], [0, 1], {...CL, easing: OUT});
  const ask = interpolate(t, [3.85, 4.2], [0, 1], {...CL, easing: POP});
  const s1 = interpolate(t, [5.2, 5.45], [0, 1], {...CL, easing: POP});
  const s2 = interpolate(t, [6.75, 7.0], [0, 1], {...CL, easing: POP});
  const arrow = interpolate(t, [7.0, 7.4], [0, 1], {...CL, easing: INOUT});
  return (
    <>
      <Shell
        label={{n: 'MOVE 1', title: 'Volunteer first, trade'}}
        shots={[
          {t: 0, x: 300, y: 760, z: 1.06},
          {t: 3.0, x: 540, y: 780, z: 1.0},
          {t: 7.6, x: 540, y: 780, z: 1.03},
        ]}
        caps={[
          {text: 'Move one: volunteer first, and trade.', start: 0.46, end: 2.9, key: 'volunteer first,', se: 2.61},
          {text: 'Tell your boss,', start: 3.01, end: 3.8, key: 'boss,', se: 3.53},
          {text: '"I\'ll cover the last week of December if I get the first week of January off."', start: 3.9, end: 7.6, key: 'December January off."', se: 7.11},
        ]}
      >
        <g opacity={cards} transform={`translate(0 ${(1 - cards) * 30})`}>
          <CalPage x={330} head="DEC" color={SK.red} l1="LAST" l2="WEEK" stamp="YOU" sColor={SK.red} sp={s1} />
          <CalPage x={570} head="JAN" color={SK.navy} l1="FIRST" l2="WEEK" stamp="OFF" sColor={SK.amber} sp={s2} />
          {arrow > 0 ? (
            <g>
              <path d="M420,930 Q540,1010 660,930" fill="none" stroke={SK.amber} strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - arrow} />
              <path d="M640,918 L664,928 L652,952" fill="none" stroke={SK.amber} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" opacity={arrow > 0.9 ? 1 : 0} />
            </g>
          ) : null}
        </g>
        <Person x={170} shirt={SK.red} facing={1} front={youF} mood="smile" look={0.4} seed={1} />
        <Person x={910} shirt={SK.navy} facing={-1} mood={t2 < 7.0 ? 'flat' : 'smile'} brow={t2 > 4.0 && t2 < 7.0 ? 0.5 : 0} look={0.3} seed={2} />
        <Bubble x={60} y={430} w={760} h={140} tx={210} ty={584} p={ask}>
          <Txt x={440} y={488} size={36} anchor="middle">
            I'll cover the last week of Dec,
          </Txt>
          <Txt x={440} y={538} size={36} anchor="middle" color={SK.red}>
            if I get Jan's first week off.
          </Txt>
        </Bubble>
      </Shell>
      <Sfx at={0.5} name="whoosh" volume={0.12} />
      <Sfx at={3.85} name="pop" volume={0.2} />
      <Sfx at={5.2} name="hit" volume={0.2} />
      <Sfx at={6.75} name="hit" volume={0.2} />
      <Sfx at={7.0} name="ping" volume={0.18} />
    </>
  );
};
