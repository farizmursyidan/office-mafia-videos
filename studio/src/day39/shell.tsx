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

/* One stick-figure scene: the room (zoomed by the camera), grain on top, then label and captions. */
export const Shell: React.FC<{
  shots?: Shot[];
  label?: {n: string; title: string};
  caps?: Cap[];
  lampX?: number;
  dim?: number;
  over?: React.ReactNode;
  children?: React.ReactNode;
}> = ({shots = [{t: 0, x: 540, y: 800, z: 1}], label, caps, lampX, dim, over, children}) => (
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
    {caps ? <Caps top={1300} caps={caps} dark /> : null}
  </AbsoluteFill>
);
