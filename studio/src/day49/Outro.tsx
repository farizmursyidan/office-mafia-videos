import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {C, SANS} from '../theme';
import {King, Sfx} from '../components';
import {Reveal} from '../day37/Outro';
import {CL, INOUT, OUT, mix, useT} from './kit';
import {Shell} from './shell';
import {Card, POP} from './Hook';
import {Check, Person, SK, Txt, useT2} from './stick';

/** Rubber stamp tag laid over a card. */
const Stamp: React.FC<{x: number; y: number; text: string; s?: number; rot?: number; color?: string; w?: number}> = ({x, y, text, s = 1, rot = 0, color = SK.amber, w = 200}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-w / 2} y={-32} width={w} height={64} rx={12} fill={color} stroke={SK.ink} strokeWidth={7} />
    <Txt x={0} y={14} size={38} anchor="middle">
      {text}
    </Txt>
  </g>
);

/* 5. Punch line in the dimmed room: the LAUNCH LEAD card (Sam) gets a grey TAKEN stamp and sags, the LAUNCH TEAM
   card with an open slot gets the amber OPEN stamp and a tick. */
export const Punch: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const bad = interpolate(t, [1.0, 1.3], [0, 1], {...CL, easing: POP});
  const sag = interpolate(t2, [1.3, 1.9], [0, 1], {...CL, easing: INOUT});
  const ok = interpolate(t, [2.8, 3.1], [0, 1], {...CL, easing: POP});
  const tick = interpolate(t, [3.2, 3.6], [0, 1], {...CL, easing: INOUT});
  return (
    <>
      <Shell dim={0.42} shots={[{t: 0, x: 540, y: 900, z: 1.0}, {t: 4.4, x: 540, y: 900, z: 1.04}]}>
        <g transform={`rotate(${sag * -5} 260 1100)`} opacity={1 - sag * 0.45}>
          <Card x={110} y={980} w={310} h={170} head="LAUNCH LEAD" body="Sam" size={54} hdr={SK.shade} />
          {bad > 0 ? <Stamp x={330} y={1150} text="TAKEN" s={0.7 * (1.5 - 0.5 * bad)} rot={6} color={SK.shade} w={200} /> : null}
        </g>
        <Card x={660} y={980} w={310} h={170} head="LAUNCH TEAM" body="+ you?" size={54} />
        {ok > 0 ? <Stamp x={870} y={1150} text="OPEN" s={0.7 * (1.5 - 0.5 * ok)} rot={-6} w={170} /> : null}
        <Check x={930} y={948} p={tick} color={SK.amber} s={1.4} />
      </Shell>
      <AbsoluteFill style={{padding: '420px 100px 0 90px', gap: 34, display: 'flex', flexDirection: 'column'}}>
        <Reveal at={0.35} se={1.77} size={84}>
          The launch already has a lead.
        </Reveal>
        <Reveal at={2.33} se={3.47} size={84} color={C.amber} italic mark={{word: 'team', color: C.white, at: 3.0}}>
          It doesn't have a team yet.
        </Reveal>
      </AbsoluteFill>
      <Sfx at={0.35} name="pop" volume={0.22} />
      <Sfx at={1.0} name="lock" volume={0.16} />
      <Sfx at={2.33} name="pop" volume={0.3} />
      <Sfx at={2.8} name="hit" volume={0.22} />
      <Sfx at={3.2} name="ring" volume={0.16} />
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
      <Shell dim={0.5} shots={[{t: 0, x: 540, y: 900, z: 1.0}, {t: 8.3, x: 540, y: 900, z: 1.04}]}>
        <g opacity={out}>
          <Person x={540} k={0.38} shirt={SK.red} facing={1} front={{x: 64, y: -36}} mood="smile" look={-0.3} seed={1} />
        </g>
        <g opacity={logo}>
          <Person x={540} k={0.38} shirt={SK.red} facing={-1} back={{x: -150 + wave * 0.5, y: -190 - wave * 0.4}} mood="smile" seed={1} />
        </g>
      </Shell>
      <AbsoluteFill style={{padding: '390px 90px 0 90px', gap: 28, display: 'flex', flexDirection: 'column', opacity: out, translate: `0px ${(1 - out) * -40}px`}}>
        <div style={{maxWidth: 900}}>
          <Reveal at={0.47} se={1.98} size={86}>
            What did you get stuck with for next year?
          </Reveal>
        </div>
        <Reveal at={2.52} se={3.41} size={62} color={C.amber} italic>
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
      <Sfx at={0.47} name="pop" volume={0.2} />
      <Sfx at={3.8} name="pop" volume={0.35} />
    </>
  );
};
