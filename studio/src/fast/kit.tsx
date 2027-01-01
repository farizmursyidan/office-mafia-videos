import React from 'react';
import {AbsoluteFill, Easing, Sequence, interpolate, useCurrentFrame} from 'remotion';
import {FPS, SANS} from '../theme';
import {SK} from './stick';

/* Fast-paced kit (Jan 2027): a new shot about every second, hard cuts with a punch-in, full-frame
   characters on flat bright colours, captions a few words at a time in the middle of the safe area. */
export const CL = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const OUT = Easing.bezier(0.16, 1, 0.3, 1);
export const POP = Easing.bezier(0.3, 1.6, 0.5, 1);
export const BG = {cream: '#f3ead8', amber: '#f2b33d', red: '#d4472f', navy: '#2b4a7c', green: '#4f9560', ink: '#17181e'};
export const ez = (t: number, at: number, d = 0.2, e = OUT) => interpolate(t, [at, at + d], [0, 1], {...CL, easing: e});
export const useT = () => useCurrentFrame() / FPS;

/** Comic rays slowly turning behind the characters, so no shot is ever still */
const Rays: React.FC<{color: string; cx?: number; cy?: number}> = ({color, cx = 540, cy = 860}) => {
  const f = useCurrentFrame();
  const n = 14;
  return (
    <g transform={`rotate(${f * 0.35} ${cx} ${cy})`} opacity={0.13}>
      {Array.from({length: n}, (_, i) => {
        const a = (i / n) * Math.PI * 2;
        const b = a + Math.PI / n;
        return <path key={i} d={`M${cx},${cy} L${cx + Math.cos(a) * 1700},${cy + Math.sin(a) * 1700} L${cx + Math.cos(b) * 1700},${cy + Math.sin(b) * 1700} Z`} fill={color} />;
      })}
    </g>
  );
};

/** One shot: punch-in on the cut, then a steady push; shake = seconds at which the frame jolts */
export const Shot: React.FC<{bg: string; rays?: string; from?: number; push?: number; ox?: number; oy?: number; shake?: number[]; slide?: [number, number]; children: React.ReactNode}> = ({
  bg,
  rays = '#fff',
  from = 1.16,
  push = 0.07,
  ox = 540,
  oy = 860,
  shake = [],
  slide,
  children,
}) => {
  const t = useT();
  const z = interpolate(t, [0, 0.2], [from, 1], {...CL, easing: OUT}) + t * push;
  const sl = slide ? interpolate(t, [0, 0.17], [1, 0], {...CL, easing: OUT}) : 0;
  let sx = 0;
  let sy = 0;
  for (const at of shake) {
    const d = t - at;
    if (d >= 0 && d < 0.3) {
      const a = (1 - d / 0.3) * 24;
      sx += Math.sin(d * 130) * a;
      sy += Math.cos(d * 110) * a;
    }
  }
  return (
    <AbsoluteFill style={{background: bg, overflow: 'hidden'}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        <Rays color={rays} />
        <g transform={`translate(${sx + (slide ? slide[0] * sl : 0)} ${sy + (slide ? slide[1] * sl : 0)}) translate(${ox} ${oy}) scale(${z}) translate(${-ox} ${-oy})`}>{children}</g>
      </svg>
    </AbsoluteFill>
  );
};

export type Cut = {at: number; el: React.ReactNode};
export const Cuts: React.FC<{cuts: Cut[]; end: number}> = ({cuts, end}) => (
  <>
    {cuts.map((c, i) => {
      const a = Math.round(c.at * FPS);
      const b = Math.round((cuts[i + 1]?.at ?? end) * FPS);
      return (
        <Sequence key={i} from={a} durationInFrames={b - a} name={`shot ${i + 1}`}>
          {c.el}
        </Sequence>
      );
    })}
  </>
);

/** Captions: a short phrase at a time, popping in with the voice. keys = words drawn in amber. */
export type Line = {text: string; start: number; end: number; keys?: string[]};
const clean = (w: string) => w.toLowerCase().replace(/[^a-z0-9']/g, '');
/** A bar | in the text marks where the caption breaks; each piece gets its share of the time by length */
export const chunk = (l: Line) => {
  const parts = l.text.split('|').map((p) => p.trim());
  const wt = parts.map((p) => p.length + 2.2 * p.split(' ').length);
  const tot = wt.reduce((a, b) => a + b, 0);
  let acc = 0;
  return parts.map((p, i) => {
    const start = l.start + ((l.end - l.start) * acc) / tot;
    acc += wt[i];
    return {words: p.split(' '), start, end: l.start + ((l.end - l.start) * acc) / tot, keys: (l.keys ?? []).map(clean)};
  });
};
export const BigCaps: React.FC<{lines: Line[]; y?: number; size?: number}> = ({lines, y = 1410, size = 118}) => {
  const t = useT();
  const all = lines.flatMap(chunk);
  const i = all.findIndex((c, k) => t >= c.start - 0.03 && t < (all[k + 1]?.start ?? c.end + 0.3) - 0.03);
  if (i < 0) return null;
  const c = all[i];
  const p = interpolate(t, [c.start - 0.03, c.start + 0.1], [0.72, 1], {...CL, easing: POP});
  const text = c.words.join(' ').replace(/(?<!\.)[.,]$/, '').toUpperCase();
  const fit = Math.min(size, 880 / (text.length * 0.64));
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      <g transform={`translate(510 ${y}) rotate(-1.5) scale(${p})`}>
        <text x={6} y={fit * 0.36 + 9} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={fit} stroke={SK.ink} strokeWidth={fit * 0.26} strokeLinejoin="round" fill={SK.ink} letterSpacing={-1}>
          {text}
        </text>
        <text y={fit * 0.36} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={fit} letterSpacing={-1}>
          {c.words.map((w, k) => (
            <tspan key={k} fill={c.keys.includes(clean(w)) ? '#ffc745' : '#fff'}>
              {(k ? ' ' : '') + (k === c.words.length - 1 ? w.replace(/(?<!\.)[.,]$/, '') : w).toUpperCase()}
            </tspan>
          ))}
        </text>
      </g>
    </svg>
  );
};

/** Hook sticker: fully readable on frame 0 with the sound off */
export const Sticker: React.FC<{lines: string[]; hl?: string; until: number; y?: number}> = ({lines, hl, until, y = 190}) => {
  const t = useT();
  if (t >= until) return null;
  const k = 1 + 0.03 * Math.sin(t * 9);
  return (
    <div style={{position: 'absolute', top: y, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
      <div style={{background: '#fff', border: `10px solid ${SK.ink}`, borderRadius: 24, padding: '18px 36px 24px', rotate: '-2deg', scale: String(k), boxShadow: `14px 16px 0 ${SK.ink}`}}>
        {lines.map((l, i) => {
          const a = hl ? l.indexOf(hl) : -1;
          return (
            <div key={i} style={{fontFamily: SANS, fontWeight: 900, fontSize: 88, lineHeight: 1.08, letterSpacing: -2.5, color: SK.ink, textAlign: 'center', whiteSpace: 'nowrap'}}>
              {a < 0 ? l : (
                <>
                  {l.slice(0, a)}
                  <span style={{background: BG.red, color: '#fff', padding: '0 14px', borderRadius: 10}}>{hl}</span>
                  {l.slice(a + hl!.length)}
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
