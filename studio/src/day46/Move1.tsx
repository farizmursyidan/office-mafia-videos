import React from 'react';
import {interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {POP} from './Hook';
import {Stamp} from './Rule';
import {Bubble, Check, Person, SK, Scribble, Txt, useT2} from './stick';

/* 3. Move one. Your "Sure, I'll do it all!" gets scribbled out. A list card "Alex's work" fills with five jobs.
   The boss ticks three of them (amber highlight), the other two dim and get a LATER tag. */
const EX = 240;
const EW = 600;
const ROWS = ['Client reports', 'Vendor calls', 'Q1 budget', 'Team wiki', 'Weekly deck'];
const PICK = [0, 2, 4];

export const Move1: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const bad = interpolate(t, [0.5, 0.8], [0, 1], {...CL, easing: POP}) * interpolate(t, [2.75, 2.95], [1, 0], CL);
  const strike = interpolate(t, [2.0, 2.5], [0, 1], {...CL, easing: INOUT});
  const card = interpolate(t, [2.95, 3.4], [0, 1], {...CL, easing: OUT});
  const rows = ROWS.map((_, i) => interpolate(t, [4.4 + i * 0.26, 4.65 + i * 0.26], [0, 1], CL));
  const picks = PICK.map((_, i) => interpolate(t, [6.25 + i * 0.4, 6.55 + i * 0.4], [0, 1], {...CL, easing: INOUT}));
  const rest = interpolate(t, [7.9, 8.3], [0, 1], CL);
  const later = interpolate(t, [8.0, 8.3], [0, 1], {...CL, easing: POP});
  const talk = (t2 > 0.5 && t2 < 2.0) || (t2 > 4.3 && t2 < 5.8) ? Math.sin(t2 * 9) * 22 : 0;
  const bossTalk = t2 > 6.1 && t2 < 8.8 ? Math.sin(t2 * 9) * 18 : 0;
  return (
    <>
      <Shell
        label={{n: 'MOVE 1', title: 'Make your boss choose'}}
        shots={[
          {t: 0, x: 420, y: 800, z: 1.05},
          {t: 2.9, x: 540, y: 800, z: 1.0},
          {t: 6.2, x: 540, y: 790, z: 1.03},
          {t: 9.6, x: 540, y: 800, z: 1.03},
        ]}
        caps={[
          {text: 'Move one: list everything and make your boss choose.', start: 0.45, end: 4.3, key: 'make your boss choose.', se: 3.63},
          {text: '"Here\'s everything Alex owned.', start: 4.37, end: 6.05, key: 'everything', se: 5.76},
          {text: 'Which three matter in January?', start: 6.12, end: 7.8, key: 'Which three', se: 7.54},
          {text: 'The rest waits."', start: 7.87, end: 9.6, key: 'waits."', se: 8.75},
        ]}
      >
        <Person x={170} shirt={SK.red} facing={1} front={{x: 90 + talk * 0.5, y: 160 - talk}} mood={t2 < 2.0 ? 'smile' : t2 < 2.9 ? 'worried' : 'smile'} seed={1} />
        <Person x={910} shirt={SK.navy} facing={-1} front={{x: 90 + bossTalk * 0.5, y: 160 - bossTalk}} mood={t2 < 6.1 ? 'flat' : 'smile'} look={-0.2} seed={2} />
        <Bubble x={90} y={450} w={640} h={110} tx={220} ty={590} p={bad}>
          <Txt x={410} y={520} size={42} anchor="middle">
            Sure, I'll do it all!
          </Txt>
          <Scribble x1={150} x2={670} y={506} p={strike} w={12} />
        </Bubble>
        {card > 0 ? (
          <g opacity={card} transform={`translate(0 ${(1 - card) * 40})`}>
            <rect x={EX + 12} y={452} width={EW} height={420} rx={16} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
            <rect x={EX} y={440} width={EW} height={420} rx={16} fill={SK.white} stroke={SK.ink} strokeWidth={8} />
            <path d={`M${EX + 4},${444} H${EX + EW - 4} V${502} H${EX + 4} Z`} fill={SK.green} />
            <path d={`M${EX + 4},${504} H${EX + EW - 4}`} stroke={SK.ink} strokeWidth={6} />
            <Txt x={EX + 28} y={486} size={32} color={SK.white}>
              {"ALEX'S WORK"}
            </Txt>
            <Txt x={EX + EW - 28} y={486} size={30} anchor="end" color={SK.glow}>
              Pick 3
            </Txt>
            {ROWS.map((r, i) => {
              const pi = PICK.indexOf(i);
              const hp = pi >= 0 ? picks[pi] : 0;
              const dim = pi < 0 ? 1 - rest * 0.6 : 1;
              const y = 566 + i * 60;
              return (
                <g key={r} opacity={rows[i] * dim}>
                  {pi >= 0 ? <rect x={EX + 84} y={y - 36} width={300 * hp} height={46} rx={8} fill={SK.amber} opacity={0.9} /> : null}
                  {pi >= 0 ? <Check x={EX + 32} y={y - 14} p={hp} color={SK.green} s={0.8} /> : null}
                  <Txt x={EX + 92} y={y} size={36}>
                    {r}
                  </Txt>
                </g>
              );
            })}
          </g>
        ) : null}
        {later > 0
          ? [1, 3].map((i) => <Stamp key={i} x={EX + EW - 110} y={566 + i * 60 - 12} text="LATER" s={0.62 * (1.5 - 0.5 * later)} rot={-5} color={SK.shade} w={170} />)
          : null}
      </Shell>
      <Sfx at={0.5} name="pop" volume={0.18} />
      <Sfx at={2.0} name="snip" volume={0.2} />
      <Sfx at={2.95} name="whoosh" volume={0.12} />
      <Sfx at={6.25} name="blip" volume={0.14} />
      <Sfx at={6.65} name="blip" volume={0.14} />
      <Sfx at={7.05} name="blip" volume={0.14} />
      <Sfx at={8.0} name="hit" volume={0.22} />
    </>
  );
};
