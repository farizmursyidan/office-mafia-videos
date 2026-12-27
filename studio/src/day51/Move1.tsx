import React from 'react';
import {interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, useT} from './kit';
import {Shell} from './shell';
import {POP, Sticky} from './Hook';
import {Bubble, Person, SK, Txt, useT2} from './stick';

/* 3. Move one. A January calendar hangs between you and your boss. The bad version, a grey FOREVER? note under it,
   gets scribbled out; an amber JAN TRIAL stamp replaces it. As you ask, the five Fridays light up amber one by one;
   on "If anything slips, I'm back in" the last Friday turns red and the stamp becomes TRIAL ENDS JAN 29 and the boss nods. */

const CX = 310;
const CY = 610;
const CW = 60;
const CH = 50;

/** Day number for a grid cell (Mon first, January 2027 starts on a Friday). */
const dayOf = (r: number, c: number) => r * 7 + c - 3;

export const Calendar: React.FC<{fri: number[]; end: number}> = ({fri, end}) => (
  <g>
    <rect x={CX + 12} y={CY + 16} width={460} height={370} rx={14} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
    <rect x={CX} y={CY} width={460} height={370} rx={14} fill={SK.white} stroke={SK.ink} strokeWidth={8} />
    <path d={`M${CX + 4},${CY + 4} H${CX + 456} V${CY + 70} H${CX + 4} Z`} fill={SK.red} />
    <path d={`M${CX},${CY + 72} H${CX + 460}`} stroke={SK.ink} strokeWidth={7} />
    <Txt x={CX + 230} y={CY + 52} size={40} anchor="middle" color={SK.white}>
      JANUARY
    </Txt>
    {Array.from({length: 5}, (_, r) =>
      Array.from({length: 7}, (_, c) => {
        const d = dayOf(r, c);
        if (d < 1 || d > 31) return null;
        const x = CX + 20 + c * CW;
        const y = CY + 88 + r * CH;
        const isFri = c === 4;
        const p = isFri ? fri[r] ?? 0 : 0;
        const last = isFri && r === 4 && end > 0.5;
        return (
          <g key={`${r}-${c}`}>
            {p > 0 ? <rect x={x + 4} y={y + 2} width={CW - 8} height={CH - 6} rx={8} fill={last ? SK.red : SK.amber} stroke={SK.ink} strokeWidth={4} opacity={p} transform={`translate(${x + CW / 2} ${y + CH / 2}) scale(${0.6 + 0.4 * p}) translate(${-x - CW / 2} ${-y - CH / 2})`} /> : null}
            <Txt x={x + CW / 2} y={y + 36} size={28} anchor="middle" weight={800} color={last ? SK.white : isFri ? SK.ink : '#6d6a60'}>
              {d}
            </Txt>
          </g>
        );
      }),
    )}
  </g>
);

/** Rubber stamp tag. */
export const Stamp: React.FC<{x: number; y: number; text: string; s?: number; rot?: number; color?: string; w?: number}> = ({x, y, text, s = 1, rot = 0, color = SK.amber, w = 300}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-w / 2} y={-34} width={w} height={68} rx={12} fill={color} stroke={SK.ink} strokeWidth={7} />
    <Txt x={0} y={14} size={40} anchor="middle">
      {text}
    </Txt>
  </g>
);

