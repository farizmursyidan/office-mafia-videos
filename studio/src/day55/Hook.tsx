import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {FLOOR, Hand, Loop, Person, SK, Txt, handAt, useT2} from './stick';

/* 1. Hook. Frame 0: your green teammate shows the purple new hire (NEW badge) a TRAINING PLAN clipboard,
   pointing at it; you (red) watch from the left. On "your boss asked your teammate" an amber TRAINER tag
   pops over the teammate with a red loop. On "you've been here longer" a grey HERE LONGER tag appears
   over you and you go sad. */
export const POP = Easing.bezier(0.3, 1.4, 0.5, 1);
const K = 0.62;
const YX = 195;
const GX = 480;
const NX = 880;

/* a clipboard with a title and lines */
export const Clipboard: React.FC<{x: number; y: number; w?: number; h?: number; title: string; rot?: number}> = ({x, y, w = 160, h = 200, title, rot = 0}) => (
  <g transform={`rotate(${rot} ${x + w / 2} ${y + h / 2})`}>
    <rect x={x + 10} y={y + 12} width={w} height={h} rx={10} fill="#000" opacity={0.3} filter="url(#sk-shadow)" />
    <rect x={x} y={y} width={w} height={h} rx={10} fill="#b98a55" stroke={SK.ink} strokeWidth={8} />
    <rect x={x + 12} y={y + 22} width={w - 24} height={h - 34} rx={4} fill={SK.white} stroke={SK.ink} strokeWidth={5} />
    <rect x={x + w / 2 - 34} y={y - 10} width={68} height={26} rx={6} fill={SK.shade} stroke={SK.ink} strokeWidth={6} />
    <Txt x={x + w / 2} y={y + 62} size={22} anchor="middle">
      {title}
    </Txt>
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M${x + 28},${y + 96 + i * 30} H${x + w - 28 - (i === 2 ? 36 : 0)}`} stroke={SK.shade} strokeWidth={7} strokeLinecap="round" />
    ))}
  </g>
);

/* a small tag floating over someone's head */
export const Tag: React.FC<{cx: number; y: number; w: number; text: string; p: number; fill?: string; color?: string; size?: number}> = ({cx, y, w, text, p, fill = SK.amber, color = SK.ink, size = 34}) => {
  if (p <= 0) return null;
  const s = interpolate(p, [0, 1], [0.6, 1]);
  return (
    <g opacity={Math.min(1, p * 1.5)} transform={`translate(${cx} ${y + 32}) scale(${s}) translate(${-cx} ${-(y + 32)})`}>
      <rect x={cx - w / 2 + 10} y={y + 12} width={w} height={64} rx={10} fill="#000" opacity={0.3} filter="url(#sk-shadow)" />
      <rect x={cx - w / 2} y={y} width={w} height={64} rx={10} fill={fill} stroke={SK.ink} strokeWidth={7} />
      <Txt x={cx} y={y + 32 + size * 0.36} size={size} anchor="middle" color={color}>
        {text}
      </Txt>
    </g>
  );
};

/* the NEW badge on the new hire's chest */
export const Badge: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g>
    <rect x={x - 44} y={y - 22} width={88} height={44} rx={6} fill={SK.white} stroke={SK.ink} strokeWidth={5} />
    <Txt x={x} y={y + 10} size={24} anchor="middle" color={SK.red}>
      NEW
    </Txt>
  </g>
);

export const Hook: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  // green points at the clipboard from frame 0
  const tap = Math.sin(t2 * 9) * 14;
  const gF = {x: 190, y: 160};
  const gB = {x: 210, y: 60 + tap};
  const gh = handAt(GX, FLOOR - 10, K, 1, gF);
  const ghB = handAt(GX, FLOOR - 10, K, 1, gB);
  const nod = Math.sin(t2 * 6) * 0.3;
  const trainer = interpolate(t, [1.9, 2.25], [0, 1], {...CL, easing: POP});
  const ring = interpolate(t, [2.3, 2.9], [0, 1], {...CL, easing: INOUT});
  const longer = interpolate(t, [4.45, 4.8], [0, 1], {...CL, easing: POP});
  const youMood = t2 < 1.9 ? 'flat' : t2 < 4.45 ? 'worried' : 'sad';
  const lean = interpolate(t2, [0, 1.6], [0, 6], {...CL, easing: OUT});
  return (
    <>
      <Shell
        hook={{lines: ['Training the new hire:', 'your teammate. Not YOU'], hl: 'YOU', until: 5.3}}
        shots={[
          {t: 0, x: 560, y: 830, z: 1.04},
          {t: 2.0, x: 600, y: 820, z: 1.06},
          {t: 4.3, x: 520, y: 830, z: 1.04},
          {t: 5.7, x: 520, y: 830, z: 1.05},
        ]}
        caps={[
          {text: 'A new hire starts Monday.', start: 0.05, end: 1.8, key: 'new hire', se: 1.33},
          {text: 'Your boss asked your teammate to train them.', start: 1.85, end: 4.4, key: 'teammate', se: 3.82},
          {text: "You've been here longer.", start: 4.47, end: 5.67, key: 'longer.', se: 5.24},
        ]}
      >
        {/* new hire with badge */}
        <Person x={NX} shirt={SK.purple} facing={-1} mood="smile" look={nod} seed={4} />
        <Badge x={NX - 10} y={830} />
        {/* green teammate with the clipboard */}
        <Person x={GX} shirt={SK.green} facing={1} front={gF} back={gB} mood="smile" lean={lean} seed={3} />
        <Clipboard x={gh.x - 10} y={gh.y - 150} title="TRAINING" />
        <Hand p={gh} />
        <Hand p={ghB} />
        <Tag cx={GX} y={442} w={250} text="TRAINER" p={trainer} />
        <Loop cx={GX} cy={474} rx={150} ry={52} p={ring} color={SK.red} w={8} />
        {/* you */}
        <Person x={YX} shirt={SK.red} facing={1} mood={youMood} look={0.6} brow={t2 > 1.9 ? 0.5 : 0} seed={1} />
        <Tag cx={YX} y={478} w={230} text="HERE LONGER" p={longer} fill={SK.white} color="#55524a" size={26} />
      </Shell>
      <Sfx at={0.1} name="pop" volume={0.16} />
      <Sfx at={1.9} name="ping" volume={0.18} />
      <Sfx at={2.3} name="snip" volume={0.16} />
      <Sfx at={4.45} name="hit" volume={0.2} />
    </>
  );
};
