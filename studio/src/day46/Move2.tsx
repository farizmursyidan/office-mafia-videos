import React from 'react';
import {interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, useT} from './kit';
import {Shell} from './shell';
import {POP} from './Hook';
import {Stamp} from './Rule';
import {Bubble, Loop, Person, SK, Scribble, Txt, useT2} from './stick';

/* 4. Move two. Your "Happy to help, anytime!" gets scribbled out. A MARCH calendar page drops onto the wall and
   the last day gets a red ring (the end date). Under it a note writes "Still mine? Talk title + pay" with the
   key words in amber, and the boss nods: amber DEAL stamp. */
const CX = 290;
const CW = 500;

export const Move2: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const bad = interpolate(t, [0.5, 0.8], [0, 1], {...CL, easing: POP}) * interpolate(t, [2.6, 2.8], [1, 0], CL);
  const strike = interpolate(t, [1.6, 2.1], [0, 1], {...CL, easing: INOUT});
  const cal = interpolate(t, [2.8, 3.25], [0, 1], {...CL, easing: POP});
  const ring = interpolate(t, [3.6, 4.1], [0, 1], {...CL, easing: INOUT});
  const note = interpolate(t, [4.6, 5.0], [0, 1], CL);
  const hl = interpolate(t, [6.0, 6.6], [0, 1], {...CL, easing: INOUT});
  const deal = interpolate(t, [7.3, 7.6], [0, 1], {...CL, easing: POP});
  const talk = (t2 > 0.5 && t2 < 1.6) || (t2 > 2.8 && t2 < 7.3) ? Math.sin(t2 * 9) * 22 : 0;
  const nod = t2 > 7.3 ? Math.sin(t2 * 14) * 0.5 : 0;
  return (
    <>
      <Shell
        label={{n: 'MOVE 2', title: 'Put an end date on it'}}
        shots={[
          {t: 0, x: 420, y: 800, z: 1.05},
          {t: 2.8, x: 540, y: 800, z: 1.0},
          {t: 5.2, x: 540, y: 790, z: 1.04},
          {t: 8.2, x: 540, y: 800, z: 1.03},
        ]}
        caps={[
          {text: 'Move two: put an end date on it.', start: 0.45, end: 2.8, key: 'end date', se: 2.31},
          {text: '"I\'ll cover this until March.', start: 2.85, end: 4.6, key: 'until March.', se: 4.35},
          {text: 'If it\'s still mine then, let\'s talk about my title and pay."', start: 4.63, end: 8.2, key: 'title pay."', se: 7.39},
        ]}
      >
        <Person x={170} shirt={SK.red} facing={1} front={{x: 90 + talk * 0.5, y: 160 - talk}} mood={t2 < 1.6 ? 'smile' : t2 < 2.8 ? 'worried' : 'smile'} seed={1} />
        <Person x={910} shirt={SK.navy} facing={-1} mood={t2 < 4.6 ? 'flat' : t2 < 7.3 ? 'worried' : 'smile'} brow={t2 > 4.6 && t2 < 7.3 ? 0.6 : 0} look={nod - 0.2} seed={2} />
        <Bubble x={90} y={450} w={640} h={110} tx={220} ty={590} p={bad}>
          <Txt x={410} y={520} size={42} anchor="middle">
            Happy to help, anytime!
          </Txt>
          <Scribble x1={140} x2={680} y={506} p={strike} w={12} />
        </Bubble>
        {cal > 0 ? (
          <g transform={`translate(0 ${(1 - cal) * -380}) rotate(${(1 - cal) * -7} 540 600)`}>
            <rect x={CX + 12} y={452} width={CW} height={300} rx={14} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
            <rect x={CX} y={440} width={CW} height={300} rx={14} fill={SK.white} stroke={SK.ink} strokeWidth={8} />
            <path d={`M${CX + 4},${444} H${CX + CW - 4} V${510} H${CX + 4} Z`} fill={SK.amber} />
            <path d={`M${CX + 4},${512} H${CX + CW - 4}`} stroke={SK.ink} strokeWidth={6} />
            <Txt x={CX + CW / 2} y={492} size={44} anchor="middle">
              MARCH
            </Txt>
            {Array.from({length: 28}, (_, i) => (
              <rect key={i} x={CX + 34 + (i % 7) * 64} y={536 + Math.floor(i / 7) * 48} width={46} height={34} rx={5} fill={i === 27 ? SK.white : SK.shade} stroke={SK.ink} strokeWidth={4} opacity={i === 27 ? 1 : 0.7} />
            ))}
            <Txt x={CX + 34 + 6 * 64 + 23} y={710} size={26} anchor="middle">
              31
            </Txt>
            <Loop cx={CX + 34 + 6 * 64 + 23} cy={697} rx={44} ry={32} p={ring} />
          </g>
        ) : null}
        {note > 0 ? (
          <g opacity={note} transform={`translate(0 ${(1 - note) * 20})`}>
            <rect x={CX - 30} y={780} width={CW + 60} height={84} rx={10} fill={SK.glow} stroke={SK.ink} strokeWidth={6} />
            <rect x={CX + 192} y={794} width={290 * hl} height={54} rx={8} fill={SK.amber} opacity={0.9} />
            <Txt x={CX - 6} y={836} size={38}>
              Still mine? Talk title + pay
            </Txt>
          </g>
        ) : null}
        {deal > 0 ? <Stamp x={CX + CW - 70} y={478} text="DEAL" s={0.8 * (1.5 - 0.5 * deal)} rot={8} w={150} /> : null}
      </Shell>
      <Sfx at={0.5} name="pop" volume={0.18} />
      <Sfx at={1.6} name="snip" volume={0.2} />
      <Sfx at={2.8} name="whoosh" volume={0.14} />
      <Sfx at={3.6} name="blip" volume={0.14} />
      <Sfx at={4.6} name="blip" volume={0.14} />
      <Sfx at={7.3} name="hit" volume={0.24} />
    </>
  );
};
