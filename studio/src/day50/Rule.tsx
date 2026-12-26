import React from 'react';
import {interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {POP} from './Hook';
import {Bubble, Check, FLOOR, Loop, Person, SK, Txt, useT2} from './stick';

/* 2. The rule. A closed MEETING door on the right: through its window the boss (navy) and a manager (purple) talk,
   bubble "Sam's ready for senior." You (red) stand outside it. "Yours never came up": the agenda pinned on the wall
   shows "Sam: senior" ticked and "You:" with an empty line, which gets a red ring; your face falls. */
const DX = 640;
const DW = 260;

export const Rule: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const talk = interpolate(t, [0.5, 0.85], [0, 1], {...CL, easing: POP}) * interpolate(t, [3.3, 3.5], [1, 0.0], CL);
  const agenda = interpolate(t, [0.3, 0.7], [0, 1], {...CL, easing: OUT});
  const row2 = interpolate(t, [3.55, 3.85], [0, 1], CL);
  const ring = interpolate(t, [4.0, 4.5], [0, 1], {...CL, easing: INOUT});
  const sad = t2 >= 4.0;
  const gest = Math.sin(t2 * 6) * 14;
  return (
    <>
      <Shell
        label={{n: 'THE RULE', title: 'Someone argued for them'}}
        shots={[
          {t: 0, x: 540, y: 800, z: 1.0},
          {t: 1.0, x: 560, y: 800, z: 1.02},
          {t: 3.6, x: 500, y: 800, z: 1.03},
          {t: 5.7, x: 520, y: 800, z: 1.03},
        ]}
        caps={[
          {text: "Somebody made the case for their title in a room you weren't in.", start: 0.2, end: 3.5, key: "case weren't in.", se: 3.24},
          {text: 'Yours never came up.', start: 3.55, end: 5.7, key: 'never came up.', se: 4.83},
        ]}
      >
        {/* agenda pinned on the wall */}
        <g opacity={agenda} transform={`translate(0 ${(1 - agenda) * -20})`}>
          <rect x={70} y={470} width={300} height={290} rx={12} fill="#000" opacity={0.3} filter="url(#sk-shadow)" />
          <rect x={60} y={460} width={300} height={290} rx={12} fill={SK.white} stroke={SK.ink} strokeWidth={7} />
          <path d={`M64,464 H356 V516 H64 Z`} fill={SK.amber} />
          <path d="M64,518 H356" stroke={SK.ink} strokeWidth={5} />
          <Txt x={210} y={502} size={30} anchor="middle">
            AGENDA: TITLES
          </Txt>
          <Check x={82} y={576} p={agenda} color={SK.green} s={0.7} />
          <Txt x={132} y={592} size={34}>
            Sam: senior
          </Txt>
          <g opacity={row2}>
            <Txt x={132} y={682} size={34} color={SK.shade}>
              You:
            </Txt>
            <path d="M222,684 H330" stroke={SK.shade} strokeWidth={6} strokeLinecap="round" />
          </g>
          <Loop cx={228} cy={668} rx={130} ry={56} p={ring} />
        </g>
        {/* meeting room door with a window */}
        <rect x={DX + 12} y={480} width={DW} height={FLOOR - 480} fill="#000" opacity={0.3} filter="url(#sk-shadow)" />
        <rect x={DX} y={470} width={DW} height={FLOOR - 470} rx={6} fill="#cfc8b4" stroke={SK.ink} strokeWidth={8} />
        <rect x={DX + 26} y={530} width={DW - 52} height={240} rx={6} fill="#efe2bb" />
        <Person x={DX + 85} y={770} k={0.22} shirt={SK.navy} facing={1} front={{x: 120, y: 80 + gest}} mood="smile" seed={2} />
        <Person x={DX + 175} y={770} k={0.22} shirt={SK.purple} facing={-1} mood="flat" look={-0.3} seed={4} />
        <rect x={DX + 26} y={530} width={DW - 52} height={240} rx={6} fill="none" stroke={SK.ink} strokeWidth={8} />
        <rect x={DX + 50} y={820} width={DW - 100} height={54} rx={8} fill={SK.white} stroke={SK.ink} strokeWidth={6} />
        <Txt x={DX + DW / 2} y={858} size={28} anchor="middle">
          MEETING
        </Txt>
        <circle cx={DX + 36} cy={960} r={14} fill={SK.amber} stroke={SK.ink} strokeWidth={5} />
        <Person x={470} shirt={SK.red} facing={1} mood={sad ? 'sad' : 'worried'} brow={0.6} look={sad ? -0.5 : 0.5} seed={1} />
        <Bubble x={490} y={436} w={510} h={76} tx={DX + 95} ty={560} p={talk}>
          <Txt x={745} y={488} size={34} anchor="middle">
            Sam's ready for senior.
          </Txt>
        </Bubble>
      </Shell>
      <Sfx at={0.3} name="whoosh" volume={0.1} />
      <Sfx at={0.5} name="pop" volume={0.16} />
      <Sfx at={3.55} name="blip" volume={0.12} />
      <Sfx at={4.0} name="snip" volume={0.18} />
    </>
  );
};
