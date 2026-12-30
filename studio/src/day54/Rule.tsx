import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {POP} from './Hook';
import {Coins, Desk, FLOOR, Hand, Loop, Person, SK, Scribble, Txt, handAt, useT2} from './stick';

/* 2. The rule. The boss sits behind a desk with the training money (a coin stack).
   You hold up "I'D LOVE TO GO!"; your green teammate walks in with "MY PLAN" (circled in amber)
   and the coins slide over to them. On "isn't one" your sign gets scribbled out. */
const K = 0.62;

const Sign: React.FC<{cx: number; top: number; w: number; text: string; size?: number; color?: string}> = ({cx, top, w, text, size = 44, color = SK.ink}) => (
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
  const raise = interpolate(t2, [0.8, 1.3], [0, 1], {...CL, easing: OUT});
  const youF = {x: interpolate(raise, [0, 1], [74, 46]), y: interpolate(raise, [0, 1], [270, -236])};
  const youB = {x: interpolate(raise, [0, 1], [-74, -46]), y: interpolate(raise, [0, 1], [266, -236])};
  const yh = handAt(240, FLOOR - 10, K, 1, youF);
  const yhB = handAt(240, FLOOR - 10, K, 1, youB);
  const no = interpolate(t, [5.15, 5.7], [0, 1], {...CL, easing: INOUT});
  // green walks in at 2.4, sign up at 3.4
  const gx = interpolate(t2, [2.4, 3.3], [1240, 840], {...CL, easing: Easing.out(Easing.quad)});
  const gWalk = t2 > 2.4 && t2 < 3.3 ? t2 * 9 : null;
  const gUp = interpolate(t2, [3.3, 3.6], [0, 1], {...CL, easing: OUT});
  const gF = {x: interpolate(gUp, [0, 1], [74, 46]), y: interpolate(gUp, [0, 1], [270, -236])};
  const gB = {x: interpolate(gUp, [0, 1], [-74, -46]), y: interpolate(gUp, [0, 1], [266, -236])};
  const gh = handAt(gx, FLOOR - 10, K, -1, gF);
  const ghB = handAt(gx, FLOOR - 10, K, -1, gB);
  const ring = interpolate(t, [3.85, 4.35], [0, 1], {...CL, easing: INOUT});
  const slide = interpolate(t2, [4.3, 5.0], [0, 1], {...CL, easing: INOUT});
  const cx = interpolate(slide, [0, 1], [620, 730]);
  const cy = interpolate(slide, [0, 1], [912, 1166]) - Math.sin(slide * Math.PI) * 120;
  const tag = interpolate(t, [0.3, 0.6], [0, 1], {...CL, easing: POP});
  const bossFacing: 1 | -1 = t2 < 3.9 ? -1 : 1;
  const shake = t2 > 5.1 && t2 < 5.9 ? Math.sin(t2 * 22) : 0;
  return (
    <>
      <Shell
        label={{n: 'THE RULE', title: 'Plans get the money'}}
        shots={[
          {t: 0, x: 540, y: 820, z: 1.0},
          {t: 2.6, x: 600, y: 820, z: 1.03},
          {t: 4.6, x: 640, y: 820, z: 1.04},
          {t: 5.4, x: 440, y: 820, z: 1.04},
          {t: 7.4, x: 480, y: 820, z: 1.02},
        ]}
        caps={[
          {text: 'Training money goes out early in the year,', start: 0.42, end: 2.5, key: 'Training money', se: 2.24},
          {text: 'to requests that sound like a plan.', start: 2.56, end: 4.75, key: 'plan.', se: 4.28},
          {text: '"I\'d love to go" isn\'t one.', start: 4.85, end: 7.43, key: "isn't one.", se: 6.56},
        ]}
      >
        <Person x={540} shirt={SK.navy} facing={bossFacing} look={shake * 0.9} mood={t2 < 3.9 ? 'flat' : 'smile'} seed={2} />
        <Desk x={360} w={360} top={930} />
        {slide < 1 ? <Coins x={cx} y={cy} n={6} /> : <Coins x={730} y={1166} n={6} />}
        <g opacity={tag * (1 - slide)}>
          <rect x={470} y={980} width={180} height={50} rx={8} fill={SK.amber} stroke={SK.ink} strokeWidth={6} />
          <Txt x={560} y={1017} size={28} anchor="middle">
            TRAINING
          </Txt>
        </g>

        <Person x={240} shirt={SK.red} facing={1} front={youF} back={youB} mood={t2 < 3.9 ? 'smile' : t2 < 5.2 ? 'worried' : 'sad'} seed={1} />
        {raise > 0.05 ? (
          <g opacity={raise}>
            <Sign cx={(yh.x + yhB.x) / 2} top={yh.y - 118} w={320} text="I'D LOVE TO GO!" size={35} />
            <Scribble x1={(yh.x + yhB.x) / 2 - 140} x2={(yh.x + yhB.x) / 2 + 140} y={yh.y - 59} p={no} w={12} />
            <Hand p={yh} />
            <Hand p={yhB} />
          </g>
        ) : null}

        <Person x={gx} shirt={SK.green} facing={-1} walk={gWalk} front={gF} back={gB} mood="smile" seed={3} />
        {gUp > 0.05 ? (
          <g opacity={gUp}>
            <Sign cx={(gh.x + ghB.x) / 2} top={gh.y - 118} w={260} text="MY PLAN" size={46} />
            <Loop cx={(gh.x + ghB.x) / 2} cy={gh.y - 59} rx={145} ry={72} p={ring} color={SK.amber} w={8} />
            <Hand p={gh} />
            <Hand p={ghB} />
          </g>
        ) : null}
      </Shell>
      <Sfx at={0.85} name="pop" volume={0.18} />
      <Sfx at={2.45} name="whoosh" volume={0.14} />
      <Sfx at={3.85} name="ping" volume={0.18} />
      <Sfx at={4.3} name="ring" volume={0.16} />
      <Sfx at={5.15} name="snip" volume={0.2} />
    </>
  );
};
