import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, useT} from './kit';
import {Shell} from './shell';
import {FLOOR, Hand, Loop, Person, SK, Txt, handAt, useT2} from './stick';

/* 1. Hook. Frame 0: the boss (navy, middle) is handing out next year's targets. You (red, left) and your teammate
   (green, right) each hold a target sheet reading $1.0M. "Yours went up by a third": your sheet flips to $1.3M
   and a red +33% arrow rises by your feet. "Your teammate's didn't move": a grey +0% tag lands by theirs,
   they relax, and your number gets a red ring. */
export const POP = Easing.bezier(0.3, 1.4, 0.5, 1);

/** A target sheet held in front of the chest: amber header, amount in big type. */
export const Sheet: React.FC<{x: number; y: number; amount: string; head?: string; w?: number; h?: number; color?: string; hdr?: string}> = ({
  x,
  y,
  amount,
  head = '2027 TARGET',
  w = 250,
  h = 160,
  color = SK.ink,
  hdr = SK.amber,
}) => (
  <g>
    <rect x={x + 8} y={y + 10} width={w} height={h} rx={10} fill="#000" opacity={0.3} filter="url(#sk-shadow)" />
    <rect x={x} y={y} width={w} height={h} rx={10} fill={SK.white} stroke={SK.ink} strokeWidth={7} />
    <path d={`M${x + 4},${y + 4} H${x + w - 4} V${y + 52} H${x + 4} Z`} fill={hdr} />
    <path d={`M${x + 4},${y + 54} H${x + w - 4}`} stroke={SK.ink} strokeWidth={5} />
    <Txt x={x + w / 2} y={y + 40} size={28} anchor="middle">
      {head}
    </Txt>
    <Txt x={x + w / 2} y={y + 124} size={54} anchor="middle" color={color}>
      {amount}
    </Txt>
  </g>
);

/** Tag on the floor: an arrow and a percentage. */
export const Tag: React.FC<{x: number; y: number; text: string; p: number; color: string; up?: boolean}> = ({x, y, text, p, color, up}) =>
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y + (1 - p) * 40}) scale(${0.6 + 0.4 * p})`} opacity={Math.min(1, p * 1.5)}>
      <rect x={-110} y={-44} width={220} height={88} rx={16} fill={color} stroke={SK.ink} strokeWidth={7} />
      {up ? <path d="M-78,18 L-78,-6 L-92,-6 L-66,-34 L-40,-6 L-54,-6 L-54,18 Z" fill={SK.white} stroke={SK.ink} strokeWidth={5} strokeLinejoin="round" /> : null}
      <Txt x={up ? 22 : 0} y={18} size={50} anchor="middle" color={SK.white}>
        {text}
      </Txt>
    </g>
  );

const YX = 170;
const GX = 910;
const BX = 540;
const HOLD = {x: 120, y: 210};

export const Hook: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const flip = t >= 2.6;
  const jump = interpolate(t, [2.6, 2.9], [0, 1], {...CL, easing: POP});
  const up = interpolate(t, [2.7, 3.1], [0, 1], {...CL, easing: POP});
  const flat = interpolate(t, [4.3, 4.7], [0, 1], {...CL, easing: POP});
  const ring = interpolate(t, [4.9, 5.4], [0, 1], {...CL, easing: INOUT});
  const sway = Math.sin(t2 * 4) * 7;
  const youMood = t2 < 2.6 ? 'flat' : t2 < 4.3 ? 'shock' : 'worried';
  const yh = handAt(YX, FLOOR - 10, 0.62, 1, HOLD);
  const gh = handAt(GX + sway, FLOOR - 10, 0.62, -1, HOLD);
  const sy = 760 - Math.sin(jump * Math.PI) * 20;
  return (
    <>
      <Shell
        hook={{lines: ['Your target went UP', "Your teammate's didn't"], hl: 'UP', until: 5.9}}
        shots={[
          {t: 0, x: 540, y: 820, z: 1.03},
          {t: 2.6, x: 500, y: 820, z: 1.06},
          {t: 4.3, x: 560, y: 820, z: 1.05},
          {t: 6.2, x: 540, y: 820, z: 1.04},
        ]}
        caps={[
          {text: "Your boss just sent next year's targets.", start: 0.0, end: 2.45, key: 'targets.', se: 1.99},
          {text: 'Yours went up by a third.', start: 2.5, end: 4.1, key: 'up third.', se: 3.88},
          {text: "Your teammate's didn't move.", start: 4.15, end: 6.2, key: "didn't move.", se: 5.66},
        ]}
      >
        <Tag x={390} y={1110} text="+33%" p={up} color={SK.red} up />
        <Tag x={730} y={1110} text="+0%" p={flat} color={SK.shade} />
        <Person x={BX} shirt={SK.navy} facing={t2 < 4.3 ? -1 : 1} mood="smile" look={t2 < 4.3 ? -0.3 : 0.3} seed={2} />
        <Person x={YX} shirt={SK.red} facing={1} front={HOLD} mood={youMood} brow={t2 > 2.6 ? 0.6 : 0} look={t2 > 4.3 ? 0.6 : 0} seed={1} />
        <Person x={GX + sway} shirt={SK.green} facing={-1} front={HOLD} mood={t2 > 4.3 ? 'smug' : 'flat'} look={0.2} seed={3} />
        <Sheet x={yh.x - 6} y={sy} w={210} amount={flip ? '$1.3M' : '$1.0M'} color={flip ? SK.red : SK.ink} />
        <Hand p={yh} />
        <Sheet x={gh.x - 204} y={760} w={210} amount="$1.0M" />
        <Hand p={gh} />
        <Loop cx={yh.x + 99} cy={sy + 106} rx={98} ry={44} p={ring} />
      </Shell>
      <Sfx at={0.05} name="whoosh" volume={0.1} />
      <Sfx at={2.6} name="pop" volume={0.18} />
      <Sfx at={2.75} name="blip" volume={0.14} />
      <Sfx at={4.3} name="blip" volume={0.12} />
      <Sfx at={4.9} name="snip" volume={0.16} />
    </>
  );
};
