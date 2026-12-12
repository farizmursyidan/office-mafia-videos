import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {Bubble, Desk, Laptop, Loop, Person, SK, Txt, useT2} from './stick';

/* 3. Move one. A laptop on the left shows an empty AGENDA doc with a blinking cursor; it gets circled.
   You turn to the organizer (navy) and offer "I'll send the agenda tonight." The organizer answers "Yes please!"
   and your lines fill the agenda on the laptop. */
const POP = Easing.bezier(0.3, 1.4, 0.5, 1);

export const Move1: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const ring = interpolate(t, [1.2, 1.9], [0, 1], {...CL, easing: INOUT});
  const youFacing: 1 | -1 = t2 < 3.2 ? -1 : 1;
  const ask = interpolate(t, [4.36, 4.7], [0, 1], {...CL, easing: POP}) * interpolate(t, [6.15, 6.3], [1, 0], CL);
  const reply = interpolate(t, [6.27, 6.6], [0, 1], {...CL, easing: POP});
  const l1 = interpolate(t, [6.6, 6.95], [0, 1], {...CL, easing: OUT});
  const l2 = interpolate(t, [7.0, 7.35], [0, 1], {...CL, easing: OUT});
  const blink = Math.floor(t * 2.5) % 2 === 0 && l1 === 0;
  const thumbs = interpolate(t2, [6.2, 6.6], [0, 1], {...CL, easing: OUT});
  const orgFront = {x: 74 + 110 * thumbs, y: 270 - 260 * thumbs};
  return (
    <>
      <Shell
        label={{n: 'MOVE 1', title: 'Write the agenda yourself'}}
        shots={[
          {t: 0, x: 480, y: 820, z: 1.03},
          {t: 2.6, x: 500, y: 820, z: 1.0},
          {t: 4.0, x: 540, y: 800, z: 1.0},
          {t: 7.9, x: 540, y: 800, z: 1.03},
        ]}
        caps={[
          {text: 'Move one: write the agenda yourself.', start: 0.42, end: 3.28, key: 'agenda yourself.', se: 2.8},
          {text: 'Tell the organizer,', start: 3.32, end: 4.33, key: 'organizer,', se: 4.24},
          {text: '"I\'ll send the agenda tonight."', start: 4.36, end: 6.2, key: 'tonight."', se: 5.47},
          {text: 'Nobody says no to less work.', start: 6.27, end: 7.85, key: 'less work.', se: 7.52},
        ]}
      >
        <Desk x={70} w={360} top={960} />
        <Laptop x={250} y={956} w={320}>
          <Txt x={250} y={804} size={34} anchor="middle" color={SK.amber}>
            AGENDA
          </Txt>
          <g opacity={l1}>
            <Txt x={124} y={852} size={26} color="#e8edf2" weight={700}>
              1. Your plan
            </Txt>
          </g>
          <g opacity={l2}>
            <Txt x={124} y={892} size={26} color="#e8edf2" weight={700}>
              2. Decide by Friday
            </Txt>
          </g>
          {blink ? <rect x={126} y={828} width={6} height={30} fill={SK.amber} /> : null}
        </Laptop>
        <Loop cx={250} cy={860} rx={200} ry={130} p={ring} color={SK.amber} w={9} />
        <Person x={620} shirt={SK.red} facing={youFacing} mood={t2 < 3.2 ? 'flat' : 'smile'} look={0.4} seed={1} />
        <Person x={910} shirt={SK.navy} facing={-1} front={orgFront} mood={t2 < 6.2 ? 'flat' : 'smile'} brow={t2 > 4.6 && t2 < 6.2 ? 0.6 : 0} seed={2} />
        <Bubble x={300} y={440} w={720} h={110} tx={640} ty={588} p={ask}>
          <Txt x={660} y={510} size={40} anchor="middle">
            I'll send the agenda tonight.
          </Txt>
        </Bubble>
        <Bubble x={540} y={440} w={460} h={110} tx={900} ty={588} p={reply}>
          <Txt x={770} y={510} size={42} anchor="middle" color={SK.green}>
            Yes please!
          </Txt>
        </Bubble>
      </Shell>
      <Sfx at={1.2} name="snip" volume={0.16} />
      <Sfx at={3.2} name="whoosh" volume={0.12} />
      <Sfx at={4.36} name="pop" volume={0.2} />
      <Sfx at={6.27} name="pop" volume={0.2} />
      <Sfx at={6.6} name="click" volume={0.14} />
      <Sfx at={7.0} name="click" volume={0.14} />
    </>
  );
};
