import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, useT} from './kit';
import {Shell} from './shell';
import {Bubble, Person, SK, Scribble, Txt, useT2} from './stick';

/* 3. Move one. Bad version: you stand there silent, a grey "..." bubble, scribbled out.
   Good version: your bubble "How did people get picked this year? I want in next time."
   The boss smiles and an amber note "Next round: YOU" pops up beside him. */
const POP = Easing.bezier(0.3, 1.4, 0.5, 1);
const K = 0.46;

export const Move1: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const quiet = interpolate(t, [0.35, 0.7], [0, 1], {...CL, easing: POP}) * interpolate(t, [2.4, 2.7], [1, 0], CL);
  const no = interpolate(t, [1.5, 2.0], [0, 1], {...CL, easing: INOUT});
  const ask = interpolate(t, [2.85, 3.2], [0, 1], {...CL, easing: POP});
  const note = interpolate(t, [5.0, 5.35], [0, 1], {...CL, easing: POP});
  return (
    <>
      <Shell
        label={{n: 'MOVE 1', title: 'Ask how it works'}}
        shots={[
          {t: 0, x: 540, y: 820, z: 1.03},
          {t: 2.7, x: 540, y: 800, z: 1.0},
          {t: 6.0, x: 560, y: 800, z: 1.04},
        ]}
        caps={[
          {text: 'Move one: find out how it works.', start: 0.45, end: 2.85, key: 'how works.', se: 2.31},
          {text: 'How did people get picked this year?', start: 2.9, end: 4.55, key: 'picked', se: 4.31},
          {text: 'I want in next time.', start: 4.59, end: 6.2, key: 'next time.', se: 5.43},
        ]}
      >
        <Bubble x={120} y={470} w={400} h={110} tx={270} ty={690} p={quiet} fill="#d8d4c8">
          <Txt x={320} y={545} size={56} anchor="middle" color="#55524a">
            . . .
          </Txt>
          <Scribble x1={170} x2={470} y={525} p={no} w={12} />
        </Bubble>
        <Bubble x={90} y={436} w={900} h={156} tx={300} ty={690} p={ask}>
          <Txt x={540} y={500} size={40} anchor="middle">
            How did people get picked this year?
          </Txt>
          <Txt x={540} y={556} size={40} anchor="middle" color={SK.red}>
            I want in next time.
          </Txt>
        </Bubble>
        {note > 0 ? (
          <g transform={`translate(800 660) rotate(4) scale(${note})`}>
            <rect x={-170} y={-34} width={340} height={72} rx={10} fill="#000" opacity={0.3} transform="translate(10 12)" filter="url(#sk-shadow)" />
            <rect x={-170} y={-34} width={340} height={72} rx={10} fill={SK.amber} stroke={SK.ink} strokeWidth={7} />
            <Txt x={0} y={14} size={36} anchor="middle">
              Next round: YOU
            </Txt>
          </g>
        ) : null}
        <Person x={270} k={K} shirt={SK.red} facing={1} mood={t2 < 2.7 ? 'worried' : 'smile'} look={0.4} seed={1} />
        <Person x={800} k={K} shirt={SK.navy} facing={-1} look={t2 < 2.8 ? -0.9 : 0.4} mood={t2 < 4.9 ? 'flat' : 'smile'} brow={t2 > 3.2 && t2 < 4.9 ? 0.6 : 0} seed={2} />
      </Shell>
      <Sfx at={0.35} name="pop" volume={0.16} />
      <Sfx at={1.5} name="snip" volume={0.2} />
      <Sfx at={2.85} name="pop" volume={0.18} />
      <Sfx at={5.0} name="ping" volume={0.2} />
    </>
  );
};
