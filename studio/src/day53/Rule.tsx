import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, OUT, useT} from './kit';
import {Shell} from './shell';
import {Bubble, Check, Hand, Person, SK, Txt, handAt, useT2} from './stick';

/* 2. The rule. A small OPEN SPOTS sheet on the wall above you stays empty and gets a grey NOT POSTED stamp.
   The boss (navy) lifts a NOMINEES pad. The green teammate says "I want to grow." in a bubble,
   the boss writes "Sam" on the pad and it gets a tick. */
const POP = Easing.bezier(0.3, 1.4, 0.5, 1);
const K = 0.62;
const BX = 430;
const NAME = 'Sam';

export const Rule: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const lift = interpolate(t2, [0.3, 0.9], [0, 1], {...CL, easing: OUT});
  const bossF = {x: interpolate(lift, [0, 1], [74, 230]), y: interpolate(lift, [0, 1], [270, 30])};
  const hand = handAt(BX, 1170, K, 1, bossF);
  const sheet = interpolate(lift, [0.3, 1], [0, 1], CL);
  const stamp = interpolate(t, [1.2, 1.5], [0, 1], {...CL, easing: POP});
  const say = interpolate(t, [3.85, 4.2], [0, 1], {...CL, easing: POP});
  const n = Math.round(interpolate(t, [4.3, 4.7], [0, NAME.length], CL));
  const tick = interpolate(t, [4.8, 5.1], [0, 1], CL);
  return (
    <>
      <Shell
        label={{n: 'THE RULE', title: 'Nobody posts the spots'}}
        shots={[
          {t: 0, x: 500, y: 820, z: 1.03},
          {t: 1.9, x: 540, y: 810, z: 1.0},
          {t: 5.4, x: 600, y: 810, z: 1.04},
        ]}
        caps={[
          {text: 'Nobody posts those spots.', start: 0.45, end: 1.98, key: 'posts', se: 1.76},
          {text: 'Your boss names someone they\'ve heard say, "I want to grow."', start: 2.05, end: 5.6, key: 'names grow."', se: 4.98},
        ]}
      >
        {/* the empty OPEN SPOTS sheet on the wall */}
        <g transform="rotate(-2 220 494)">
          <rect x={84} y={444} width={290} height={140} rx={6} fill="#000" opacity={0.3} filter="url(#sk-shadow)" />
          <rect x={70} y={432} width={290} height={140} rx={6} fill={SK.white} stroke={SK.ink} strokeWidth={7} />
          <circle cx={215} cy={436} r={10} fill={SK.red} stroke={SK.ink} strokeWidth={5} />
          <Txt x={215} y={482} size={34} anchor="middle">
            OPEN SPOTS
          </Txt>
          <path d="M110,536 H320" stroke={SK.shade} strokeWidth={5} strokeDasharray="10 10" strokeLinecap="round" />
          {stamp > 0 ? (
            <g transform={`translate(215 534) rotate(-8) scale(${0.85 * (0.6 + 0.4 * stamp)})`} opacity={stamp}>
              <rect x={-130} y={-30} width={260} height={60} rx={8} fill="#cfcabd" stroke="#55524a" strokeWidth={6} />
              <Txt x={0} y={12} size={34} anchor="middle" color="#55524a">
                NOT POSTED
              </Txt>
            </g>
          ) : null}
        </g>
        <Person x={170} shirt={SK.red} facing={1} mood={t2 < 1.3 ? 'flat' : 'worried'} look={0.4} seed={1} />

        {/* boss with the nominee pad */}
        <Person x={BX} shirt={SK.navy} facing={1} front={bossF} mood={t2 < 4.3 ? 'flat' : 'smile'} look={0.6} seed={2} />
        {sheet > 0 ? (
          <g opacity={sheet}>
            <rect x={hand.x + 16} y={hand.y - 126} width={240} height={250} rx={8} fill="#000" opacity={0.3} filter="url(#sk-shadow)" />
            <rect x={hand.x + 4} y={hand.y - 140} width={240} height={250} rx={8} fill={SK.white} stroke={SK.ink} strokeWidth={8} />
            <Txt x={hand.x + 124} y={hand.y - 88} size={34} anchor="middle">
              NOMINEES
            </Txt>
            <path d={`M${hand.x + 34},${hand.y - 70} H${hand.x + 214}`} stroke={SK.ink} strokeWidth={5} strokeLinecap="round" />
            <Txt x={hand.x + 40} y={hand.y + 4} size={44} weight={800} color={SK.green}>
              {NAME.slice(0, n)}
            </Txt>
            <Check x={hand.x + 160} y={hand.y - 10} p={tick} />
            <path d={`M${hand.x + 34},${hand.y + 66} H${hand.x + 214}`} stroke={SK.shade} strokeWidth={5} strokeDasharray="10 10" strokeLinecap="round" />
            <Hand p={hand} />
          </g>
        ) : null}

        {/* the teammate who said it */}
        <Bubble x={560} y={436} w={450} h={104} tx={890} ty={568} p={say}>
          <Txt x={785} y={503} size={42} anchor="middle">
            I want to grow.
          </Txt>
        </Bubble>
        <Person x={930} shirt={SK.green} facing={-1} mood="smile" look={-0.3} seed={3} />
      </Shell>
      <Sfx at={0.4} name="whoosh" volume={0.12} />
      <Sfx at={1.2} name="hit" volume={0.18} />
      <Sfx at={3.85} name="pop" volume={0.18} />
      <Sfx at={4.8} name="snip" volume={0.16} />
    </>
  );
};
