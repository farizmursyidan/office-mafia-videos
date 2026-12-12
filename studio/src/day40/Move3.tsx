import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, mix, useT} from './kit';
import {Shell} from './shell';
import {Check, Desk, FLOOR, Hand, Laptop, Person, SK, Scribble, Txt, handAt, useT2} from './stick';

/* 5. Move three. You hold up two pages of MEETING NOTES: they get scribbled out ("not the notes").
   The page flips to a one-line EMAIL: "We agreed: Sam picks the contractor by Friday", with a "Within 1 hr" tag.
   On "whatever's written first" the email flies into the boss's laptop inbox, a ON RECORD tag pops, the boss smiles. */
const POP = Easing.bezier(0.3, 1.4, 0.5, 1);
const K = 0.62;
const YX = 150;
const HOLD = {x: 168, y: 86};
const W = 420;

const Page: React.FC<{t: number}> = ({t}) => {
  const flip = interpolate(t, [3.75, 4.05], [0, 1], CL);
  const notes = flip < 0.5;
  const sx = Math.abs(Math.cos(flip * Math.PI));
  const strike = interpolate(t, [2.9, 3.35], [0, 1], {...CL, easing: INOUT});
  const l1 = interpolate(t, [5.64, 6.0], [0, 1], {...CL, easing: OUT});
  const l2 = interpolate(t, [6.3, 6.66], [0, 1], {...CL, easing: OUT});
  const l3 = interpolate(t, [6.95, 7.3], [0, 1], {...CL, easing: OUT});
  const sent = interpolate(t, [4.6, 4.95], [0, 1], {...CL, easing: POP});
  return (
    <g transform={`translate(${W / 2} 0) scale(${sx} 1) translate(${-W / 2} 0)`}>
      <rect x={14} y={18} width={W} height={430} rx={12} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
      <rect x={0} y={0} width={W} height={430} rx={12} fill={SK.white} stroke={SK.ink} strokeWidth={9} />
      {notes ? (
        <g>
          <Txt x={34} y={70} size={38}>
            MEETING NOTES
          </Txt>
          {Array.from({length: 9}, (_, i) => (
            <path key={i} d={`M34,${118 + i * 33} H${W - 40 - ((i * 53) % 110)}`} stroke="#9a968c" strokeWidth={8} strokeLinecap="round" />
          ))}
          <Txt x={W - 30} y={410} size={24} anchor="end" color="#5b5a55" weight={700}>
            page 1 of 4
          </Txt>
          <Scribble x1={30} x2={W - 30} y={150} p={strike} w={14} />
          <Scribble x1={30} x2={W - 30} y={290} p={strike} w={14} />
        </g>
      ) : (
        <g>
          <rect x={20} y={20} width={110} height={36} rx={18} fill={SK.amber} stroke={SK.ink} strokeWidth={5} />
          <Txt x={75} y={47} size={22} anchor="middle">
            EMAIL
          </Txt>
          <Txt x={34} y={112} size={30} weight={800} color="#5b5a55">
            Subject: Decision
          </Txt>
          <path d="M34,134 H386" stroke={SK.ink} strokeWidth={5} strokeLinecap="round" />
          <g opacity={l1}>
            <Txt x={34} y={196} size={38}>
              We agreed:
            </Txt>
          </g>
          <g opacity={l2}>
            <Txt x={34} y={250} size={38}>
              Sam picks the
            </Txt>
          </g>
          <g opacity={l3}>
            <Txt x={34} y={304} size={38}>
              contractor by
            </Txt>
            <Txt x={34} y={358} size={38} color={SK.red}>
              Friday.
            </Txt>
          </g>
          {sent > 0 ? (
            <g transform={`translate(300 395) rotate(-4) scale(${sent})`}>
              <rect x={-104} y={-26} width={208} height={52} rx={26} fill={SK.green} stroke={SK.ink} strokeWidth={5} />
              <Txt x={0} y={10} size={26} anchor="middle" color={SK.white}>
                Within 1 hr
              </Txt>
            </g>
          ) : null}
        </g>
      )}
    </g>
  );
};

