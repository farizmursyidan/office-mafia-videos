import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, mix, useT} from './kit';
import {Shell} from './shell';
import {Check, Desk, FLOOR, Hand, Laptop, Person, SK, Txt, handAt, useT2} from './stick';

/* 5. Move three. You hold up a one-page slide: PROJECT ATLAS, then Cost and Payoff rows fill in with the voice.
   On "paste straight into their deck" the page shrinks and flies into the boss's laptop, landing as slide 3;
   a PASTED tag pops and the boss smiles. */
const POP = Easing.bezier(0.3, 1.4, 0.5, 1);
const K = 0.62;
const YX = 150;
const HOLD = {x: 168, y: 86};

const Page: React.FC<{t: number}> = ({t}) => {
  const title = interpolate(t, [3.7, 4.1], [0, 1], {...CL, easing: OUT});
  const cost = interpolate(t, [4.55, 4.95], [0, 1], {...CL, easing: OUT});
  const pay = interpolate(t, [5.3, 5.7], [0, 1], {...CL, easing: OUT});
  const row = (p: number, y: number, a: string, b: string, c: string) => (
    <g opacity={p} transform={`translate(${(1 - p) * -20} 0)`}>
      <Txt x={34} y={y} size={32} weight={700} color="#5b5a55">
        {a}
      </Txt>
      <Txt x={34} y={y + 46} size={44} color={c}>
        {b}
      </Txt>
    </g>
  );
  return (
    <g>
      <rect x={14} y={18} width={380} height={430} rx={12} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
      <rect x={0} y={0} width={380} height={430} rx={12} fill={SK.white} stroke={SK.ink} strokeWidth={9} />
      <rect x={20} y={20} width={110} height={36} rx={18} fill={SK.amber} stroke={SK.ink} strokeWidth={5} />
      <Txt x={75} y={47} size={22} anchor="middle">
        1 PAGE
      </Txt>
      <g opacity={title}>
        <Txt x={34} y={112} size={40}>
          PROJECT ATLAS
        </Txt>
        <path d="M34,130 H346" stroke={SK.ink} strokeWidth={5} strokeLinecap="round" />
      </g>
      {row(cost, 190, 'Cost', '$12K', SK.red)}
      {row(pay, 300, 'Payoff', '480 hrs / year', SK.green)}
    </g>
  );
};

export const Move3: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const hand = handAt(YX, FLOOR - 10, K, 1, HOLD);
  const fly = interpolate(t, [6.5, 7.4], [0, 1], {...CL, easing: INOUT});
  const sc = mix(1, 0.2, fly);
  const px = mix(hand.x - 10, 904, fly);
  const py = mix(hand.y - 340, 815, fly) - Math.sin(fly * Math.PI) * 140;
  const landed = interpolate(t, [7.35, 7.6], [0, 1], {...CL, easing: OUT});
  const pasted = interpolate(t, [7.5, 7.85], [0, 1], {...CL, easing: POP});
  const appear = interpolate(t, [0.3, 0.75], [0, 1], {...CL, easing: POP});
  const front = fly > 0 ? {x: mix(HOLD.x, 74, fly), y: mix(HOLD.y, 270, fly)} : HOLD;
  return (
    <>
      <Shell
        label={{n: 'MOVE 3', title: 'Hand them the slide'}}
        shots={[
          {t: 0, x: 340, y: 760, z: 1.06},
          {t: 5.9, x: 340, y: 760, z: 1.03},
          {t: 7.2, x: 760, y: 860, z: 1.05},
          {t: 9.7, x: 760, y: 860, z: 1.1},
        ]}
        caps={[
          {text: 'Move three: hand your boss the slide.', start: 0.3, end: 2.62, key: 'slide.', se: 2.32},
          {text: 'One page: your project, the cost, the payoff.', start: 2.66, end: 6.38, key: 'One page:', se: 5.89},
          {text: 'Make it easy to paste straight into their deck.', start: 6.42, end: 9.3, key: 'paste deck.', se: 8.73},
        ]}
      >
        {/* boss at his desk with the deck open */}
        <Person x={930} shirt={SK.navy} facing={-1} mood={t2 < 7.6 ? 'flat' : 'smile'} look={0.3} seed={2} />
        <Desk x={640} w={420} top={960} />
        <Laptop x={850} y={956} w={300}>
          {[0, 1, 2].map((i) => (
            <rect key={i} x={724 + i * 90} y={820} width={76} height={56} rx={4} fill={i < 2 ? '#56606c' : landed > 0 ? SK.white : 'none'} stroke={i < 2 ? '#7d8894' : SK.amber} strokeWidth={4} strokeDasharray={i < 2 || landed > 0 ? undefined : '8 6'} />
          ))}
          <Txt x={850} y={912} size={24} anchor="middle" color="#cfd6de" weight={700}>
            Q1 Budget deck
          </Txt>
        </Laptop>
        {pasted > 0 ? (
          <g transform={`translate(890 735) rotate(-4) scale(${pasted})`}>
            <rect x={-104} y={-32} width={208} height={64} rx={32} fill={SK.amber} stroke={SK.ink} strokeWidth={7} />
            <Txt x={0} y={13} size={34} anchor="middle">
              PASTED
            </Txt>
          </g>
        ) : null}
        <Check x={952} y={848} p={landed} color={SK.green} s={0.7} />

        {/* you with the page */}
        <Person x={YX} shirt={SK.red} facing={1} front={front} mood={t2 < 7.6 ? 'smile' : 'smug'} seed={1} />
        {fly < 1 ? (
          <g transform={`translate(${px} ${py}) scale(${sc * (0.7 + 0.3 * appear)})`} opacity={appear}>
            <Page t={t} />
          </g>
        ) : null}
        {fly === 0 ? <Hand p={hand} /> : null}
      </Shell>
      <Sfx at={0.3} name="pop" volume={0.18} />
      <Sfx at={3.7} name="click" volume={0.14} />
      <Sfx at={4.55} name="click" volume={0.14} />
      <Sfx at={5.3} name="click" volume={0.14} />
      <Sfx at={6.5} name="whoosh" volume={0.18} />
      <Sfx at={7.5} name="ping" volume={0.2} />
    </>
  );
};
