import React from 'react';
import {interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {POP} from './Hook';
import {FLOOR, Hand, Person, SK, Scribble, Txt, handAt, useT2} from './stick';

/* 2. The rule. A BEST WORK WINS sign gets scribbled out. You (red) stand by a tall stack of finished folders (DONE)
   nobody looks at. Jo (green) holds up one small UPDATE page, the boss (navy) turns to it, and it gets an amber
   SEEN stamp. */

/** Amber stamp tag, e.g. SEEN */
export const Stamp: React.FC<{x: number; y: number; text: string; s?: number; rot?: number; color?: string; ink?: string; w?: number}> = ({x, y, text, s = 1, rot = 0, color = SK.amber, ink = SK.ink, w = 180}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-w / 2} y={-30} width={w} height={60} rx={12} fill={color} stroke={SK.ink} strokeWidth={7} />
    <Txt x={0} y={13} size={36} anchor="middle" color={ink}>
      {text}
    </Txt>
  </g>
);

const JX = 900;

export const Rule: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const strike = interpolate(t, [1.3, 1.8], [0, 1], {...CL, easing: INOUT});
  const raise = interpolate(t2, [2.3, 2.7], [0, 1], {...CL, easing: OUT});
  const turn = interpolate(t2, [2.8, 3.1], [0, 1], CL);
  const seen = interpolate(t, [3.3, 3.6], [0, 1], {...CL, easing: POP});
  const front = {x: interpolate(raise, [0, 1], [74, 110]), y: interpolate(raise, [0, 1], [270, -60])};
  const hand = handAt(JX, FLOOR - 10, 0.62, -1, front);
  return (
    <>
      <Shell
        label={{n: 'THE RULE', title: 'Seen work gets rewarded'}}
        shots={[
          {t: 0, x: 540, y: 800, z: 1.0},
          {t: 2.4, x: 560, y: 800, z: 1.04},
          {t: 4.4, x: 580, y: 810, z: 1.06},
        ]}
        caps={[
          {text: "Bosses don't reward the best work.", start: 0.46, end: 2.4, key: 'best work.', se: 2.23},
          {text: 'They reward the work they saw.', start: 2.49, end: 4.8, key: 'they saw.', se: 4.16},
        ]}
      >
        {/* wall sign */}
        <g transform="rotate(-1.5 540 490)">
          <rect x={282} y={452} width={500} height={88} rx={10} fill="#000" opacity={0.3} filter="url(#sk-shadow)" />
          <rect x={270} y={440} width={500} height={88} rx={10} fill={SK.glow} stroke={SK.ink} strokeWidth={7} />
          <Txt x={520} y={498} size={44} anchor="middle">
            BEST WORK WINS
          </Txt>
          <Scribble x1={300} x2={740} y={484} p={strike} w={12} />
        </g>
        {/* your stack of finished work */}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect key={i} x={258 + (i % 2) * 6} y={FLOOR - 10 - 46 * (i + 1)} width={120} height={40} rx={6} fill={i % 2 ? SK.shade : SK.white} stroke={SK.ink} strokeWidth={6} />
        ))}
        <Stamp x={318} y={856} text="DONE" s={0.7} rot={-4} color={SK.green} ink={SK.white} w={150} />
        <Person x={170} shirt={SK.red} facing={1} mood={t2 < 2.4 ? 'flat' : 'worried'} brow={t2 > 2.4 ? 0.6 : 0} look={0.4} seed={1} />
        <Person x={570} shirt={SK.navy} facing={turn > 0.5 ? 1 : -1} mood={turn > 0.5 ? 'smile' : 'flat'} look={turn > 0.5 ? 0.5 : 0.2} seed={2} />
        <Person x={JX} shirt={SK.green} facing={-1} front={front} mood="smug" look={-0.3} seed={3} />
        {raise > 0.05 ? (
          <g opacity={raise}>
            <rect x={hand.x - 150} y={hand.y - 118} width={150} height={124} rx={8} fill={SK.white} stroke={SK.ink} strokeWidth={6} />
            <Txt x={hand.x - 75} y={hand.y - 80} size={28} anchor="middle">
              UPDATE
            </Txt>
            <Hand p={hand} />
          </g>
        ) : null}
        {seen > 0 ? <Stamp x={hand.x - 75} y={hand.y - 32} text="SEEN" s={0.6 * (1.5 - 0.5 * seen)} rot={-8} /> : null}
      </Shell>
      <Sfx at={1.3} name="snip" volume={0.2} />
      <Sfx at={2.3} name="whoosh" volume={0.12} />
      <Sfx at={3.3} name="hit" volume={0.24} />
    </>
  );
};
