import React from 'react';
import {interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, useT} from './kit';
import {Shell} from './shell';
import {POP} from './Hook';
import {JobPage} from './Move1';
import {Bubble, Person, SK, Txt, useT2} from './stick';

/** Rubber stamp tag. */
export const Stamp: React.FC<{x: number; y: number; text: string; s?: number; rot?: number; color?: string; w?: number}> = ({x, y, text, s = 1, rot = 0, color = SK.amber, w = 300}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-w / 2} y={-34} width={w} height={68} rx={12} fill={color} stroke={SK.ink} strokeWidth={7} />
    <Txt x={0} y={14} size={40} anchor="middle">
      {text}
    </Txt>
  </g>
);

/* 4. Move two. You tick the job description line by line: four ticks, the fifth box stays empty (red outline).
   "I already do four of these five." highlights the four rows in amber. "Can we look at my title in March?":
   the boss nods and an amber MARCH REVIEW stamp lands on the page. */
export const Move2: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const ticks = [0, 1, 2, 3].map((i) => interpolate(t, [1.0 + i * 0.6, 1.3 + i * 0.6], [0, 1], CL));
  const empty = interpolate(t, [3.5, 3.6], [0, 1], CL);
  const q1 = interpolate(t, [4.0, 4.3], [0, 1], {...CL, easing: POP}) * interpolate(t, [5.8, 5.95], [1, 0], CL);
  const hl = interpolate(t, [4.3, 4.9], [0, 1], {...CL, easing: INOUT});
  const q2 = interpolate(t, [5.95, 6.25], [0, 1], {...CL, easing: POP});
  const stamp = interpolate(t, [6.9, 7.2], [0, 1], {...CL, easing: POP});
  const point = t2 > 0.9 && t2 < 3.6;
  const talk = t2 > 4.0 && t2 < 7.4 ? Math.sin(t2 * 9) * 22 : 0;
  const nod = t2 > 6.8;
  return (
    <>
      <Shell
        label={{n: 'MOVE 2', title: 'Line by line, then a date'}}
        shots={[
          {t: 0, x: 540, y: 820, z: 1.0},
          {t: 1.0, x: 540, y: 840, z: 1.04},
          {t: 4.0, x: 500, y: 800, z: 1.04},
          {t: 6.8, x: 540, y: 820, z: 1.03},
          {t: 8.2, x: 540, y: 820, z: 1.04},
        ]}
        caps={[
          {text: 'Move two: check it line by line, then ask for a date.', start: 0.3, end: 3.95, key: 'line by line, date.', se: 3.83},
          {text: '"I already do four of these five.', start: 4.0, end: 5.95, key: 'four five.', se: 5.55},
          {text: 'Can we look at my title in March?"', start: 5.98, end: 8.2, key: 'March?"', se: 7.33},
        ]}
      >
        <JobPage p={1} ticks={ticks} empty={empty} hl={hl} />
        <Person x={170} shirt={SK.red} facing={1} front={point ? {x: 170, y: 170 + Math.sin(t2 * 6) * 8} : {x: 90 + talk * 0.5, y: 160 - talk}} mood={t2 < 4.0 ? 'flat' : 'smile'} look={0.3} seed={1} />
        <Person x={910} shirt={SK.navy} facing={-1} front={nod ? {x: 150, y: 120} : undefined} mood={nod ? 'smile' : 'flat'} look={-0.3} seed={2} />
        <Bubble x={70} y={438} w={720} h={110} tx={230} ty={580} p={q1}>
          <Txt x={430} y={508} size={40} anchor="middle">
            I already do four of these five.
          </Txt>
        </Bubble>
        <Bubble x={70} y={438} w={720} h={110} tx={230} ty={580} p={q2}>
          <Txt x={430} y={508} size={40} anchor="middle">
            Can we look at my title in March?
          </Txt>
        </Bubble>
        {stamp > 0 ? <Stamp x={540} y={1080} text="MARCH REVIEW" s={1.5 - 0.5 * stamp} rot={-7} /> : null}
      </Shell>
      {[0, 1, 2, 3].map((i) => (
        <Sfx key={i} at={1.0 + i * 0.6} name="blip" volume={0.12} />
      ))}
      <Sfx at={4.0} name="pop" volume={0.18} />
      <Sfx at={4.3} name="ring" volume={0.12} />
      <Sfx at={5.95} name="pop" volume={0.16} />
      <Sfx at={6.9} name="hit" volume={0.2} />
    </>
  );
};
