import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {Bubble, Check, Desk, Person, SK, Scribble, Txt, useT2} from './stick';

/* 3. Move one. The boss says "Need to cancel today." You start to answer "No worries!", which gets scribbled out.
   "Reschedule on the spot": a desk calendar pops up between you. Your new bubble asks for fifteen minutes
   on Thursday; the THU page fills with an amber "1:1, 15 min" block, a green check lands and the boss nods. */
const POP = Easing.bezier(0.3, 1.4, 0.5, 1);

const DeskCal: React.FC<{p: number; fill: number; check: number}> = ({p, fill, check}) => {
  if (p <= 0) return null;
  return (
    <g opacity={p} transform={`translate(540 976) scale(${0.7 + 0.3 * p}) translate(-540 -976)`}>
      <rect x={432} y={786} width={230} height={196} rx={12} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
      <rect x={420} y={770} width={230} height={196} rx={12} fill={SK.white} stroke={SK.ink} strokeWidth={8} />
      <path d="M424,774 H646 V826 H424 Z" fill={SK.red} />
      <path d="M420,826 H650" stroke={SK.ink} strokeWidth={7} />
      <Txt x={535} y={814} size={36} anchor="middle" color={SK.white}>
        THU
      </Txt>
      <Txt x={442} y={866} size={26} weight={700} color="#6b665c">
        10:00
      </Txt>
      <path d="M520,858 H630" stroke="#cfc8b8" strokeWidth={4} />
      {fill > 0 ? (
        <g opacity={fill}>
          <rect x={440} y={882} width={190 * fill} height={62} rx={8} fill={SK.amber} stroke={SK.ink} strokeWidth={5} />
          {fill > 0.9 ? (
            <Txt x={535} y={923} size={30} anchor="middle">
              1:1, 15 min
            </Txt>
          ) : null}
        </g>
      ) : null}
      <Check x={604} y={790} p={check} color={SK.green} s={0.9} />
    </g>
  );
};

export const Move1: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const boss = interpolate(t, [0.25, 0.55], [0, 1], {...CL, easing: POP}) * interpolate(t, [1.35, 1.5], [1, 0], CL);
  const nw = interpolate(t, [1.45, 1.75], [0, 1], {...CL, easing: POP}) * interpolate(t, [3.1, 3.25], [1, 0], CL);
  const strike = interpolate(t, [2.2, 2.7], [0, 1], {...CL, easing: INOUT});
  const cal = interpolate(t, [3.3, 3.7], [0, 1], {...CL, easing: POP});
  const ask = interpolate(t, [4.7, 5.0], [0, 1], {...CL, easing: POP});
  const hl = interpolate(t, [5.6, 6.0], [0, 1], {...CL, easing: INOUT});
  const fill = interpolate(t, [6.0, 6.5], [0, 1], {...CL, easing: OUT});
  const check = interpolate(t, [6.6, 7.0], [0, 1], {...CL, easing: INOUT});
  const nod = t2 > 6.6 && t2 < 7.2 ? Math.sin(t2 * 20) * 0.4 : 0;
  const youMood = t2 < 1.45 ? 'flat' : t2 < 2.2 ? 'smile' : t2 < 3.3 ? 'worried' : 'smile';
  return (
    <>
      <Shell
        label={{n: 'MOVE 1', title: 'Never say no worries'}}
        shots={[
          {t: 0, x: 700, y: 760, z: 1.04},
          {t: 1.4, x: 480, y: 780, z: 1.02},
          {t: 3.3, x: 540, y: 820, z: 1.0},
          {t: 7.5, x: 540, y: 840, z: 1.04},
        ]}
        caps={[
          {text: 'Move one: never say "no worries."', start: 0.45, end: 3.2, key: 'never "no worries."', se: 2.81},
          {text: 'Reschedule on the spot.', start: 3.27, end: 4.65, key: 'spot.', se: 4.33},
          {text: '"Can we do fifteen minutes Thursday instead?"', start: 4.7, end: 7.5, key: 'Thursday', se: 6.69},
        ]}
      >
        <Person x={190} shirt={SK.red} facing={1} mood={youMood} look={0.4} brow={t2 > 2.2 && t2 < 3.3 ? 0.6 : 0} seed={1} />
        <Person x={890} shirt={SK.navy} facing={-1} mood={t2 < 6.6 ? 'flat' : 'smile'} look={nod} seed={2} />
        <Desk x={380} w={320} top={968} />
        <DeskCal p={cal} fill={fill} check={check} />
        <Bubble x={400} y={436} w={600} h={118} tx={860} ty={584} p={boss}>
          <Txt x={700} y={512} size={42} anchor="middle">
            Need to cancel today.
          </Txt>
        </Bubble>
        <Bubble x={60} y={436} w={440} h={118} tx={230} ty={584} p={nw}>
          <Txt x={280} y={514} size={50} anchor="middle">
            No worries!
          </Txt>
          <Scribble x1={90} x2={470} y={498} p={strike} w={12} />
        </Bubble>
        <Bubble x={60} y={430} w={720} h={140} tx={230} ty={584} p={ask}>
          {hl > 0 ? <rect x={250} y={494} width={176 * hl} height={48} rx={8} fill={SK.amber} opacity={0.85} /> : null}
          <Txt x={420} y={488} size={40} anchor="middle">
            Can we do 15 minutes
          </Txt>
          <Txt x={420} y={530} size={40} anchor="middle">
            Thursday instead?
          </Txt>
        </Bubble>
      </Shell>
      <Sfx at={0.25} name="pop" volume={0.18} />
      <Sfx at={1.45} name="pop" volume={0.18} />
      <Sfx at={2.2} name="snip" volume={0.2} />
      <Sfx at={3.3} name="pop" volume={0.18} />
      <Sfx at={4.7} name="pop" volume={0.2} />
      <Sfx at={6.6} name="ping" volume={0.2} />
    </>
  );
};
