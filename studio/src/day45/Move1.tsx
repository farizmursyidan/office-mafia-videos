import React from 'react';
import {interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {Mail, POP} from './Hook';
import {Bubble, Check, Person, SK, Scribble, Txt, useT2} from './stick';

/* 3. Move one. The sulky reply-all "Reply all: what about me?" gets scribbled out. A private email to the boss writes
   itself: "Recap before reviews:", ticked "Shipped the billing launch" and "Closed the Acme renewal", with the verbs
   highlighted in amber. It gets a green SENT tag and the boss smiles. */
const EX = 240;
const EW = 600;

export const Move1: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const vague = interpolate(t, [0.5, 0.8], [0, 1], {...CL, easing: POP}) * interpolate(t, [2.55, 2.75], [1, 0], CL);
  const strike = interpolate(t, [1.9, 2.4], [0, 1], {...CL, easing: INOUT});
  const card = interpolate(t, [2.8, 3.25], [0, 1], {...CL, easing: OUT});
  const l1 = interpolate(t, [3.38, 3.65], [0, 1], CL);
  const l2 = interpolate(t, [5.19, 5.45], [0, 1], CL);
  const h2 = interpolate(t, [5.4, 5.8], [0, 1], {...CL, easing: INOUT});
  const l3 = interpolate(t, [6.4, 6.65], [0, 1], CL);
  const h3 = interpolate(t, [6.6, 7.0], [0, 1], {...CL, easing: INOUT});
  const sent = interpolate(t, [7.7, 8.0], [0, 1], {...CL, easing: POP});
  const talk = (t2 > 0.5 && t2 < 2.4) || (t2 > 3.3 && t2 < 7.6) ? Math.sin(t2 * 9) * 22 : 0;
  const nod = t2 > 7.8 ? Math.sin(t2 * 14) * 0.5 : 0;
  return (
    <>
      <Shell
        label={{n: 'MOVE 1', title: 'Reply just to your boss'}}
        shots={[
          {t: 0, x: 420, y: 800, z: 1.05},
          {t: 2.8, x: 540, y: 800, z: 1.0},
          {t: 6.4, x: 540, y: 790, z: 1.03},
          {t: 8.4, x: 540, y: 800, z: 1.03},
        ]}
        caps={[
          {text: 'Move one: reply to your boss, just to them.', start: 0.47, end: 3.3, key: 'just to them.', se: 2.94},
          {text: '"Quick recap before reviews.', start: 3.38, end: 5.12, key: 'recap', se: 4.96},
          {text: 'I shipped the billing launch and closed the Acme renewal."', start: 5.19, end: 8.4, key: 'shipped closed', se: 7.65},
        ]}
      >
        <Person x={170} shirt={SK.red} facing={1} front={{x: 90 + talk * 0.5, y: 160 - talk}} mood={t2 < 1.9 ? 'flat' : t2 < 2.8 ? 'worried' : 'smile'} seed={1} />
        <Person x={910} shirt={SK.navy} facing={-1} mood={t2 < 7.8 ? 'flat' : 'smile'} look={nod - 0.2} seed={2} />
        <Bubble x={90} y={450} w={640} h={110} tx={220} ty={590} p={vague}>
          <Txt x={410} y={520} size={42} anchor="middle">
            Reply all: what about me?
          </Txt>
          <Scribble x1={130} x2={690} y={506} p={strike} w={12} />
        </Bubble>
        {card > 0 ? (
          <g opacity={card} transform={`translate(0 ${(1 - card) * 40})`}>
            <Mail x={EX} y={440} w={EW} h={360} left="To: Boss only" right="Re: Thank you">
              <Txt x={EX + 34} y={570} size={36} weight={800} opacity={l1}>
                Recap before reviews:
              </Txt>
              <rect x={EX + 84} y={622} width={128 * h2} height={46} rx={8} fill={SK.amber} opacity={0.9} />
              <Check x={EX + 30} y={644} p={l2} color={SK.green} s={0.8} />
              <Txt x={EX + 90} y={658} size={34} opacity={l2}>
                Shipped the billing launch
              </Txt>
              <rect x={EX + 84} y={702} width={112 * h3} height={46} rx={8} fill={SK.amber} opacity={0.9} />
              <Check x={EX + 30} y={724} p={l3} color={SK.green} s={0.8} />
              <Txt x={EX + 90} y={738} size={34} opacity={l3}>
                Closed the Acme renewal
              </Txt>
            </Mail>
          </g>
        ) : null}
        {sent > 0 ? (
          <g transform={`translate(${EX + EW - 100} 808) rotate(6) scale(${sent})`}>
            <rect x={-74} y={-30} width={148} height={58} rx={12} fill={SK.green} stroke={SK.ink} strokeWidth={7} />
            <Txt x={-14} y={13} size={32} anchor="middle" color={SK.white}>
              SENT
            </Txt>
            <Check x={30} y={-2} p={1} color={SK.white} s={0.7} />
          </g>
        ) : null}
      </Shell>
      <Sfx at={0.5} name="pop" volume={0.18} />
      <Sfx at={1.9} name="snip" volume={0.2} />
      <Sfx at={2.8} name="whoosh" volume={0.12} />
      <Sfx at={5.4} name="blip" volume={0.14} />
      <Sfx at={6.6} name="blip" volume={0.14} />
      <Sfx at={7.7} name="send" volume={0.2} />
    </>
  );
};
