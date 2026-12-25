import React from 'react';
import {interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {POP} from './Hook';
import {Chart} from './Move1';
import {Bubble, Person, SK, Scribble, Txt, useT2} from './stick';

/* 4. Move two. Your "Maybe next year." gets scribbled out. Then "I want to lead something this size next year." and
   "What would you need to see from me first?". The boss writes a list, TO LEAD IN 2027, on the flip chart, and both
   rows get ticked, the first with the amber highlight. */
const ROWS = ['Ship billing', 'Demo to the VP'];

export const Move2: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const bad = interpolate(t, [0.9, 1.2], [0, 1], {...CL, easing: POP}) * interpolate(t, [3.4, 3.6], [1, 0], CL);
  const strike = interpolate(t, [1.6, 2.1], [0, 1], {...CL, easing: INOUT});
  const q1 = interpolate(t, [3.75, 4.05], [0, 1], {...CL, easing: POP}) * interpolate(t, [6.2, 6.35], [1, 0], CL);
  const q2 = interpolate(t, [6.35, 6.65], [0, 1], {...CL, easing: POP});
  const chart = interpolate(t, [6.9, 7.3], [0, 1], {...CL, easing: OUT});
  const rp = [interpolate(t, [7.2, 7.5], [0, 1], CL), interpolate(t, [7.5, 7.8], [0, 1], CL)];
  const tk = [interpolate(t, [7.9, 8.2], [0, 1], CL), interpolate(t, [8.2, 8.5], [0, 1], CL)];
  const hl = interpolate(t, [8.0, 8.4], [0, 1], {...CL, easing: INOUT});
  const talk = (t2 > 0.9 && t2 < 2.1) || (t2 > 3.75 && t2 < 8.0) ? Math.sin(t2 * 9) * 22 : 0;
  const write = t2 > 6.9;
  return (
    <>
      <Shell
        label={{n: 'MOVE 2', title: 'Get pictured next time'}}
        shots={[
          {t: 0, x: 540, y: 800, z: 1.0},
          {t: 3.7, x: 480, y: 800, z: 1.05},
          {t: 6.9, x: 540, y: 820, z: 1.03},
          {t: 8.9, x: 540, y: 820, z: 1.04},
        ]}
        caps={[
          {text: 'Move two: get your boss to picture you next time.', start: 0.33, end: 3.7, key: 'picture next time.', se: 3.08},
          {text: '"I want to lead something this size next year.', start: 3.72, end: 6.3, key: 'lead size', se: 5.87},
          {text: 'What would you need to see from me first?"', start: 6.32, end: 8.93, key: 'see first?"', se: 8.04},
        ]}
      >
        <Chart p={chart} head="TO LEAD IN 2027" hdr={SK.red} rows={ROWS} rp={rp} hl={0} hlp={hl} ticks={tk} />
        <Person x={170} shirt={SK.red} facing={1} front={{x: 90 + talk * 0.5, y: 160 - talk}} mood={t2 < 3.75 ? 'worried' : 'smile'} brow={t2 < 3.75 ? 0.6 : 0} seed={1} />
        <Person x={910} shirt={SK.navy} facing={-1} front={write ? {x: 150, y: 140 + Math.sin(t2 * 10) * 14} : undefined} mood={write ? 'smile' : 'flat'} look={-0.3} seed={2} />
        <Bubble x={90} y={444} w={500} h={110} tx={220} ty={580} p={bad}>
          <Txt x={340} y={514} size={42} anchor="middle">
            Maybe next year.
          </Txt>
          <Scribble x1={140} x2={540} y={500} p={strike} w={12} />
        </Bubble>
        <Bubble x={70} y={438} w={760} h={128} tx={230} ty={580} p={q1}>
          <Txt x={450} y={492} size={38} anchor="middle">
            I want to lead something
          </Txt>
          <Txt x={450} y={540} size={38} anchor="middle">
            this size next year.
          </Txt>
        </Bubble>
        <Bubble x={70} y={438} w={760} h={128} tx={230} ty={580} p={q2}>
          <Txt x={450} y={492} size={38} anchor="middle">
            What would you need
          </Txt>
          <Txt x={450} y={540} size={38} anchor="middle">
            to see from me first?
          </Txt>
        </Bubble>
      </Shell>
      <Sfx at={0.9} name="pop" volume={0.18} />
      <Sfx at={1.6} name="snip" volume={0.2} />
      <Sfx at={3.75} name="pop" volume={0.18} />
      <Sfx at={6.35} name="pop" volume={0.16} />
      <Sfx at={6.9} name="whoosh" volume={0.12} />
      <Sfx at={8.0} name="ring" volume={0.14} />
    </>
  );
};
