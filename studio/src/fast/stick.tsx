import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {SANS} from '../theme';

/* Stick-figure look (adapted from the animation-styles skill, style 22) for 1080x1920:
   white round heads, ink limbs, coloured shirts, one hanging lamp in a dim warm room, film grain.
   Characters move "on twos" (12 drawings a second) like hand-drawn animation; camera and text stay smooth. */

export const SK = {
  ink: '#0b0c10',
  white: '#f5f3ec',
  shade: '#b9b5a8',
  wallLit: '#7b7360',
  wall: '#14171f',
  floor: '#22242b',
  amber: '#e8a52a',
  red: '#c8412b',
  navy: '#34507a',
  green: '#4f8a55',
  purple: '#7a4f9a',
  screen: '#1d2733',
  glow: '#ffe7a8',
};
export const FLOOR = 1180;

const hash = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/** scene time stepped on twos, for character motion */
export const useT2 = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const sf = Math.floor(f / 2) * 2;
  return {sf, t2: sf / fps};
};

export type Pt = {x: number; y: number};
export type Mood = 'smile' | 'flat' | 'worried' | 'shock' | 'smug' | 'sad' | 'mad';

// Two-bone limb: elbow or knee between a and b.
const ik = (a: Pt, b: Pt, l1: number, l2: number, side: number): Pt => {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  const d = Math.min(len, l1 + l2 - 0.5);
  const aa = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, l1 * l1 - aa * aa));
  const ux = dx / len;
  const uy = dy / len;
  return {x: a.x + ux * aa - uy * h * side, y: a.y + uy * aa + ux * h * side};
};

/* Canonical skeleton (faces right, origin = between the feet on the floor, unscaled units). */
const SH_Y = -744;
export const HANG_F: Pt = {x: 74, y: 270};
export const HANG_B: Pt = {x: -74, y: 266};

/** Screen position of a hand, given the same props as the person. rel is relative to the shoulder centre. */
export const handAt = (x: number, y: number, k: number, facing: 1 | -1, rel: Pt, lean = 0): Pt => ({
  x: x + facing * k * (lean + rel.x),
  y: y + k * (SH_Y + rel.y),
});
/** Screen position of the head centre */
export const headAt = (x: number, y: number, k: number, facing: 1 | -1, lean = 0): Pt => ({x: x + facing * k * lean * 1.5, y: y + k * (SH_Y - 112)});

type PersonProps = {
  x: number;
  y?: number;
  k?: number;
  shirt: string;
  facing?: 1 | -1;
  front?: Pt;
  back?: Pt;
  walk?: number | null;
  mood?: Mood;
  look?: number;
  brow?: number;
  lean?: number;
  seed?: number;
  sitting?: boolean;
};

