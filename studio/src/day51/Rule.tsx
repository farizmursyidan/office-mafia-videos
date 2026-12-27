import React from 'react';
import {interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {POP} from './Hook';
import {Bubble, Desk, FLOOR, Person, SK, Txt, useT2} from './stick';

/* 2. The rule. The boss sits behind a desk with a stack of work on it; you stand on the left.
   "A let's see usually hides a worry": the boss says "Let's see..." while a small grey worry cloud grows over his head.
   "What if work slips?": the cloud opens into a thought bubble with the worry in red, and the paper stack on the
   desk tips over and sheets slide to the floor. */

const Sheet: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x={-70} y={-12} width={140} height={22} rx={3} fill={SK.white} stroke={SK.ink} strokeWidth={5} />
  </g>
);

export const Rule: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const say = interpolate(t, [0.3, 0.6], [0, 1], {...CL, easing: POP}) * interpolate(t, [2.5, 2.65], [1, 0], CL);
  const cloud = interpolate(t, [1.0, 1.8], [0, 1], {...CL, easing: OUT}) * interpolate(t, [2.55, 2.7], [1, 0], CL);
  const think = interpolate(t, [2.7, 3.0], [0, 1], {...CL, easing: POP});
  const tip = interpolate(t2, [3.6, 4.4], [0, 1], {...CL, easing: INOUT});
  const stackX = 760;
  const stackY = 920;
  return (
    <>
      <Shell
        label={{n: 'THE RULE', title: 'A maybe hides a worry'}}
        shots={[
          {t: 0, x: 540, y: 820, z: 1.0},
          {t: 2.6, x: 600, y: 800, z: 1.05},
          {t: 5.6, x: 600, y: 800, z: 1.07},
        ]}
        caps={[
          {text: 'A "let\'s see" usually hides a worry.', start: 0.28, end: 2.55, key: 'worry.', se: 2.11},
          {text: "Here it's simple: what if work slips?", start: 2.6, end: 5.6, key: 'work slips?', se: 4.8},
        ]}
      >
        <Person x={600} shirt={SK.navy} facing={-1} mood={t2 < 2.7 ? 'flat' : 'worried'} brow={t2 > 2.7 ? 0.7 : 0} look={-0.3} seed={2} />
        <Desk x={420} w={460} top={930} />
        {/* the stack of work */}
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const fall = i >= 3 ? tip : 0;
          const dx = fall * (40 + (i - 3) * 45);
          const dy = fall * (FLOOR - 20 - (stackY - i * 22));
          return <Sheet key={i} x={stackX + dx} y={stackY - i * 22 + dy} r={(i % 2 ? 2 : -2) + fall * (i % 2 ? 24 : -18)} />;
        })}
        <Person x={190} shirt={SK.red} facing={1} mood={t2 < 2.7 ? 'flat' : 'worried'} look={0.4} seed={1} />
        {/* speech: let's see */}
        <Bubble x={150} y={440} w={430} h={110} tx={560} ty={590} p={say}>
          <Txt x={365} y={510} size={44} anchor="middle">
            Let's see...
          </Txt>
        </Bubble>
        {/* grey worry cloud forming */}
        {cloud > 0 ? (
          <g opacity={cloud} transform={`translate(720 520) scale(${0.5 + 0.5 * cloud})`}>
            <circle cx={-40} cy={0} r={46} fill={SK.shade} stroke={SK.ink} strokeWidth={6} />
            <circle cx={20} cy={-20} r={54} fill={SK.shade} stroke={SK.ink} strokeWidth={6} />
            <circle cx={74} cy={6} r={40} fill={SK.shade} stroke={SK.ink} strokeWidth={6} />
            <rect x={-60} y={0} width={150} height={44} fill={SK.shade} />
            <Txt x={18} y={30} size={70} anchor="middle" color={SK.ink}>
              ?
            </Txt>
          </g>
        ) : null}
        {/* thought: what if work slips */}
        {think > 0 ? (
          <g opacity={think}>
            <circle cx={630} cy={600} r={14} fill={SK.white} stroke={SK.ink} strokeWidth={6} />
            <circle cx={660} cy={572} r={20} fill={SK.white} stroke={SK.ink} strokeWidth={6} />
          </g>
        ) : null}
        {think > 0 ? (
          <g opacity={think} transform={`translate(660 500) scale(${0.85 + 0.15 * think}) translate(-660 -500)`}>
            <rect x={410} y={446} width={520} height={110} rx={50} fill="#000" opacity={0.25} filter="url(#sk-shadow)" />
            <rect x={400} y={436} width={520} height={110} rx={50} fill={SK.white} stroke={SK.ink} strokeWidth={8} strokeDasharray="22 10" />
            <Txt x={660} y={506} size={44} anchor="middle" color={SK.red}>
              What if work slips?
            </Txt>
          </g>
        ) : null}
      </Shell>
      <Sfx at={0.3} name="pop" volume={0.18} />
      <Sfx at={1.0} name="blip" volume={0.12} />
      <Sfx at={2.7} name="pop" volume={0.2} />
      <Sfx at={3.6} name="whoosh" volume={0.14} />
      <Sfx at={4.3} name="hit" volume={0.16} />
    </>
  );
};
