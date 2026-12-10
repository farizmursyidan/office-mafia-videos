import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {Coins, Desk, FLOOR, Hand, Loop, Person, SK, Scribble, Txt, handAt, useT2} from './stick';

/* 2. The rule. The boss sits behind a desk with a stack of coins (the budget).
   You hold up an "IT MATTERS!" sign: the boss shakes his head, the sign gets scribbled out.
   A green colleague walks in first with a "SAVES $40K" sign: the coins slide over to him, "1st" pops above. */
const POP = Easing.bezier(0.3, 1.4, 0.5, 1);
const K = 0.62;

const Sign: React.FC<{cx: number; top: number; w: number; text: string; size?: number; color?: string}> = ({cx, top, w, text, size = 46, color = SK.ink}) => (
  <g>
    <rect x={cx - w / 2 + 12} y={top + 14} width={w} height={118} rx={10} fill="#000" opacity={0.3} filter="url(#sk-shadow)" />
    <rect x={cx - w / 2} y={top} width={w} height={118} rx={10} fill={SK.white} stroke={SK.ink} strokeWidth={9} />
    <Txt x={cx} y={top + 59 + size * 0.36} size={size} anchor="middle" color={color}>
      {text}
    </Txt>
  </g>
);

export const Rule: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  // you raise your sign at 1.9
  const raise = interpolate(t2, [1.8, 2.3], [0, 1], {...CL, easing: OUT});
  const youF = {x: interpolate(raise, [0, 1], [74, 46]), y: interpolate(raise, [0, 1], [270, -236])};
  const youB = {x: interpolate(raise, [0, 1], [-74, -46]), y: interpolate(raise, [0, 1], [266, -236])};
  const yh = handAt(195, FLOOR - 10, K, 1, youF);
  const yhB = handAt(195, FLOOR - 10, K, 1, youB);
  const no = interpolate(t, [3.1, 3.6], [0, 1], {...CL, easing: INOUT});
  // green walks in from the right at 4.0
  const gx = interpolate(t2, [3.9, 4.9], [1230, 885], {...CL, easing: Easing.out(Easing.quad)});
  const gWalk = t2 > 3.9 && t2 < 4.9 ? t2 * 9 : null;
  const gUp = interpolate(t2, [4.9, 5.2], [0, 1], {...CL, easing: OUT});
  const gF = {x: interpolate(gUp, [0, 1], [74, 46]), y: interpolate(gUp, [0, 1], [270, -236])};
  const gB = {x: interpolate(gUp, [0, 1], [-74, -46]), y: interpolate(gUp, [0, 1], [266, -236])};
  const gh = handAt(gx, FLOOR - 10, K, -1, gF);
  const ghB = handAt(gx, FLOOR - 10, K, -1, gB);
  const first = interpolate(t, [4.95, 5.3], [0, 1], {...CL, easing: POP});
  // coins slide from the desk to green
  const slide = interpolate(t2, [5.5, 6.2], [0, 1], {...CL, easing: INOUT});
  const cx = interpolate(slide, [0, 1], [620, 770]);
  const cy = interpolate(slide, [0, 1], [912, 1166]) - Math.sin(slide * Math.PI) * 120;
  const ring = interpolate(t, [6.0, 6.5], [0, 1], {...CL, easing: INOUT});
  const bossFacing: 1 | -1 = t2 < 4.6 ? -1 : 1;
  const shake = t2 > 3.0 && t2 < 3.9 ? Math.sin(t2 * 22) : 0;
  return (
    <>
      <Shell
        label={{n: 'THE RULE', title: 'Ask first, with a number'}}
        shots={[
          {t: 0, x: 540, y: 820, z: 1.0},
          {t: 3.6, x: 420, y: 820, z: 1.04},
          {t: 5.0, x: 700, y: 820, z: 1.04},
          {t: 7.5, x: 640, y: 820, z: 1.0},
        ]}
        caps={[
          {text: "Here's the rule nobody tells you.", start: 0.42, end: 2.0, key: 'rule', se: 1.57},
          {text: "Budgets don't go to what matters most.", start: 2.06, end: 4.08, key: 'matters', se: 3.83},
          {text: 'They go to whoever asked first, with a number.', start: 4.14, end: 7.2, key: 'first, number.', se: 6.44},
        ]}
      >
        {/* boss behind the desk */}
        <Person x={540} shirt={SK.navy} facing={bossFacing} look={shake * 0.9} mood={t2 < 2.0 ? 'flat' : t2 < 4.6 ? 'flat' : 'smile'} seed={2} />
        <Desk x={360} w={360} top={930} />
        {slide < 1 ? <Coins x={cx} y={cy} n={6} /> : null}
        {slide >= 1 ? <Coins x={770} y={1166} n={6} /> : null}

        {/* you */}
        <Person x={195} shirt={SK.red} facing={1} front={youF} back={youB} mood={t2 < 3.2 ? 'smile' : t2 < 5.4 ? 'worried' : 'sad'} seed={1} />
        {raise > 0.05 ? (
          <g opacity={raise}>
            <Sign cx={(yh.x + yhB.x) / 2} top={yh.y - 118} w={280} text="IT MATTERS!" size={40} />
            <Scribble x1={(yh.x + yhB.x) / 2 - 125} x2={(yh.x + yhB.x) / 2 + 125} y={yh.y - 59} p={no} w={12} />
            <Hand p={yh} />
            <Hand p={yhB} />
          </g>
        ) : null}

        {/* green colleague */}
        <Person x={gx} shirt={SK.green} facing={-1} walk={gWalk} front={gF} back={gB} mood="smile" seed={3} />
        {gUp > 0.05 ? (
          <g opacity={gUp}>
            <Sign cx={(gh.x + ghB.x) / 2} top={gh.y - 118} w={300} text="SAVES $40K" size={44} />
            <Loop cx={(gh.x + ghB.x) / 2 + 40} cy={gh.y - 59} rx={86} ry={42} p={ring} color={SK.amber} w={8} />
            <Hand p={gh} />
            <Hand p={ghB} />
          </g>
        ) : null}
        {first > 0 ? (
          <g transform={`translate(${gx - 120} 680) scale(${first}) rotate(8)`}>
            <circle r={50} fill={SK.amber} stroke={SK.ink} strokeWidth={8} />
            <Txt x={0} y={16} size={46} anchor="middle">
              1st
            </Txt>
          </g>
        ) : null}
      </Shell>
      <Sfx at={1.9} name="pop" volume={0.18} />
      <Sfx at={3.1} name="snip" volume={0.2} />
      <Sfx at={4.0} name="whoosh" volume={0.14} />
      <Sfx at={4.95} name="ping" volume={0.18} />
      <Sfx at={5.5} name="ring" volume={0.16} />
    </>
  );
};
