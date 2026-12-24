import React from 'react';
import {interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, mix, useT} from './kit';
import {Shell} from './shell';
import {POP} from './Hook';
import {Bubble, FLOOR, Person, SK, Txt, useT2} from './stick';

/* 2. The rule. The boss (navy, middle) holds an extra block of work marked +WORK. Your teammate (green, right) folds
   their arms and says "No way."; you (red, left) smile and say "Sure!". The block slides over to your side and lands
   on your pile, and your smile drops. */

/** A box of work with a label. */
export const Box: React.FC<{x: number; y: number; w?: number; h?: number; text: string; fill?: string}> = ({x, y, w = 150, h = 92, text, fill = SK.amber}) => (
  <g>
    <rect x={x + 8} y={y + 10} width={w} height={h} rx={10} fill="#000" opacity={0.3} filter="url(#sk-shadow)" />
    <rect x={x} y={y} width={w} height={h} rx={10} fill={fill} stroke={SK.ink} strokeWidth={7} />
    <Txt x={x + w / 2} y={y + h / 2 + 12} size={32} anchor="middle">
      {text}
    </Txt>
  </g>
);

const YX = 170;
const GX = 910;
const BX = 540;

export const Rule: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const no = interpolate(t, [0.75, 1.05], [0, 1], {...CL, easing: POP});
  const yes = interpolate(t, [1.55, 1.85], [0, 1], {...CL, easing: POP});
  const move = interpolate(t2, [2.2, 3.0], [0, 1], {...CL, easing: INOUT});
  const land = t2 >= 3.0;
  const bx = mix(BX - 75, 270, move);
  const by = mix(880, 1078 - 92, move) - Math.sin(move * Math.PI) * 90;
  return (
    <>
      <Shell
        label={{n: 'THE RULE', title: 'The quiet one gets it'}}
        shots={[
          {t: 0, x: 540, y: 800, z: 1.0},
          {t: 1.5, x: 560, y: 810, z: 1.04},
          {t: 3.0, x: 420, y: 810, z: 1.05},
          {t: 4.3, x: 460, y: 805, z: 1.04},
        ]}
        caps={[{text: "Targets usually land on whoever's least likely to argue.", start: 0.5, end: 4.3, key: 'least argue.', se: 3.45}]}
      >
        <Box x={270} y={1078} text="WORK" fill={SK.shade} />
        <Person x={YX} shirt={SK.red} facing={1} mood={land ? 'worried' : 'smile'} brow={land ? 0.6 : 0} look={move > 0 ? 0.5 : 0} seed={1} />
        <Person x={GX} shirt={SK.green} facing={-1} front={{x: 40, y: 120}} back={{x: 60, y: 130}} mood="flat" brow={-0.5} seed={3} />
        <Person x={BX} shirt={SK.navy} facing={move > 0.05 ? -1 : 1} front={move < 0.05 ? {x: 80, y: 140} : undefined} mood="smile" seed={2} />
        <Box x={bx} y={by} text="+WORK" />
        <Bubble x={640} y={450} w={360} h={108} tx={880} ty={580} p={no}>
          <Txt x={820} y={518} size={42} anchor="middle">
            No way.
          </Txt>
        </Bubble>
        <Bubble x={60} y={450} w={300} h={108} tx={190} ty={580} p={yes}>
          <Txt x={210} y={518} size={42} anchor="middle">
            Sure!
          </Txt>
        </Bubble>
      </Shell>
      <Sfx at={0.75} name="pop" volume={0.16} />
      <Sfx at={1.55} name="pop" volume={0.16} />
      <Sfx at={2.2} name="whoosh" volume={0.12} />
      <Sfx at={3.0} name="hit" volume={0.22} />
    </>
  );
};
