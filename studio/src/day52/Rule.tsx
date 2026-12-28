import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, OUT, useT} from './kit';
import {Shell} from './shell';
import {Check, Coin, Coins, Hand, Person, SK, Txt, handAt, useT2} from './stick';

/* 2. The rule. The boss (navy) lifts a short RAISES list. Priya and Sam (the people who asked) get ticks,
   the green teammate smiles and a stack of coins lands at his feet. "Everyone else gets the standard bump":
   a grey STANDARD BUMP tag with one small coin drops above you, your face falls. */
const POP = Easing.bezier(0.3, 1.4, 0.5, 1);
const K = 0.62;
const BX = 450;

export const Rule: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const lift = interpolate(t2, [0.3, 0.9], [0, 1], {...CL, easing: OUT});
  const bossF = {x: interpolate(lift, [0, 1], [74, 230]), y: interpolate(lift, [0, 1], [270, 30])};
  const hand = handAt(BX, 1170, K, 1, bossF);
  const tick1 = interpolate(t, [3.2, 3.5], [0, 1], CL);
  const tick2 = interpolate(t, [3.6, 3.9], [0, 1], CL);
  const coins = Math.round(interpolate(t2, [3.9, 4.5], [0, 5], CL));
  const tag = interpolate(t, [4.95, 5.3], [0, 1], {...CL, easing: POP});
  const sheet = interpolate(lift, [0.3, 1], [0, 1], CL);
  return (
    <>
      <Shell
        label={{n: 'THE RULE', title: 'The list is short'}}
        shots={[
          {t: 0, x: 540, y: 820, z: 1.03},
          {t: 3.0, x: 620, y: 820, z: 1.04},
          {t: 4.8, x: 420, y: 820, z: 1.03},
          {t: 7.3, x: 540, y: 820, z: 1.0},
        ]}
        caps={[
          {text: 'Your boss walks into pay talks with a short list.', start: 0.45, end: 3.1, key: 'short list.', se: 2.94},
          {text: 'The people who asked are on it.', start: 3.15, end: 4.82, key: 'asked', se: 4.41},
          {text: 'Everyone else gets the standard bump.', start: 4.86, end: 7.37, key: 'standard bump.', se: 6.59},
        ]}
      >
        {/* you, at the back */}
        <Person x={150} shirt={SK.red} facing={1} mood={t2 < 4.9 ? 'flat' : 'sad'} look={0.5} brow={t2 > 4.9 ? 0.5 : 0} seed={1} />
        {tag > 0 ? (
          <g transform={`translate(225 ${490 - (1 - tag) * 60}) rotate(-4)`} opacity={tag}>
            <rect x={-148} y={-40} width={296} height={84} rx={12} fill="#000" opacity={0.3} filter="url(#sk-shadow)" />
            <rect x={-160} y={-52} width={296} height={84} rx={12} fill="#cfcabd" stroke={SK.ink} strokeWidth={7} />
            <Txt x={-12} y={0} size={30} anchor="middle" color="#55524a">
              STANDARD BUMP
            </Txt>
            <Coin x={172} y={-12} r={22} />
          </g>
        ) : null}

        {/* boss with the list */}
        <Person x={BX} shirt={SK.navy} facing={1} front={bossF} mood="flat" seed={2} />
        {sheet > 0 ? (
          <g opacity={sheet}>
            <rect x={hand.x + 16} y={hand.y - 126} width={240} height={290} rx={8} fill="#000" opacity={0.3} filter="url(#sk-shadow)" />
            <rect x={hand.x + 4} y={hand.y - 140} width={240} height={290} rx={8} fill={SK.white} stroke={SK.ink} strokeWidth={8} />
            <Txt x={hand.x + 124} y={hand.y - 88} size={36} anchor="middle">
              RAISES
            </Txt>
            <path d={`M${hand.x + 34},${hand.y - 70} H${hand.x + 214}`} stroke={SK.ink} strokeWidth={5} strokeLinecap="round" />
            <Txt x={hand.x + 30} y={hand.y - 14} size={36} weight={800}>
              Priya
            </Txt>
            <Check x={hand.x + 172} y={hand.y - 28} p={tick1} />
            <Txt x={hand.x + 30} y={hand.y + 52} size={36} weight={800}>
              Sam
            </Txt>
            <Check x={hand.x + 172} y={hand.y + 38} p={tick2} />
            <path d={`M${hand.x + 34},${hand.y + 104} H${hand.x + 214}`} stroke={SK.shade} strokeWidth={5} strokeDasharray="10 10" strokeLinecap="round" />
            <Hand p={hand} />
          </g>
        ) : null}

        {/* the teammate who asked */}
        <Person x={930} shirt={SK.green} facing={-1} mood={t2 < 3.6 ? 'flat' : 'smile'} seed={3} />
        {coins > 0 ? <Coins x={790} y={1160} n={coins} r={32} /> : null}
      </Shell>
      <Sfx at={0.4} name="whoosh" volume={0.12} />
      <Sfx at={3.2} name="snip" volume={0.16} />
      <Sfx at={3.6} name="snip" volume={0.16} />
      <Sfx at={3.95} name="ring" volume={0.16} />
      <Sfx at={4.95} name="pop" volume={0.2} />
    </>
  );
};
