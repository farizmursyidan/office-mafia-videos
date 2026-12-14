import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {Coins, Desk, Person, SK, Scribble, Txt, useT2} from './stick';

/* 2. The rule. The boss (navy) behind a desk with a coin stack, thought cloud "Senior by March".
   "Bosses change": navy walks off left, a purple new boss walks in. "Budgets change": coins drop from 6 to 2.
   "Memories change fastest": the new boss's cloud reads "What promotion?". "If it isn't written down": a sign
   drops in, NOT WRITTEN = NOT SAID, circled in amber. You (red) watch from the right. */
const POP = Easing.bezier(0.3, 1.4, 0.5, 1);
const BX = 450;

const Cloud: React.FC<{p: number; text: string; color?: string; bx: number; strike?: number}> = ({p, text, color = SK.ink, bx, strike = 0}) => {
  if (p <= 0) return null;
  const x = bx - 210;
  return (
    <g opacity={p} transform={`translate(${bx} 600) scale(${0.85 + 0.15 * p}) translate(${-bx} -600)`}>
      <rect x={x + 10} y={448} width={420} height={110} rx={55} fill="#000" opacity={0.25} filter="url(#sk-shadow)" />
      <rect x={x} y={436} width={420} height={110} rx={55} fill={SK.white} stroke={SK.ink} strokeWidth={8} />
      <circle cx={bx + 40} cy={566} r={13} fill={SK.white} stroke={SK.ink} strokeWidth={6} />
      <circle cx={bx + 22} cy={586} r={8} fill={SK.white} stroke={SK.ink} strokeWidth={5} />
      <Txt x={bx} y={505} size={42} anchor="middle" color={color}>
        {text}
      </Txt>
      <Scribble x1={x + 40} x2={x + 380} y={492} p={strike} w={11} />
    </g>
  );
};

export const Rule: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  // navy leaves (2.3 to 2.9), purple walks in (2.95 to 3.6)
  const navyX = interpolate(t2, [2.3, 2.9], [BX, -200], {...CL, easing: Easing.in(Easing.quad)});
  const purpX = interpolate(t2, [2.95, 3.6], [-200, BX], {...CL, easing: Easing.out(Easing.quad)});
  const navyWalk = t2 >= 2.3 && t2 < 2.9 ? t2 * 11 : null;
  const purpWalk = t2 >= 2.95 && t2 < 3.6 ? t2 * 11 : null;
  const cloud1 = interpolate(t, [0.5, 0.85], [0, 1], {...CL, easing: POP}) * interpolate(t, [2.25, 2.45], [1, 0], CL);
  const cloud2 = interpolate(t, [4.6, 4.95], [0, 1], {...CL, easing: POP}) * interpolate(t, [6.6, 6.8], [1, 0], CL);
  const coins = Math.round(interpolate(t2, [3.5, 4.3], [6, 2], CL));
  const sign = interpolate(t, [6.85, 7.3], [0, 1], {...CL, easing: POP});
  const ring = interpolate(t, [8.0, 8.6], [0, 1], {...CL, easing: INOUT});
  const youMood = t2 < 2.3 ? 'smile' : t2 < 4.6 ? 'worried' : t2 < 6.8 ? 'shock' : 'flat';
  return (
    <>
      <Shell
        label={{n: 'THE RULE', title: 'Unwritten means unsaid'}}
        shots={[
          {t: 0, x: 540, y: 820, z: 1.0},
          {t: 2.2, x: 500, y: 820, z: 1.03},
          {t: 6.6, x: 540, y: 820, z: 1.03},
          {t: 9.6, x: 540, y: 800, z: 1.0},
        ]}
        caps={[
          {text: "Here's the rule nobody tells you.", start: 0.4, end: 2.2, key: 'rule', se: 1.65},
          {text: 'Bosses change, budgets change,', start: 2.27, end: 4.47, key: 'Bosses budgets', se: 4.41},
          {text: 'and memories change fastest.', start: 4.53, end: 6.72, key: 'memories fastest.', se: 6.25},
          {text: "If it isn't written down, it was never said.", start: 6.79, end: 9.6, key: 'written never said.', se: 8.83},
        ]}
      >
        {t2 < 2.9 ? <Person x={navyX} shirt={SK.navy} facing={navyWalk !== null ? -1 : 1} walk={navyWalk} mood="smile" seed={2} /> : null}
        {t2 >= 2.95 ? <Person x={purpX} shirt={SK.purple} facing={1} walk={purpWalk} mood={t2 < 4.6 ? 'flat' : 'smug'} look={0.3} seed={4} /> : null}
        <Desk x={260} w={420} top={960} />
        <Coins x={600} y={946} n={coins} />
        <Txt x={600} y={1040} size={30} anchor="middle" color="#cfc8b8" weight={800}>
          BUDGET
        </Txt>
        <Person x={880} shirt={SK.red} facing={-1} mood={youMood} look={0.4} brow={t2 > 2.3 && t2 < 6.8 ? 0.6 : 0} seed={1} />
        <Cloud p={cloud1} bx={BX} text="Senior by March" />
        <Cloud p={cloud2} bx={BX} text="What promotion?" color={SK.purple} />
        {sign > 0 ? (
          <g transform={`translate(540 ${500 - (1 - sign) * 120})`} opacity={sign}>
            <rect x={-366} y={-56} width={744} height={124} rx={12} fill="#000" opacity={0.3} filter="url(#sk-shadow)" />
            <rect x={-372} y={-62} width={744} height={124} rx={12} fill={SK.white} stroke={SK.ink} strokeWidth={9} />
            <Txt x={0} y={18} size={50} anchor="middle">
              NOT WRITTEN = NOT SAID
            </Txt>
            <path d="M-300,40 Q0,52 300,38" fill="none" stroke={SK.red} strokeWidth={7} strokeLinecap="round" opacity={interpolate(t, [7.4, 7.7], [0, 1], CL)} />
            <rect x={-388} y={-78} width={776} height={156} rx={20} fill="none" stroke={SK.amber} strokeWidth={9} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - ring} opacity={ring > 0 ? 1 : 0} />
          </g>
        ) : null}
      </Shell>
      <Sfx at={0.5} name="pop" volume={0.16} />
      <Sfx at={2.3} name="whoosh" volume={0.16} />
      <Sfx at={3.5} name="click" volume={0.14} />
      <Sfx at={3.9} name="click" volume={0.14} />
      <Sfx at={4.6} name="pop" volume={0.18} />
      <Sfx at={6.85} name="hit" volume={0.22} />
      <Sfx at={8.0} name="snip" volume={0.16} />
    </>
  );
};
