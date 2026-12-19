import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, useT} from './kit';
import {Shell} from './shell';
import {Bubble, Coins, FLOOR, Hand, Loop, Person, SK, Txt, handAt, useT2} from './stick';

/* 1. Hook. Frame 0: you (red, left) and your coworker (green, right) each hold an open bonus letter; the boss (navy)
   stands between you. Theirs says $3,200, yours $800, and the coworker is already bouncing.
   "Your coworker got more than you": coins pile up by their feet, two by yours.
   "And nobody will tell you why": the boss turns away with "Can't discuss bonuses.", your amount gets a red ring. */
export const POP = Easing.bezier(0.3, 1.4, 0.5, 1);

/** An open bonus letter held in front of the chest: amber BONUS header, amount in big type. */
export const Letter: React.FC<{x: number; y: number; amount: string; w?: number; h?: number; color?: string}> = ({x, y, amount, w = 220, h = 160, color = SK.ink}) => (
  <g>
    <rect x={x + 8} y={y + 10} width={w} height={h} rx={10} fill="#000" opacity={0.3} filter="url(#sk-shadow)" />
    <rect x={x} y={y} width={w} height={h} rx={10} fill={SK.white} stroke={SK.ink} strokeWidth={7} />
    <path d={`M${x + 4},${y + 4} H${x + w - 4} V${y + 52} H${x + 4} Z`} fill={SK.amber} />
    <path d={`M${x + 4},${y + 54} H${x + w - 4}`} stroke={SK.ink} strokeWidth={5} />
    <Txt x={x + w / 2} y={y + 41} size={30} anchor="middle">
      BONUS
    </Txt>
    <Txt x={x + w / 2} y={y + 124} size={50} anchor="middle" color={color}>
      {amount}
    </Txt>
  </g>
);

const YX = 180;
const GX = 900;
const BX = 540;
const HOLD = {x: 120, y: 210};

export const Hook: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const bounce = t2 < 4.6 ? Math.abs(Math.sin(t2 * 7)) * 16 : 0;
  const gCoins = Math.floor(interpolate(t, [1.75, 2.9], [0, 7], CL));
  const yCoins = Math.floor(interpolate(t, [2.3, 2.9], [0, 2], CL));
  const say = interpolate(t, [3.4, 3.7], [0, 1], {...CL, easing: POP});
  const ring = interpolate(t, [3.9, 4.4], [0, 1], {...CL, easing: INOUT});
  const turned = t2 >= 3.4;
  const youMood = t2 < 1.75 ? 'flat' : t2 < 3.9 ? 'worried' : 'sad';
  const yh = handAt(YX, FLOOR - 10, 0.62, 1, HOLD);
  const gh = handAt(GX, FLOOR - 10 - bounce, 0.62, -1, HOLD);
  return (
    <>
      <Shell
        hook={{lines: ['Their bonus beat YOURS', 'Nobody will say why'], hl: 'YOURS', until: 5.1}}
        shots={[
          {t: 0, x: 540, y: 820, z: 1.03},
          {t: 1.8, x: 560, y: 820, z: 1.05},
          {t: 3.6, x: 520, y: 810, z: 1.06},
          {t: 5.5, x: 540, y: 820, z: 1.04},
        ]}
        caps={[
          {text: 'Bonus letters just went out.', start: 0.0, end: 1.66, key: 'Bonus letters', se: 1.43},
          {text: 'Your coworker got more than you.', start: 1.7, end: 3.3, key: 'more', se: 2.92},
          {text: 'And nobody will tell you why.', start: 3.35, end: 5.5, key: 'why.', se: 4.67},
        ]}
      >
        <Coins x={735} y={FLOOR - 26} n={gCoins} />
        <Coins x={345} y={FLOOR - 26} n={yCoins} />
        <Person x={BX} shirt={SK.navy} facing={turned ? 1 : -1} mood={turned ? 'flat' : 'smile'} look={turned ? 0.5 : 0} seed={2} />
        <Person x={YX} shirt={SK.red} facing={1} front={HOLD} mood={youMood} brow={t2 > 1.75 ? 0.6 : 0} look={t2 < 1.75 ? 0 : 0.6} seed={1} />
        <Person x={GX} y={FLOOR - 10 - bounce} shirt={SK.green} facing={-1} front={HOLD} mood="smile" look={0.2} seed={3} />
        <Letter x={yh.x - 6} y={760} amount="$800" />
        <Hand p={yh} />
        <Letter x={gh.x - 214} y={760 - bounce} amount="$3,200" color={SK.green} />
        <Hand p={gh} />
        <Loop cx={yh.x + 108} cy={866} rx={100} ry={44} p={ring} />
        <Bubble x={250} y={450} w={580} h={108} tx={560} ty={580} p={say}>
          <Txt x={540} y={518} size={40} anchor="middle">
            {"Can't discuss bonuses."}
          </Txt>
        </Bubble>
      </Shell>
      <Sfx at={0.05} name="whoosh" volume={0.1} />
      <Sfx at={1.8} name="blip" volume={0.12} />
      <Sfx at={2.3} name="blip" volume={0.12} />
      <Sfx at={2.8} name="blip" volume={0.12} />
      <Sfx at={3.4} name="pop" volume={0.18} />
      <Sfx at={3.9} name="snip" volume={0.16} />
    </>
  );
};
