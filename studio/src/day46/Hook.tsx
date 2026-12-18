import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {FLOOR, HANG_F, Hand, Loop, Person, SK, Txt, handAt, useT2} from './stick';

/* 1. Hook. Frame 0: Alex (green) is already walking out on the right with a box of his things; you (red) watch.
   "All their work landed on your desk": Alex's folders drop one by one onto a pile next to you.
   "And nobody said a word about your pay": a PAY slip on the wall reads "Change: none" and gets circled in red,
   you go sad. */
export const POP = Easing.bezier(0.3, 1.4, 0.5, 1);

/** One work folder lying flat in a pile: coloured tab, white body. */
export const Folder: React.FC<{x: number; y: number; w?: number; tab?: string}> = ({x, y, w = 190, tab = SK.green}) => (
  <g>
    <rect x={x} y={y} width={w} height={40} rx={6} fill={SK.white} stroke={SK.ink} strokeWidth={6} />
    <rect x={x + 14} y={y + 8} width={46} height={24} rx={4} fill={tab} stroke={SK.ink} strokeWidth={4} />
  </g>
);

/** The pile of folders by your side. n can be fractional: the newest folder drops in from above. */
export const Pile: React.FC<{x: number; n: number; max?: number; w?: number; tab?: string}> = ({x, n, max = 7, w = 190, tab}) => (
  <g>
    {Array.from({length: max}, (_, i) => {
      const p = Math.max(0, Math.min(1, n - i));
      if (p <= 0) return null;
      const y = FLOOR - 10 - 44 * (i + 1);
      const drop = interpolate(p, [0, 1], [-260, 0], {...CL, easing: Easing.in(Easing.quad)});
      return (
        <g key={i} opacity={Math.min(1, p * 3)} transform={`translate(${(i % 2) * 8 - 4} ${drop})`}>
          <Folder x={x} y={y} w={w} tab={tab} />
        </g>
      );
    })}
  </g>
);

const YX = 210;
const PX = 330;
const SX = 560;
const SW = 420;

export const Hook: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  // Alex walks toward the right edge, waving, and fades out before he reaches it
  const ax = interpolate(t2, [0, 2.2], [800, 930], CL);
  const aOut = interpolate(t, [1.7, 2.3], [1, 0], CL);
  const wave = Math.sin(t2 * 9) * 26;
  const pile = interpolate(t, [1.75, 3.55], [0, 7], CL);
  const slip = interpolate(t, [3.9, 4.25], [0, 1], {...CL, easing: POP});
  const none = interpolate(t, [4.6, 4.9], [0, 1], CL);
  const ring = interpolate(t, [5.0, 5.5], [0, 1], {...CL, easing: INOUT});
  const youMood = t2 < 1.7 ? 'shock' : t2 < 4.6 ? 'worried' : 'sad';
  const box = handAt(ax, FLOOR - 10, 0.62, 1, HANG_F);
  return (
    <>
      <Shell
        hook={{lines: ['Their job is now YOURS', 'Your pay? Same.'], hl: 'YOURS', until: 6.2}}
        shots={[
          {t: 0, x: 560, y: 820, z: 1.03},
          {t: 1.8, x: 520, y: 820, z: 1.05},
          {t: 4.0, x: 560, y: 800, z: 1.06},
          {t: 6.4, x: 540, y: 820, z: 1.03},
        ]}
        caps={[
          {text: 'Your teammate just quit.', start: 0.0, end: 1.65, key: 'quit.', se: 1.31},
          {text: 'All their work landed on your desk.', start: 1.73, end: 3.85, key: 'your desk.', se: 3.68},
          {text: 'And nobody said a word about your pay.', start: 3.89, end: 6.4, key: 'your pay.', se: 5.98},
        ]}
      >
        {/* pay slip on the wall */}
        {slip > 0 ? (
          <g opacity={slip} transform={`translate(${SX + SW / 2} 560) scale(${0.85 + 0.15 * slip}) translate(${-(SX + SW / 2)} -560)`}>
            <rect x={SX + 12} y={462} width={SW} height={200} rx={14} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
            <rect x={SX} y={450} width={SW} height={200} rx={14} fill={SK.white} stroke={SK.ink} strokeWidth={8} />
            <path d={`M${SX + 4},${454} H${SX + SW - 4} V${514} H${SX + 4} Z`} fill={SK.navy} />
            <path d={`M${SX + 4},${516} H${SX + SW - 4}`} stroke={SK.ink} strokeWidth={6} />
            <Txt x={SX + 28} y={496} size={32} color={SK.white}>
              YOUR PAY
            </Txt>
            <Txt x={SX + SW - 28} y={496} size={30} anchor="end" color={SK.glow}>
              January
            </Txt>
            <Txt x={SX + 34} y={564} size={36} weight={800}>
              Workload: doubled
            </Txt>
            <Txt x={SX + 60} y={623} size={30} color={SK.red} opacity={none}>
              Change: none
            </Txt>
          </g>
        ) : null}
        <Loop cx={SX + 178} cy={613} rx={180} ry={32} p={ring} />
        <Pile x={PX} n={pile} />
        <Person x={YX} shirt={SK.red} facing={1} mood={youMood} brow={t2 > 1.7 ? 0.6 : 0} look={t2 < 1.7 ? 0.6 : 0.3} seed={1} />
        <g opacity={aOut}>
          <Person x={ax} shirt={SK.green} facing={1} walk={t2 * 9} back={{x: -60 + wave * 0.4, y: -210 - wave * 0.5}} mood="smile" look={-0.4} seed={3} />
          <rect x={box.x - 60} y={box.y - 6} width={120} height={86} rx={6} fill={SK.shade} stroke={SK.ink} strokeWidth={6} />
          <path d={`M${box.x - 60},${box.y + 18} H${box.x + 60}`} stroke={SK.ink} strokeWidth={5} />
          <Hand p={box} />
        </g>
      </Shell>
      <Sfx at={0.05} name="whoosh" volume={0.1} />
      <Sfx at={1.8} name="blip" volume={0.12} />
      <Sfx at={2.4} name="blip" volume={0.12} />
      <Sfx at={3.0} name="blip" volume={0.12} />
      <Sfx at={3.9} name="hit" volume={0.24} />
      <Sfx at={5.0} name="snip" volume={0.16} />
    </>
  );
};