export const Figure: React.FC<PersonProps & {shadow?: boolean; t2: number; sf: number}> = ({
  shirt,
  front = HANG_F,
  back = HANG_B,
  walk = null,
  mood = 'flat',
  look = 0,
  brow = 0,
  lean = 0,
  seed = 0,
  shadow,
  t2,
  sf,
  sitting,
}) => {
  const ink = shadow ? '#000' : SK.ink;
  const fill = (c: string) => (shadow ? '#000' : c);
  const walking = walk !== null;
  const phase = walk ?? 0;
  const bob = walking ? Math.abs(Math.sin(phase)) * 10 : Math.sin(t2 * 2.2 + seed) * 3;
  const hip = {x: 0, y: -496 - bob};
  const sh = {x: lean, y: SH_Y - bob};
  const head = {x: lean * 1.5, y: SH_Y - 112 - bob};
  const sw = walking ? Math.sin(phase) * 90 : 0;
  const liftB = walking ? Math.max(0, Math.cos(phase)) * 50 : 0;
  const liftF = walking ? Math.max(0, -Math.cos(phase)) * 50 : 0;
  const footB = sitting ? {x: 150, y: 0} : {x: -40 + sw, y: -liftB};
  const footF = sitting ? {x: 190, y: 0} : {x: 46 - sw, y: -liftF};
  const kneeB = sitting ? {x: 170, y: hip.y + 10} : ik({x: hip.x - 12, y: hip.y}, {x: footB.x, y: footB.y - 22}, 249, 249, -1);
  const kneeF = sitting ? {x: 205, y: hip.y + 10} : ik({x: hip.x + 12, y: hip.y}, {x: footF.x, y: footF.y - 22}, 249, 249, -1);
  const shB = {x: sh.x - 40, y: sh.y + 6};
  const shF = {x: sh.x + 40, y: sh.y + 6};
  const swing = walking ? Math.sin(phase) * 50 : 0;
  const hB = {x: sh.x + back.x - swing, y: sh.y + back.y};
  const hF = {x: sh.x + front.x + swing, y: sh.y + front.y};
  const eB = ik(shB, hB, 150, 150, 1);
  // a hanging front arm bends outward (forward), a raised one keeps the elbow low
  const eF = ik(shF, hF, 150, 150, hF.y - shF.y > 170 ? -1 : 1);
  const st = {fill: 'none', stroke: ink, strokeWidth: 13, strokeLinecap: 'round', strokeLinejoin: 'round'} as const;
  const limb = (a: Pt, m: Pt, b: Pt) => `M${a.x},${a.y} L${m.x},${m.y} L${b.x},${b.y}`;
  const shoe = (ft: Pt, i: number) => (
    <path key={i} d={`M${ft.x + 44},${ft.y} Q${ft.x + 44},${ft.y - 28} ${ft.x + 8},${ft.y - 30} L${ft.x - 26},${ft.y - 30} Q${ft.x - 30},${ft.y} ${ft.x - 30},${ft.y} Z`} fill={fill(SK.white)} stroke={ink} strokeWidth={10} strokeLinejoin="round" />
  );
  const blink = (sf + Math.floor(seed * 23)) % 74 < 4;
  const hx = head.x + look * 8;
  const hy = head.y;
  const browY = hy - 34 - brow * 10;
  const worried = mood === 'worried' || mood === 'sad';
  return (
    <g>
      <path d={limb({x: hip.x - 12, y: hip.y}, kneeB, {x: footB.x, y: footB.y - 22})} {...st} />
      <path d={limb(shB, eB, hB)} {...st} />
      <path d={limb({x: hip.x + 12, y: hip.y}, kneeF, {x: footF.x, y: footF.y - 22})} {...st} />
      <path d={`M${sh.x - 46},${sh.y - 4} L${sh.x + 46},${sh.y - 4} L${hip.x + 32},${hip.y + 14} L${hip.x - 32},${hip.y + 14} Z`} fill={fill(shirt)} stroke={ink} strokeWidth={10} strokeLinejoin="round" />
      {shoe(footB, 0)}
      {shoe(footF, 1)}
      <path d={limb(shF, eF, hF)} {...st} />
      <circle cx={hB.x} cy={hB.y} r={20} fill={fill(SK.white)} stroke={ink} strokeWidth={9} />
      <circle cx={hF.x} cy={hF.y} r={20} fill={fill(SK.white)} stroke={ink} strokeWidth={9} />
      <circle cx={head.x} cy={head.y} r={86} fill={fill(SK.white)} stroke={ink} strokeWidth={11} />
      {shadow ? null : (
        <g>
          {blink ? (
            <>
              <path d={`M${hx - 6},${hy - 4} h24`} {...st} strokeWidth={8} />
              <path d={`M${hx + 34},${hy - 4} h24`} {...st} strokeWidth={8} />
            </>
          ) : mood === 'shock' ? (
            <>
              <circle cx={hx + 6} cy={hy - 6} r={13} fill={SK.white} stroke={SK.ink} strokeWidth={6} />
              <circle cx={hx + 46} cy={hy - 6} r={13} fill={SK.white} stroke={SK.ink} strokeWidth={6} />
              <circle cx={hx + 8} cy={hy - 5} r={5} fill={SK.ink} />
              <circle cx={hx + 48} cy={hy - 5} r={5} fill={SK.ink} />
            </>
          ) : (
            <>
              <circle cx={hx + 6} cy={hy - 4} r={10} fill={SK.ink} />
              <circle cx={hx + 46} cy={hy - 4} r={10} fill={SK.ink} />
            </>
          )}
          {/* brows: worried tilts the inner ends up, smug lifts one */}
          <path d={`M${hx - 16},${browY + (worried ? 6 : mood === 'mad' ? -12 : 0)} L${hx + 20},${browY - (worried ? 8 : mood === 'mad' ? -12 : 0)}`} {...st} strokeWidth={mood === 'mad' ? 11 : 7} />
          <path d={`M${hx + 32},${browY - (worried ? 8 : mood === 'smug' ? 10 : mood === 'mad' ? -12 : 0)} L${hx + 66},${browY + (worried ? 6 : mood === 'mad' ? -12 : 0) - (mood === 'smug' ? 4 : 0)}`} {...st} strokeWidth={mood === 'mad' ? 11 : 7} />
          {mood === 'smile' ? (
            <path d={`M${hx + 2},${hy + 34} Q${hx + 26},${hy + 60} ${hx + 50},${hy + 34}`} {...st} strokeWidth={7} />
          ) : mood === 'shock' ? (
            <ellipse cx={hx + 26} cy={hy + 44} rx={11} ry={15} fill={SK.ink} />
          ) : worried ? (
            <path d={`M${hx + 6},${hy + 50} Q${hx + 26},${hy + 32} ${hx + 46},${hy + 50}`} {...st} strokeWidth={7} />
          ) : mood === 'mad' ? (
            <path d={`M${hx - 2},${hy + 48} l12,-10 l12,10 l12,-10 l12,10 l10,-10`} {...st} strokeWidth={8} />
          ) : mood === 'smug' ? (
            <path d={`M${hx + 4},${hy + 42} Q${hx + 30},${hy + 52} ${hx + 50},${hy + 30}`} {...st} strokeWidth={7} />
          ) : (
            <path d={`M${hx + 8},${hy + 42} L${hx + 44},${hy + 42}`} {...st} strokeWidth={7} />
          )}
        </g>
      )}
    </g>
  );
};

