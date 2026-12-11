import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {Bubble, FLOOR, Hand, Person, SK, Scribble, Txt, handAt, useT2} from './stick';

/* 5. Move three. The boss's late-night ping "11:48 PM / Quick question?" gets scribbled out.
   You hold up a page HOLIDAY HOURS; rows fill with the voice: Online 9 to 5, Urgent? Call me.
   An amber IN WRITING stamp lands and the boss answers "Got it." */
const POP = Easing.bezier(0.3, 1.4, 0.5, 1);
const K = 0.62;
const YX = 150;
const HOLD = {x: 168, y: 86};

const Page: React.FC<{t: number}> = ({t}) => {
  const r1 = interpolate(t, [3.5, 3.9], [0, 1], {...CL, easing: OUT});
  const r2 = interpolate(t, [4.9, 5.3], [0, 1], {...CL, easing: OUT});
  const stamp = interpolate(t, [5.6, 5.9], [0, 1], {...CL, easing: POP});
  const row = (p: number, y: number, a: string, b: string, c: string) => (
    <g opacity={p} transform={`translate(${(1 - p) * -20} 0)`}>
      <Txt x={34} y={y} size={32} weight={700} color="#5b5a55">
        {a}
      </Txt>
      <Txt x={34} y={y + 48} size={46} color={c}>
        {b}
      </Txt>
    </g>
  );
  return (
    <g>
      <rect x={14} y={18} width={380} height={430} rx={12} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
      <rect x={0} y={0} width={380} height={430} rx={12} fill={SK.white} stroke={SK.ink} strokeWidth={9} />
      <Txt x={34} y={78} size={38}>
        HOLIDAY HOURS
      </Txt>
      <path d="M34,98 H346" stroke={SK.ink} strokeWidth={5} strokeLinecap="round" />
      {row(r1, 160, 'Online', '9 to 5', SK.navy)}
      {row(r2, 270, 'Urgent?', 'Call me', SK.red)}
      {stamp > 0 ? (
        <g transform={`translate(250 392) rotate(-8) scale(${1.5 - 0.5 * stamp})`} opacity={stamp}>
          <rect x={-104} y={-30} width={208} height={60} rx={10} fill={SK.amber} stroke={SK.ink} strokeWidth={6} />
          <Txt x={0} y={12} size={32} anchor="middle">
            IN WRITING
          </Txt>
        </g>
      ) : null}
    </g>
  );
};

export const Move3: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const hand = handAt(YX, FLOOR - 10, K, 1, HOLD);
  const appear = interpolate(t, [0.4, 0.85], [0, 1], {...CL, easing: POP});
  const ping = interpolate(t, [0.7, 1.05], [0, 1], {...CL, easing: POP}) * interpolate(t, [2.95, 3.15], [1, 0], CL);
  const strike = interpolate(t, [2.2, 2.6], [0, 1], {...CL, easing: INOUT});
  const ok = interpolate(t, [5.95, 6.25], [0, 1], {...CL, easing: POP});
  const buzz = t > 0.7 && t < 2.2 ? Math.sin(t * 60) * 3 : 0;
  return (
    <>
      <Shell
        label={{n: 'MOVE 3', title: 'Set your hours in writing'}}
        shots={[
          {t: 0, x: 700, y: 760, z: 1.04},
          {t: 2.9, x: 450, y: 760, z: 1.05},
          {t: 6.7, x: 540, y: 760, z: 1.05},
        ]}
        caps={[
          {text: 'Move three: set your hours in writing.', start: 0.49, end: 3.3, key: 'writing.', se: 3.07},
          {text: '"I\'m online nine to five.', start: 3.49, end: 4.8, key: 'nine five.', se: 4.65},
          {text: 'For anything urgent, call me."', start: 4.88, end: 6.7, key: 'urgent, call', se: 6.25},
        ]}
      >
        <Person x={920} shirt={SK.navy} facing={-1} mood={t2 < 5.9 ? 'flat' : 'smile'} look={0.3} seed={2} />
        <g transform={`translate(${buzz} 0)`}>
          <Bubble x={640} y={430} w={370} h={140} tx={900} ty={588} p={ping}>
            <Txt x={825} y={488} size={36} anchor="middle" color={SK.red}>
              11:48 PM
            </Txt>
            <Txt x={825} y={538} size={36} anchor="middle">
              Quick question?
            </Txt>
            <Scribble x1={680} x2={970} y={510} p={strike} w={12} />
          </Bubble>
        </g>
        <Bubble x={700} y={450} w={280} h={100} tx={890} ty={588} p={ok}>
          <Txt x={840} y={515} size={40} anchor="middle">
            Got it.
          </Txt>
        </Bubble>

        <Person x={YX} shirt={SK.red} facing={1} front={HOLD} mood={t2 < 2.3 ? 'worried' : 'smile'} seed={1} />
        <g transform={`translate(${hand.x - 10} ${hand.y - 340}) scale(${0.7 + 0.3 * appear})`} opacity={appear}>
          <Page t={t} />
        </g>
        <Hand p={hand} />
      </Shell>
      <Sfx at={0.7} name="blip" volume={0.2} />
      <Sfx at={1.3} name="blip" volume={0.16} />
      <Sfx at={2.2} name="snip" volume={0.2} />
      <Sfx at={3.5} name="click" volume={0.14} />
      <Sfx at={4.9} name="click" volume={0.14} />
      <Sfx at={5.6} name="hit" volume={0.22} />
      <Sfx at={5.95} name="pop" volume={0.18} />
    </>
  );
};
