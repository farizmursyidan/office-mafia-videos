import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {SANS} from '../theme';
import {CL, Camera, Cap, Caps, Mark, OUT, Shot, useT} from './kit';
import {Grain, Room, SK} from './stick';

/* Step label as a paper note taped to the wall: amber tag plus the title in ink on white card. */
export const NoteLabel: React.FC<{n: string; title: string}> = ({n, title}) => {
  const {f, fps} = useT();
  const p = interpolate(f, [0.2 * fps, 0.75 * fps], [0, 1], {...CL, easing: OUT});
  return (
    <div style={{position: 'absolute', top: 220, left: 60, right: 60, display: 'flex', justifyContent: 'flex-start'}}>
      <div
        style={{
          background: SK.white,
          border: `7px solid ${SK.ink}`,
          borderRadius: 14,
          padding: '18px 30px 22px',
          rotate: `${interpolate(p, [0, 1], [-6, -1.2])}deg`,
          translate: `0px ${(1 - p) * -60}px`,
          opacity: p,
          boxShadow: '10px 16px 0 rgba(0,0,0,0.28)',
          maxWidth: 900,
        }}
      >
        <div style={{display: 'inline-block', background: SK.amber, color: SK.ink, border: `5px solid ${SK.ink}`, fontFamily: SANS, fontWeight: 900, fontSize: 30, padding: '4px 18px', borderRadius: 999, marginBottom: 10, letterSpacing: 1}}>{n}</div>
        <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 54, lineHeight: 1.04, whiteSpace: 'nowrap', color: SK.ink, letterSpacing: -1}}>{title}</div>
      </div>
    </div>
  );
};

/* Hook text for frame 0: the hook's tension in big type on a paper note, readable with the sound off.
   Fully visible on the first frame (no fade in), it settles slightly, then leaves when the hook ends. */
export const HookTitle: React.FC<{lines: string[]; hl?: string; until?: number}> = ({lines, hl, until = 99}) => {
  const {t} = useT();
  const settle = interpolate(t, [0, 0.5], [0, 1], {...CL, easing: OUT});
  const out = interpolate(t, [until - 0.3, until], [1, 0], CL);
  if (out <= 0) return null;
  return (
    <div style={{position: 'absolute', top: 175, left: 50, right: 50, display: 'flex', justifyContent: 'center', opacity: out}}>
      <div
        style={{
          background: SK.white,
          border: `8px solid ${SK.ink}`,
          borderRadius: 18,
          padding: '20px 34px 24px',
          rotate: `${interpolate(settle, [0, 1], [-2.5, -1])}deg`,
          scale: String(interpolate(settle, [0, 1], [1.04, 1])),
          boxShadow: '12px 18px 0 rgba(0,0,0,0.3)',
          maxWidth: 980,
        }}
      >
        {lines.map((l, i) => (
          <div key={i} style={{fontFamily: SANS, fontWeight: 900, fontSize: 70, lineHeight: 1.08, color: SK.ink, letterSpacing: -1.5, textAlign: 'center', whiteSpace: 'nowrap'}}>
            {hl && l.includes(hl) ? (
              <>
                {l.slice(0, l.indexOf(hl))}
                <span style={{background: SK.amber, padding: '0 10px', borderRadius: 8}}>{hl}</span>
                {l.slice(l.indexOf(hl) + hl.length)}
              </>
            ) : (
              l
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

/* One stick-figure scene: the room (zoomed by the camera), grain on top, then label and captions. */
export const Shell: React.FC<{
  shots?: Shot[];
  label?: {n: string; title: string};
  caps?: Cap[];
  lampX?: number;
  dim?: number;
  hook?: {lines: string[]; hl?: string; until?: number};
  over?: React.ReactNode;
  children?: React.ReactNode;
}> = ({shots = [{t: 0, x: 540, y: 800, z: 1}], label, caps, lampX, dim, hook, over, children}) => (
  <AbsoluteFill style={{background: SK.wall}}>
    <Camera shots={shots}>
      <Room lampX={lampX} dim={dim}>
        {children}
      </Room>
      {over}
    </Camera>
    <Grain />
    <Mark dark />
    {label ? <NoteLabel n={label.n} title={label.title} /> : null}
    {hook ? <HookTitle {...hook} /> : null}
    {caps ? <Caps top={1300} caps={caps} dark /> : null}
  </AbsoluteFill>
);
