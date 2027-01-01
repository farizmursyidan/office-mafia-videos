import React from 'react';
import {interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, useT} from './kit';
import {Shell} from './shell';
import {ChatPanel, Member, Phone, POP} from './chat';
import {Bubble, Check, FLOOR, Hand, Person, SK, Txt, handAt, useT2} from './stick';

/* 3. Move one. The member list on its easel between you (left) and the boss (right), with an empty dashed
   slot. You say "Hey, I think I'm missing from the planning chat." then "Can you add me?"; the boss taps
   their phone, the slot fills with YOU on an amber highlight and the boss gives a green tick. */
const K = 0.62;
const X = 305;
const Y = 650;
const W = 470;
const H = 360;
const R = (i: number) => Y + 118 + i * 64;

export const Move1: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const panel = interpolate(t, [0.35, 0.75], [0, 1], {...CL, easing: POP});
  const say = interpolate(t, [3.0, 3.3], [0, 1], {...CL, easing: POP});
  const sayOut = interpolate(t, [5.0, 5.2], [1, 0], CL);
  const ask = interpolate(t, [5.17, 5.45], [0, 1], {...CL, easing: POP});
  const added = interpolate(t, [5.5, 5.9], [0, 1], {...CL, easing: INOUT});
  const tick = interpolate(t, [5.7, 6.0], [0, 1], CL);
  const tap = t2 > 5.2 && t2 < 5.8 ? Math.abs(Math.sin(t2 * 14)) * 14 : 0;
  const bF = {x: 110, y: 150};
  const bB = {x: 128, y: 96 + tap};
  const bh = handAt(900, FLOOR - 10, K, -1, bF);
  const bhB = handAt(900, FLOOR - 10, K, -1, bB);
  const bossHolds = t2 > 4.6;
  return (
    <>
      <Shell
        label={{n: 'MOVE 1', title: 'Ask to be added today'}}
        shots={[
          {t: 0, x: 540, y: 830, z: 1.02},
          {t: 2.8, x: 540, y: 820, z: 1.0},
          {t: 5.4, x: 560, y: 820, z: 1.03},
          {t: 6.6, x: 560, y: 820, z: 1.05},
        ]}
        caps={[
          {text: 'Move one: ask to be added today.', start: 0.45, end: 2.96, key: 'added today.', se: 2.41},
          {text: '"Hey, I think I\'m missing from the planning chat.', start: 3.0, end: 5.14, key: 'missing', se: 5.02},
          {text: 'Can you add me?"', start: 5.16, end: 6.6, key: 'add me?"', se: 5.79},
        ]}
      >
        <ChatPanel x={X} y={Y} w={W} h={H} title="2027 PLANNING" p={panel}>
          <Member x={X + 14} y={R(0)} w={W - 28} color={SK.navy} name="BOSS" />
          <Member x={X + 14} y={R(1)} w={W - 28} color={SK.green} name="TEAMMATE" />
          <Member x={X + 14} y={R(2)} w={W - 28} color={SK.purple} name="FINANCE" />
          {added < 0.5 ? <Member x={X + 14} y={R(3)} w={W - 28} color={SK.red} name="" dashed /> : <Member x={X + 14} y={R(3)} w={W - 28} color={SK.red} name="YOU" hl={(added - 0.5) * 2} nameColor={SK.red} />}
        </ChatPanel>
        <Person x={190} shirt={SK.red} facing={1} front={say > 0 && ask < 1 ? {x: 160, y: 30} : undefined} mood={t2 < 2.9 ? 'flat' : added > 0.5 ? 'smile' : 'flat'} look={0.4} seed={1} />
        <Person x={900} shirt={SK.navy} facing={-1} front={bossHolds ? bF : undefined} back={bossHolds ? bB : undefined} mood={t2 < 5.7 ? 'flat' : 'smile'} brow={t2 > 3.2 && t2 < 5.0 ? 0.4 : 0} look={0.2} seed={2} />
        {bossHolds ? (
          <>
            <Phone x={bh.x} y={bh.y - 34} rot={-8} glow={1} />
            <Hand p={bh} />
            <Hand p={bhB} />
          </>
        ) : null}
        <Bubble x={60} y={432} w={760} h={150} tx={230} ty={590} p={say * sayOut}>
          <Txt x={440} y={494} size={40} anchor="middle">
            Hey, I think I'm missing
          </Txt>
          <Txt x={440} y={552} size={40} anchor="middle">
            from the planning chat.
          </Txt>
        </Bubble>
        <Bubble x={60} y={470} w={480} h={104} tx={230} ty={590} p={ask}>
          <Txt x={300} y={536} size={42} anchor="middle" color={SK.red}>
            Can you add me?
          </Txt>
        </Bubble>
        <g transform="translate(960 470)">
          {tick > 0 ? <circle r={44} fill={SK.white} stroke={SK.ink} strokeWidth={7} opacity={tick} /> : null}
          <Check x={-24} y={6} p={tick} s={1.1} />
        </g>
      </Shell>
      <Sfx at={0.4} name="pop" volume={0.16} />
      <Sfx at={3.0} name="pop" volume={0.2} />
      <Sfx at={5.17} name="pop" volume={0.2} />
      <Sfx at={5.55} name="blip" volume={0.18} />
      <Sfx at={5.7} name="ping" volume={0.2} />
    </>
  );
};
