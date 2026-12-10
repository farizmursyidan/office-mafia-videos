import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {Bubble, Loop, Person, SK, Txt, useT2} from './stick';

/* 3. Move one. A door on the left says FINANCE; through its glass someone is hunched over a laptop (the plan
   is being built in there). The door gets circled. You turn to your boss and ask the question in a bubble;
   the boss answers "Finance. Due Dec 18." and points at the door. */
const POP = Easing.bezier(0.3, 1.4, 0.5, 1);

const Door: React.FC<{t: number; t2: number; ring: number}> = ({t2, ring}) => {
  const type = Math.sin(t2 * 18) > 0 ? 4 : 0;
  return (
    <g>
      <rect x={92} y={576} width={260} height={604} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
      <rect x={70} y={560} width={260} height={620} rx={6} fill="#d9d3c4" stroke={SK.ink} strokeWidth={10} />
      {/* frosted glass with someone working late */}
      <rect x={105} y={600} width={190} height={210} rx={6} fill="#f3e6be" stroke={SK.ink} strokeWidth={8} />
      <g opacity={0.55}>
        <circle cx={175} cy={690} r={34} fill={SK.purple} />
        <path d={`M140,800 Q150,738 175,736 Q205,736 214,800 Z`} fill={SK.purple} />
        <rect x={205} y={752 + type} width={64} height={44} rx={4} fill={SK.ink} />
      </g>
      <rect x={110} y={846} width={180} height={50} rx={6} fill={SK.white} stroke={SK.ink} strokeWidth={6} />
      <Txt x={200} y={882} size={30} anchor="middle">
        FINANCE
      </Txt>
      <circle cx={290} cy={980} r={14} fill={SK.amber} stroke={SK.ink} strokeWidth={6} />
      <Loop cx={200} cy={705} rx={150} ry={150} p={ring} color={SK.amber} w={9} />
    </g>
  );
};

export const Move1: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const ring = interpolate(t, [1.3, 2.0], [0, 1], {...CL, easing: INOUT});
  const youFacing: 1 | -1 = t2 < 3.2 ? -1 : 1;
  const ask = interpolate(t, [4.2, 4.55], [0, 1], {...CL, easing: POP}) * interpolate(t, [6.8, 6.95], [1, 0], CL);
  const reply = interpolate(t, [6.85, 7.15], [0, 1], {...CL, easing: POP});
  const point = interpolate(t2, [6.8, 7.2], [0, 1], {...CL, easing: OUT});
  const bossFront = {x: interpolate(point, [0, 1], [74, 230]), y: interpolate(point, [0, 1], [270, -40])};
  return (
    <>
      <Shell
        label={{n: 'MOVE 1', title: 'Find who builds the plan'}}
        shots={[
          {t: 0, x: 200, y: 760, z: 1.08},
          {t: 2.6, x: 300, y: 800, z: 1.03},
          {t: 4.0, x: 640, y: 800, z: 1.0},
          {t: 7.8, x: 640, y: 800, z: 1.03},
        ]}
        caps={[
          {text: "Move one: find out who's building the plan.", start: 0.3, end: 2.95, key: 'building plan.', se: 2.67},
          {text: 'Ask your boss,', start: 3.0, end: 4.18, key: 'boss,', se: 4.12},
          {text: "Who's putting next year's budget together, and when is it due?", start: 4.22, end: 7.4, key: 'due?', se: 6.76},
        ]}
      >
        <Door t={t} t2={t2} ring={ring} />
        <Person x={610} shirt={SK.red} facing={youFacing} mood={t2 < 3.2 ? 'flat' : 'smile'} look={0.4} seed={1} />
        <Person x={910} shirt={SK.navy} facing={-1} front={bossFront} mood={t2 < 6.8 ? 'flat' : 'smile'} brow={t2 > 4.6 && t2 < 6.8 ? 0.6 : 0} seed={2} />
        <Bubble x={300} y={438} w={720} h={140} tx={628} ty={590} p={ask}>
          <Txt x={660} y={496} size={38} anchor="middle">
            Who's building next year's budget?
          </Txt>
          <Txt x={660} y={548} size={38} anchor="middle" color={SK.red}>
            And when is it due?
          </Txt>
        </Bubble>
        <Bubble x={470} y={438} w={530} h={140} tx={900} ty={588} p={reply}>
          <Txt x={735} y={496} size={40} anchor="middle">
            Finance.
          </Txt>
          <Txt x={735} y={550} size={40} anchor="middle" color={SK.red}>
            Due Dec 18.
          </Txt>
        </Bubble>
      </Shell>
      <Sfx at={1.3} name="snip" volume={0.16} />
      <Sfx at={3.2} name="whoosh" volume={0.12} />
      <Sfx at={4.2} name="pop" volume={0.2} />
      <Sfx at={6.85} name="pop" volume={0.2} />
    </>
  );
};
