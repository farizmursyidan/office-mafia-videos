import React from 'react';
import {interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {POP, Tag} from './Hook';
import {Bubble, Check, Person, SK, Scribble, Txt, useT2} from './stick';

/* 4. Move two. The boss's worry "Who covers your clients?" pops up, and gets scribbled out as you answer.
   A HANDOVER sheet lands on the wall: Dec 23 to 27, Clients: Sam (tick), Doc: ready (tick). Then the boss smiles
   and the sheet gets the green APPROVED tag. */
const HX = 290;
const HW = 500;

export const Move2: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const worry = interpolate(t, [0.9, 1.2], [0, 1], {...CL, easing: POP}) * interpolate(t, [4.25, 4.45], [1, 0], CL);
  const strike = interpolate(t, [3.7, 4.15], [0, 1], {...CL, easing: INOUT});
  const sheet = interpolate(t, [4.45, 4.9], [0, 1], {...CL, easing: POP});
  const c1 = interpolate(t, [5.1, 5.45], [0, 1], CL);
  const c2 = interpolate(t, [7.0, 7.35], [0, 1], CL);
  const ok = interpolate(t, [7.95, 8.25], [0, 1], {...CL, easing: POP});
  const talk = t2 > 4.1 && t2 < 7.9 ? Math.sin(t2 * 9) * 22 : 0;
  return (
    <>
      <Shell
        label={{n: 'MOVE 2', title: 'Solve the coverage first'}}
        shots={[
          {t: 0, x: 600, y: 800, z: 1.05},
          {t: 4.3, x: 540, y: 800, z: 1.0},
          {t: 7.8, x: 540, y: 790, z: 1.04},
          {t: 8.8, x: 540, y: 800, z: 1.04},
        ]}
        caps={[
          {text: 'Move two: solve the coverage before they ask.', start: 0.43, end: 4.1, key: 'coverage', se: 3.84},
          {text: '"Sam covers my clients from the 23rd.', start: 4.17, end: 6.55, key: 'Sam covers', se: 6.23},
          {text: 'The handover doc is ready."', start: 6.63, end: 8.6, key: 'ready."', se: 7.95},
        ]}
      >
        <Person x={170} shirt={SK.red} facing={1} front={{x: 90 + talk * 0.5, y: 160 - talk}} mood={t2 < 4.1 ? 'flat' : 'smile'} seed={1} />
        <Person x={910} shirt={SK.navy} facing={-1} mood={t2 < 1.0 ? 'flat' : t2 < 7.9 ? 'worried' : 'smile'} brow={t2 > 1.0 && t2 < 5.0 ? 0.7 : 0} look={-0.2} seed={2} />
        <Bubble x={330} y={450} w={620} h={110} tx={880} ty={590} p={worry}>
          <Txt x={640} y={520} size={42} anchor="middle">
            Who covers your clients?
          </Txt>
          <Scribble x1={370} x2={910} y={506} p={strike} w={12} />
        </Bubble>
        {sheet > 0 ? (
          <g transform={`translate(0 ${(1 - sheet) * -420}) rotate(${(1 - sheet) * -8} 540 640)`}>
            <rect x={HX + 12} y={452} width={HW} height={390} rx={14} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
            <rect x={HX} y={440} width={HW} height={390} rx={14} fill={SK.white} stroke={SK.ink} strokeWidth={8} />
            <path d={`M${HX + 4},${444} H${HX + HW - 4} V${516} H${HX + 4} Z`} fill={SK.amber} />
            <path d={`M${HX + 4},${518} H${HX + HW - 4}`} stroke={SK.ink} strokeWidth={6} />
            <Txt x={HX + HW / 2} y={496} size={44} anchor="middle">
              HANDOVER
            </Txt>
            <Txt x={HX + 34} y={590} size={40} weight={800}>
              Dec 23 to 27
            </Txt>
            <Txt x={HX + 34} y={664} size={40} opacity={c1}>
              Clients: Sam
            </Txt>
            <Check x={HX + 380} y={650} p={c1} color={SK.green} s={1.1} />
            <Txt x={HX + 34} y={738} size={40} opacity={c2}>
              Doc: ready
            </Txt>
            <Check x={HX + 380} y={724} p={c2} color={SK.green} s={1.1} />
          </g>
        ) : null}
        {ok > 0 ? <Tag x={HX + HW - 110} y={800} kind="approved" s={0.8 * (1.5 - 0.5 * ok)} rot={-7} /> : null}
      </Shell>
      <Sfx at={0.9} name="pop" volume={0.18} />
      <Sfx at={3.7} name="snip" volume={0.2} />
      <Sfx at={4.45} name="whoosh" volume={0.14} />
      <Sfx at={5.1} name="blip" volume={0.14} />
      <Sfx at={7.0} name="blip" volume={0.14} />
      <Sfx at={7.95} name="hit" volume={0.24} />
    </>
  );
};
