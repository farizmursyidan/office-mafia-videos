import React from 'react';
import {interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, useT} from './kit';
import {Shell} from './shell';
import {POP} from './Hook';
import {Bubble, FLOOR, Hand, Person, SK, Scribble, Txt, handAt, useT2} from './stick';

/* 2. The rule. You (red) hold up a card "Worked hard all year" that gets scribbled out. On the right your boss (navy)
   pitches upward to the big boss (purple, taller): "Sam saved us $2M." The big boss nods and an amber BONUS stamp
   lands between them. */

/** Amber stamp tag, e.g. BONUS */
export const Stamp: React.FC<{x: number; y: number; text: string; s?: number; rot?: number; color?: string; ink?: string; w?: number}> = ({x, y, text, s = 1, rot = 0, color = SK.amber, ink = SK.ink, w = 180}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-w / 2} y={-30} width={w} height={60} rx={12} fill={color} stroke={SK.ink} strokeWidth={7} />
    <Txt x={0} y={13} size={36} anchor="middle" color={ink}>
      {text}
    </Txt>
  </g>
);

const YX = 170;
const HOLD = {x: 120, y: 210};

export const Rule: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const strike = interpolate(t, [3.0, 3.6], [0, 1], {...CL, easing: INOUT});
  const say = interpolate(t, [4.85, 5.15], [0, 1], {...CL, easing: POP});
  const stamp = interpolate(t, [6.6, 6.9], [0, 1], {...CL, easing: POP});
  const talk = t2 > 4.85 && t2 < 7.2 ? Math.sin(t2 * 9) * 18 : 0;
  const yh = handAt(YX, FLOOR - 10, 0.62, 1, HOLD);
  const cx = yh.x - 6;
  return (
    <>
      <Shell
        label={{n: 'THE RULE', title: 'Bonuses follow the story'}}
        shots={[
          {t: 0, x: 540, y: 800, z: 1.0},
          {t: 2.5, x: 470, y: 810, z: 1.04},
          {t: 4.8, x: 600, y: 810, z: 1.04},
          {t: 8.2, x: 560, y: 800, z: 1.03},
        ]}
        caps={[
          {text: "Here's the rule nobody tells you.", start: 0.45, end: 2.5, key: 'rule', se: 1.68},
          {text: "Bonuses aren't paid for work.", start: 2.54, end: 4.78, key: "aren't", se: 4.02},
          {text: "They're paid for work your boss can explain upstairs.", start: 4.81, end: 8.2, key: 'explain upstairs.', se: 7.29},
        ]}
      >
        <Person x={YX} shirt={SK.red} facing={1} front={HOLD} mood={t2 < 3.0 ? 'smile' : 'worried'} brow={t2 > 3.0 ? 0.6 : 0} look={t2 > 4.8 ? 0.6 : 0} seed={1} />
        <g>
          <rect x={cx + 8} y={770} width={270} height={150} rx={10} fill="#000" opacity={0.3} filter="url(#sk-shadow)" />
          <rect x={cx} y={760} width={270} height={150} rx={10} fill={SK.white} stroke={SK.ink} strokeWidth={7} />
          <path d={`M${cx + 4},${764} H${cx + 266} V${810} H${cx + 4} Z`} fill={SK.shade} />
          <path d={`M${cx + 4},${812} H${cx + 266}`} stroke={SK.ink} strokeWidth={5} />
          <Txt x={cx + 135} y={798} size={28} anchor="middle">
            MY YEAR
          </Txt>
          <Txt x={cx + 141} y={872} size={38} anchor="middle">
            Worked hard
          </Txt>
          <Scribble x1={cx + 30} x2={cx + 258} y={858} p={strike} w={11} />
        </g>
        <Hand p={yh} />
        <Person x={620} shirt={SK.navy} facing={1} front={{x: 90 + talk * 0.5, y: 160 - talk}} mood="smile" look={-0.4} seed={2} />
        <Person x={900} k={0.68} shirt={SK.purple} facing={-1} mood={t2 < 6.6 ? 'flat' : 'smile'} look={0.4} seed={4} />
        <Bubble x={320} y={450} w={500} h={108} tx={630} ty={590} p={say}>
          <Txt x={570} y={518} size={42} anchor="middle">
            Sam saved us $2M.
          </Txt>
        </Bubble>
        {stamp > 0 ? <Stamp x={770} y={1050} text="BONUS" s={0.78 * (1.5 - 0.5 * stamp)} rot={-7} w={170} /> : null}
      </Shell>
      <Sfx at={3.0} name="snip" volume={0.2} />
      <Sfx at={4.85} name="pop" volume={0.18} />
      <Sfx at={6.6} name="hit" volume={0.24} />
    </>
  );
};
