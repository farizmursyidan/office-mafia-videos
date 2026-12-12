import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, useT} from './kit';
import {Shell} from './shell';
import {Bubble, Desk, Laptop, Person, SK, Scribble, Txt, useT2} from './stick';

/* 4. Move two. You and your boss across a desk, the agenda open on the laptop.
   The yes/no question "Should we hire a contractor?" gets scribbled out (the boss frowns, "?" over his head).
   The framed question "Which contractor can start by March?" gets an amber highlight, then a "= WE HIRE" stamp lands
   and the boss nods along. */
const POP = Easing.bezier(0.3, 1.4, 0.5, 1);

export const Move2: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const b1 = interpolate(t, [2.55, 2.9], [0, 1], {...CL, easing: POP}) * interpolate(t, [4.75, 4.9], [1, 0], CL);
  const strike = interpolate(t, [4.0, 4.5], [0, 1], {...CL, easing: INOUT});
  const b2 = interpolate(t, [4.92, 5.25], [0, 1], {...CL, easing: POP});
  const hl = interpolate(t, [6.6, 7.1], [0, 1], {...CL, easing: INOUT});
  const stamp = interpolate(t, [7.85, 8.2], [0, 1], {...CL, easing: POP});
  const doubt = t > 3.0 && t < 4.9 ? 1 : 0;
  const bossMood = t2 < 3.0 ? 'flat' : t2 < 4.9 ? 'worried' : t2 < 7.85 ? 'flat' : 'smile';
  const nod = t2 > 7.9 && t2 < 9.0 ? Math.sin(t2 * 14) * 0.5 : 0;
  const talk = t2 > 4.9 && t2 < 7.2 ? Math.sin(t2 * 9) * 30 : 0;
  return (
    <>
      <Shell
        label={{n: 'MOVE 2', title: 'Frame the question'}}
        shots={[
          {t: 0, x: 540, y: 880, z: 1.08},
          {t: 2.4, x: 540, y: 800, z: 1.0},
          {t: 7.6, x: 540, y: 780, z: 1.0},
          {t: 9.8, x: 540, y: 760, z: 1.04},
        ]}
        caps={[
          {text: 'Move two: frame the question.', start: 0.4, end: 2.5, key: 'frame question.', se: 2.14},
          {text: 'Don\'t write, "Should we hire a contractor?"', start: 2.55, end: 4.88, key: "Don't", se: 4.58},
          {text: 'Write, "Which contractor can start by March?"', start: 4.92, end: 7.75, key: 'Which March?"', se: 7.19},
          {text: 'The question picks the answer.', start: 7.81, end: 9.36, key: 'picks answer.', se: 8.96},
        ]}
      >
        <Person x={170} shirt={SK.red} facing={1} front={{x: 120 + talk, y: 120 - talk}} mood={t2 < 4.0 ? 'flat' : t2 < 4.9 ? 'worried' : 'smile'} seed={1} />
        <Person x={910} shirt={SK.navy} facing={-1} mood={bossMood} look={0.2 + nod} brow={doubt ? 0.6 : 0} seed={2} />
        <Desk x={320} w={440} top={960} />
        <Laptop x={540} y={956} w={280}>
          <Txt x={540} y={850} size={34} anchor="middle" color={SK.amber}>
            AGENDA
          </Txt>
          <Txt x={540} y={900} size={26} anchor="middle" color="#cfd6de" weight={700}>
            Item 2: hiring
          </Txt>
        </Laptop>
        {doubt ? (
          <Txt x={940} y={560} size={90} color={SK.amber} anchor="middle">
            ?
          </Txt>
        ) : null}
        <Bubble x={60} y={440} w={660} h={110} tx={220} ty={584} p={b1}>
          <Txt x={390} y={510} size={40} anchor="middle">
            Should we hire a contractor?
          </Txt>
          <Scribble x1={110} x2={670} y={496} p={strike} w={12} />
        </Bubble>
        <Bubble x={60} y={440} w={780} h={110} tx={220} ty={584} p={b2}>
          {hl > 0 ? <rect x={640} y={472} width={180 * hl} height={56} rx={8} fill={SK.amber} opacity={0.85} /> : null}
          <Txt x={450} y={508} size={36} anchor="middle">
            Which contractor can start by March?
          </Txt>
        </Bubble>
        {stamp > 0 ? (
          <g transform={`translate(540 690) rotate(-5) scale(${0.6 + 0.4 * stamp})`} opacity={stamp}>
            <rect x={-200} y={-52} width={400} height={104} rx={16} fill={SK.amber} stroke={SK.ink} strokeWidth={9} />
            <Txt x={0} y={18} size={52} anchor="middle">
              = WE HIRE
            </Txt>
          </g>
        ) : null}
      </Shell>
      <Sfx at={2.55} name="pop" volume={0.18} />
      <Sfx at={4.0} name="snip" volume={0.2} />
      <Sfx at={4.92} name="pop" volume={0.2} />
      <Sfx at={7.85} name="hit" volume={0.22} />
    </>
  );
};
