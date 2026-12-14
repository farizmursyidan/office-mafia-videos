import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {Bubble, FLOOR, Loop, Person, SK, Txt, useT2} from './stick';

/* 1. Hook. Frame 0: in the hallway the boss (navy) waves an arm, bubble "Senior by March. Promise." already up,
   you (red) smile. "Out loud": sound arcs pulse from the boss. "No record": the bubble turns to a dashed ghost and
   fades, the PROMISES drawer of the filing cabinet slides open, empty, and gets circled in red. The boss walks off. */
const POP = Easing.bezier(0.3, 1.4, 0.5, 1);
const BX = 790;
const YX = 270;

const Door: React.FC<{x: number; plate: string}> = ({x, plate}) => (
  <g>
    <rect x={x + 18} y={650} width={200} height={530} fill="#000" opacity={0.3} filter="url(#sk-shadow)" />
    <rect x={x} y={636} width={200} height={544} rx={6} fill="#cfc8b6" stroke={SK.ink} strokeWidth={9} />
    <rect x={x + 40} y={676} width={120} height={46} rx={6} fill={SK.white} stroke={SK.ink} strokeWidth={5} />
    <Txt x={x + 100} y={709} size={26} anchor="middle">
      {plate}
    </Txt>
    <circle cx={x + 170} cy={930} r={12} fill={SK.amber} stroke={SK.ink} strokeWidth={5} />
  </g>
);

const Cabinet: React.FC<{open: number; ring: number; tag: number}> = ({open, ring, tag}) => {
  const x = 435;
  const w = 210;
  const top = 840;
  const dy = open * 34;
  return (
    <g>
      <rect x={x + 16} y={top + 16} width={w} height={FLOOR - top - 10} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
      <rect x={x} y={top} width={w} height={FLOOR - top} rx={6} fill="#d9d3c4" stroke={SK.ink} strokeWidth={9} />
      {[1, 2].map((i) => (
        <g key={i}>
          <rect x={x + 18} y={top + 18 + i * 112} width={w - 36} height={92} rx={6} fill="#e8e3d6" stroke={SK.ink} strokeWidth={6} />
          <rect x={x + 80} y={top + 52 + i * 112} width={50} height={14} rx={7} fill={SK.ink} />
        </g>
      ))}
      {/* the open top drawer: dark inside above a front that moved toward us */}
      {open > 0 ? <path d={`M${x + 18},${top + 18} H${x + w - 18} L${x + w - 4},${top + 18 + dy} H${x + 4} Z`} fill="#2a2620" stroke={SK.ink} strokeWidth={6} strokeLinejoin="round" /> : null}
      <g transform={`translate(${x + w / 2} ${top + 64 + dy}) scale(${1 + open * 0.08}) translate(${-(x + w / 2)} ${-(top + 64)})`}>
        <rect x={x + 18} y={top + 18} width={w - 36} height={92} rx={6} fill={SK.white} stroke={SK.ink} strokeWidth={6} />
        <Txt x={x + w / 2} y={top + 58} size={26} anchor="middle">
          PROMISES
        </Txt>
        <rect x={x + 80} y={top + 74} width={50} height={14} rx={7} fill={SK.ink} />
      </g>
      <Loop cx={x + w / 2} cy={top + 60} rx={150} ry={80} p={ring} />
      {tag > 0 ? (
        <g transform={`translate(${x + w / 2} ${top - 78}) rotate(-5) scale(${tag})`}>
          <rect x={-118} y={-34} width={236} height={68} rx={12} fill={SK.red} stroke={SK.ink} strokeWidth={7} />
          <Txt x={0} y={13} size={36} anchor="middle" color={SK.white}>
            NO RECORD
          </Txt>
        </g>
      ) : null}
    </g>
  );
};

