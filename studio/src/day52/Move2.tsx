import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {Check, Desk, Hand, Loop, Person, SK, Scribble, Txt, handAt, useT2} from './stick';

/* 4. Move two. The boss sits behind a desk. Bad version: a grey "I WORK REALLY HARD" card gets scribbled out.
   Good version: two win cards land, "Took over billing" and "Trained 2 new hires", each with a green tick,
   then you hold up an amber 8% tag, an amber ring goes round it and the boss raises a brow and smiles. */
const POP = Easing.bezier(0.3, 1.4, 0.5, 1);
const K = 0.62;
const YX = 215;

const Card: React.FC<{x: number; w: number; text: string; p: number; tick: number}> = ({x, w, text, p, tick}) =>
  p <= 0 ? null : (
    <g opacity={p} transform={`translate(${x + w / 2} 505) scale(${0.8 + 0.2 * p}) translate(${-(x + w / 2)} -505)`}>
      <rect x={x + 12} y={460} width={w} height={104} rx={12} fill="#000" opacity={0.3} filter="url(#sk-shadow)" />
      <rect x={x} y={446} width={w} height={104} rx={12} fill={SK.white} stroke={SK.ink} strokeWidth={8} />
      <rect x={x + 4} y={450} width={18} height={96} fill={SK.amber} />
      <Txt x={x + w / 2 + 10} y={512} size={36} anchor="middle">
        {text}
      </Txt>
      <g transform={`translate(${x + w - 18} 446)`}>
        <circle r={28} fill={SK.white} stroke={SK.ink} strokeWidth={6} opacity={tick > 0 ? 1 : 0} />
        <Check x={-17} y={2} p={tick} s={0.8} />
      </g>
    </g>
  );

export const Move2: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const vague = interpolate(t, [0.55, 0.9], [0, 1], {...CL, easing: POP}) * interpolate(t, [3.2, 3.5], [1, 0], CL);
  const no = interpolate(t, [1.9, 2.4], [0, 1], {...CL, easing: INOUT});
  const w1 = interpolate(t, [4.35, 4.7], [0, 1], {...CL, easing: POP});
  const w2 = interpolate(t, [5.55, 5.9], [0, 1], {...CL, easing: POP});
  const k1 = interpolate(t, [4.8, 5.1], [0, 1], CL);
  const k2 = interpolate(t, [6.0, 6.3], [0, 1], CL);
  const up = interpolate(t2, [6.7, 7.0], [0, 1], {...CL, easing: OUT});
  const youF = {x: interpolate(up, [0, 1], [74, 200]), y: interpolate(up, [0, 1], [270, 10])};
  const h = handAt(YX, 1170, K, 1, youF);
  const tag = interpolate(t, [6.85, 7.15], [0, 1], {...CL, easing: POP});
  const ring = interpolate(t, [7.35, 7.9], [0, 1], {...CL, easing: INOUT});
  return (
    <>
      <Shell
        label={{n: 'MOVE 2', title: 'Two wins and one number'}}
        shots={[
          {t: 0, x: 540, y: 820, z: 1.02},
          {t: 3.6, x: 540, y: 800, z: 1.0},
          {t: 6.6, x: 470, y: 810, z: 1.04},
          {t: 8.9, x: 470, y: 810, z: 1.05},
        ]}
        caps={[
          {text: 'Move two: bring two wins and one number.', start: 0.5, end: 3.6, key: 'wins number.', se: 2.96},
          {text: 'This year I took over billing and trained both new hires.', start: 3.66, end: 6.7, key: 'billing hires.', se: 6.45},
          {text: "I'm asking for eight percent.", start: 6.74, end: 8.87, key: 'eight percent.', se: 7.97},
        ]}
      >
        {/* bad version */}
        {vague > 0 ? (
          <g opacity={vague}>
            <rect x={232} y={458} width={600} height={104} rx={12} fill="#000" opacity={0.3} filter="url(#sk-shadow)" />
            <rect x={220} y={446} width={600} height={104} rx={12} fill="#d8d4c8" stroke={SK.ink} strokeWidth={8} />
            <Txt x={520} y={512} size={38} anchor="middle" color="#55524a">
              I WORK REALLY HARD
            </Txt>
            <Scribble x1={250} x2={790} y={498} p={no} w={12} />
          </g>
        ) : null}
        <Card x={70} w={430} text="Took over billing" p={w1} tick={k1} />
        <Card x={530} w={440} text="Trained 2 new hires" p={w2} tick={k2} />

        {/* boss behind the desk */}
        <Person x={840} shirt={SK.navy} facing={-1} mood={t2 < 7.4 ? 'flat' : 'smile'} brow={t2 > 7.2 ? 0.8 : 0} look={0.3} seed={2} />
        <Desk x={650} w={360} top={950} />

        {/* you with the number */}
        <Person x={YX} shirt={SK.red} facing={1} front={youF} mood={t2 < 2.4 ? 'flat' : 'smile'} look={0.3} seed={1} />
        {tag > 0 ? (
          <g transform={`translate(${h.x + 78} ${h.y - 10}) scale(${tag}) rotate(-6)`}>
            <circle r={78} fill="#000" opacity={0.3} transform="translate(10 14)" filter="url(#sk-shadow)" />
            <circle r={78} fill={SK.amber} stroke={SK.ink} strokeWidth={9} />
            <Txt x={0} y={22} size={64} anchor="middle">
              8%
            </Txt>
          </g>
        ) : null}
        {tag > 0 ? <Hand p={h} /> : null}
        <Loop cx={h.x + 78} cy={h.y - 10} rx={112} ry={106} p={ring} color={SK.amber} w={9} />
      </Shell>
      <Sfx at={0.55} name="pop" volume={0.16} />
      <Sfx at={1.9} name="snip" volume={0.2} />
      <Sfx at={4.35} name="pop" volume={0.2} />
      <Sfx at={5.55} name="pop" volume={0.2} />
      <Sfx at={6.85} name="ping" volume={0.2} />
    </>
  );
};
