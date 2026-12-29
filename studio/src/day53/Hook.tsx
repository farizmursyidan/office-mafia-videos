import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {Loop, Person, SK, Txt, useT2} from './stick';

/* 1. Hook. Frame 0: a LEADERSHIP PROGRAM 2027 board on the wall; the green teammate walks up to it, you (red) watch.
   "just got picked": Sam's row gets a gold star, the teammate points at it, smug.
   "You didn't even know it existed": an amber ? pops over you, your face falls, a red ring circles the board title. */
const POP = Easing.bezier(0.3, 1.4, 0.5, 1);

export const Star: React.FC<{x: number; y: number; r: number; p: number}> = ({x, y, r, p}) => {
  if (p <= 0) return null;
  const pts = Array.from({length: 10}, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? r * 0.45 : r;
    return `${(Math.cos(a) * rr).toFixed(1)},${(Math.sin(a) * rr).toFixed(1)}`;
  }).join(' ');
  return (
    <g transform={`translate(${x} ${y}) scale(${p}) rotate(${(1 - p) * -40})`}>
      <polygon points={pts} fill={SK.amber} stroke={SK.ink} strokeWidth={6} strokeLinejoin="round" />
    </g>
  );
};

const Board: React.FC<{t: number}> = ({t}) => {
  const star = interpolate(t, [1.55, 1.9], [0, 1], {...CL, easing: POP});
  const ring = interpolate(t, [4.0, 4.6], [0, 1], {...CL, easing: INOUT});
  const rowY = [690, 790];
  return (
    <g>
      <rect x={326} y={486} width={460} height={380} rx={10} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
      <rect x={300} y={460} width={480} height={390} rx={10} fill={SK.white} stroke={SK.ink} strokeWidth={10} />
      <circle cx={540} cy={462} r={13} fill={SK.red} stroke={SK.ink} strokeWidth={6} />
      <Txt x={540} y={548} size={52} anchor="middle">
        LEADERSHIP
      </Txt>
      <Txt x={540} y={600} size={36} anchor="middle" color={SK.red}>
        PROGRAM 2027
      </Txt>
      <path d="M350,626 Q540,618 730,628" fill="none" stroke={SK.ink} strokeWidth={6} strokeLinecap="round" />
      <Txt x={345} y={rowY[0] + 14} size={42} weight={800}>
        Priya
      </Txt>
      <Star x={680} y={rowY[0]} r={34} p={1} />
      <Txt x={345} y={rowY[1] + 14} size={42} weight={800}>
        Sam
      </Txt>
      <Star x={680} y={rowY[1]} r={34} p={star} />
      <Loop cx={540} cy={562} rx={300} ry={100} p={ring} />
    </g>
  );
};

export const Hook: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const gx = interpolate(t2, [0, 1.0], [975, 905], {...CL, easing: Easing.out(Easing.quad)});
  const gWalk = t2 < 1.0 ? t2 * 9 : null;
  const point = interpolate(t2, [1.4, 1.8], [0, 1], {...CL, easing: OUT});
  const gFront = {x: interpolate(point, [0, 1], [74, 190]), y: interpolate(point, [0, 1], [270, 60])};
  const youMood = t2 < 1.6 ? 'flat' : t2 < 3.6 ? 'worried' : 'sad';
  const q = interpolate(t, [3.6, 3.95], [0, 1], {...CL, easing: POP});
  return (
    <>
      <Shell
        hook={{lines: ['Your teammate got', "PICKED. You never knew"], hl: 'PICKED.', until: 5.35}}
        shots={[
          {t: 0, x: 560, y: 800, z: 1.04},
          {t: 2.2, x: 540, y: 800, z: 1.0},
          {t: 3.8, x: 520, y: 800, z: 1.0},
          {t: 5.6, x: 440, y: 810, z: 1.04},
        ]}
        caps={[
          {text: 'Your teammate just got picked for the leadership program.', start: 0.05, end: 3.4, key: 'picked leadership', se: 3.16},
          {text: "You didn't even know it existed.", start: 3.45, end: 5.5, key: 'existed.', se: 5.09},
        ]}
      >
        <Board t={t} />
        <Person x={165} shirt={SK.red} facing={1} mood={youMood} look={0.6} brow={t2 > 1.6 ? 0.5 : 0} seed={1} />
        <g opacity={q} transform={`translate(165 ${545 - q * 20})`}>
          <Txt x={0} y={0} size={100} anchor="middle" color={SK.amber}>
            ?
          </Txt>
        </g>
        <Person x={gx} shirt={SK.green} facing={-1} walk={gWalk} front={gWalk === null ? gFront : undefined} mood={t2 > 1.6 ? 'smug' : 'smile'} seed={3} />
      </Shell>
      <Sfx at={1.55} name="ping" volume={0.18} />
      <Sfx at={3.6} name="pop" volume={0.2} />
      <Sfx at={4.0} name="snip" volume={0.16} />
    </>
  );
};