export const Hook: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  // the boss gestures from frame 0 (arm sweeping out), then walks off to the right
  const wave = Math.sin(t2 * 5.5);
  const leaving = t2 >= 4.6;
  const bx = interpolate(t2, [4.6, 5.4], [BX, 1100], CL);
  const bossFront = {x: 160 + wave * 30, y: 70 + wave * 50};
  // bubble: full at frame 0, turns into a ghost on "no record"
  const ghost = interpolate(t, [3.5, 4.1], [0, 1], {...CL, easing: INOUT});
  const gone = interpolate(t, [4.1, 4.6], [1, 0], CL);
  const arcs = t > 1.85 && t < 3.4 ? ((t - 1.85) * 2.2) % 1 : 0;
  const open = interpolate(t, [4.25, 4.6], [0, 1], {...CL, easing: OUT});
  const ring = interpolate(t, [4.75, 5.3], [0, 1], {...CL, easing: INOUT});
  const tag = interpolate(t, [5.2, 5.5], [0, 1], {...CL, easing: POP});
  const youMood = t2 < 3.6 ? 'smile' : t2 < 4.7 ? 'worried' : 'sad';
  return (
    <>
      <Shell
        shots={[
          {t: 0, x: 560, y: 790, z: 1.05},
          {t: 3.3, x: 560, y: 820, z: 1.0},
          {t: 6.7, x: 540, y: 850, z: 1.04},
        ]}
        caps={[
          {text: 'Your boss promised you a promotion.', start: 0.03, end: 1.8, key: 'promotion.', se: 1.59},
          {text: 'Out loud, in the hallway.', start: 1.87, end: 3.4, key: 'Out loud,', se: 3.27},
          {text: "And there's no record it ever happened.", start: 3.45, end: 6.7, key: 'no record', se: 5.94},
        ]}
      >
        <Door x={40} plate="ROOM 2" />
        <Door x={810} plate="ROOM 3" />
        <Cabinet open={open} ring={ring} tag={tag} />
        <Person x={YX} shirt={SK.red} facing={1} mood={youMood} look={0.5} brow={t2 > 3.6 ? 0.5 : 0} seed={1} />
        {leaving ? (
          <g opacity={interpolate(t2, [4.6, 5.2], [1, 0], CL)}>
            <Person x={bx} shirt={SK.navy} facing={1} walk={t2 * 9} mood="flat" seed={2} />
          </g>
        ) : (
          <Person x={BX} shirt={SK.navy} facing={-1} front={bossFront} mood="smile" seed={2} />
        )}
        {/* "out loud": sound arcs from the boss's mouth */}
        {arcs > 0
          ? [0, 1, 2].map((i) => {
              const p = (arcs + i / 3) % 1;
              return <path key={i} d={`M${BX - 90 - p * 70},${590 - 26 - p * 20} Q${BX - 112 - p * 90},${612} ${BX - 90 - p * 70},${640 + 18 + p * 20}`} fill="none" stroke={SK.amber} strokeWidth={8} strokeLinecap="round" opacity={1 - p} />;
            })
          : null}
        {gone > 0 ? (
          <g opacity={gone}>
            <Bubble x={300} y={436} w={560} h={136} tx={BX - 40} ty={590} p={1} fill={ghost > 0.5 ? 'rgba(245,243,236,0.25)' : SK.white}>
              <g opacity={1 - ghost * 0.85}>
                <Txt x={580} y={494} size={44} anchor="middle">
                  Senior by March.
                </Txt>
                <Txt x={580} y={548} size={44} anchor="middle" color={SK.red}>
                  Promise.
                </Txt>
              </g>
            </Bubble>
            {ghost > 0 ? <rect x={300} y={436} width={560} height={136} rx={34} fill="none" stroke={SK.white} strokeWidth={8} strokeDasharray="18 14" opacity={ghost} /> : null}
          </g>
        ) : null}
      </Shell>
      <Sfx at={1.9} name="blip" volume={0.14} />
      <Sfx at={3.55} name="whoosh" volume={0.14} />
      <Sfx at={4.25} name="click" volume={0.2} />
      <Sfx at={4.75} name="snip" volume={0.18} />
      <Sfx at={5.2} name="hit" volume={0.2} />
    </>
  );
};
