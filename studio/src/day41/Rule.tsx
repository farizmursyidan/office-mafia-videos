import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, mix, useT} from './kit';
import {Shell} from './shell';
import {FLOOR, Loop, Person, SK, Txt, useT2} from './stick';

/* 2. The rule. The boss's week on a board: four meetings, only one is about you ("Thu  1:1 with you", amber).
   You point at it, it gets circled. "Let it slide": the block slides off the board and drops to the floor,
   a red "your career" arrow falls in the empty slot and you go sad. */
const POP = Easing.bezier(0.3, 1.4, 0.5, 1);
const K = 0.62;
const ROWS = [
  {d: 'Mon', m: 'Budget review'},
  {d: 'Tue', m: 'Sales sync'},
  {d: 'Wed', m: 'Board prep'},
];
const RY = (i: number) => 580 + i * 92;

const Block: React.FC<{y: number; d: string; m: string; fill?: string; color?: string}> = ({y, d, m, fill = '#e7e2d6', color = SK.ink}) => (
  <g>
    <rect x={325} y={y} width={450} height={72} rx={10} fill={fill} stroke={SK.ink} strokeWidth={6} />
    <Txt x={345} y={y + 49} size={34} weight={900} color={color}>
      {d}
    </Txt>
    <Txt x={430} y={y + 49} size={34} weight={700} color={color}>
      {m}
    </Txt>
  </g>
);

export const Rule: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const point = interpolate(t2, [2.3, 2.7], [0, 1], {...CL, easing: OUT}) * interpolate(t2, [5.1, 5.4], [1, 0], CL);
  const youFront = {x: mix(74, 205, point), y: mix(270, 236, point)};
  const ring = interpolate(t, [3.0, 3.6], [0, 1], {...CL, easing: INOUT}) * interpolate(t, [5.3, 5.45], [1, 0], CL);
  const slide = interpolate(t, [5.4, 6.2], [0, 1], {...CL, easing: Easing.in(Easing.quad)});
  const by = mix(RY(3), FLOOR - 86, slide);
  const bx = mix(0, 60, slide);
  const rot = mix(0, 9, slide);
  const arrow = interpolate(t, [6.3, 6.75], [0, 1], {...CL, easing: POP});
  const youMood = t2 < 5.6 ? (t2 > 2.3 ? 'smile' : 'flat') : 'sad';
  return (
    <>
      <Shell
        label={{n: 'THE RULE', title: 'The only meeting about you'}}
        shots={[
          {t: 0, x: 540, y: 820, z: 1.0},
          {t: 3.0, x: 560, y: 860, z: 1.05},
          {t: 5.3, x: 540, y: 860, z: 1.0},
          {t: 8.1, x: 540, y: 880, z: 1.04},
        ]}
        caps={[
          {text: "Here's the rule nobody tells you.", start: 0.38, end: 2.0, key: 'rule', se: 1.55},
          {text: "It's the only meeting on the calendar that's about you.", start: 2.03, end: 5.3, key: 'only you.', se: 4.98},
          {text: 'Let it slide, and your career slides with it.', start: 5.34, end: 8.1, key: 'slide, career', se: 7.23},
        ]}
      >
        {/* the boss's week */}
        <path d={`M340,1000 L300,${FLOOR + 2} M760,1000 L800,${FLOOR + 2}`} stroke={SK.ink} strokeWidth={13} strokeLinecap="round" />
        <rect x={326} y={466} width={470} height={540} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
        <rect x={300} y={440} width={500} height={560} rx={8} fill={SK.white} stroke={SK.ink} strokeWidth={10} />
        <Txt x={550} y={520} size={46} anchor="middle">
          {"BOSS'S WEEK"}
        </Txt>
        <path d="M380,540 Q550,532 720,542" fill="none" stroke={SK.ink} strokeWidth={6} strokeLinecap="round" />
        {ROWS.map((r, i) => (
          <Block key={r.d} y={RY(i)} d={r.d} m={r.m} />
        ))}
        {/* empty slot once the 1:1 has slid away */}
        {slide > 0 ? <rect x={325} y={RY(3)} width={450} height={72} rx={10} fill="none" stroke={SK.red} strokeWidth={5} strokeDasharray="14 10" opacity={slide} /> : null}
        {arrow > 0 ? (
          <g opacity={arrow} transform={`translate(0 ${(1 - arrow) * -30})`}>
            <Txt x={350} y={RY(3) + 50} size={36} color={SK.red}>
              your career
            </Txt>
            <path d={`M600,${RY(3) + 16} L700,${RY(3) + 58}`} stroke={SK.red} strokeWidth={10} strokeLinecap="round" />
            <path d={`M672,${RY(3) + 62} L704,${RY(3) + 60} L694,${RY(3) + 30}`} fill="none" stroke={SK.red} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ) : null}
        {/* the 1:1, the one block about you */}
        <g transform={`translate(${bx} ${by - RY(3)}) rotate(${rot} 550 ${RY(3) + 36})`}>
          <Block y={RY(3)} d="Thu" m="1:1 with you" fill={SK.amber} />
        </g>
        <Loop cx={550} cy={RY(3) + 36} rx={262} ry={58} p={ring} color={SK.red} w={8} />

        <Person x={150} shirt={SK.red} facing={1} front={youFront} mood={youMood} look={0.5} brow={t2 > 5.6 ? 0.5 : 0} seed={1} />
        <Person x={925} shirt={SK.navy} facing={-1} mood="flat" look={t2 > 5.4 ? -0.6 : 0.3} seed={2} />
      </Shell>
      <Sfx at={2.3} name="click" volume={0.14} />
      <Sfx at={3.0} name="snip" volume={0.16} />
      <Sfx at={5.4} name="whoosh" volume={0.18} />
      <Sfx at={6.2} name="hit" volume={0.2} />
    </>
  );
};