export const Move1: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const bad = interpolate(t, [0.5, 0.8], [0, 1], {...CL, easing: POP}) * interpolate(t, [1.75, 1.9], [1, 0], CL);
  const strike = interpolate(t, [1.1, 1.6], [0, 1], {...CL, easing: INOUT});
  const stamp = interpolate(t, [1.85, 2.15], [0, 1], {...CL, easing: POP});
  const fri = [0, 1, 2, 3, 4].map((i) => interpolate(t, [3.0 + i * 0.35, 3.25 + i * 0.35], [0, 1], {...CL, easing: POP}));
  const end = interpolate(t, [5.3, 5.6], [0, 1], {...CL, easing: POP});
  const ask = interpolate(t, [2.7, 3.0], [0, 1], {...CL, easing: POP}) * interpolate(t, [4.98, 5.1], [1, 0], CL);
  const ask2 = interpolate(t, [5.12, 5.4], [0, 1], {...CL, easing: POP});
  const talk = t2 > 2.7 && t2 < 6.5 ? Math.sin(t2 * 9) * 18 : 0;
  const nod = t2 > 5.9;
  return (
    <>
      <Shell
        label={{n: 'MOVE 1', title: 'Offer a trial'}}
        shots={[
          {t: 0, x: 540, y: 840, z: 1.04},
          {t: 2.6, x: 540, y: 820, z: 1.0},
          {t: 5.2, x: 560, y: 820, z: 1.03},
          {t: 7.3, x: 560, y: 820, z: 1.05},
        ]}
        caps={[
          {text: 'Move one: offer a trial.', start: 0.44, end: 2.62, key: 'trial.', se: 1.98},
          {text: '"Can we try Fridays from home through January?', start: 2.68, end: 5.06, key: 'January?', se: 4.94},
          {text: 'If anything slips, I\'m back in."', start: 5.1, end: 7.3, key: 'back in."', se: 6.46},
        ]}
      >
        <Calendar fri={fri} end={end} />
        {bad > 0 ? (
          <g opacity={bad}>
            <Sticky x={540} y={1060} w={240} text="FOREVER?" fill={SK.shade} size={36} rot={-3} />
            <g transform="rotate(-3 540 1060)">
              <path d="M410,1046 C470,1030 560,1070 670,1040" fill="none" stroke={SK.red} strokeWidth={12} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - strike} />
            </g>
          </g>
        ) : null}
        {stamp > 0 && end < 0.5 ? <Stamp x={540} y={1060} text="JAN TRIAL" s={1.5 - 0.5 * stamp} rot={-6} w={270} /> : null}
        {end >= 0.5 ? <Stamp x={540} y={1060} text="TRIAL ENDS JAN 29" s={1.3 - 0.3 * Math.min(1, (end - 0.5) * 2)} rot={-6} w={420} color={SK.red} /> : null}
        <Person x={150} shirt={SK.red} facing={1} front={{x: 90 + talk * 0.5, y: 160 - talk}} mood={t2 < 1.9 ? 'flat' : 'smile'} look={0.3} seed={1} />
        <Person x={930} shirt={SK.navy} facing={-1} front={nod ? {x: 150, y: 120} : undefined} mood={nod ? 'smile' : 'flat'} brow={t2 > 3.0 && t2 < 5.9 ? 0.5 : 0} look={-0.3} seed={2} />
        <Bubble x={60} y={436} w={760} h={150} tx={190} ty={590} p={ask}>
          <Txt x={440} y={498} size={38} anchor="middle">
            Can we try Fridays from home
          </Txt>
          <Txt x={440} y={552} size={38} anchor="middle" color={SK.red}>
            through January?
          </Txt>
        </Bubble>
        <Bubble x={60} y={436} w={760} h={110} tx={190} ty={590} p={ask2}>
          <Txt x={440} y={506} size={40} anchor="middle">
            If anything slips, I'm back in.
          </Txt>
        </Bubble>
      </Shell>
      <Sfx at={0.5} name="pop" volume={0.16} />
      <Sfx at={1.1} name="snip" volume={0.2} />
      <Sfx at={1.85} name="hit" volume={0.2} />
      <Sfx at={2.7} name="pop" volume={0.18} />
      {[0, 1, 2, 3, 4].map((i) => (
        <Sfx key={i} at={3.0 + i * 0.35} name="blip" volume={0.1} />
      ))}
      <Sfx at={5.12} name="pop" volume={0.16} />
      <Sfx at={5.3} name="ring" volume={0.14} />
    </>
  );
};
