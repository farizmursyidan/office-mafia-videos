import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {POP} from './Hook';
import {Desk, FLOOR, Hand, Loop, Person, SK, Txt, handAt, useT2} from './stick';

/* 2. The rule. A wall board: TRAINER, an arrow, TEAM LEAD (the arrow draws on "a test run at managing people").
   The boss behind the desk holds a gold star badge; you reach for it, then on "gave it away" the badge flies
   to your green teammate on the right and you go sad. */
const K = 0.62;
const BX = 210;
const BY = 440;
const BW = 660;

const Star: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 40}) => {
  const pts = Array.from({length: 10}, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? r * 0.45 : r;
    return `${x + Math.cos(a) * rr},${y + Math.sin(a) * rr}`;
  }).join(' ');
  return (
    <g>
      <circle cx={x} cy={y} r={r + 12} fill={SK.amber} stroke={SK.ink} strokeWidth={7} />
      <polygon points={pts} fill={SK.white} stroke={SK.ink} strokeWidth={5} strokeLinejoin="round" />
    </g>
  );
};

export const Rule: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const board = interpolate(t, [0.3, 0.6], [0, 1], {...CL, easing: POP});
  const arrow = interpolate(t, [1.4, 2.2], [0, 1], {...CL, easing: INOUT});
  const lead = interpolate(t, [2.2, 2.5], [0, 1], CL);
  const ring = interpolate(t, [2.5, 3.0], [0, 1], {...CL, easing: INOUT});
  // you reach toward the badge
  const reach = interpolate(t2, [2.4, 2.9], [0, 1], {...CL, easing: OUT});
  const youF = {x: interpolate(reach, [0, 1], [74, 190]), y: interpolate(reach, [0, 1], [270, 120])};
  // boss holds the badge, then it flies to green
  const fly = interpolate(t2, [3.7, 4.4], [0, 1], {...CL, easing: INOUT});
  const bossF = {x: 120, y: 90};
  const bh = handAt(540, FLOOR - 10, K, -1, bossF);
  const sx = interpolate(fly, [0, 1], [bh.x, 890]);
  const sy = interpolate(fly, [0, 1], [bh.y - 20, 800]) - Math.sin(fly * Math.PI) * 140;
  const gx = interpolate(t2, [0, 0.01], [880, 880]);
  const bossFacing: 1 | -1 = t2 < 3.6 ? -1 : 1;
  return (
    <>
      <Shell
        label={{n: 'THE RULE', title: "It's a manager tryout"}}
        shots={[
          {t: 0, x: 540, y: 820, z: 1.0},
          {t: 2.4, x: 520, y: 820, z: 1.03},
          {t: 4.4, x: 620, y: 820, z: 1.04},
          {t: 5.6, x: 600, y: 820, z: 1.03},
        ]}
        caps={[
          {text: 'Training a new hire is a test run at managing people.', start: 0.4, end: 3.6, key: 'managing people.', se: 3.07},
          {text: 'Your boss just gave it away.', start: 3.64, end: 5.2, key: 'gave it away.', se: 4.76},
        ]}
      >
        {board > 0 ? (
          <g opacity={board}>
            <rect x={BX + 14} y={BY + 16} width={BW} height={120} rx={12} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
            <rect x={BX} y={BY} width={BW} height={120} rx={12} fill={SK.white} stroke={SK.ink} strokeWidth={9} />
            <Txt x={BX + 125} y={BY + 72} size={34} anchor="middle">
              TRAINER
            </Txt>
            <path d={`M${BX + 240},${BY + 60} H${BX + 240 + 70 * arrow}`} stroke={SK.red} strokeWidth={9} strokeLinecap="round" />
            {arrow > 0.95 ? <path d={`M${BX + 294},${BY + 44} L${BX + 312},${BY + 60} L${BX + 294},${BY + 76}`} fill="none" stroke={SK.red} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" /> : null}
            <Txt x={BX + 480} y={BY + 71} size={32} anchor="middle" opacity={lead}>
              TEAM LEAD
            </Txt>
            <Loop cx={BX + 480} cy={BY + 60} rx={158} ry={48} p={ring} color={SK.amber} w={8} />
          </g>
        ) : null}
        <Person x={540} shirt={SK.navy} facing={bossFacing} front={fly < 0.05 ? bossF : undefined} mood={t2 < 3.6 ? 'flat' : 'smile'} seed={2} />
        <Desk x={380} w={320} top={950} />
        <Person x={gx} shirt={SK.green} facing={-1} mood={fly > 0.9 ? 'smile' : 'flat'} seed={3} />
        <Star x={sx} y={sy} r={30} />
        {fly < 0.05 ? <Hand p={bh} /> : null}
        <Person x={200} shirt={SK.red} facing={1} front={youF} mood={t2 < 3.7 ? 'smile' : t2 < 4.4 ? 'worried' : 'sad'} seed={1} />
      </Shell>
      <Sfx at={0.3} name="pop" volume={0.18} />
      <Sfx at={1.4} name="snip" volume={0.14} />
      <Sfx at={2.5} name="ping" volume={0.16} />
      <Sfx at={3.7} name="whoosh" volume={0.16} />
      <Sfx at={4.4} name="ring" volume={0.16} />
    </>
  );
};
