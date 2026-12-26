import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {C, SANS} from '../theme';
import {King, Sfx} from '../components';
import {Reveal} from '../day37/Outro';
import {CL, INOUT, OUT, mix, useT} from './kit';
import {Shell} from './shell';
import {POP} from './Hook';
import {Check, Person, SK, Txt, useT2} from './stick';

/** A plain folder with a tab and a label. */
const Folder: React.FC<{x: number; y: number; label: string; body: string; color?: string; size?: number}> = ({x, y, label, body, color = SK.amber, size = 50}) => (
  <g>
    <rect x={x + 10} y={y + 14} width={320} height={190} rx={12} fill="#000" opacity={0.3} filter="url(#sk-shadow)" />
    <path d={`M${x},${y + 30} V${y + 6} Q${x},${y} ${x + 6},${y} H${x + 110} L${x + 134},${y + 30} Z`} fill={color} stroke={SK.ink} strokeWidth={7} strokeLinejoin="round" />
    <rect x={x} y={y + 28} width={320} height={176} rx={12} fill={color} stroke={SK.ink} strokeWidth={7} />
    <rect x={x + 40} y={y + 58} width={240} height={50} rx={8} fill={SK.white} stroke={SK.ink} strokeWidth={5} />
    <Txt x={x + 160} y={y + 94} size={30} anchor="middle">
      {label}
    </Txt>
    <Txt x={x + 160} y={y + 172} size={size} anchor="middle">
      {body}
    </Txt>
  </g>
);

/* 5. Punch line in the dimmed room: your boss's folder on you is empty and sags grey; then your own MY CASE folder,
   4 of 5 with a tick, pops up in amber. */
export const Punch: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const a = interpolate(t, [0.6, 0.9], [0, 1], {...CL, easing: POP});
  const sag = interpolate(t2, [1.4, 2.0], [0, 1], {...CL, easing: INOUT});
  const b = interpolate(t, [2.4, 2.7], [0, 1], {...CL, easing: POP});
  const tick = interpolate(t, [2.8, 3.2], [0, 1], {...CL, easing: INOUT});
  return (
    <>
      <Shell dim={0.42} shots={[{t: 0, x: 540, y: 900, z: 1.0}, {t: 3.6, x: 540, y: 900, z: 1.04}]}>
        {a > 0 ? (
          <g opacity={a * (1 - sag * 0.45)} transform={`rotate(${sag * -5} 250 1100)`}>
            <Folder x={90} y={940} label="ON YOU" body="(empty)" color={SK.shade} size={44} />
          </g>
        ) : null}
        {b > 0 ? (
          <g opacity={b} transform={`translate(830 1040) scale(${0.8 + 0.2 * b}) translate(-830 -1040)`}>
            <Folder x={670} y={940} label="MY CASE" body="4 of 5" />
            <Check x={930} y={925} p={tick} color={SK.green} s={1.3} />
          </g>
        ) : null}
      </Shell>
      <AbsoluteFill style={{padding: '420px 100px 0 90px', gap: 34, display: 'flex', flexDirection: 'column'}}>
        <Reveal at={0.45} se={1.93} size={84}>
          Your boss won't build the case for you.
        </Reveal>
        <Reveal at={2.4} se={3.04} size={84} color={C.amber} italic mark={{word: 'one.', color: C.white, at: 3.0}}>
          So hand them one.
        </Reveal>
      </AbsoluteFill>
      <Sfx at={0.45} name="pop" volume={0.22} />
      <Sfx at={1.4} name="lock" volume={0.14} />
      <Sfx at={2.4} name="pop" volume={0.3} />
      <Sfx at={2.8} name="ring" volume={0.16} />
    </>
  );
};

/* 6. End card: the question with you thinking under it, then the logo. */
export const End: React.FC = () => {
  const {t} = useT();
  const out = interpolate(t, [3.5, 3.8], [1, 0], {...CL, easing: INOUT});
  const logo = interpolate(t, [3.8, 4.4], [0, 1], {...CL, easing: OUT});
  const wave = Math.sin(t * 8) * 30;
  return (
    <>
      <Shell dim={0.5} shots={[{t: 0, x: 540, y: 900, z: 1.0}, {t: 8.2, x: 540, y: 900, z: 1.04}]}>
        <g opacity={out}>
          <Person x={540} k={0.38} shirt={SK.red} facing={1} front={{x: 64, y: -36}} mood="smile" look={-0.3} seed={1} />
        </g>
        <g opacity={logo}>
          <Person x={540} k={0.38} shirt={SK.red} facing={-1} back={{x: -150 + wave * 0.5, y: -190 - wave * 0.4}} mood="smile" seed={1} />
        </g>
      </Shell>
      <AbsoluteFill style={{padding: '390px 90px 0 90px', gap: 28, display: 'flex', flexDirection: 'column', opacity: out, translate: `0px ${(1 - out) * -40}px`}}>
        <div style={{maxWidth: 900}}>
          <Reveal at={0.5} se={2.06} size={86}>
            Has a teammate ever got a title before you?
          </Reveal>
        </div>
        <Reveal at={2.5} se={3.28} size={62} color={C.amber} italic>
          Tell me in the comments.
        </Reveal>
      </AbsoluteFill>
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 290, opacity: logo, translate: `0px ${(1 - logo) * 40}px`}}>
        <div style={{scale: String(mix(0.6, 1, logo)), rotate: `${mix(-12, 0, logo)}deg`}}>
          <King size={120} />
        </div>
        <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 88, letterSpacing: interpolate(t, [3.85, 4.75], [24, 12], {...CL, easing: OUT}), color: C.white, marginTop: 30, whiteSpace: 'nowrap'}}>OFFICE MAFIA</div>
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 40, color: 'rgba(255,255,255,0.8)', marginTop: 30, opacity: interpolate(t, [4.0, 4.5], [0, 1], {...CL, easing: OUT})}}>Full playbook: link on the channel</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, color: C.amber, marginTop: 12, opacity: interpolate(t, [4.25, 4.75], [0, 1], {...CL, easing: OUT})}}>officemafia.gumroad.com</div>
      </AbsoluteFill>
      <Sfx at={0.5} name="pop" volume={0.2} />
      <Sfx at={3.8} name="pop" volume={0.35} />
    </>
  );
};
