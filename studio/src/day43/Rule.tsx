import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {Clock, POP} from './Hook';
import {Desk, FLOOR, Person, SK, Txt, useT2} from './stick';

/* 2. The rule. The boss drops one sheet labelled QUICK TASK on your desk and walks off.
   "is never quick": the sheet grows into a tall stack while the wall clock spins from 5 PM to late night. */
const SX = 640;

const Stack: React.FC<{n: number}> = ({n}) => (
  <g>
    <rect x={SX - 100 + 14} y={930 - n * 15 + 10} width={200} height={n * 15} fill="#000" opacity={0.3} filter="url(#sk-shadow)" />
    {Array.from({length: n}, (_, i) => (
      <rect key={i} x={SX - 100 + (i % 3 === 1 ? 6 : i % 3 === 2 ? -5 : 0)} y={930 - (i + 1) * 15} width={200} height={15} rx={3} fill={SK.white} stroke={SK.ink} strokeWidth={4} />
    ))}
  </g>
);

export const Rule: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  // boss reaches over the desk, puts the sheet down, then walks out to the right
  const reach = interpolate(t2, [0.3, 0.8], [0, 1], {...CL, easing: OUT}) * interpolate(t2, [1.4, 1.8], [1, 0], CL);
  const bossFront = {x: interpolate(reach, [0, 1], [74, 250]), y: interpolate(reach, [0, 1], [270, 170])};
  const placed = t2 >= 0.8;
  const walking = t2 >= 2.2;
  const bx = interpolate(t2, [2.2, 3.6], [900, 1260], CL);
  const n = placed ? Math.round(interpolate(t2, [2.3, 4.4], [1, 20], {...CL, easing: Easing.in(Easing.quad)})) : 0;
  // the clock spins from 5 PM to 11 PM
  const spin = interpolate(t, [2.2, 4.6], [0, 6], {...CL, easing: INOUT});
  const tagY = 930 - n * 15 - 62;
  const late = interpolate(t, [4.4, 4.8], [0, 1], {...CL, easing: POP});
  return (
    <>
      <Shell
        label={{n: 'THE RULE', title: 'Quick is never quick'}}
        shots={[
          {t: 0, x: 540, y: 820, z: 1.0},
          {t: 2.2, x: 560, y: 790, z: 1.04},
          {t: 4.6, x: 560, y: 800, z: 1.06},
          {t: 6.1, x: 540, y: 810, z: 1.03},
        ]}
        caps={[
          {text: "Here's the rule nobody tells you.", start: 0.24, end: 1.92, key: 'rule', se: 1.56},
          {text: 'A quick task at five is never quick.', start: 1.97, end: 6.0, key: 'never quick.', se: 5.01},
        ]}
      >
        <Clock x={420} y={520} r={64} h={150 + spin * 30} m={spin * 360} />
        {late > 0 ? (
          <g opacity={late} transform={`translate(420 ${630 + (1 - late) * 20})`}>
            <rect x={-80} y={-30} width={160} height={52} rx={10} fill={SK.amber} stroke={SK.ink} strokeWidth={6} />
            <Txt x={0} y={10} size={34} anchor="middle">
              11 PM
            </Txt>
          </g>
        ) : null}
        <Person x={250} shirt={SK.red} facing={1} mood={n < 6 ? 'flat' : n < 14 ? 'worried' : 'shock'} brow={n >= 6 ? 0.6 : 0} look={0.6} seed={1} />
        <Desk x={140} w={640} top={930} />
        {n > 0 ? <Stack n={n} /> : null}
        {placed ? (
          <g transform={`translate(${SX} ${Math.min(tagY, 868)})`}>
            <rect x={-118} y={-34} width={236} height={56} rx={10} fill={SK.white} stroke={SK.ink} strokeWidth={6} />
            <Txt x={0} y={8} size={32} anchor="middle" color={SK.red}>
              QUICK TASK
            </Txt>
          </g>
        ) : null}
        {walking ? (
          <Person x={bx} shirt={SK.navy} facing={1} walk={t2 * 9} mood="smile" seed={2} />
        ) : (
          <Person x={900} shirt={SK.navy} facing={-1} front={bossFront} mood="smile" seed={2} />
        )}
      </Shell>
      <Sfx at={0.8} name="snip" volume={0.14} />
      <Sfx at={2.3} name="whoosh" volume={0.12} />
      <Sfx at={3.0} name="blip" volume={0.12} />
      <Sfx at={3.6} name="blip" volume={0.14} />
      <Sfx at={4.4} name="hit" volume={0.2} />
    </>
  );
};
