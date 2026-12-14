import React from 'react';
import {AbsoluteFill, Easing, interpolate} from 'remotion';
import {C, SANS} from '../theme';
import {King, Sfx} from '../components';
import {Reveal} from '../day37/Outro';
import {CL, INOUT, OUT, mix, useT} from './kit';
import {Shell} from './shell';
import {Person, SK, Txt, useT2} from './stick';

const POP = Easing.bezier(0.3, 1.4, 0.5, 1);

/* 6. Punch line in the dimmed room: a grey dashed speech bubble ("promise") drifts up and fades away,
   while a signed page gets an amber PLAN stamp. */
export const Punch: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const drift = interpolate(t2, [1.6, 3.2], [0, 1], {...CL, easing: Easing.in(Easing.quad)});
  const page = interpolate(t, [2.9, 3.3], [0, 1], {...CL, easing: OUT});
  const sign = interpolate(t, [3.4, 4.0], [0, 1], {...CL, easing: INOUT});
  const stamp = interpolate(t, [4.3, 4.6], [0, 1], {...CL, easing: POP});
  return (
    <>
      <Shell dim={0.42} shots={[{t: 0, x: 540, y: 900, z: 1.0}, {t: 5.4, x: 540, y: 900, z: 1.05}]}>
        {/* the hallway promise: a dashed bubble that floats off */}
        <g opacity={(1 - drift) * interpolate(t, [0.4, 0.8], [0, 1], CL)} transform={`translate(0 ${-drift * 160})`}>
          <rect x={150} y={1000} width={300} height={120} rx={40} fill="rgba(245,243,236,0.12)" stroke="#a8a295" strokeWidth={7} strokeDasharray="16 12" />
          <path d="M230,1118 L210,1160 L270,1118" fill="none" stroke="#a8a295" strokeWidth={7} strokeDasharray="12 10" />
          <Txt x={300} y={1074} size={42} anchor="middle" color="#a8a295">
            Promise!
          </Txt>
        </g>
        {/* the written one: a page with a signature and a PLAN stamp */}
        <g opacity={page} transform={`translate(0 ${(1 - page) * 40})`}>
          <rect x={656} y={936} width={260} height={230} rx={10} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
          <rect x={640} y={920} width={260} height={230} rx={10} fill={SK.white} stroke={SK.ink} strokeWidth={8} />
          {[968, 1008, 1048].map((y) => (
            <path key={y} d={`M668,${y} H872`} stroke="#bdb7a8" strokeWidth={8} strokeLinecap="round" />
          ))}
          <path d="M672,1110 C700,1080 716,1124 744,1096 S790,1090 812,1104" fill="none" stroke={SK.navy} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - sign} />
        </g>
        {stamp > 0 ? (
          <g transform={`translate(830 950) rotate(-10) scale(${0.6 + 0.4 * stamp})`} opacity={stamp}>
            <rect x={-82} y={-38} width={164} height={76} rx={12} fill={SK.amber} stroke={SK.ink} strokeWidth={7} />
            <Txt x={0} y={16} size={46} anchor="middle">
              PLAN
            </Txt>
          </g>
        ) : null}
      </Shell>
      <AbsoluteFill style={{padding: '420px 100px 0 90px', gap: 34, display: 'flex', flexDirection: 'column'}}>
        <Reveal at={0.63} se={2.54} size={88}>
          A promise in the hallway is a mood.
        </Reveal>
        <Reveal at={2.88} se={4.54} size={88} color={C.amber} italic mark={{word: 'plan.', color: C.white, at: 4.4}}>
          A promise in writing is a plan.
        </Reveal>
      </AbsoluteFill>
      <Sfx at={0.63} name="pop" volume={0.22} />
      <Sfx at={1.6} name="whoosh" volume={0.16} />
      <Sfx at={2.88} name="pop" volume={0.3} />
      <Sfx at={4.3} name="hit" volume={0.22} />
    </>
  );
};

/* 7. End card: the question with you thinking under it, then the logo. */
export const End: React.FC = () => {
  const {t} = useT();
  const out = interpolate(t, [3.6, 3.9], [1, 0], {...CL, easing: INOUT});
  const logo = interpolate(t, [3.9, 4.5], [0, 1], {...CL, easing: OUT});
  const wave = Math.sin(t * 8) * 30;
  return (
    <>
      <Shell dim={0.5} shots={[{t: 0, x: 540, y: 900, z: 1.0}, {t: 8.6, x: 540, y: 900, z: 1.04}]}>
        <g opacity={out}>
          <Person x={540} k={0.38} shirt={SK.red} facing={1} front={{x: 64, y: -36}} mood="smile" look={-0.3} seed={1} />
        </g>
        <g opacity={logo}>
          <Person x={540} k={0.38} shirt={SK.red} facing={-1} back={{x: -150 + wave * 0.5, y: -190 - wave * 0.4}} mood="smile" seed={1} />
        </g>
      </Shell>
      <AbsoluteFill style={{padding: '390px 90px 0 90px', gap: 28, display: 'flex', flexDirection: 'column', opacity: out, translate: `0px ${(1 - out) * -40}px`}}>
        <div style={{maxWidth: 880}}>
          <Reveal at={0.49} se={2.09} size={86}>
            Has your boss ever forgotten a promise?
          </Reveal>
        </div>
        <Reveal at={2.28} se={3.45} size={62} color={C.amber} italic>
          Tell me in the comments.
        </Reveal>
      </AbsoluteFill>
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 290, opacity: logo, translate: `0px ${(1 - logo) * 40}px`}}>
        <div style={{scale: String(mix(0.6, 1, logo)), rotate: `${mix(-12, 0, logo)}deg`}}>
          <King size={120} />
        </div>
        <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 88, letterSpacing: interpolate(t, [3.8, 4.7], [24, 12], {...CL, easing: OUT}), color: C.white, marginTop: 30, whiteSpace: 'nowrap'}}>OFFICE MAFIA</div>
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 40, color: 'rgba(255,255,255,0.8)', marginTop: 30, opacity: interpolate(t, [4.2, 4.7], [0, 1], {...CL, easing: OUT})}}>Full playbook: link on the channel</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, color: C.amber, marginTop: 12, opacity: interpolate(t, [4.4, 4.9], [0, 1], {...CL, easing: OUT})}}>officemafia.gumroad.com</div>
      </AbsoluteFill>
      <Sfx at={0.4} name="pop" volume={0.2} />
      <Sfx at={3.75} name="pop" volume={0.35} />
    </>
  );
};
