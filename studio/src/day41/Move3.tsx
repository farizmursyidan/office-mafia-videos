import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {Check, FLOOR, Person, SK, Txt, useT2} from './stick';

/* 5. Move three. A big chat with the boss: "Sorry, can't make our 1:1 today." Your reply asks for a yes or no
   on pricing by Friday ("yes or no" highlighted amber); the boss answers "Yes. Go ahead." with a green check.
   "Now a cancelled meeting can't block you": a "1:1 CANCELLED" barrier drops onto the floor and tips over. */
const POP = Easing.bezier(0.3, 1.4, 0.5, 1);

const Msg: React.FC<{p: number; x: number; y: number; w: number; lines: string[]; mine?: boolean; under?: React.ReactNode}> = ({p, x, y, w, lines, mine, under}) => {
  if (p <= 0) return null;
  const h = 26 + lines.length * 42;
  return (
    <g opacity={p} transform={`translate(0 ${(1 - p) * 20})`}>
      <rect x={x} y={y} width={w} height={h} rx={22} fill={mine ? '#f2c9bd' : '#e3dfd3'} stroke={SK.ink} strokeWidth={5} />
      {under}
      {lines.map((l, i) => (
        <Txt key={i} x={x + 20} y={y + 50 + i * 42} size={31} weight={800}>
          {l}
        </Txt>
      ))}
    </g>
  );
};

const Barrier: React.FC<{t: number}> = ({t}) => {
  const drop = interpolate(t, [7.1, 7.45], [0, 1], {...CL, easing: Easing.in(Easing.quad)});
  const tip = interpolate(t, [7.95, 8.5], [0, 1], {...CL, easing: Easing.in(Easing.cubic)});
  if (drop <= 0) return null;
  const y = (1 - drop) * -700;
  return (
    <g transform={`translate(540 ${y + FLOOR}) scale(${1 + 0.15 * tip} ${1 - 0.82 * tip}) translate(-540 ${-FLOOR})`} opacity={1 - 0.35 * tip}>
      <path d={`M420,${FLOOR} V1050 M660,${FLOOR} V1050`} stroke={SK.ink} strokeWidth={13} strokeLinecap="round" />
      <rect x={380} y={1010} width={320} height={96} rx={10} fill={SK.white} stroke={SK.ink} strokeWidth={8} />
      <clipPath id="bar41">
        <rect x={384} y={1014} width={312} height={88} rx={8} />
      </clipPath>
      <g clipPath="url(#bar41)">
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <path key={i} d={`M${370 + i * 60},1110 l50,-100 h28 l-50,100 Z`} fill={SK.red} opacity={0.85} />
        ))}
      </g>
      <rect x={430} y={1032} width={220} height={52} rx={8} fill={SK.white} stroke={SK.ink} strokeWidth={5} />
      <Txt x={540} y={1068} size={28} anchor="middle">
        1:1 CANCELLED
      </Txt>
    </g>
  );
};

export const Move3: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const phone = interpolate(t, [0.35, 0.75], [0, 1], {...CL, easing: POP});
  const m1 = interpolate(t, [0.9, 1.2], [0, 1], {...CL, easing: OUT});
  const m2 = interpolate(t, [3.3, 3.6], [0, 1], {...CL, easing: OUT});
  const hl = interpolate(t, [4.55, 4.95], [0, 1], {...CL, easing: INOUT});
  const m3 = interpolate(t, [6.1, 6.4], [0, 1], {...CL, easing: OUT});
  const check = interpolate(t, [6.45, 6.8], [0, 1], {...CL, easing: INOUT});
  const typing = t2 > 3.0 && t2 < 3.4;
  return (
    <>
      <Shell
        label={{n: 'MOVE 3', title: 'Get the answer in writing'}}
        shots={[
          {t: 0, x: 540, y: 800, z: 1.0},
          {t: 3.2, x: 540, y: 720, z: 1.04},
          {t: 6.9, x: 540, y: 820, z: 1.0},
          {t: 9.6, x: 540, y: 880, z: 1.04},
        ]}
        caps={[
          {text: 'Move three: ask for the decision in writing.', start: 0.41, end: 3.25, key: 'writing.', se: 2.84},
          {text: '"If we can\'t meet, can you reply yes or no on pricing by Friday?"', start: 3.3, end: 6.95, key: 'yes no Friday?"', se: 6.31},
          {text: "Now a cancelled meeting can't block you.", start: 7.05, end: 9.6, key: "can't block", se: 8.72},
        ]}
      >
        <Person x={160} shirt={SK.red} facing={1} mood={t2 < 7.9 ? 'smile' : 'smug'} look={0.5} seed={1} />
        <Person x={920} shirt={SK.navy} facing={-1} mood={t2 < 6.1 ? 'flat' : 'smile'} look={0.4} seed={2} />
        {phone > 0 ? (
          <g opacity={phone} transform={`translate(540 950) scale(${0.75 + 0.25 * phone}) translate(-540 -950)`}>
            <rect x={380} y={460} width={370} height={510} rx={42} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
            <rect x={350} y={436} width={380} height={514} rx={42} fill={SK.white} stroke={SK.ink} strokeWidth={10} />
            <path d="M356,442 H724 V500 H356 Z" fill={SK.navy} />
            <rect x={350} y={436} width={380} height={514} rx={42} fill="none" stroke={SK.ink} strokeWidth={10} />
            <Txt x={540} y={482} size={30} anchor="middle" color={SK.white}>
              Boss
            </Txt>
            <Msg p={m1} x={372} y={516} w={300} lines={["Sorry, can't make", 'our 1:1 today.']} />
            <Msg p={m2} x={408} y={640} w={302} lines={["If we can't meet:", 'yes or no on', 'pricing by Friday?']} mine under={hl > 0 ? <rect x={424} y={703} width={138 * hl} height={40} rx={6} fill={SK.amber} opacity={0.9} /> : null} />
            <Msg p={m3} x={372} y={824} w={250} lines={['Yes. Go ahead.']} />
            <Check x={640} y={862} p={check} color={SK.green} s={0.9} />
            {typing ? (
              <Txt x={420} y={920} size={30} color="#6b665c">
                ...
              </Txt>
            ) : null}
          </g>
        ) : null}
        <Barrier t={t} />
      </Shell>
      <Sfx at={0.35} name="pop" volume={0.18} />
      <Sfx at={0.9} name="click" volume={0.14} />
      <Sfx at={3.3} name="click" volume={0.16} />
      <Sfx at={6.1} name="ping" volume={0.2} />
      <Sfx at={7.35} name="hit" volume={0.2} />
      <Sfx at={8.3} name="hit" volume={0.16} />
    </>
  );
};