/** A stick person with a soft cast shadow on the wall behind */
export const Person: React.FC<PersonProps> = (p) => {
  const {t2, sf} = useT2();
  const {x, y = FLOOR - 10, k = 0.62, facing = 1} = p;
  return (
    <g>
      <g opacity={0.2} transform={`translate(${x + 34 * k} ${y + 14 * k}) scale(${facing * k} ${k})`}>
        <Figure {...p} shadow t2={t2} sf={sf} />
      </g>
      <g transform={`translate(${x} ${y}) scale(${facing * k} ${k})`}>
        <Figure {...p} t2={t2} sf={sf} />
      </g>
    </g>
  );
};

/** A hand drawn on top of a held prop */
export const Hand: React.FC<{p: Pt; k?: number}> = ({p, k = 0.62}) => <circle cx={p.x} cy={p.y} r={20 * k} fill={SK.white} stroke={SK.ink} strokeWidth={9 * k} />;

/* ---------- the room ---------- */
export const RoomDefs: React.FC<{lampX?: number}> = ({lampX = 540}) => (
  <defs>
    <radialGradient id="sk-wall" gradientUnits="userSpaceOnUse" cx={lampX} cy={700} r={980}>
      <stop offset="0%" stopColor="#a89c7b" />
      <stop offset="50%" stopColor={SK.wallLit} />
      <stop offset="100%" stopColor={SK.wall} />
    </radialGradient>
    <radialGradient id="sk-floor" gradientUnits="userSpaceOnUse" cx={lampX} cy={FLOOR} r={700} gradientTransform={`translate(0 ${FLOOR * 0.55}) scale(1 0.45)`}>
      <stop offset="0%" stopColor="#6f6550" />
      <stop offset="70%" stopColor="#35322c" />
      <stop offset="100%" stopColor={SK.floor} />
    </radialGradient>
    <filter id="sk-shadow" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation={14} />
    </filter>
    <filter id="sk-soft" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation={30} />
    </filter>
  </defs>
);

export const Wall: React.FC<{lampX?: number; dim?: number}> = ({lampX = 540, dim = 0}) => (
  <g>
    <rect width={1080} height={FLOOR} fill="url(#sk-wall)" />
    <rect y={FLOOR} width={1080} height={1920 - FLOOR} fill="url(#sk-floor)" />
    <path d={`M0,${FLOOR} H1080`} stroke={SK.ink} strokeWidth={8} />
    <path d={`M${lampX - 30},170 L${lampX - 640},${FLOOR + 60} H${lampX + 640} L${lampX + 30},170 Z`} fill="#ffe6ae" opacity={0.1} filter="url(#sk-soft)" />
    {dim ? <rect width={1080} height={1920} fill="#000" opacity={dim} /> : null}
  </g>
);