export const Move3: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const hand = handAt(YX, FLOOR - 10, K, 1, HOLD);
  const fly = interpolate(t, [8.6, 9.5], [0, 1], {...CL, easing: INOUT});
  const sc = mix(1, 0.2, fly);
  const px = mix(hand.x - 10, 904, fly);
  const py = mix(hand.y - 340, 815, fly) - Math.sin(fly * Math.PI) * 140;
  const landed = interpolate(t, [9.45, 9.7], [0, 1], {...CL, easing: OUT});
  const record = interpolate(t, [9.6, 9.95], [0, 1], {...CL, easing: POP});
  const appear = interpolate(t, [0.3, 0.75], [0, 1], {...CL, easing: POP});
  const front = fly > 0 ? {x: mix(HOLD.x, 74, fly), y: mix(HOLD.y, 270, fly)} : HOLD;
  return (
    <>
      <Shell
        label={{n: 'MOVE 3', title: 'Send the decision email'}}
        shots={[
          {t: 0, x: 540, y: 780, z: 1.0},
          {t: 7.9, x: 540, y: 780, z: 1.0},
          {t: 9.3, x: 600, y: 840, z: 1.03},
          {t: 11.4, x: 600, y: 840, z: 1.04},
        ]}
        caps={[
          {text: 'Move three: send the decision email, not the notes.', start: 0.39, end: 3.82, key: 'decision email,', se: 3.4},
          {text: 'One line, within an hour:', start: 3.87, end: 5.6, key: 'One line,', se: 5.1},
          {text: '"We agreed Sam picks the contractor by Friday."', start: 5.64, end: 8.55, key: 'Friday."', se: 7.79},
          {text: "Whatever's written first becomes what happened.", start: 8.6, end: 11.36, key: 'written first', se: 10.92},
        ]}
      >
        <Person x={930} shirt={SK.navy} facing={-1} mood={t2 < 9.7 ? 'flat' : 'smile'} look={0.3} seed={2} />
        <Desk x={640} w={420} top={960} />
        <Laptop x={850} y={956} w={300}>
          <Txt x={724} y={812} size={24} color="#cfd6de" weight={700}>
            Inbox
          </Txt>
          {[0, 1].map((i) => (
            <rect key={i} x={724} y={828 + i * 30} width={200} height={20} rx={4} fill="#56606c" />
          ))}
          <rect x={724} y={888} width={200} height={20} rx={4} fill={landed > 0 ? SK.amber : 'none'} stroke={SK.amber} strokeWidth={3} strokeDasharray={landed > 0 ? undefined : '8 6'} />
        </Laptop>
        <Check x={940} y={900} p={landed} color={SK.green} s={0.7} />
        {record > 0 ? (
          <g transform={`translate(860 730) rotate(-4) scale(${record})`}>
            <rect x={-140} y={-32} width={280} height={64} rx={32} fill={SK.amber} stroke={SK.ink} strokeWidth={7} />
            <Txt x={0} y={13} size={34} anchor="middle">
              ON RECORD
            </Txt>
          </g>
        ) : null}

        <Person x={YX} shirt={SK.red} facing={1} front={front} mood={t2 < 2.9 ? 'flat' : t2 < 3.8 ? 'worried' : t2 < 9.7 ? 'smile' : 'smug'} seed={1} />
        {fly < 1 ? (
          <g transform={`translate(${px} ${py}) scale(${sc * (0.7 + 0.3 * appear)})`} opacity={appear}>
            <Page t={t} />
          </g>
        ) : null}
        {fly === 0 ? <Hand p={hand} /> : null}
      </Shell>
      <Sfx at={0.3} name="pop" volume={0.18} />
      <Sfx at={2.9} name="snip" volume={0.2} />
      <Sfx at={3.75} name="whoosh" volume={0.14} />
      <Sfx at={4.6} name="pop" volume={0.18} />
      <Sfx at={5.64} name="click" volume={0.14} />
      <Sfx at={6.3} name="click" volume={0.14} />
      <Sfx at={6.95} name="click" volume={0.14} />
      <Sfx at={8.6} name="whoosh" volume={0.18} />
      <Sfx at={9.6} name="ping" volume={0.2} />
    </>
  );
};
