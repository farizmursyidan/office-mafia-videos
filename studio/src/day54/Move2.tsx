import React from 'react';
import {interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, useT} from './kit';
import {Shell} from './shell';
import {POP} from './Hook';
import {Bubble, Person, SK, Txt, useT2} from './stick';

/* 4. Move two. A small board pops up between you and the boss: LUNCH SESSION, best ideas from the
   conference, with a slice of pizza. You make the offer in a bubble; the boss stamps APPROVED on the board. */
const BX = 330;
const BY = 700;
const BW = 390;

const Board: React.FC<{p: number; lines: number}> = ({p, lines}) => {
  if (p <= 0) return null;
  const items = ['Best ideas from', 'the conference'];
  return (
    <g opacity={p} transform={`translate(${BX + BW / 2} ${BY + 360}) scale(${0.8 + 0.2 * p}) translate(${-(BX + BW / 2)} ${-(BY + 360)})`}>
      <path d={`M${BX + 70},${BY + 290} L${BX + 40},1182 M${BX + BW - 70},${BY + 290} L${BX + BW - 40},1182`} stroke={SK.ink} strokeWidth={12} strokeLinecap="round" />
      <rect x={BX + 14} y={BY + 16} width={BW} height={290} rx={12} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
      <rect x={BX} y={BY} width={BW} height={290} rx={12} fill={SK.white} stroke={SK.ink} strokeWidth={9} />
      <Txt x={BX + BW / 2} y={BY + 60} size={40} anchor="middle">
        LUNCH SESSION
      </Txt>
      <path d={`M${BX + 40},${BY + 80} Q${BX + BW / 2},${BY + 72} ${BX + BW - 40},${BY + 82}`} fill="none" stroke={SK.ink} strokeWidth={5} strokeLinecap="round" />
      {items.map((s, i) => (
        <Txt key={s} x={BX + 34} y={BY + 135 + i * 52} size={30} weight={800} opacity={interpolate(lines, [i, i + 1], [0, 1], CL)}>
          {i === 0 ? `• ${s}` : `   ${s}`}
        </Txt>
      ))}
    </g>
  );
};

export const Move2: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const board = interpolate(t, [1.6, 2.0], [0, 1], {...CL, easing: POP});
  const lines = interpolate(t, [2.0, 3.4], [0, 2], CL);
  const say = interpolate(t, [3.68, 4.0], [0, 1], {...CL, easing: POP});
  const stamp = interpolate(t, [5.9, 6.15], [0, 1], {...CL, easing: POP});
  const reach = interpolate(t2, [5.6, 5.9, 6.3, 6.6], [0, 1, 1, 0], CL);
  const bossFront = {x: interpolate(reach, [0, 1], [74, 260]), y: interpolate(reach, [0, 1], [270, 170])};
  return (
    <>
      <Shell
        label={{n: 'MOVE 2', title: 'Say what the team gets'}}
        shots={[
          {t: 0, x: 540, y: 820, z: 1.04},
          {t: 2.4, x: 520, y: 830, z: 1.0},
          {t: 5.6, x: 560, y: 840, z: 1.03},
          {t: 7.2, x: 560, y: 840, z: 1.05},
        ]}
        caps={[
          {text: 'Move two: say what the team gets back.', start: 0.45, end: 3.3, key: 'team gets back.', se: 2.89},
          {text: '"I\'ll bring back the best ideas and run a lunch session for everyone."', start: 3.68, end: 7.2, key: 'lunch session', se: 6.34},
        ]}
      >
        <Board p={board} lines={lines} />
        <Person x={190} shirt={SK.red} facing={1} front={say > 0 ? {x: 160, y: 30} : undefined} mood="smile" look={0.4} seed={1} />
        <Person x={880} shirt={SK.navy} facing={-1} front={bossFront} mood={t < 4.5 ? 'flat' : 'smile'} brow={t > 4.5 ? 0.3 : 0} seed={2} />
        <Bubble x={60} y={432} w={760} h={150} tx={230} ty={590} p={say}>
          <Txt x={440} y={494} size={38} anchor="middle">
            I'll bring back the best ideas
          </Txt>
          <Txt x={440} y={550} size={38} anchor="middle" color={SK.red}>
            and run a lunch session.
          </Txt>
        </Bubble>
        {stamp > 0 ? (
          <g opacity={stamp} transform={`translate(${BX + BW - 90} ${BY + 232}) rotate(-8) scale(${interpolate(stamp, [0, 1], [1.8, 1])})`}>
            <rect x={-118} y={-38} width={236} height={76} rx={10} fill="rgba(232,165,42,0.92)" stroke={SK.ink} strokeWidth={8} />
            <Txt x={0} y={15} size={38} anchor="middle">
              APPROVED
            </Txt>
          </g>
        ) : null}
      </Shell>
      <Sfx at={1.6} name="pop" volume={0.18} />
      <Sfx at={3.7} name="pop" volume={0.2} />
      <Sfx at={5.9} name="hit" volume={0.24} />
      <Sfx at={6.0} name="ping" volume={0.16} />
    </>
  );
};
