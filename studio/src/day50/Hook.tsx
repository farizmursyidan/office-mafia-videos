import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {Check, Loop, Person, SK, Txt, useT2} from './stick';

/* 1. Hook. Frame 0: the 2027 org chart is pinned on the wall. Your teammate (green, right) bounces and points at it;
   you (red, left) look up at it. "Your teammate got a new title": their box flips to amber SENIOR ANALYST with a pop.
   "You do the same job": the same task list appears under both boxes, an amber "=" between them, and a red ring
   circles your box while your face falls. */
export const POP = Easing.bezier(0.3, 1.4, 0.5, 1);

const BX = 260;
const BW = 560;
const BY = 480;

/** A box on the org chart: name and title, optional coloured fill. */
const Box: React.FC<{x: number; y: number; name: string; title: string; fill?: string; s?: number; size?: number}> = ({x, y, name, title, fill = SK.white, s = 1, size = 30}) => (
  <g transform={`translate(${x + 125} ${y + 60}) scale(${s}) translate(${-x - 125} ${-y - 60})`}>
    <rect x={x + 6} y={y + 8} width={250} height={120} rx={12} fill="#000" opacity={0.25} filter="url(#sk-shadow)" />
    <rect x={x} y={y} width={250} height={120} rx={12} fill={fill} stroke={SK.ink} strokeWidth={7} />
    <Txt x={x + 125} y={y + 50} size={40} anchor="middle">
      {name}
    </Txt>
    <Txt x={x + 125} y={y + 94} size={size} anchor="middle" weight={800}>
      {title}
    </Txt>
  </g>
);

export const TASKS = ['Clients', 'Reports', 'Hiring'];

/** Task list under a box: three short rows, each ticked. */
const Tasks: React.FC<{x: number; y: number; p: number}> = ({x, y, p}) =>
  p <= 0 ? null : (
    <g opacity={p} transform={`translate(0 ${(1 - p) * 20})`}>
      {TASKS.map((r, i) => (
        <g key={r}>
          <Check x={x + 6} y={y + i * 44 - 10} p={p} color={SK.green} s={0.55} />
          <Txt x={x + 44} y={y + i * 44} size={28} weight={800}>
            {r}
          </Txt>
        </g>
      ))}
    </g>
  );

export const Hook: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const flip = interpolate(t, [1.9, 2.25], [0, 1], {...CL, easing: POP});
  const tasks = interpolate(t, [3.4, 3.75], [0, 1], {...CL, easing: OUT});
  const eq = interpolate(t, [3.6, 3.9], [0, 1], {...CL, easing: POP});
  const ring = interpolate(t, [3.85, 4.3], [0, 1], {...CL, easing: INOUT});
  const pin = interpolate(t, [0, 0.35], [0, 1], {...CL, easing: OUT});
  const bounce = Math.sin(t2 * 5) * 10;
  const youMood = t2 < 1.9 ? 'flat' : t2 < 3.8 ? 'worried' : 'sad';
  return (
    <>
      <Shell
        hook={{lines: ['Your teammate got', 'the title. Not YOU.'], hl: 'YOU', until: 4.45}}
        shots={[
          {t: 0, x: 560, y: 800, z: 1.03},
          {t: 1.9, x: 580, y: 790, z: 1.05},
          {t: 3.5, x: 520, y: 800, z: 1.06},
          {t: 5.0, x: 540, y: 800, z: 1.05},
        ]}
        caps={[
          {text: 'The new org chart just went out.', start: 0.0, end: 1.75, key: 'org chart', se: 1.49},
          {text: 'Your teammate got a new title.', start: 1.8, end: 3.35, key: 'new title.', se: 3.06},
          {text: 'You do the same job.', start: 3.4, end: 5.0, key: 'same job.', se: 4.32},
        ]}
      >
        {/* the org chart board */}
        <g transform={`translate(0 ${(1 - pin) * -14}) rotate(${(1 - pin) * -1.5} 540 480)`}>
          <rect x={BX + 12} y={BY + 16} width={BW} height={560} rx={16} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
          <rect x={BX} y={BY} width={BW} height={560} rx={16} fill="#e9e5d8" stroke={SK.ink} strokeWidth={8} />
          <path d={`M${BX + 4},${BY + 4} H${BX + BW - 4} V${BY + 62} H${BX + 4} Z`} fill={SK.navy} />
          <path d={`M${BX + 4},${BY + 64} H${BX + BW - 4}`} stroke={SK.ink} strokeWidth={6} />
          <Txt x={540} y={BY + 46} size={34} anchor="middle" color={SK.white}>
            2027 ORG CHART
          </Txt>
          <circle cx={540} cy={BY - 2} r={12} fill={SK.red} stroke={SK.ink} strokeWidth={5} />
          {/* boss box and lines */}
          <rect x={455} y={BY + 88} width={170} height={70} rx={10} fill={SK.white} stroke={SK.ink} strokeWidth={6} />
          <Txt x={540} y={BY + 136} size={36} anchor="middle">
            BOSS
          </Txt>
          <path d={`M540,${BY + 158} V${BY + 186} M405,${BY + 186} H675 M405,${BY + 186} V${BY + 210} M675,${BY + 186} V${BY + 210}`} stroke={SK.ink} strokeWidth={6} fill="none" />
          <Box x={280} y={BY + 210} name="YOU" title="Analyst" />
          {flip < 0.5 ? (
            <Box x={550} y={BY + 210} name="SAM" title="Analyst" s={1 - flip * 0.4} />
          ) : (
            <Box x={550} y={BY + 210} name="SAM" title="Senior Analyst" fill={SK.amber} s={0.8 + 0.2 * flip} size={27} />
          )}
          <Tasks x={310} y={BY + 390} p={tasks} />
          <Tasks x={600} y={BY + 390} p={tasks} />
          {eq > 0 ? (
            <Txt x={540} y={BY + 450} size={70 * eq} anchor="middle" color={SK.amber}>
              =
            </Txt>
          ) : null}
          <Loop cx={405} cy={BY + 270} rx={158} ry={88} p={ring} />
        </g>
        <Person x={130} shirt={SK.red} facing={1} mood={youMood} brow={t2 > 1.9 ? 0.6 : 0} look={0.6} seed={1} />
        <Person x={950} shirt={SK.green} facing={-1} front={{x: 140, y: -30 + bounce}} mood={flip > 0.5 ? 'smug' : 'smile'} look={0.3} seed={3} />
      </Shell>
      <Sfx at={0.05} name="whoosh" volume={0.1} />
      <Sfx at={1.9} name="pop" volume={0.2} />
      <Sfx at={2.0} name="ring" volume={0.12} />
      <Sfx at={3.4} name="blip" volume={0.14} />
      <Sfx at={3.85} name="snip" volume={0.16} />
    </>
  );
};
