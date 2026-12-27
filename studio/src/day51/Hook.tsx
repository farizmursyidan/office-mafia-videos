import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {Check, Loop, Person, SK, Txt, useT2} from './stick';

/* 1. Hook. Frame 0: the team's "FRIDAYS FROM HOME" board is on the wall. Your teammate (green, right) bounces and
   points at it: SAM's row already has a green tick and YES. "You asked first": an amber ASKED 1ST tag pops onto
   your row. "You got a let's see": a grey LET'S SEE... sticky lands on your row, a red ring circles it and your
   face falls. */
export const POP = Easing.bezier(0.3, 1.4, 0.5, 1);

const BX = 260;
const BW = 560;
const BY = 480;

/** Little sticky note on the board. */
export const Sticky: React.FC<{x: number; y: number; w: number; text: string; fill: string; size?: number; rot?: number; s?: number; color?: string}> = ({x, y, w, text, fill, size = 30, rot = 0, s = 1, color = SK.ink}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-w / 2 + 6} y={-30} width={w} height={64} rx={8} fill="#000" opacity={0.25} filter="url(#sk-shadow)" />
    <rect x={-w / 2} y={-36} width={w} height={64} rx={8} fill={fill} stroke={SK.ink} strokeWidth={6} />
    <Txt x={0} y={6} size={size} anchor="middle" color={color}>
      {text}
    </Txt>
  </g>
);

export const Hook: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const pin = interpolate(t, [0, 0.35], [0, 1], {...CL, easing: OUT});
  const tick = interpolate(t, [0.6, 1.0], [0, 1], {...CL, easing: INOUT});
  const yes = interpolate(t, [1.0, 1.3], [0, 1], {...CL, easing: POP});
  const first = interpolate(t, [2.45, 2.8], [0, 1], {...CL, easing: POP});
  const maybe = interpolate(t, [4.0, 4.35], [0, 1], {...CL, easing: POP});
  const ring = interpolate(t, [4.5, 5.0], [0, 1], {...CL, easing: INOUT});
  const bounce = Math.sin(t2 * 5) * 10;
  const youMood = t2 < 2.4 ? 'flat' : t2 < 4.0 ? 'smile' : t2 < 4.5 ? 'worried' : 'sad';
  const R1 = BY + 150;
  const R2 = BY + 300;
  return (
    <>
      <Shell
        hook={{lines: ['Teammate got a yes.', 'YOU got a maybe.'], hl: 'YOU', until: 5.15}}
        shots={[
          {t: 0, x: 560, y: 800, z: 1.03},
          {t: 2.4, x: 540, y: 800, z: 1.05},
          {t: 4.0, x: 520, y: 810, z: 1.06},
          {t: 5.8, x: 540, y: 800, z: 1.05},
        ]}
        caps={[
          {text: 'Your teammate just got Fridays from home.', start: 0.0, end: 2.3, key: 'Fridays home.', se: 1.85},
          {text: 'You asked first.', start: 2.35, end: 3.85, key: 'first.', se: 3.49},
          {text: 'You got a "let\'s see."', start: 3.88, end: 5.8, key: 'see."', se: 5.06},
        ]}
      >
        {/* the board */}
        <g transform={`translate(0 ${(1 - pin) * -14}) rotate(${(1 - pin) * -1.5} 540 480)`}>
          <rect x={BX + 12} y={BY + 16} width={BW} height={420} rx={16} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
          <rect x={BX} y={BY} width={BW} height={420} rx={16} fill="#e9e5d8" stroke={SK.ink} strokeWidth={8} />
          <path d={`M${BX + 4},${BY + 4} H${BX + BW - 4} V${BY + 66} H${BX + 4} Z`} fill={SK.navy} />
          <path d={`M${BX + 4},${BY + 68} H${BX + BW - 4}`} stroke={SK.ink} strokeWidth={6} />
          <Txt x={540} y={BY + 48} size={36} anchor="middle" color={SK.white}>
            FRIDAYS FROM HOME
          </Txt>
          <circle cx={540} cy={BY - 2} r={12} fill={SK.red} stroke={SK.ink} strokeWidth={5} />
          {/* row lines */}
          <path d={`M${BX + 30},${R1 + 60} H${BX + BW - 30}`} stroke={SK.shade} strokeWidth={5} />
          {/* SAM row */}
          <Txt x={BX + 40} y={R1 + 16} size={50}>
            SAM
          </Txt>
          <Check x={BX + 230} y={R1} p={tick} color={SK.green} s={1.1} />
          {yes > 0 ? <Sticky x={BX + 430} y={R1} w={160} text="YES" fill={SK.green} size={40} color={SK.white} rot={-3} s={0.7 + 0.3 * yes} /> : null}
          {/* YOU row */}
          <Txt x={BX + 40} y={R2 + 16} size={50}>
            YOU
          </Txt>
          {first > 0 ? <Sticky x={BX + 265} y={R2 + 76} w={190} text="ASKED 1ST" fill={SK.amber} size={30} rot={4} s={0.7 + 0.3 * first} /> : null}
          {maybe > 0 ? <Sticky x={BX + 430} y={R2} w={180} text="LET'S SEE" fill={SK.shade} size={30} rot={-5} s={1.4 - 0.4 * maybe} /> : null}
          <Loop cx={BX + 430} cy={R2 - 4} rx={118} ry={56} p={ring} />
        </g>
        <Person x={130} shirt={SK.red} facing={1} mood={youMood} brow={t2 > 4.0 ? 0.6 : 0} look={0.6} seed={1} />
        <Person x={950} shirt={SK.green} facing={-1} front={{x: 140, y: -30 + bounce}} mood={yes > 0.5 ? 'smug' : 'smile'} look={0.3} seed={3} />
      </Shell>
      <Sfx at={0.05} name="whoosh" volume={0.1} />
      <Sfx at={0.6} name="blip" volume={0.14} />
      <Sfx at={1.0} name="pop" volume={0.2} />
      <Sfx at={2.45} name="pop" volume={0.18} />
      <Sfx at={4.0} name="hit" volume={0.2} />
      <Sfx at={4.5} name="snip" volume={0.16} />
    </>
  );
};
