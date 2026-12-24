import React from 'react';
import {interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {POP} from './Hook';
import {Chart} from './Move1';
import {Bubble, Person, SK, Scribble, Txt, useT2} from './stick';

/* 4. Move two. Your "Fine, I'll manage." gets scribbled out. Then you flip up a chart TO HIT $1.3M with the two
   options, Acme moves to Dana and a second analyst, and ask "Which one works for you?". The boss points and the
   first option gets the amber highlight and a tick. */
const ROWS = ['Acme moves to Dana', 'A second analyst'];

export const Move2: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const bad = interpolate(t, [0.9, 1.2], [0, 1], {...CL, easing: POP}) * interpolate(t, [2.7, 2.9], [1, 0], CL);
  const strike = interpolate(t, [1.7, 2.2], [0, 1], {...CL, easing: INOUT});
  const chart = interpolate(t, [3.0, 3.4], [0, 1], {...CL, easing: OUT});
  const rp = [interpolate(t, [3.3, 3.6], [0, 1], CL), interpolate(t, [5.0, 5.3], [0, 1], CL)];
  const ask = interpolate(t, [7.3, 7.6], [0, 1], {...CL, easing: POP});
  const hl = interpolate(t, [8.1, 8.5], [0, 1], {...CL, easing: INOUT});
  const talk = (t2 > 0.9 && t2 < 2.2) || (t2 > 7.3 && t2 < 8.2) ? Math.sin(t2 * 9) * 22 : 0;
  return (
    <>
      <Shell
        label={{n: 'MOVE 2', title: 'Name what it would take'}}
        shots={[
          {t: 0, x: 540, y: 800, z: 1.0},
          {t: 2.9, x: 520, y: 820, z: 1.04},
          {t: 7.2, x: 560, y: 810, z: 1.05},
          {t: 9.0, x: 540, y: 810, z: 1.04},
        ]}
        caps={[
          {text: 'Move two: name what it would take.', start: 0.4, end: 3.1, key: 'would take.', se: 2.28},
          {text: '"I can hit that if Acme moves to Dana, or with a second analyst.', start: 3.12, end: 7.3, key: 'Acme Dana, analyst.', se: 6.76},
          {text: 'Which one works for you?"', start: 7.33, end: 9.0, key: 'works', se: 8.12},
        ]}
      >
        <Chart p={chart} head="TO HIT $1.3M" hdr={SK.red} rows={ROWS} rp={rp} hl={0} hlp={hl} ticks={[hl, 0]} />
        <Person x={170} shirt={SK.red} facing={1} front={t2 > 3.0 && t2 < 7.3 ? {x: 150, y: 120} : {x: 90 + talk * 0.5, y: 160 - talk}} mood={t2 < 3.0 ? 'worried' : 'smile'} brow={t2 < 3.0 ? 0.6 : 0} seed={1} />
        <Person x={910} shirt={SK.navy} facing={-1} front={t2 > 8.1 ? {x: 150, y: 140} : undefined} mood={t2 > 8.1 ? 'smile' : 'flat'} look={-0.3} seed={2} />
        <Bubble x={90} y={444} w={560} h={110} tx={220} ty={580} p={bad}>
          <Txt x={370} y={514} size={42} anchor="middle">
            Fine, I'll manage.
          </Txt>
          <Scribble x1={150} x2={590} y={500} p={strike} w={12} />
        </Bubble>
        <Bubble x={90} y={444} w={620} h={110} tx={220} ty={580} p={ask}>
          <Txt x={400} y={514} size={42} anchor="middle">
            Which one works for you?
          </Txt>
        </Bubble>
      </Shell>
      <Sfx at={0.9} name="pop" volume={0.18} />
      <Sfx at={1.7} name="snip" volume={0.2} />
      <Sfx at={3.0} name="whoosh" volume={0.12} />
      <Sfx at={7.3} name="pop" volume={0.18} />
      <Sfx at={8.1} name="ring" volume={0.14} />
    </>
  );
};
