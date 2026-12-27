import React from 'react';
import {interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {POP} from './Hook';
import {Bubble, Check, Person, SK, Txt, useT2} from './stick';

/* 4. Move two. Your boss's inbox is on the wall screen. The bad version: an empty inbox with "No news?" in grey,
   scribbled out. Then you say the line, and Friday updates drop in one under the other, each at 4:00 PM with a
   green tick; the first one gets an amber highlight and the boss smiles. */

const IX = 290;
const IY = 620;
const IW = 500;

const Mail: React.FC<{y: number; p: number; label: string; hl?: boolean}> = ({y, p, label, hl}) =>
  p <= 0 ? null : (
    <g opacity={p} transform={`translate(${(1 - p) * -60} 0)`}>
      <rect x={IX + 24} y={y} width={IW - 48} height={70} rx={10} fill={hl ? SK.amber : SK.white} stroke={SK.ink} strokeWidth={5} />
      <Txt x={IX + 46} y={y + 46} size={30}>
        {label}
      </Txt>
      <Txt x={IX + 280} y={y + 46} size={28} weight={800}>
        Update
      </Txt>
      <Check x={IX + 412} y={y + 40} p={p} color={SK.green} s={0.7} />
    </g>
  );

export const Move2: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const empty = interpolate(t, [0.5, 0.8], [0, 1], {...CL, easing: OUT}) * interpolate(t, [2.0, 2.2], [1, 0], CL);
  const strike = interpolate(t, [1.2, 1.7], [0, 1], {...CL, easing: INOUT});
  const say = interpolate(t, [3.15, 3.45], [0, 1], {...CL, easing: POP});
  const mails = [0, 1, 2].map((i) => interpolate(t, [3.7 + i * 0.5, 4.0 + i * 0.5], [0, 1], {...CL, easing: OUT}));
  const talk = t2 > 3.15 && t2 < 5.5 ? Math.sin(t2 * 9) * 18 : 0;
  const happy = t2 > 4.6;
  return (
    <>
      <Shell
        label={{n: 'MOVE 2', title: 'Show what they get'}}
        shots={[
          {t: 0, x: 540, y: 820, z: 1.03},
          {t: 2.8, x: 540, y: 820, z: 1.0},
          {t: 6.4, x: 540, y: 830, z: 1.05},
        ]}
        caps={[
          {text: "Move two: tell your boss what they'll see.", start: 0.46, end: 3.08, key: "they'll see.", se: 2.6},
          {text: '"My update\'s in your inbox by four every Friday."', start: 3.12, end: 6.4, key: 'four Friday."', se: 5.44},
        ]}
      >
        {/* wall screen with the boss's inbox */}
        <rect x={IX + 12} y={IY + 16} width={IW} height={340} rx={14} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
        <rect x={IX} y={IY} width={IW} height={340} rx={14} fill={SK.white} stroke={SK.ink} strokeWidth={8} />
        <path d={`M${IX + 4},${IY + 4} H${IX + IW - 4} V${IY + 66} H${IX + 4} Z`} fill={SK.navy} />
        <path d={`M${IX},${IY + 68} H${IX + IW}`} stroke={SK.ink} strokeWidth={7} />
        <Txt x={IX + IW / 2} y={IY + 48} size={36} anchor="middle" color={SK.white}>
          BOSS'S INBOX
        </Txt>
        {empty > 0 ? (
          <g opacity={empty}>
            <Txt x={IX + IW / 2} y={IY + 200} size={50} anchor="middle" color="#8a867a">
              No news?
            </Txt>
            <path d={`M${IX + 120},${IY + 188} C${IX + 200},${IY + 170} ${IX + 300},${IY + 204} ${IX + 380},${IY + 180}`} fill="none" stroke={SK.red} strokeWidth={12} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - strike} />
          </g>
        ) : null}
        <Mail y={IY + 88} p={mails[0]} label="FRI 4:00 PM" hl />
        <Mail y={IY + 172} p={mails[1]} label="FRI 4:00 PM" />
        <Mail y={IY + 256} p={mails[2]} label="FRI 4:00 PM" />
        <Person x={150} shirt={SK.red} facing={1} front={{x: 90 + talk * 0.5, y: 160 - talk}} mood={t2 < 3.1 ? 'flat' : 'smile'} look={0.3} seed={1} />
        <Person x={930} shirt={SK.navy} facing={-1} front={happy ? {x: 150, y: 120} : undefined} mood={t2 < 1.8 ? 'worried' : happy ? 'smile' : 'flat'} look={-0.3} seed={2} />
        <Bubble x={60} y={436} w={760} h={150} tx={190} ty={590} p={say}>
          <Txt x={440} y={498} size={38} anchor="middle">
            My update's in your inbox
          </Txt>
          <Txt x={440} y={552} size={38} anchor="middle" color={SK.red}>
            by four every Friday.
          </Txt>
        </Bubble>
      </Shell>
      <Sfx at={0.5} name="blip" volume={0.12} />
      <Sfx at={1.2} name="snip" volume={0.2} />
      <Sfx at={3.15} name="pop" volume={0.18} />
      {[0, 1, 2].map((i) => (
        <Sfx key={i} at={3.7 + i * 0.5} name="send" volume={0.12} />
      ))}
      <Sfx at={4.6} name="ring" volume={0.14} />
    </>
  );
};
