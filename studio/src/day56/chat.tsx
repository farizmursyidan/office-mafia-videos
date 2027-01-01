import React from 'react';
import {Easing, interpolate} from 'remotion';
import {FLOOR, SK, Txt} from './stick';

/* Props for Day 56, "The Planning Chat": a big team-chat screen on an easel, member rows, task chips. */
export const POP = Easing.bezier(0.3, 1.4, 0.5, 1);

/** The chat screen: white card with a navy header bar, on an easel down to the floor */
export const ChatPanel: React.FC<{x: number; y: number; w: number; h: number; title: string; p?: number; legs?: boolean; children?: React.ReactNode}> = ({x, y, w, h, title, p = 1, legs = true, children}) => {
  if (p <= 0) return null;
  const cx = x + w / 2;
  const cy = y + h;
  return (
    <g opacity={Math.min(1, p * 1.4)} transform={`translate(${cx} ${cy}) scale(${0.85 + 0.15 * p}) translate(${-cx} ${-cy})`}>
      {legs ? <path d={`M${x + 70},${y + h - 10} L${x + 40},${FLOOR + 2} M${x + w - 70},${y + h - 10} L${x + w - 40},${FLOOR + 2}`} stroke={SK.ink} strokeWidth={12} strokeLinecap="round" /> : null}
      <rect x={x + 14} y={y + 16} width={w} height={h} rx={18} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
      <rect x={x} y={y} width={w} height={h} rx={18} fill={SK.white} stroke={SK.ink} strokeWidth={9} />
      <path d={`M${x + 5},${y + 18} Q${x + 5},${y + 5} ${x + 18},${y + 5} H${x + w - 18} Q${x + w - 5},${y + 5} ${x + w - 5},${y + 18} V${y + 76} H${x + 5} Z`} fill={SK.navy} />
      <path d={`M${x},${y + 76} H${x + w}`} stroke={SK.ink} strokeWidth={8} />
      {/* chat bubble icon in the header */}
      <path d={`M${x + 30},${y + 24} h40 a8,8 0 0 1 8,8 v18 a8,8 0 0 1 -8,8 h-24 l-12,10 v-10 h-4 a8,8 0 0 1 -8,-8 v-18 a8,8 0 0 1 8,-8 Z`} fill={SK.white} stroke={SK.ink} strokeWidth={4} />
      <Txt x={x + 96} y={y + 52} size={34} color={SK.white}>
        {title}
      </Txt>
      {children}
    </g>
  );
};

/** A round avatar: a small white head on a coloured body */
export const Avatar: React.FC<{x: number; y: number; color: string; r?: number; dashed?: boolean; opacity?: number}> = ({x, y, color, r = 27, dashed, opacity = 1}) => (
  <g opacity={opacity}>
    {dashed ? (
      <circle cx={x} cy={y} r={r} fill="none" stroke="#8d897d" strokeWidth={5} strokeDasharray="8 7" />
    ) : (
      <>
        <circle cx={x} cy={y} r={r} fill={color} stroke={SK.ink} strokeWidth={5} />
        <circle cx={x} cy={y - r * 0.18} r={r * 0.42} fill={SK.white} stroke={SK.ink} strokeWidth={3} />
      </>
    )}
  </g>
);

/** One member row: avatar and a name; hl draws an amber highlight behind it */
export const Member: React.FC<{x: number; y: number; w: number; color: string; name: string; p?: number; hl?: number; dashed?: boolean; nameColor?: string}> = ({x, y, w, color, name, p = 1, hl = 0, dashed, nameColor}) => {
  if (p <= 0) return null;
  return (
    <g opacity={Math.min(1, p * 1.5)} transform={`translate(${(1 - p) * -30} 0)`}>
      {hl > 0 ? <rect x={x} y={y - 30} width={w * hl} height={60} rx={12} fill={SK.amber} opacity={0.85} /> : null}
      {dashed ? <rect x={x + 4} y={y - 28} width={w - 8} height={56} rx={12} fill="none" stroke="#8d897d" strokeWidth={4} strokeDasharray="10 8" /> : null}
      <Avatar x={x + 40} y={y} color={color} dashed={dashed} />
      <Txt x={x + 84} y={y + 12} size={34} weight={800} color={nameColor ?? (dashed ? '#8d897d' : SK.ink)}>
        {name}
      </Txt>
    </g>
  );
};

/** An amber task chip */
export const Chip: React.FC<{x: number; y: number; text: string; p: number; w?: number}> = ({x, y, text, p, w = 120}) => {
  if (p <= 0) return null;
  const s = interpolate(p, [0, 1], [0.5, 1]);
  return (
    <g opacity={Math.min(1, p * 1.5)} transform={`translate(${x + w / 2} ${y}) scale(${s}) translate(${-(x + w / 2)} ${-y})`}>
      <rect x={x} y={y - 22} width={w} height={44} rx={10} fill={SK.amber} stroke={SK.ink} strokeWidth={5} />
      <Txt x={x + w / 2} y={y + 9} size={23} anchor="middle">
        {text}
      </Txt>
    </g>
  );
};

/** A small phone held in a hand */
export const Phone: React.FC<{x: number; y: number; rot?: number; glow?: number}> = ({x, y, rot = 0, glow = 0}) => (
  <g transform={`rotate(${rot} ${x} ${y})`}>
    <rect x={x - 24} y={y - 44} width={48} height={84} rx={9} fill={SK.ink} stroke={SK.ink} strokeWidth={4} />
    <rect x={x - 18} y={y - 37} width={36} height={66} rx={4} fill={glow > 0 ? '#8fb0d8' : SK.screen} />
  </g>
);
