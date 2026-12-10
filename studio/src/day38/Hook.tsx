import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {Check, FLOOR, Loop, Person, SK, Txt, handAt, useT2} from './stick';

/* 1. Hook. Frame 0: the boss (navy) is ticking items on a "2027 BUDGET" flip chart, you (red) watch from the left.
   "Your project isn't on the list": an empty dashed row with "Your project?" appears, crossed in red; you go worried.
   "Nobody will tell you until January": a JANUARY calendar page drops in and the boss walks off. */
const POP = Easing.bezier(0.3, 1.4, 0.5, 1);
const BX = 905;

const Easel: React.FC<{t: number; t2: number}> = ({t, t2}) => {
  const tick3 = interpolate(t2, [0.5, 0.95], [0, 1], CL);
  const row4 = interpolate(t, [2.6, 2.95], [0, 1], {...CL, easing: OUT});
  const ring = interpolate(t, [3.3, 3.9], [0, 1], {...CL, easing: INOUT});
  const rows = ['Cloud move', 'New CRM', 'Sales offsite'];
  return (
    <g>
      {/* legs */}
      <path d={`M340,950 L300,${FLOOR + 2} M750,950 L790,${FLOOR + 2} M545,950 L545,${FLOOR - 40}`} stroke={SK.ink} strokeWidth={13} strokeLinecap="round" />
      <rect x={326} y={486} width={470} height={480} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
      <rect x={300} y={460} width={490} height={490} rx={8} fill={SK.white} stroke={SK.ink} strokeWidth={10} />
      <rect x={290} y={446} width={510} height={30} rx={8} fill={SK.ink} />
      <Txt x={545} y={548} size={56} anchor="middle">
        2027 BUDGET
      </Txt>
      <path d="M370,572 Q545,562 720,574" fill="none" stroke={SK.ink} strokeWidth={6} strokeLinecap="round" />
      {rows.map((r, i) => (
        <g key={r}>
          <Txt x={340} y={650 + i * 78} size={42} weight={800}>
            {r}
          </Txt>
          <Check x={690} y={636 + i * 78} p={i < 2 ? 1 : tick3} />
        </g>
      ))}
      {/* the row that is not there */}
      <g opacity={row4}>
        <rect x={330} y={850} width={430} height={66} rx={10} fill="none" stroke={SK.red} strokeWidth={5} strokeDasharray="14 10" />
        <Txt x={350} y={897} size={40} weight={800} color={SK.red}>
          Your project?
        </Txt>
      </g>
      <Loop cx={545} cy={883} rx={272} ry={60} p={ring} />
    </g>
  );
};

const Calendar: React.FC<{t: number}> = ({t}) => {
  const p = interpolate(t, [4.65, 5.2], [0, 1], {...CL, easing: POP});
  if (p <= 0) return null;
  const y = interpolate(p, [0, 1], [-420, 0]);
  return (
    <g transform={`translate(860 ${300 + y}) rotate(${interpolate(p, [0, 1], [-14, 5])})`}>
      <rect x={-118} y={-96} width={250} height={230} rx={14} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
      <rect x={-130} y={-110} width={250} height={230} rx={14} fill={SK.white} stroke={SK.ink} strokeWidth={9} />
      <path d="M-126,-106 H116 V-40 H-126 Z" fill={SK.red} />
      <path d="M-130,-40 H120" stroke={SK.ink} strokeWidth={8} />
      <Txt x={-5} y={-58} size={40} anchor="middle" color={SK.white}>
        JANUARY
      </Txt>
      <Txt x={-5} y={86} size={110} anchor="middle">
        2
      </Txt>
      <circle cx={-70} cy={-112} r={12} fill={SK.white} stroke={SK.ink} strokeWidth={7} />
      <circle cx={60} cy={-112} r={12} fill={SK.white} stroke={SK.ink} strokeWidth={7} />
    </g>
  );
};

export const Hook: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  // boss: marker moves along row 3, then drops the arm, turns and walks out
  const writing = t2 < 1.0 ? Math.sin(t2 * 30) * 12 : 0;
  const reachY = interpolate(t2, [0, 0.5, 1.2, 1.6], [26, 91, 91, 250], CL);
  const reachX = interpolate(t2, [0, 0.5, 1.2, 1.6], [250, 255 + writing, 255, 40], CL);
  const leaving = t2 >= 4.9;
  const bx = interpolate(t2, [4.9, 6.6], [BX, 1260], CL);
  const marker = handAt(BX, FLOOR - 10, 0.62, -1, {x: reachX, y: reachY});
  const youMood = t2 < 2.7 ? 'flat' : t2 < 4.8 ? 'worried' : 'sad';
  const q = interpolate(t, [2.85, 3.2], [0, 1], {...CL, easing: POP});
  return (
    <>
    <Shell
      shots={[
        {t: 0, x: 545, y: 760, z: 1.07},
        {t: 2.4, x: 540, y: 800, z: 1.0},
        {t: 4.5, x: 540, y: 800, z: 1.0},
        {t: 7.1, x: 260, y: 820, z: 1.05},
      ]}
      caps={[
        {text: "Next year's budget is being decided this month.", start: 0.05, end: 2.5, key: 'budget', se: 2.19},
        {text: "Your project isn't on the list.", start: 2.6, end: 4.6, key: "isn't", se: 4.31},
        {text: 'And nobody will tell you until January.', start: 4.66, end: 7.1, key: 'January.', se: 6.63},
      ]}
    >
      <Easel t={t} t2={t2} />
      <Person x={150} shirt={SK.red} facing={1} mood={youMood} look={0.6} brow={t2 > 2.7 ? 0.5 : 0} seed={1} />
      {/* question mark over your head */}
      <g opacity={q} transform={`translate(150 ${470 - q * 20})`}>
        <Txt x={0} y={0} size={110} anchor="middle" color={SK.amber}>
          ?
        </Txt>
      </g>
      {leaving ? (
        <Person x={bx} shirt={SK.navy} facing={1} walk={t2 * 9} mood="flat" seed={2} />
      ) : (
        <>
          <Person x={BX} shirt={SK.navy} facing={-1} front={{x: reachX, y: reachY}} mood={t2 > 2.7 ? 'smug' : 'flat'} seed={2} />
          {reachY < 200 ? <rect x={marker.x - 8} y={marker.y - 40} width={16} height={48} rx={5} fill={SK.ink} transform={`rotate(-25 ${marker.x} ${marker.y})`} /> : null}
        </>
      )}
      <Calendar t={t} />
    </Shell>
    <Sfx at={0.5} name="snip" volume={0.16} />
    <Sfx at={2.65} name="hit" volume={0.2} />
    <Sfx at={3.3} name="snip" volume={0.16} />
    <Sfx at={4.7} name="whoosh" volume={0.16} />
    <Sfx at={5.05} name="pop" volume={0.2} />
    </>
  );
};
