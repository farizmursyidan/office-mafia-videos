import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {Check, Loop, Person, SK, Txt, useT2} from './stick';

/* 1. Hook. Frame 0: the boss's year-end email "Thank you, team!" is up on the wall, you (red) walk in to read it and
   the boss (navy) stands proudly on the right. "Everyone on the team got named": Thanks Jo, Mia and Sam tick in one
   by one. "Except you": a red row "YOU: not mentioned" appears and gets circled in red, you go sad. */
export const POP = Easing.bezier(0.3, 1.4, 0.5, 1);

/** An email card on the wall: navy header bar with two labels, white body. Children are drawn inside. */
export const Mail: React.FC<{x: number; y: number; w: number; h: number; left: string; right: string; children?: React.ReactNode}> = ({x, y, w, h, left, right, children}) => (
  <g>
    <rect x={x + 12} y={y + 12} width={w} height={h} rx={16} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
    <rect x={x} y={y} width={w} height={h} rx={16} fill={SK.white} stroke={SK.ink} strokeWidth={8} />
    <path d={`M${x + 4},${y + 4} H${x + w - 4} V${y + 62} H${x + 4} Z`} fill={SK.navy} />
    <path d={`M${x + 4},${y + 64} H${x + w - 4}`} stroke={SK.ink} strokeWidth={6} />
    <Txt x={x + 28} y={y + 46} size={30} color={SK.white}>
      {left}
    </Txt>
    <Txt x={x + w - 28} y={y + 46} size={30} anchor="end" color={SK.glow}>
      {right}
    </Txt>
    {children}
  </g>
);

const EX = 270;
const EW = 540;

export const Hook: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  // you walk in from the left edge and stop by the email
  const yx = interpolate(t2, [0, 1.4], [70, 170], {...CL, easing: OUT});
  const walking = t2 < 1.4;
  const n1 = interpolate(t, [2.85, 3.15], [0, 1], CL);
  const n2 = interpolate(t, [3.45, 3.75], [0, 1], CL);
  const n3 = interpolate(t, [4.05, 4.35], [0, 1], CL);
  const you = interpolate(t, [4.75, 5.05], [0, 1], {...CL, easing: POP});
  const ring = interpolate(t, [5.2, 5.7], [0, 1], {...CL, easing: INOUT});
  const youMood = t2 < 2.8 ? 'smile' : t2 < 4.7 ? 'worried' : 'sad';
  const bob = Math.sin(t * 4) * 6;
  const names: [string, string, number][] = [
    ['Jo', 'for the launch', n1],
    ['Mia', 'for the deck', n2],
    ['Sam', 'for the data', n3],
  ];
  return (
    <>
      <Shell
        hook={{lines: ['Everyone got thanked.', 'Except YOU.'], hl: 'YOU', until: 6.1}}
        shots={[
          {t: 0, x: 540, y: 820, z: 1.03},
          {t: 2.8, x: 540, y: 800, z: 1.05},
          {t: 4.7, x: 540, y: 800, z: 1.07},
          {t: 6.6, x: 540, y: 820, z: 1.03},
        ]}
        caps={[
          {text: 'Your boss just sent the year-end thank you email.', start: 0.0, end: 2.75, key: 'thank you email.', se: 2.43},
          {text: 'Everyone on the team got named.', start: 2.84, end: 4.68, key: 'named.', se: 4.59},
          {text: 'Except you.', start: 4.75, end: 6.5, key: 'you.', se: 5.93},
        ]}
      >
        <Mail x={EX} y={440} w={EW} h={480} left="From: Boss" right="Thank you!">
          <Txt x={EX + 34} y={566} size={38} weight={800}>
            Great year, team!
          </Txt>
          {names.map(([n, what, p], i) => (
            <g key={n} opacity={p} transform={`translate(${(1 - p) * 30} 0)`}>
              <Txt x={EX + 34} y={638 + i * 62} size={33}>
                {`Thanks ${n} ${what}`}
              </Txt>
              <Check x={EX + EW - 64} y={624 + i * 62} p={p} color={SK.green} s={0.8} />
            </g>
          ))}
          {you > 0 ? (
            <g opacity={you} transform={`translate(${EX + 34} 0) scale(${0.9 + 0.1 * you}) translate(${-(EX + 34)} 0)`}>
              <Txt x={EX + 46} y={860} size={30} color={SK.red}>
                YOU: not mentioned
              </Txt>
            </g>
          ) : null}
        </Mail>
        <Loop cx={EX + 218} cy={849} rx={250} ry={50} p={ring} />
        <Person x={yx} shirt={SK.red} facing={1} walk={walking ? t2 * 9 : null} mood={youMood} brow={t2 > 2.8 ? 0.6 : 0} look={0.5} seed={1} />
        <Person x={910} shirt={SK.navy} facing={-1} mood="smile" look={-0.3} lean={bob} seed={2} />
      </Shell>
      <Sfx at={0.05} name="whoosh" volume={0.1} />
      <Sfx at={2.85} name="blip" volume={0.12} />
      <Sfx at={3.45} name="blip" volume={0.12} />
      <Sfx at={4.05} name="blip" volume={0.12} />
      <Sfx at={4.75} name="hit" volume={0.24} />
      <Sfx at={5.2} name="snip" volume={0.16} />
    </>
  );
};
