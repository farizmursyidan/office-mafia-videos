import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {Check, FLOOR, Loop, Person, SK, Txt, handAt, useT2} from './stick';

/* 1. Hook. Frame 0: a colleague (green) is ticking items on a "MONDAY AGENDA" flip chart, you (red) watch from the left.
   "Someone already wrote the agenda": the last tick lands and a question mark pops over you.
   "And the outcome is already in it": a red "DECIDED: Option B" row appears and gets circled; the colleague walks off smug. */
const POP = Easing.bezier(0.3, 1.4, 0.5, 1);
const BX = 905;

const Easel: React.FC<{t: number; t2: number}> = ({t, t2}) => {
  const tick3 = interpolate(t2, [0.5, 0.95], [0, 1], CL);
  const row4 = interpolate(t, [4.5, 4.85], [0, 1], {...CL, easing: OUT});
  const ring = interpolate(t, [5.1, 5.7], [0, 1], {...CL, easing: INOUT});
  const rows = ['Contractor', 'Timeline', 'Budget'];
  return (
    <g>
      <path d={`M340,950 L300,${FLOOR + 2} M750,950 L790,${FLOOR + 2} M545,950 L545,${FLOOR - 40}`} stroke={SK.ink} strokeWidth={13} strokeLinecap="round" />
      <rect x={326} y={486} width={470} height={480} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
      <rect x={300} y={460} width={490} height={490} rx={8} fill={SK.white} stroke={SK.ink} strokeWidth={10} />
      <rect x={290} y={446} width={510} height={30} rx={8} fill={SK.ink} />
      <Txt x={545} y={548} size={52} anchor="middle">
        MONDAY AGENDA
      </Txt>
      <path d="M370,572 Q545,562 720,574" fill="none" stroke={SK.ink} strokeWidth={6} strokeLinecap="round" />
      {rows.map((r, i) => (
        <g key={r}>
          <Txt x={340} y={650 + i * 78} size={42} weight={800}>
            {`${i + 1}. ${r}`}
          </Txt>
          <Check x={690} y={636 + i * 78} p={i < 2 ? 1 : tick3} />
        </g>
      ))}
      {/* the answer is already written in */}
      <g opacity={row4}>
        <rect x={330} y={850} width={430} height={66} rx={10} fill={SK.red} opacity={0.12} />
        <Txt x={545} y={895} size={34} weight={900} color={SK.red} anchor="middle">
          DECIDED: Option B
        </Txt>
      </g>
      <Loop cx={545} cy={883} rx={240} ry={56} p={ring} />
    </g>
  );
};

export const Hook: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const writing = t2 < 1.0 ? Math.sin(t2 * 30) * 12 : 0;
  const reachY = interpolate(t2, [0, 0.5, 1.2, 1.6], [26, 91, 91, 250], CL);
  const reachX = interpolate(t2, [0, 0.5, 1.2, 1.6], [250, 255 + writing, 255, 40], CL);
  const leaving = t2 >= 5.4;
  const bx = interpolate(t2, [5.4, 6.9], [BX, 1260], CL);
  const marker = handAt(BX, FLOOR - 10, 0.62, -1, {x: reachX, y: reachY});
  const youMood = t2 < 2.6 ? 'flat' : t2 < 4.6 ? 'worried' : 'shock';
  const q = interpolate(t, [2.65, 3.0], [0, 1], {...CL, easing: POP});
  return (
    <>
      <Shell
        shots={[
          {t: 0, x: 545, y: 760, z: 1.07},
          {t: 2.4, x: 540, y: 800, z: 1.0},
          {t: 4.4, x: 540, y: 800, z: 1.0},
          {t: 6.9, x: 520, y: 840, z: 1.05},
        ]}
        caps={[
          {text: 'Your team has a big decision meeting on Monday.', start: 0.05, end: 2.45, key: 'decision Monday.', se: 2.1},
          {text: 'Someone already wrote the agenda.', start: 2.53, end: 4.4, key: 'agenda.', se: 4.05},
          {text: 'And the outcome is already in it.', start: 4.47, end: 6.9, key: 'outcome', se: 6.06},
        ]}
      >
        <Easel t={t} t2={t2} />
        <Person x={150} shirt={SK.red} facing={1} mood={youMood} look={0.6} brow={t2 > 2.6 ? 0.5 : 0} seed={1} />
        <g opacity={q} transform={`translate(150 ${470 - q * 20})`}>
          <Txt x={0} y={0} size={110} anchor="middle" color={SK.amber}>
            ?
          </Txt>
        </g>
        {leaving ? (
          <Person x={bx} shirt={SK.green} facing={1} walk={t2 * 9} mood="smug" seed={3} />
        ) : (
          <>
            <Person x={BX} shirt={SK.green} facing={-1} front={{x: reachX, y: reachY}} mood={t2 > 4.5 ? 'smug' : 'flat'} seed={3} />
            {reachY < 200 ? <rect x={marker.x - 8} y={marker.y - 40} width={16} height={48} rx={5} fill={SK.ink} transform={`rotate(-25 ${marker.x} ${marker.y})`} /> : null}
          </>
        )}
      </Shell>
      <Sfx at={0.5} name="snip" volume={0.16} />
      <Sfx at={2.65} name="pop" volume={0.18} />
      <Sfx at={4.5} name="hit" volume={0.2} />
      <Sfx at={5.1} name="snip" volume={0.16} />
      <Sfx at={5.45} name="whoosh" volume={0.14} />
    </>
  );
};
