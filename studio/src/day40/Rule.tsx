import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {Desk, FLOOR, Hand, Loop, Person, SK, Scribble, Txt, handAt, useT2} from './stick';

/* 2. The rule. The boss sits behind a desk. You hold up a "MY TOPIC" sign.
   A green colleague walks in with the "AGENDA" sign: the boss turns to them and smiles, the sign gets an amber loop.
   "And what gets left out": your sign is scribbled out in red and you go sad. */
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
  const raise = interpolate(t2, [0.9, 1.4], [0, 1], {...CL, easing: OUT});
  const youF = {x: interpolate(raise, [0, 1], [74, 46]), y: interpolate(raise, [0, 1], [270, -236])};
  const youB = {x: interpolate(raise, [0, 1], [-74, -46]), y: interpolate(raise, [0, 1], [266, -236])};
  const yh = handAt(195, FLOOR - 10, K, 1, youF);
  const yhB = handAt(195, FLOOR - 10, K, 1, youB);
  const gx = interpolate(t2, [2.1, 3.1], [1230, 885], {...CL, easing: Easing.out(Easing.quad)});
  const gWalk = t2 > 2.1 && t2 < 3.1 ? t2 * 9 : null;
  const gUp = interpolate(t2, [3.1, 3.4], [0, 1], {...CL, easing: OUT});
  const gF = {x: interpolate(gUp, [0, 1], [74, 46]), y: interpolate(gUp, [0, 1], [270, -236])};
  const gB = {x: interpolate(gUp, [0, 1], [-74, -46]), y: interpolate(gUp, [0, 1], [266, -236])};
  const gh = handAt(gx, FLOOR - 10, K, -1, gF);
  const ghB = handAt(gx, FLOOR - 10, K, -1, gB);
  const ring = interpolate(t, [3.9, 4.5], [0, 1], {...CL, easing: INOUT});
  const out = interpolate(t, [5.45, 5.95], [0, 1], {...CL, easing: INOUT});
  const pen = interpolate(t, [3.5, 3.85], [0, 1], {...CL, easing: POP});
  const bossFacing: 1 | -1 = t2 < 3.3 ? -1 : 1;
  return (
    <>
      <Shell
        label={{n: 'THE RULE', title: 'Whoever writes, decides'}}
        shots={[
          {t: 0, x: 540, y: 820, z: 1.02},
          {t: 2.0, x: 540, y: 820, z: 1.0},
          {t: 7.2, x: 540, y: 820, z: 1.02},
        ]}
        caps={[
          {text: "Here's the rule nobody tells you.", start: 0.37, end: 2.08, key: 'rule', se: 1.71},
          {text: 'Whoever writes the agenda decides what gets discussed,', start: 2.14, end: 5.28, key: 'writes discussed,', se: 5.21},
          {text: 'and what gets left out.', start: 5.34, end: 6.8, key: 'left out.', se: 6.46},
        ]}
      >
        <Person x={540} shirt={SK.navy} facing={bossFacing} mood={t2 < 3.3 ? 'flat' : 'smile'} seed={2} />
        <Desk x={360} w={360} top={930} />

        <Person x={195} shirt={SK.red} facing={1} front={youF} back={youB} mood={t2 < 3.3 ? 'smile' : t2 < 5.5 ? 'worried' : 'sad'} seed={1} />
        {raise > 0.55 ? (
          <g opacity={interpolate(raise, [0.55, 1], [0, 1], CL)}>
            <Sign cx={(yh.x + yhB.x) / 2} top={yh.y - 118} w={280} text="MY TOPIC" size={42} />
            <Scribble x1={(yh.x + yhB.x) / 2 - 120} x2={(yh.x + yhB.x) / 2 + 120} y={yh.y - 59} p={out} w={12} />
            <Hand p={yh} />
            <Hand p={yhB} />
          </g>
        ) : null}

        <Person x={gx} shirt={SK.green} facing={-1} walk={gWalk} front={gF} back={gB} mood="smug" seed={3} />
        {gUp > 0.05 ? (
          <g opacity={gUp}>
            <Sign cx={(gh.x + ghB.x) / 2} top={gh.y - 118} w={280} text="AGENDA" size={46} />
            <Loop cx={(gh.x + ghB.x) / 2} cy={gh.y - 59} rx={145} ry={72} p={ring} color={SK.amber} w={8} />
            <Hand p={gh} />
            <Hand p={ghB} />
          </g>
        ) : null}
        {pen > 0 ? (
          <g transform={`translate(${gx - 150} 690) scale(${pen}) rotate(-20)`}>
            <rect x={-12} y={-60} width={24} height={100} rx={6} fill={SK.amber} stroke={SK.ink} strokeWidth={6} />
            <path d="M-12,40 L0,66 L12,40 Z" fill={SK.ink} />
          </g>
        ) : null}
      </Shell>
      <Sfx at={0.9} name="pop" volume={0.18} />
      <Sfx at={2.1} name="whoosh" volume={0.14} />
      <Sfx at={3.1} name="pop" volume={0.18} />
      <Sfx at={3.9} name="ping" volume={0.16} />
      <Sfx at={5.45} name="snip" volume={0.2} />
    </>
  );
};
