import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {Loop, Person, SK, Txt, useT2} from './stick';

/* 1. Hook. Frame 0: a LEAVE REQUESTS board on the wall with your card (asked Dec 2) marked PENDING. You (red) stand
   by it, your coworker Jo (green) walks in from the right. "Your coworker asked after you": Jo's card slides onto
   the board (asked Dec 5) and both dates get compared. "Their leave just got approved": a green APPROVED stamp hits
   Jo's card, your PENDING gets circled in red, you go sad and Jo looks smug. */
export const POP = Easing.bezier(0.3, 1.4, 0.5, 1);

/** Status tag: grey PENDING, green APPROVED */
export const Tag: React.FC<{x: number; y: number; kind: 'pending' | 'approved'; s?: number; rot?: number}> = ({x, y, kind, s = 1, rot = 0}) => {
  const w = kind === 'pending' ? 206 : 236;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <rect x={-w / 2} y={-30} width={w} height={60} rx={12} fill={kind === 'pending' ? SK.shade : SK.green} stroke={SK.ink} strokeWidth={7} />
      <Txt x={0} y={13} size={36} anchor="middle" color={kind === 'pending' ? SK.ink : SK.white}>
        {kind === 'pending' ? 'PENDING' : 'APPROVED'}
      </Txt>
    </g>
  );
};

/** One leave request card: a name chip, the date it was asked, and room for a status tag on the right. */
export const LeaveCard: React.FC<{x: number; y: number; name: string; color: string; asked: string; w?: number}> = ({x, y, name, color, asked, w = 420}) => (
  <g>
    <rect x={x + 8} y={y + 10} width={w} height={120} rx={14} fill="#000" opacity={0.3} filter="url(#sk-shadow)" />
    <rect x={x} y={y} width={w} height={120} rx={14} fill={SK.white} stroke={SK.ink} strokeWidth={7} />
    <rect x={x + 18} y={y + 18} width={110} height={44} rx={10} fill={color} stroke={SK.ink} strokeWidth={5} />
    <Txt x={x + 73} y={y + 50} size={30} anchor="middle" color={SK.white}>
      {name}
    </Txt>
    <Txt x={x + 22} y={y + 104} size={30} weight={800}>
      {asked}
    </Txt>
  </g>
);

const BX = 300;
const BW = 480;

export const Hook: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  // Jo walks in from the right edge and stops by the board
  const jx = interpolate(t2, [0, 1.6], [985, 905], {...CL, easing: OUT});
  const walking = t2 < 1.6;
  const card2 = interpolate(t, [2.35, 2.8], [0, 1], {...CL, easing: POP});
  const dates = interpolate(t, [3.2, 3.6], [0, 1], {...CL, easing: INOUT});
  const stamp = interpolate(t, [4.8, 5.1], [0, 1], {...CL, easing: POP});
  const ring = interpolate(t, [5.15, 5.65], [0, 1], {...CL, easing: INOUT});
  const pend = 1 + Math.sin(t * 5) * 0.03;
  const youMood = t2 < 2.3 ? 'flat' : t2 < 4.8 ? 'worried' : 'sad';
  const point = interpolate(t2, [4.9, 5.2], [0, 1], {...CL, easing: OUT});
  return (
    <>
      <Shell
        hook={{lines: ['YOU asked first.', 'They got approved.'], hl: 'YOU', until: 6.1}}
        shots={[
          {t: 0, x: 540, y: 820, z: 1.03},
          {t: 2.3, x: 540, y: 800, z: 1.05},
          {t: 4.7, x: 560, y: 800, z: 1.06},
          {t: 6.6, x: 540, y: 820, z: 1.03},
        ]}
        caps={[
          {text: 'Your holiday leave is still pending.', start: 0.0, end: 2.25, key: 'pending.', se: 1.76},
          {text: 'Your coworker asked after you.', start: 2.33, end: 4.2, key: 'after you.', se: 3.92},
          {text: 'And their leave just got approved.', start: 4.27, end: 6.5, key: 'approved.', se: 5.87},
        ]}
      >
        {/* the leave board */}
        <rect x={BX + 14} y={452} width={BW} height={560} rx={16} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
        <rect x={BX} y={440} width={BW} height={560} rx={16} fill="#d9cfb4" stroke={SK.ink} strokeWidth={9} />
        <rect x={BX + 60} y={462} width={BW - 120} height={62} rx={10} fill={SK.navy} stroke={SK.ink} strokeWidth={6} />
        <Txt x={BX + BW / 2} y={506} size={38} anchor="middle" color={SK.white}>
          HOLIDAY LEAVE
        </Txt>
        <LeaveCard x={BX + 30} y={560} name="YOU" color={SK.red} asked="Asked Dec 2" />
        <Tag x={BX + 340} y={642} kind="pending" s={0.78 * pend} />
        {card2 > 0 ? (
          <g opacity={card2} transform={`translate(${(1 - card2) * 160} 0)`}>
            <LeaveCard x={BX + 30} y={760} name="JO" color={SK.green} asked="Asked Dec 5" />
          </g>
        ) : null}
        {dates > 0 ? (
          <>
            <path d={`M${BX + 30},${668} h170`} stroke={SK.amber} strokeWidth={10} strokeLinecap="round" opacity={0.85} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - dates} />
            <path d={`M${BX + 30},${868} h170`} stroke={SK.amber} strokeWidth={10} strokeLinecap="round" opacity={0.85} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - dates} />
          </>
        ) : null}
        {stamp > 0 ? <Tag x={BX + 340} y={842} kind="approved" s={0.78 * (1.5 - 0.5 * stamp)} rot={-6} /> : null}
        <Loop cx={BX + 340} cy={642} rx={110} ry={52} p={ring} />
        {/* you, left of the board */}
        <Person x={170} shirt={SK.red} facing={1} mood={youMood} brow={t2 > 2.3 ? 0.6 : 0} look={t2 < 2.3 ? 0.6 : 0.3} front={{x: 74 + 60 * point, y: 270 - 220 * point}} seed={1} />
        {/* Jo walks in */}
        <Person x={jx} shirt={SK.green} facing={-1} walk={walking ? t2 * 9 : null} mood={t2 < 4.8 ? 'smile' : 'smug'} look={-0.4} seed={3} />
      </Shell>
      <Sfx at={0.05} name="whoosh" volume={0.1} />
      <Sfx at={2.35} name="pop" volume={0.18} />
      <Sfx at={3.2} name="blip" volume={0.12} />
      <Sfx at={4.8} name="hit" volume={0.24} />
      <Sfx at={5.15} name="snip" volume={0.16} />
    </>
  );
};
