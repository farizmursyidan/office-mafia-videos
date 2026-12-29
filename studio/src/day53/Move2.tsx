import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {Check, Hand, Person, SK, Scribble, Txt, handAt, useT2} from './stick';

/* 4. Move two. A 2027 GOALS page on the wall. Bad version: a vague "2. Grow my skills" line gets scribbled out.
   "Your boss rereads those at review time": the boss lifts a REVIEW folder with a GOALS sheet in it, tick.
   Good version: "2. Ready for the next leadership round by June." types itself and gets an amber highlight. */
const POP = Easing.bezier(0.3, 1.4, 0.5, 1);
const K = 0.46;
const BX = 965;
const G = ['2. Ready for the next', 'leadership round', 'by June.'];

export const Move2: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const page = interpolate(t, [0.3, 0.7], [0, 1], {...CL, easing: POP});
  const vague = interpolate(t, [1.35, 1.6], [0, 1], CL) * interpolate(t, [2.75, 3.0], [1, 0], CL);
  const no = interpolate(t, [2.0, 2.5], [0, 1], {...CL, easing: INOUT});
  const lift = interpolate(t2, [3.1, 3.5], [0, 1], {...CL, easing: OUT});
  const bossF = {x: interpolate(lift, [0, 1], [74, 200]), y: interpolate(lift, [0, 1], [270, 120])};
  const hand = handAt(BX, 1170, K, -1, bossF);
  const folder = interpolate(t, [3.2, 3.55], [0, 1], {...CL, easing: POP});
  const ftick = interpolate(t, [4.2, 4.5], [0, 1], CL);
  const total = G.join('').length;
  const n = Math.round(interpolate(t, [5.4, 7.6], [0, total], CL));
  let left = n;
  const shown = G.map((l) => {
    const s = l.slice(0, Math.max(0, Math.min(l.length, left)));
    left -= l.length;
    return s;
  });
  const hl = interpolate(t, [7.7, 8.1], [0, 1], {...CL, easing: INOUT});
  return (
    <>
      <Shell
        label={{n: 'MOVE 2', title: 'Put it in your goals'}}
        shots={[
          {t: 0, x: 540, y: 820, z: 1.03},
          {t: 3.0, x: 600, y: 820, z: 1.02},
          {t: 5.2, x: 540, y: 800, z: 1.0},
          {t: 8.6, x: 540, y: 790, z: 1.04},
        ]}
        caps={[
          {text: 'Move two: put it in your January goals.', start: 0.45, end: 2.98, key: 'January goals.', se: 2.83},
          {text: 'Your boss rereads those at review time.', start: 3.02, end: 5.2, key: 'review time.', se: 4.7},
          {text: 'Goal: ready for the next leadership round by June.', start: 5.3, end: 8.8, key: 'leadership June.', se: 8.1},
        ]}
      >
        {/* the goals page */}
        <g opacity={page} transform={`translate(540 620) scale(${0.92 + 0.08 * page}) translate(-540 -620)`}>
          <rect x={244} y={456} width={600} height={370} rx={10} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
          <rect x={228} y={440} width={600} height={372} rx={10} fill={SK.white} stroke={SK.ink} strokeWidth={9} />
          <Txt x={528} y={500} size={44} anchor="middle">
            2027 GOALS
          </Txt>
          <path d="M268,522 H788" stroke={SK.ink} strokeWidth={5} strokeLinecap="round" />
          <Txt x={268} y={576} size={36} weight={800} color="#7a776e">
            1. Close Q1 on time
          </Txt>
          {vague > 0 ? (
            <g opacity={vague}>
              <Txt x={268} y={646} size={40} weight={800} color="#55524a">
                2. Grow my skills
              </Txt>
              <Scribble x1={262} x2={612} y={632} p={no} w={11} />
            </g>
          ) : null}
          {hl > 0 ? <rect x={262} y={612} width={(540) * hl} height={176} rx={8} fill={SK.amber} opacity={0.55} /> : null}
          {shown.map((s, i) => (
            <Txt key={i} x={268} y={646 + i * 56} size={42} weight={900}>
              {s}
            </Txt>
          ))}
        </g>

        {/* you, left */}
        <Person x={120} k={K} shirt={SK.red} facing={1} mood={t2 < 2.6 ? 'flat' : 'smile'} look={0.5} seed={1} />

        {/* boss with the review folder */}
        <Person x={BX} k={K} shirt={SK.navy} facing={-1} front={bossF} mood={t2 < 4.2 ? 'flat' : 'smile'} look={0.4} seed={2} />
        {folder > 0 ? (
          <g opacity={folder} transform={`translate(${hand.x - 100} ${hand.y + 40}) scale(${0.8 + 0.2 * folder}) translate(${-(hand.x - 100)} ${-(hand.y + 40)})`}>
            <rect x={hand.x - 196} y={hand.y - 46} width={150} height={70} rx={4} fill={SK.white} stroke={SK.ink} strokeWidth={5} />
            <Txt x={hand.x - 186} y={hand.y - 14} size={26} weight={900}>
              GOALS
            </Txt>
            <Check x={hand.x - 90} y={hand.y - 22} p={ftick} s={0.6} />
            <rect x={hand.x - 210} y={hand.y + 6} width={200} height={130} rx={8} fill="#e3c47c" stroke={SK.ink} strokeWidth={7} />
            <Txt x={hand.x - 110} y={hand.y + 84} size={32} anchor="middle">
              REVIEW
            </Txt>
            <Hand p={hand} k={K} />
          </g>
        ) : null}
      </Shell>
      <Sfx at={0.3} name="whoosh" volume={0.12} />
      <Sfx at={2.0} name="snip" volume={0.2} />
      <Sfx at={3.2} name="pop" volume={0.18} />
      <Sfx at={4.2} name="snip" volume={0.16} />
      <Sfx at={7.7} name="ping" volume={0.2} />
    </>
  );
};
