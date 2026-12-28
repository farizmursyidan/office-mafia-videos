import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {Check, Loop, Person, SK, Txt, useT2} from './stick';

/* 1. Hook. Frame 0: a JANUARY RAISE TALKS board on the wall; the green teammate walks up to it, you (red) watch.
   "Your teammate already asked for one": SAM's row gets a tick and a green BOOKED tag, the teammate points at it.
   "You're still waiting to get noticed": your row stays an empty dashed box, a red ring circles it, your face falls. */
const POP = Easing.bezier(0.3, 1.4, 0.5, 1);

const Board: React.FC<{t: number}> = ({t}) => {
  const booked = interpolate(t, [2.2, 2.55], [0, 1], {...CL, easing: POP});
  const tick = interpolate(t, [1.95, 2.3], [0, 1], CL);
  const ring = interpolate(t, [4.0, 4.6], [0, 1], {...CL, easing: INOUT});
  const rowY = [650, 735, 820];
  return (
    <g>
      <rect x={326} y={486} width={460} height={400} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
      <rect x={300} y={460} width={480} height={410} rx={10} fill={SK.white} stroke={SK.ink} strokeWidth={10} />
      <circle cx={540} cy={462} r={13} fill={SK.red} stroke={SK.ink} strokeWidth={6} />
      <Txt x={540} y={530} size={34} anchor="middle" color={SK.red}>
        JANUARY
      </Txt>
      <Txt x={540} y={584} size={50} anchor="middle">
        RAISE TALKS
      </Txt>
      <path d="M350,606 Q540,598 730,608" fill="none" stroke={SK.ink} strokeWidth={6} strokeLinecap="round" />
      {/* Priya: already booked */}
      <Txt x={335} y={rowY[0] + 14} size={40} weight={800}>
        Priya
      </Txt>
      <rect x={560} y={rowY[0] - 26} width={180} height={52} rx={26} fill={SK.green} stroke={SK.ink} strokeWidth={6} />
      <Txt x={650} y={rowY[0] + 12} size={30} anchor="middle" color={SK.white}>
        BOOKED
      </Txt>
      {/* Sam: books now */}
      <Txt x={335} y={rowY[1] + 14} size={40} weight={800}>
        Sam
      </Txt>
      <Check x={470} y={rowY[1]} p={tick} />
      {booked > 0 ? (
        <g transform={`translate(650 ${rowY[1]}) scale(${booked})`}>
          <rect x={-90} y={-26} width={180} height={52} rx={26} fill={SK.green} stroke={SK.ink} strokeWidth={6} />
          <Txt x={0} y={12} size={30} anchor="middle" color={SK.white}>
            BOOKED
          </Txt>
        </g>
      ) : null}
      {/* you: nothing */}
      <Txt x={335} y={rowY[2] + 14} size={40} weight={800} color={SK.red}>
        You
      </Txt>
      <rect x={560} y={rowY[2] - 26} width={180} height={52} rx={26} fill="none" stroke={SK.red} strokeWidth={5} strokeDasharray="12 9" />
      <Txt x={650} y={rowY[2] + 14} size={38} anchor="middle" color={SK.red}>
        ?
      </Txt>
      <Loop cx={650} cy={rowY[2]} rx={120} ry={46} p={ring} />
    </g>
  );
};

export const Hook: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  // teammate walks in from the right, then points at the board
  const gx = interpolate(t2, [0, 1.0], [975, 905], {...CL, easing: Easing.out(Easing.quad)});
  const gWalk = t2 < 1.0 ? t2 * 9 : null;
  const point = interpolate(t2, [1.9, 2.3], [0, 1], {...CL, easing: OUT});
  const gFront = {x: interpolate(point, [0, 1], [74, 250]), y: interpolate(point, [0, 1], [270, -10])};
  const youMood = t2 < 2.2 ? 'flat' : t2 < 4.0 ? 'worried' : 'sad';
  const q = interpolate(t, [4.1, 4.45], [0, 1], {...CL, easing: POP});
  return (
    <>
      <Shell
        hook={{lines: ['Teammate: raise booked', 'YOU: still waiting'], hl: 'YOU', until: 5.45}}
        shots={[
          {t: 0, x: 560, y: 800, z: 1.04},
          {t: 2.6, x: 540, y: 800, z: 1.0},
          {t: 4.2, x: 520, y: 800, z: 1.0},
          {t: 5.8, x: 420, y: 810, z: 1.04},
        ]}
        caps={[
          {text: 'Raises get set next month.', start: 0.05, end: 1.9, key: 'Raises', se: 1.61},
          {text: 'Your teammate already asked for one.', start: 1.96, end: 3.9, key: 'asked', se: 3.46},
          {text: "You're still waiting to get noticed.", start: 3.97, end: 5.75, key: 'waiting', se: 5.31},
        ]}
      >
        <Board t={t} />
        <Person x={165} shirt={SK.red} facing={1} mood={youMood} look={0.6} brow={t2 > 2.2 ? 0.5 : 0} seed={1} />
        <g opacity={q} transform={`translate(165 ${545 - q * 20})`}>
          <Txt x={0} y={0} size={100} anchor="middle" color={SK.amber}>
            ?
          </Txt>
        </g>
        <Person x={gx} shirt={SK.green} facing={-1} walk={gWalk} front={gWalk === null ? gFront : undefined} mood={t2 > 2.0 ? 'smug' : 'smile'} seed={3} />
      </Shell>
      <Sfx at={1.95} name="snip" volume={0.16} />
      <Sfx at={2.2} name="pop" volume={0.2} />
      <Sfx at={4.0} name="hit" volume={0.2} />
      <Sfx at={4.1} name="snip" volume={0.16} />
    </>
  );
};
