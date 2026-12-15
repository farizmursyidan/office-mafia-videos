import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, useT} from './kit';
import {Shell} from './shell';
import {Desk, FLOOR, Hand, Laptop, Loop, Person, SK, Txt, handAt, useT2} from './stick';

/* 1. Hook. Frame 0: you (red) at your laptop, the boss (navy) typing on his phone, a wall clock at 4:59.
   "sent you a quick task": the laptop lights up with "Quick task? Only 1 hour." The clock clicks to 5:00.
   "It's five PM": the clock gets circled in red. "Off for the holidays tomorrow": your HOLIDAY suitcase drops in,
   you go worried, the boss looks smug. */
export const POP = Easing.bezier(0.3, 1.4, 0.5, 1);

/** Wall clock. h and m are the hand angles in degrees (0 = 12 o'clock). */
export const Clock: React.FC<{x: number; y: number; r?: number; h: number; m: number}> = ({x, y, r = 76, h, m}) => {
  const hand = (deg: number, len: number, w: number) => {
    const a = ((deg - 90) * Math.PI) / 180;
    return <path d={`M${x},${y} L${x + Math.cos(a) * len},${y + Math.sin(a) * len}`} stroke={SK.ink} strokeWidth={w} strokeLinecap="round" />;
  };
  return (
    <g>
      <circle cx={x + 12} cy={y + 14} r={r} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
      <circle cx={x} cy={y} r={r} fill={SK.white} stroke={SK.ink} strokeWidth={10} />
      {Array.from({length: 12}, (_, i) => {
        const a = (i * 30 * Math.PI) / 180;
        const r1 = r - 14;
        const r2 = i % 3 === 0 ? r - 30 : r - 22;
        return <path key={i} d={`M${x + Math.sin(a) * r1},${y - Math.cos(a) * r1} L${x + Math.sin(a) * r2},${y - Math.cos(a) * r2}`} stroke={SK.ink} strokeWidth={i % 3 === 0 ? 7 : 4} strokeLinecap="round" />;
      })}
      {hand(h, r * 0.5, 10)}
      {hand(m, r * 0.74, 7)}
      <circle cx={x} cy={y} r={8} fill={SK.red} />
    </g>
  );
};

/** Holiday suitcase standing on the floor, centred on x */
export const Suitcase: React.FC<{x: number; y?: number; w?: number; label?: string}> = ({x, y = FLOOR, w = 210, label = 'HOLIDAY'}) => {
  const h = w * 0.78;
  return (
    <g>
      <rect x={x - w / 2 + 14} y={y - h + 10} width={w} height={h - 10} rx={18} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
      <path d={`M${x - 40},${y - h} V${y - h - 38} H${x + 40} V${y - h}`} fill="none" stroke={SK.ink} strokeWidth={10} strokeLinejoin="round" />
      <rect x={x - w / 2} y={y - h} width={w} height={h - 8} rx={18} fill={SK.red} stroke={SK.ink} strokeWidth={9} />
      <path d={`M${x - w / 2 + 40},${y - h + 4} V${y - 12} M${x + w / 2 - 40},${y - h + 4} V${y - 12}`} stroke={SK.ink} strokeWidth={6} opacity={0.5} />
      <rect x={x - w / 2 + 22} y={y - h / 2 - 32} width={w - 44} height={56} rx={8} fill={SK.white} stroke={SK.ink} strokeWidth={6} />
      <Txt x={x} y={y - h / 2 + 8} size={Math.round(w * 0.155)} anchor="middle">
        {label}
      </Txt>
    </g>
  );
};

export const Hook: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  // boss thumbs his phone, then lowers it
  const typing = t2 < 0.4 ? Math.sin(t2 * 40) * 8 : 0;
  const down = interpolate(t2, [2.0, 2.4], [0, 1], CL);
  const bossFront = {x: interpolate(down, [0, 1], [130, 74]), y: interpolate(down, [0, 1], [70 + typing, 270])};
  const phone = handAt(880, FLOOR - 10, 0.62, -1, bossFront);
  const lit = t >= 0.4;
  const msg = interpolate(t, [0.4, 0.7], [0, 1], {...CL, easing: POP});
  const minute = t < 2.4 ? -6 : 0;
  const ring = interpolate(t, [2.55, 3.1], [0, 1], {...CL, easing: INOUT});
  const drop = interpolate(t, [3.55, 4.0], [0, 1], {...CL, easing: POP});
  const youMood = t2 < 0.5 ? 'flat' : t2 < 3.6 ? 'worried' : 'sad';
  return (
    <>
      <Shell
        hook={{lines: ['A "quick task" at 5 PM', 'before YOUR holiday'], hl: 'YOUR', until: 5.5}}
        shots={[
          {t: 0, x: 540, y: 820, z: 1.03},
          {t: 2.3, x: 540, y: 780, z: 1.05},
          {t: 3.4, x: 540, y: 820, z: 1.0},
          {t: 5.8, x: 540, y: 820, z: 1.03},
        ]}
        caps={[
          {text: 'Your boss just sent you a quick task.', start: 0.0, end: 2.45, key: 'quick task.', se: 2.16},
          {text: "It's 5 PM, and you're off for the holidays tomorrow.", start: 2.54, end: 5.7, key: '5 PM, holidays', se: 5.31},
        ]}
      >
        <Clock x={560} y={590} h={150 + (minute < 0 ? -0.5 : 0)} m={minute} />
        <Loop cx={560} cy={590} rx={112} ry={108} p={ring} />
        {/* you at your desk */}
        <Person x={230} shirt={SK.red} facing={1} mood={youMood} look={0.5} brow={t2 > 0.5 ? 0.5 : 0} seed={1} />
        <Desk x={70} w={440} top={930} />
        <Laptop x={300} y={926} w={330} lit={lit}>
          {msg > 0 ? (
            <g opacity={msg}>
              <Txt x={300} y={778} size={24} anchor="middle" color={SK.amber} weight={800}>
                BOSS, 4:59 PM
              </Txt>
              <Txt x={300} y={828} size={40} anchor="middle" color={SK.white}>
                Quick task?
              </Txt>
              <Txt x={300} y={874} size={34} anchor="middle" color={SK.glow} weight={800}>
                Only 1 hour.
              </Txt>
            </g>
          ) : null}
        </Laptop>
        {/* the suitcase for tomorrow */}
        {drop > 0 ? (
          <g transform={`translate(0 ${(1 - drop) * -520})`} opacity={Math.min(1, drop * 2)}>
            <Suitcase x={640} />
          </g>
        ) : null}
        {/* boss with phone */}
        <Person x={880} shirt={SK.navy} facing={-1} front={bossFront} mood={t2 < 3.6 ? 'flat' : 'smug'} look={-0.3} seed={2} />
        {down < 1 ? (
          <g opacity={1 - down}>
            <rect x={phone.x - 30} y={phone.y - 78} width={52} height={88} rx={10} fill={SK.ink} />
            <rect x={phone.x - 24} y={phone.y - 72} width={40} height={66} rx={5} fill={t < 0.4 ? SK.glow : SK.screen} />
            <Hand p={phone} />
          </g>
        ) : null}
      </Shell>
      <Sfx at={0.1} name="click" volume={0.12} />
      <Sfx at={0.4} name="ping" volume={0.22} />
      <Sfx at={2.4} name="click" volume={0.18} />
      <Sfx at={2.55} name="snip" volume={0.18} />
      <Sfx at={3.55} name="whoosh" volume={0.14} />
      <Sfx at={3.95} name="hit" volume={0.2} />
    </>
  );
};
