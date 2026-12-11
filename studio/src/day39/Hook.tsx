import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {Check, FLOOR, Loop, Person, SK, Txt, handAt, useT2} from './stick';

/* 1. Hook. Frame 0: the boss (navy) is ticking names on a "HOLIDAY COVER" flip chart: Maya OFF, Dan OFF. You (red) watch.
   "Somebody has to stay": a dashed red row "Stays:" appears.
   "And your boss already picked you": the boss writes YOU in it, a red loop closes around it, you go shocked. */
const POP = Easing.bezier(0.3, 1.4, 0.5, 1);
const BX = 905;

const Easel: React.FC<{t: number; t2: number}> = ({t, t2}) => {
  const tick2 = interpolate(t2, [0.5, 0.95], [0, 1], CL);
  const row3 = interpolate(t, [2.85, 3.2], [0, 1], {...CL, easing: OUT});
  const you = interpolate(t, [4.45, 4.95], [0, 1], CL);
  const ring = interpolate(t, [5.0, 5.5], [0, 1], {...CL, easing: INOUT});
  const rows = ['Maya', 'Dan'];
  return (
    <g>
      <path d={`M340,950 L300,${FLOOR + 2} M750,950 L790,${FLOOR + 2} M545,950 L545,${FLOOR - 40}`} stroke={SK.ink} strokeWidth={13} strokeLinecap="round" />
      <rect x={326} y={486} width={470} height={480} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
      <rect x={300} y={460} width={490} height={490} rx={8} fill={SK.white} stroke={SK.ink} strokeWidth={10} />
      <rect x={290} y={446} width={510} height={30} rx={8} fill={SK.ink} />
      <Txt x={545} y={548} size={52} anchor="middle">
        HOLIDAY COVER
      </Txt>
      <path d="M360,572 Q545,562 730,574" fill="none" stroke={SK.ink} strokeWidth={6} strokeLinecap="round" />
      <Txt x={545} y={612} size={30} anchor="middle" weight={700} color="#5b5a55">
        Dec 24 to Jan 2
      </Txt>
      {rows.map((r, i) => (
        <g key={r}>
          <Txt x={340} y={680 + i * 76} size={42} weight={800}>
            {r}
          </Txt>
          <Txt x={520} y={680 + i * 76} size={38} weight={900} color={SK.green}>
            OFF
          </Txt>
          <Check x={672} y={666 + i * 76} p={i < 1 ? 1 : tick2} />
        </g>
      ))}
      <g opacity={row3}>
        <rect x={326} y={800} width={440} height={76} rx={10} fill="none" stroke={SK.red} strokeWidth={5} strokeDasharray="14 10" />
        <Txt x={346} y={852} size={42} weight={800} color={SK.red}>
          Stays:
        </Txt>
      </g>
      <clipPath id="d39-you">
        <rect x={580} y={790} width={170 * you} height={90} />
      </clipPath>
      <g clipPath="url(#d39-you)">
        <Txt x={590} y={856} size={56} weight={900} color={SK.red}>
          YOU
        </Txt>
      </g>
      <Loop cx={648} cy={838} rx={96} ry={52} p={ring} />
    </g>
  );
};

export const Hook: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  // boss ticks row 2, drops the arm, then reaches down to write YOU in the new row
  const writing = t2 < 1.0 ? Math.sin(t2 * 30) * 12 : t2 > 4.45 && t2 < 4.95 ? Math.sin(t2 * 34) * 10 : 0;
  const reachY = interpolate(t2, [0, 0.5, 1.2, 1.6, 3.9, 4.4], [60, 120, 120, 250, 250, 175], CL);
  const reachX = interpolate(t2, [0, 0.5, 1.2, 1.6, 3.9, 4.4, 4.95], [250, 255, 255, 40, 40, 300, 268], CL) + writing;
  const marker = handAt(BX, FLOOR - 10, 0.62, -1, {x: reachX, y: reachY});
  const youMood = t2 < 2.85 ? 'flat' : t2 < 4.6 ? 'worried' : 'shock';
  const bang = interpolate(t, [4.65, 5.0], [0, 1], {...CL, easing: POP});
  return (
    <>
      <Shell
        shots={[
          {t: 0, x: 545, y: 700, z: 1.07},
          {t: 2.4, x: 540, y: 780, z: 1.0},
          {t: 4.3, x: 540, y: 780, z: 1.0},
          {t: 6.3, x: 420, y: 820, z: 1.05},
        ]}
        caps={[
          {text: 'Everyone on your team is taking the holidays off.', start: 0.05, end: 2.75, key: 'holidays', se: 2.64},
          {text: 'Somebody has to stay.', start: 2.85, end: 4.3, key: 'stay.', se: 4.19},
          {text: 'And your boss already picked you.', start: 4.41, end: 6.3, key: 'picked you.', se: 5.6},
        ]}
      >
        <Easel t={t} t2={t2} />
        <Person x={150} shirt={SK.red} facing={1} mood={youMood} look={0.6} brow={t2 > 2.85 ? 0.6 : 0} seed={1} />
        {bang > 0 ? (
          <g opacity={bang} transform={`translate(160 ${500 - bang * 18})`}>
            <Txt x={0} y={0} size={110} anchor="middle" color={SK.amber}>
              !
            </Txt>
          </g>
        ) : null}
        <Person x={BX} shirt={SK.navy} facing={-1} front={{x: reachX, y: reachY}} mood={t2 > 4.5 ? 'smug' : 'flat'} seed={2} />
        {reachY < 200 ? <rect x={marker.x - 8} y={marker.y - 40} width={16} height={48} rx={5} fill={SK.ink} transform={`rotate(-25 ${marker.x} ${marker.y})`} /> : null}
      </Shell>
      <Sfx at={0.5} name="snip" volume={0.16} />
      <Sfx at={2.85} name="pop" volume={0.2} />
      <Sfx at={4.45} name="snip" volume={0.18} />
      <Sfx at={5.0} name="hit" volume={0.22} />
    </>
  );
};
