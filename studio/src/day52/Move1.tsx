import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {Bubble, Person, SK, Scribble, Txt, useT2} from './stick';

/* 3. Move one. Bad version: you mumble "So... about my raise?" in the hallway, the boss looks away, the bubble
   gets scribbled out. Good version: an email on the wall screen types itself out
   ("Can we book 30 minutes in January to talk about my pay?"), a SENT stamp lands, the boss smiles. */
const POP = Easing.bezier(0.3, 1.4, 0.5, 1);
const K = 0.46;
const L1 = 'Can we book 30 minutes in January';
const L2 = 'to talk about my pay?';

const Screen: React.FC<{t: number}> = ({t}) => {
  const p = interpolate(t, [2.75, 3.15], [0, 1], {...CL, easing: POP});
  if (p <= 0) return null;
  const n = Math.round(interpolate(t, [3.3, 5.9], [0, L1.length + L2.length], CL));
  const a = L1.slice(0, Math.min(n, L1.length));
  const b = L2.slice(0, Math.max(0, n - L1.length));
  const stamp = interpolate(t, [6.05, 6.35], [0, 1], {...CL, easing: POP});
  const cursor = Math.floor(t * 3) % 2 === 0 && n < L1.length + L2.length;
  return (
    <g transform={`translate(540 560) scale(${0.9 + 0.1 * p}) translate(-540 -560)`} opacity={p}>
      <rect x={128} y={454} width={840} height={240} rx={14} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
      <rect x={110} y={438} width={860} height={244} rx={14} fill={SK.white} stroke={SK.ink} strokeWidth={10} />
      <rect x={128} y={456} width={824} height={208} rx={6} fill={SK.screen} />
      <Txt x={150} y={500} size={30} weight={800} color="#9fb3c8">
        To: Boss
      </Txt>
      <Txt x={350} y={500} size={30} weight={800} color="#9fb3c8">
        Re: Pay chat in January
      </Txt>
      <path d="M150,520 H930" stroke="#3b4a5c" strokeWidth={4} />
      <Txt x={150} y={576} size={40} weight={800} color={SK.white}>
        {a + (cursor && n <= L1.length ? '|' : '')}
      </Txt>
      <Txt x={150} y={630} size={40} weight={800} color={SK.white}>
        {b + (cursor && n > L1.length ? '|' : '')}
      </Txt>
      {stamp > 0 ? (
        <g transform={`translate(845 625) rotate(-8) scale(${stamp})`}>
          <rect x={-82} y={-34} width={164} height={64} rx={10} fill={SK.amber} stroke={SK.ink} strokeWidth={7} />
          <Txt x={0} y={13} size={36} anchor="middle">
            SENT
          </Txt>
        </g>
      ) : null}
    </g>
  );
};

export const Move1: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const ask = interpolate(t, [0.35, 0.7], [0, 1], {...CL, easing: POP}) * interpolate(t, [2.4, 2.7], [1, 0], CL);
  const no = interpolate(t, [1.6, 2.1], [0, 1], {...CL, easing: INOUT});
  const lookUp = interpolate(t2, [2.8, 3.2], [0, 1], {...CL, easing: OUT});
  return (
    <>
      <Shell
        label={{n: 'MOVE 1', title: 'Ask this week, in writing'}}
        shots={[
          {t: 0, x: 540, y: 820, z: 1.03},
          {t: 2.6, x: 540, y: 800, z: 1.0},
          {t: 6.9, x: 540, y: 790, z: 1.04},
        ]}
        caps={[
          {text: 'Move one: ask this week, in writing.', start: 0.4, end: 3.25, key: 'in writing.', se: 2.79},
          {text: 'Can we book thirty minutes in January to talk about my pay?', start: 3.3, end: 6.9, key: 'January pay?', se: 6.03},
        ]}
      >
        <Bubble x={150} y={470} w={560} h={120} tx={300} ty={680} p={ask} fill="#d8d4c8">
          <Txt x={430} y={545} size={40} anchor="middle" color="#55524a">
            So... about my raise?
          </Txt>
          <Scribble x1={190} x2={670} y={530} p={no} w={12} />
        </Bubble>
        <Screen t={t} />
        <Person x={290} k={K} shirt={SK.red} facing={1} mood={t2 < 2.2 ? 'worried' : 'smile'} look={0.4 + lookUp * 0.3} brow={lookUp * 0.3} seed={1} />
        <Person x={790} k={K} shirt={SK.navy} facing={-1} look={t2 < 2.6 ? -0.9 : 0.4} mood={t2 < 6.1 ? 'flat' : 'smile'} seed={2} />
      </Shell>
      <Sfx at={0.35} name="pop" volume={0.16} />
      <Sfx at={1.6} name="snip" volume={0.2} />
      <Sfx at={2.75} name="whoosh" volume={0.12} />
      <Sfx at={6.05} name="ping" volume={0.2} />
    </>
  );
};