export const Lamp: React.FC<{x?: number}> = ({x = 540}) => {
  const f = useCurrentFrame();
  const swing = Math.sin(f * 0.05) * 5;
  return (
    <g transform={`rotate(${swing} ${x} -40)`}>
      <path d={`M${x},-40 V110`} stroke={SK.ink} strokeWidth={8} />
      <circle cx={x} cy={170} r={130} fill="#ffdf9a" opacity={0.38} filter="url(#sk-soft)" />
      <path d={`M${x - 66},162 Q${x},52 ${x + 66},162 Z`} fill={SK.ink} />
      <path d={`M${x - 32},162 A30,19 0 0 0 ${x + 32},162 Z`} fill="#fff0c2" />
    </g>
  );
};

export const Motes: React.FC = () => {
  const {sf} = useT2();
  return (
    <g>
      {Array.from({length: 20}, (_, i) => {
        const t = (sf / 220 + hash(i * 2.2)) % 1;
        return <circle key={i} cx={hash(i * 4.4) * 1080 + Math.sin(sf * 0.03 + i) * 26} cy={FLOOR - t * 1000} r={1.8 + hash(i * 6.6) * 2.4} fill="#fff1cb" opacity={0.45 * Math.sin(t * Math.PI)} />;
      })}
    </g>
  );
};

/** Vignette and film grain on top of everything drawn (not zoomed by the camera) */
export const Grain: React.FC = () => {
  const {sf} = useT2();
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <defs>
          <radialGradient id="sk-v" cx="50%" cy="44%" r="72%">
            <stop offset="55%" stopColor="#000" stopOpacity={0} />
            <stop offset="100%" stopColor="#000" stopOpacity={0.8} />
          </radialGradient>
          <filter id="sk-grain" x="0" y="0" width="1080" height="1920" filterUnits="userSpaceOnUse">
            <feTurbulence type="fractalNoise" baseFrequency={0.8} numOctaves={2} seed={sf + 1} />
            <feColorMatrix values="0 0 0 0 0.1  0 0 0 0 0.1  0 0 0 0 0.12  0 0 0 1.7 -0.72" />
          </filter>
        </defs>
        <rect width={1080} height={1920} fill="url(#sk-v)" />
        <rect width={1080} height={1920} filter="url(#sk-grain)" opacity={0.28} />
      </svg>
    </AbsoluteFill>
  );
};

/** Full-frame svg layer for the room and its contents */
export const Room: React.FC<{lampX?: number; dim?: number; lamp?: boolean; children?: React.ReactNode}> = ({lampX = 540, dim = 0, lamp = true, children}) => (
  <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
    <RoomDefs lampX={lampX} />
    <Wall lampX={lampX} dim={dim} />
    {children}
    {lamp ? <Lamp x={lampX} /> : null}
    <Motes />
  </svg>
);

/* ---------- props, all white with ink outlines ---------- */
export const Txt: React.FC<{x: number; y: number; size: number; color?: string; weight?: number; anchor?: 'start' | 'middle' | 'end'; children: React.ReactNode; opacity?: number; family?: string}> = ({
  x,
  y,
  size,
  color = SK.ink,
  weight = 900,
  anchor = 'start',
  children,
  opacity = 1,
  family = SANS,
}) => (
  <text x={x} y={y} fontFamily={family} fontWeight={weight} fontSize={size} fill={color} textAnchor={anchor} opacity={opacity} letterSpacing={-0.5}>
    {children}
  </text>
);

export const Desk: React.FC<{x: number; w: number; top?: number}> = ({x, w, top = 900}) => (
  <g>
    <rect x={x + 30} y={top + 30} width={w - 30} height={24} fill="#000" opacity={0.35} />
    <path d={`M${x + 40},${FLOOR + 2} L${x + 60},${top + 20} M${x + w - 40},${FLOOR + 2} L${x + w - 60},${top + 20}`} stroke={SK.ink} strokeWidth={13} strokeLinecap="round" />
    <rect x={x} y={top} width={w} height={28} rx={6} fill={SK.white} stroke={SK.ink} strokeWidth={9} />
  </g>
);

