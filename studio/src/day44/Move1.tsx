import React from 'react';
import {interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {POP} from './Hook';
import {Bubble, Check, Person, SK, Scribble, Txt, useT2} from './stick';

/* 3. Move one. Your vague "Any news on my leave?" gets scribbled out. An email to the boss writes itself on the wall:
   "I asked on the 2nd. Can you confirm by Friday so I can book flights?", with "by Friday" highlighted in amber.
   It gets a green SENT tick and the boss nods. */
const EX = 270;
const EW = 540;

export const Move1: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const vague = interpolate(t, [0.5, 0.8], [0, 1], {...CL, easing: POP}) * interpolate(t, [2.55, 2.75], [1, 0], CL);
  const strike = interpolate(t, [1.6, 2.1], [0, 1], {...CL, easing: INOUT});
  const card = interpolate(t, [2.85, 3.3], [0, 1], {...CL, easing: OUT});
  const l1 = interpolate(t, [3.47, 3.75], [0, 1], CL);
  const l2 = interpolate(t, [4.88, 5.15], [0, 1], CL);
  const l3 = interpolate(t, [5.45, 5.7], [0, 1], CL);
  const hl = interpolate(t, [5.75, 6.2], [0, 1], {...CL, easing: INOUT});
  const l4 = interpolate(t, [6.25, 6.5], [0, 1], CL);
  const sent = interpolate(t, [7.35, 7.7], [0, 1], {...CL, easing: POP});
  const talk = (t2 > 0.5 && t2 < 2.4) || (t2 > 3.4 && t2 < 7.3) ? Math.sin(t2 * 9) * 22 : 0;
  const nod = t2 > 7.5 ? Math.sin(t2 * 14) * 0.5 : 0;
  return (
    <>
      <Shell
        label={{n: 'MOVE 1', title: 'In writing, with a date'}}
        shots={[
          {t: 0, x: 420, y: 800, z: 1.05},
          {t: 2.8, x: 540, y: 800, z: 1.0},
          {t: 6.2, x: 540, y: 780, z: 1.04},
          {t: 8.2, x: 540, y: 800, z: 1.03},
        ]}
        caps={[
          {text: 'Move one: ask in writing, with a date.', start: 0.4, end: 3.4, key: 'in writing, date.', se: 2.83},
          {text: '"I asked on the second.', start: 3.47, end: 4.8, key: 'second.', se: 4.51},
          {text: 'Can you confirm by Friday so I can book my flights?"', start: 4.88, end: 8.1, key: 'by Friday', se: 7.33},
        ]}
      >
        <Person x={170} shirt={SK.red} facing={1} front={{x: 90 + talk * 0.5, y: 160 - talk}} mood={t2 < 1.6 ? 'flat' : t2 < 2.8 ? 'worried' : 'smile'} seed={1} />
        <Person x={910} shirt={SK.navy} facing={-1} mood={t2 < 7.4 ? 'flat' : 'smile'} look={nod - 0.2} seed={2} />
        <Bubble x={90} y={450} w={600} h={110} tx={220} ty={590} p={vague}>
          <Txt x={390} y={520} size={42} anchor="middle">
            Any news on my leave?
          </Txt>
          <Scribble x1={130} x2={650} y={506} p={strike} w={12} />
        </Bubble>
        {card > 0 ? (
          <g opacity={card} transform={`translate(0 ${(1 - card) * 40})`}>
            <rect x={EX + 12} y={452} width={EW} height={390} rx={16} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
            <rect x={EX} y={440} width={EW} height={390} rx={16} fill={SK.white} stroke={SK.ink} strokeWidth={8} />
            <path d={`M${EX + 4},${504} H${EX + EW - 4}`} stroke={SK.ink} strokeWidth={6} />
            <path d={`M${EX + 4},${444} H${EX + EW - 4} V${502} H${EX + 4} Z`} fill={SK.navy} />
            <Txt x={EX + 28} y={486} size={30} color={SK.white}>
              To: Boss
            </Txt>
            <Txt x={EX + EW - 28} y={486} size={30} anchor="end" color={SK.glow}>
              Re: my leave
            </Txt>
            <Txt x={EX + 34} y={576} size={40} opacity={l1}>
              I asked on the 2nd.
            </Txt>
            <Txt x={EX + 34} y={644} size={40} opacity={l2}>
              Can you confirm
            </Txt>
            <rect x={EX + 26} y={666} width={196 * hl} height={52} rx={8} fill={SK.amber} opacity={0.9} />
            <Txt x={EX + 34} y={708} size={40} opacity={l3}>
              by Friday
            </Txt>
            <Txt x={EX + 34} y={774} size={40} opacity={l4}>
              so I can book flights?
            </Txt>
          </g>
        ) : null}
        {sent > 0 ? (
          <g transform={`translate(${EX + EW - 90} 712) rotate(6) scale(${sent})`}>
            <rect x={-74} y={-30} width={148} height={58} rx={12} fill={SK.green} stroke={SK.ink} strokeWidth={7} />
            <Txt x={-14} y={13} size={32} anchor="middle" color={SK.white}>
              SENT
            </Txt>
            <Check x={30} y={-2} p={1} color={SK.white} s={0.7} />
          </g>
        ) : null}
      </Shell>
      <Sfx at={0.5} name="pop" volume={0.18} />
      <Sfx at={1.6} name="snip" volume={0.2} />
      <Sfx at={2.85} name="whoosh" volume={0.12} />
      <Sfx at={5.75} name="blip" volume={0.14} />
      <Sfx at={7.35} name="send" volume={0.2} />
    </>
  );
};
