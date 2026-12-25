import React from 'react';
import {interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, useT} from './kit';
import {Shell} from './shell';
import {POP} from './Hook';
import {Bubble, Loop, Person, SK, Txt, useT2} from './stick';

/* 2. The rule. The boss (navy, right) thinks about who leads the launch. The thought bubble shows two picture
   frames: your coworker's picture fills the first one, the second stays empty with a grey question mark.
   "They can't picture you": a red ring circles the empty frame and your face falls (red, left). */
const Frame: React.FC<{x: number; y: number; p: number; children?: React.ReactNode}> = ({x, y, p, children}) =>
  p <= 0 ? null : (
    <g opacity={p} transform={`translate(${x + 100} ${y + 120}) scale(${0.8 + 0.2 * p}) translate(${-x - 100} ${-y - 120})`}>
      <rect x={x} y={y} width={200} height={240} rx={8} fill="#d9d4c4" stroke={SK.ink} strokeWidth={8} />
      <rect x={x + 14} y={y + 14} width={172} height={212} rx={4} fill="none" stroke={SK.amber} strokeWidth={5} />
      {children}
    </g>
  );

export const Rule: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const think = interpolate(t, [0.25, 0.6], [0, 1], {...CL, easing: POP});
  const fa = interpolate(t, [1.4, 1.8], [0, 1], {...CL, easing: POP});
  const fb = interpolate(t, [2.9, 3.3], [0, 1], {...CL, easing: POP});
  const ring = interpolate(t, [4.6, 5.1], [0, 1], {...CL, easing: INOUT});
  const sad = t2 >= 4.6;
  return (
    <>
      <Shell
        label={{n: 'THE RULE', title: 'They pick who they picture'}}
        shots={[
          {t: 0, x: 540, y: 800, z: 1.0},
          {t: 1.4, x: 560, y: 800, z: 1.03},
          {t: 4.5, x: 520, y: 790, z: 1.05},
          {t: 7.4, x: 540, y: 800, z: 1.04},
        ]}
        caps={[
          {text: 'Bosses hand big projects to whoever they can already picture running one.', start: 0.2, end: 4.45, key: 'picture running', se: 4.0},
          {text: "Right now, they can't picture you.", start: 4.48, end: 7.43, key: "can't picture you.", se: 6.43},
        ]}
      >
        <Person x={170} shirt={SK.red} facing={1} mood={sad ? 'sad' : 'flat'} brow={sad ? 0.6 : 0} look={0.4} seed={1} />
        <Person x={880} shirt={SK.navy} facing={-1} front={{x: 50, y: 130}} mood="flat" look={-0.4} brow={-0.3} seed={2} />
        <Bubble x={270} y={440} w={530} h={370} tx={815} ty={640} p={think}>
          <Txt x={535} y={500} size={34} anchor="middle">
            WHO LEADS THE LAUNCH?
          </Txt>
          <Frame x={310} y={540} p={fa}>
            <Person x={410} y={770} k={0.22} shirt={SK.green} facing={1} mood="smug" seed={3} />
          </Frame>
          <Frame x={560} y={540} p={fb}>
            <Txt x={660} y={705} size={130} anchor="middle" color={SK.shade}>
              ?
            </Txt>
          </Frame>
          <Loop cx={660} cy={660} rx={140} ry={150} p={ring} />
        </Bubble>
      </Shell>
      <Sfx at={0.25} name="pop" volume={0.16} />
      <Sfx at={1.4} name="blip" volume={0.14} />
      <Sfx at={2.9} name="blip" volume={0.12} />
      <Sfx at={4.6} name="snip" volume={0.18} />
    </>
  );
};