/** Laptop seen from the side-front, screen facing the viewer slightly */
export const Laptop: React.FC<{x: number; y: number; w?: number; lit?: boolean; children?: React.ReactNode}> = ({x, y, w = 230, lit = true, children}) => {
  const h = w * 0.64;
  return (
    <g>
      <rect x={x - w / 2} y={y - h} width={w} height={h} rx={10} fill={SK.white} stroke={SK.ink} strokeWidth={9} />
      <rect x={x - w / 2 + 14} y={y - h + 14} width={w - 28} height={h - 28} rx={4} fill={lit ? SK.screen : '#3a3a3a'} />
      {children}
      <path d={`M${x - w / 2 - 26},${y + 4} H${x + w / 2 + 26} L${x + w / 2 + 8},${y + 18} H${x - w / 2 - 8} Z`} fill={SK.white} stroke={SK.ink} strokeWidth={8} strokeLinejoin="round" />
    </g>
  );
};

export const Coin: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 34}) => (
  <g>
    <ellipse cx={x} cy={y + 8} rx={r} ry={r * 0.36} fill="#b5761a" stroke={SK.ink} strokeWidth={6} />
    <ellipse cx={x} cy={y} rx={r} ry={r * 0.36} fill={SK.amber} stroke={SK.ink} strokeWidth={6} />
  </g>
);
export const Coins: React.FC<{x: number; y: number; n: number; r?: number}> = ({x, y, n, r = 34}) => (
  <g>
    {Array.from({length: n}, (_, i) => (
      <Coin key={i} x={x + (i % 2 ? 3 : -3)} y={y - i * 15} r={r} />
    ))}
  </g>
);

/** Speech bubble: tail points down toward (tx, ty) */
export const Bubble: React.FC<{x: number; y: number; w: number; h: number; tx: number; ty: number; p: number; fill?: string; children: React.ReactNode}> = ({x, y, w, h, tx, ty, p, fill = SK.white, children}) => {
  if (p <= 0) return null;
  const cx = x + w / 2;
  const cy = y + h / 2;
  const s = 0.85 + 0.15 * p;
  const tb = Math.max(x + 50, Math.min(x + w - 90, tx - 20));
  return (
    <g opacity={p} transform={`translate(${tx} ${ty}) scale(${s}) translate(${-tx} ${-ty})`}>
      <rect x={x + 10} y={y + 14} width={w} height={h} rx={34} fill="#000" opacity={0.25} />
      <path d={`M${tb},${y + h - 6} L${tx},${ty} L${tb + 52},${y + h - 6} Z`} fill={fill} stroke={SK.ink} strokeWidth={8} strokeLinejoin="round" />
      <rect x={x} y={y} width={w} height={h} rx={34} fill={fill} stroke={SK.ink} strokeWidth={8} />
      <path d={`M${tb + 6},${y + h - 4} L${tb + 46},${y + h - 4}`} stroke={fill} strokeWidth={10} />
      <g>{children}</g>
      <circle cx={cx} cy={cy} r={0} />
    </g>
  );
};

/** Hand-drawn style scribble strike across a span */
export const Scribble: React.FC<{x1: number; x2: number; y: number; p: number; color?: string; w?: number}> = ({x1, x2, y, p, color = SK.red, w = 10}) => {
  if (p <= 0) return null;
  const len = x2 - x1;
  const d = `M${x1},${y + 6} C${x1 + len * 0.3},${y - 10} ${x1 + len * 0.6},${y + 14} ${x2},${y - 4}`;
  return <path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />;
};

/** Hand-drawn style loop around a box */
export const Loop: React.FC<{cx: number; cy: number; rx: number; ry: number; p: number; color?: string; w?: number}> = ({cx, cy, rx, ry, p, color = SK.red, w = 9}) => {
  if (p <= 0) return null;
  const d = `M${cx - rx * 0.2},${cy - ry} C${cx + rx * 0.9},${cy - ry * 1.08} ${cx + rx * 1.08},${cy + ry * 0.9} ${cx},${cy + ry} C${cx - rx * 1.05},${cy + ry * 1.02} ${cx - rx * 1.1},${cy - ry * 0.7} ${cx + rx * 0.15},${cy - ry * 1.12}`;
  return <path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />;
};

export const Check: React.FC<{x: number; y: number; p: number; color?: string; s?: number}> = ({x, y, p, color = SK.green, s = 1}) =>
  p <= 0 ? null : (
    <path d={`M${x},${y} l${14 * s},${16 * s} l${28 * s},${-34 * s}`} fill="none" stroke={color} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />
  );
