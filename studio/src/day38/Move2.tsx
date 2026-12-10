import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {Bubble, Desk, Laptop, Person, SK, Scribble, Txt, useT2} from './stick';

/* 4. Move two. You and your boss across a desk. A laptop counter runs up to "40 hrs / month".
   Your first bubble "The tool helps the team." gets scribbled out (the boss is bored).
   The second bubble says "It saves 40 hours a month." and an amber stamp "= 1 FULL HIRE" lands; the boss lights up. */
const POP = Easing.bezier(0.3, 1.4, 0.5, 1);

export const Move2: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const count = Math.round(interpolate(t, [0.9, 2.3], [0, 40], {...CL, easing: INOUT}));
  const b1 = interpolate(t, [2.95, 3.3], [0, 1], {...CL, easing: POP}) * interpolate(t, [5.0, 5.15], [1, 0], CL);
  const strike = interpolate(t, [4.4, 4.9], [0, 1], {...CL, easing: INOUT});
  const b2 = interpolate(t, [5.1, 5.45], [0, 1], {...CL, easing: POP});
  const hl = interpolate(t, [6.1, 6.6], [0, 1], {...CL, easing: INOUT});
  const stamp = interpolate(t, [7.4, 7.75], [0, 1], {...CL, easing: POP});
  const bossMood = t2 < 4.0 ? 'flat' : t2 < 7.45 ? 'flat' : 'shock';
  const bossMood2 = t2 > 8.1 ? 'smile' : bossMood;
  const bang = interpolate(t, [7.5, 7.8], [0, 1], {...CL, easing: POP});
  const zz = t > 3.6 && t < 5.0 ? 1 : 0;
  // your hand gestures while you talk
  const talk = t2 > 5.1 && t2 < 7.2 ? Math.sin(t2 * 9) * 30 : 0;
  return (
    <>
      <Shell
        label={{n: 'MOVE 2', title: 'Put a number on it'}}
        shots={[
          {t: 0, x: 540, y: 880, z: 1.1},
          {t: 2.6, x: 540, y: 800, z: 1.0},
          {t: 7.2, x: 540, y: 760, z: 1.0},
          {t: 9.6, x: 540, y: 720, z: 1.05},
        ]}
        caps={[
          {text: 'Move two: put a number on your work.', start: 0.3, end: 2.9, key: 'number', se: 2.42},
          {text: 'Not "the tool helps the team."', start: 2.95, end: 5.06, key: 'Not', se: 4.9},
          {text: 'Say "It saves forty hours a month."', start: 5.1, end: 7.38, key: 'forty hours', se: 7.04},
          {text: "That's one full hire.", start: 7.43, end: 9.3, key: 'hire.', se: 8.52},
        ]}
      >
        <Person x={170} shirt={SK.red} facing={1} front={{x: 120 + talk, y: 120 - talk}} mood={t2 < 4.6 ? 'smile' : t2 < 5.1 ? 'worried' : 'smile'} seed={1} />
        <Person x={910} shirt={SK.navy} facing={-1} mood={bossMood2} brow={t2 > 7.45 ? 0.9 : 0} look={0.2} seed={2} />
        <Desk x={320} w={440} top={960} />
        <Laptop x={540} y={956} w={280}>
          <Txt x={540} y={872} size={60} anchor="middle" color={SK.amber}>
            {`${count} hrs`}
          </Txt>
          <Txt x={540} y={910} size={26} anchor="middle" color="#cfd6de" weight={700}>
            saved / month
          </Txt>
        </Laptop>
        {/* boss is bored by the vague version */}
        {zz ? (
          <Txt x={955} y={560 - ((t * 30) % 20)} size={44} color={SK.white} weight={900} opacity={0.85}>
            z z
          </Txt>
        ) : null}
        <Bubble x={60} y={440} w={620} h={110} tx={220} ty={584} p={b1}>
          <Txt x={370} y={510} size={40} anchor="middle">
            The tool helps the team.
          </Txt>
          <Scribble x1={100} x2={640} y={496} p={strike} w={12} />
        </Bubble>
        <Bubble x={60} y={440} w={660} h={110} tx={220} ty={584} p={b2}>
          {hl > 0 ? <rect x={282} y={470} width={198 * hl} height={54} rx={8} fill={SK.amber} opacity={0.85} /> : null}
          <Txt x={390} y={510} size={40} anchor="middle">
            It saves 40 hours a month.
          </Txt>
        </Bubble>
        {stamp > 0 ? (
          <g transform={`translate(540 680) rotate(-5) scale(${0.6 + 0.4 * stamp})`} opacity={stamp}>
            <rect x={-232} y={-52} width={464} height={104} rx={16} fill={SK.amber} stroke={SK.ink} strokeWidth={9} />
            <Txt x={0} y={18} size={52} anchor="middle">
              = 1 FULL HIRE
            </Txt>
          </g>
        ) : null}
        {bang > 0 ? (
          <Txt x={955} y={575} size={90} color={SK.amber} opacity={bang}>
            !
          </Txt>
        ) : null}
      </Shell>
      <Sfx at={0.9} name="click" volume={0.16} />
      <Sfx at={2.95} name="pop" volume={0.18} />
      <Sfx at={4.4} name="snip" volume={0.2} />
      <Sfx at={5.1} name="pop" volume={0.2} />
      <Sfx at={7.4} name="hit" volume={0.22} />
    </>
  );
};
