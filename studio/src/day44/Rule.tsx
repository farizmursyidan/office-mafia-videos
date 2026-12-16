import React from 'react';
import {interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {POP, Tag} from './Hook';
import {Check, Desk, FLOOR, Hand, Loop, Person, SK, Scribble, Txt, handAt, useT2} from './stick';

/* 2. The rule. A FIRST COME, FIRST SERVED sign on the wall gets scribbled out. The boss (navy) stands behind his desk
   with two leave requests: #1 yours (cover: ???) and #2 Jo's (cover: Mia, ticked). "Easiest to say yes to": #2 gets
   circled in amber and the boss stamps it APPROVED. */
const Sheet: React.FC<{x: number; n: string; name: string; color: string; cover: string; ok?: number}> = ({x, n, name, color, cover, ok = 0}) => (
  <g>
    <rect x={x + 10} y={760} width={210} height={170} rx={10} fill="#000" opacity={0.3} filter="url(#sk-shadow)" />
    <rect x={x} y={750} width={210} height={176} rx={10} fill={SK.white} stroke={SK.ink} strokeWidth={7} />
    <circle cx={x + 34} cy={784} r={22} fill={SK.amber} stroke={SK.ink} strokeWidth={5} />
    <Txt x={x + 34} y={795} size={28} anchor="middle">
      {n}
    </Txt>
    <rect x={x + 68} y={764} width={92} height={40} rx={8} fill={color} stroke={SK.ink} strokeWidth={5} />
    <Txt x={x + 114} y={794} size={26} anchor="middle" color={SK.white}>
      {name}
    </Txt>
    <Txt x={x + 16} y={846} size={27} weight={800}>
      Dec 23 to 27
    </Txt>
    <Txt x={x + 16} y={900} size={27} color={cover.includes('?') ? SK.red : SK.ink}>
      {cover}
    </Txt>
    <Check x={x + 160} y={890} p={ok} color={SK.green} s={0.9} />
  </g>
);

export const Rule: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const strike = interpolate(t, [1.7, 2.2], [0, 1], {...CL, easing: INOUT});
  const ok = interpolate(t, [0.4, 0.8], [0, 1], CL);
  const ring = interpolate(t, [3.2, 3.7], [0, 1], {...CL, easing: INOUT});
  const reach = interpolate(t2, [3.8, 4.3], [0, 1], {...CL, easing: OUT});
  const stamp = interpolate(t, [4.3, 4.6], [0, 1], {...CL, easing: POP});
  const bossFront = {x: interpolate(reach, [0, 1], [74, 242]), y: interpolate(reach, [0, 1], [270, 60])};
  return (
    <>
      <Shell
        label={{n: 'THE RULE', title: 'Easy gets approved'}}
        shots={[
          {t: 0, x: 540, y: 800, z: 1.0},
          {t: 2.5, x: 540, y: 800, z: 1.03},
          {t: 4.2, x: 560, y: 820, z: 1.06},
          {t: 6.0, x: 540, y: 820, z: 1.03},
        ]}
        caps={[
          {text: "Bosses don't approve leave in order.", start: 0.32, end: 2.7, key: 'in order.', se: 2.42},
          {text: "They approve the one that's easiest to say yes to.", start: 2.78, end: 5.9, key: 'easiest', se: 5.19},
        ]}
      >
        {/* wall sign */}
        <g transform="rotate(-1.5 540 490)">
          <rect x={232} y={452} width={600} height={88} rx={10} fill="#000" opacity={0.3} filter="url(#sk-shadow)" />
          <rect x={220} y={440} width={600} height={88} rx={10} fill={SK.glow} stroke={SK.ink} strokeWidth={7} />
          <Txt x={520} y={498} size={40} anchor="middle">
            FIRST COME, FIRST SERVED
          </Txt>
          <Scribble x1={250} x2={790} y={484} p={strike} w={12} />
        </g>
        <Person x={540} shirt={SK.navy} facing={1} front={bossFront} mood={t2 < 3.2 ? 'flat' : 'smile'} look={t2 < 3.2 ? 0 : 0.5} seed={2} />
        <Desk x={180} w={720} top={930} />
        <Sheet x={210} n="1" name="YOU" color={SK.red} cover="Cover: ???" />
        <Sheet x={660} n="2" name="JO" color={SK.green} cover="Cover: Mia" ok={ok} />
        <Loop cx={765} cy={838} rx={140} ry={112} p={ring} color={SK.amber} w={10} />
        {reach > 0.05 ? <Hand p={handAt(540, FLOOR - 10, 0.62, 1, bossFront)} /> : null}
        {stamp > 0 ? <Tag x={770} y={872} kind="approved" s={0.74 * (1.5 - 0.5 * stamp)} rot={-8} /> : null}
      </Shell>
      <Sfx at={0.4} name="blip" volume={0.1} />
      <Sfx at={1.7} name="snip" volume={0.2} />
      <Sfx at={3.2} name="whoosh" volume={0.12} />
      <Sfx at={4.3} name="hit" volume={0.24} />
    </>
  );
};
