import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {C, SANS} from '../theme';
import {King, Sfx} from '../components';
import {Reveal} from '../day37/Outro';
import {CL, INOUT, OUT, mix, useT} from './kit';
import {Shell} from './shell';
import {POP} from './Hook';
import {Stamp} from './Move1';
import {Check, Person, SK, Txt, useT2} from './stick';

/* 5. Punch line in the dimmed room: a grey LET'S SEE note sags while a calendar page flips over to MARCH;
   then an amber JAN TRIAL stamp pops up with a green tick. */
export const Punch: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const a = interpolate(t, [0.5, 0.8], [0, 1], {...CL, easing: POP});
  const sag = interpolate(t2, [1.6, 2.3], [0, 1], {...CL, easing: INOUT});
  const b = interpolate(t, [3.0, 3.3], [0, 1], {...CL, easing: POP});
  const tick = interpolate(t, [3.5, 3.9], [0, 1], {...CL, easing: INOUT});
  return (
    <>
      <Shell dim={0.42} shots={[{t: 0, x: 540, y: 900, z: 1.0}, {t: 5.8, x: 540, y: 900, z: 1.04}]}>
        {a > 0 ? (
          <g opacity={a * (1 - sag * 0.4)} transform={`rotate(${sag * -6} 270 1100)`}>
            <rect x={110} y={1010} width={320} height={150} rx={12} fill="#000" opacity={0.3} filter="url(#sk-shadow)" />
            <rect x={100} y={1000} width={320} height={150} rx={12} fill={SK.shade} stroke={SK.ink} strokeWidth={7} />
            <Txt x={260} y={1064} size={40} anchor="middle">
              LET'S SEE
            </Txt>
            <Txt x={260} y={1122} size={34} anchor="middle" weight={800} color={SK.red} opacity={sag}>
              still, in MARCH
            </Txt>
          </g>
        ) : null}
        {b > 0 ? (
          <g opacity={b}>
            <Stamp x={800} y={1075} text="JAN TRIAL" s={1.4 - 0.4 * b} rot={-5} w={300} />
            <Check x={920} y={1000} p={tick} color={SK.green} s={1.3} />
          </g>
        ) : null}
      </Shell>
      <AbsoluteFill style={{padding: '400px 100px 0 90px', gap: 34, display: 'flex', flexDirection: 'column'}}>
        <Reveal at={0.41} se={2.47} size={80}>
          Wait on a maybe, and you're still waiting in March.
        </Reveal>
        <Reveal at={2.98} se={4.92} size={80} color={C.amber} italic mark={{word: 'yes', color: C.white, at: 4.6}}>
          A short trial is easy to say yes to.
        </Reveal>
      </AbsoluteFill>
      <Sfx at={0.45} name="pop" volume={0.22} />
      <Sfx at={1.6} name="lock" volume={0.14} />
      <Sfx at={3.0} name="pop" volume={0.3} />
      <Sfx at={3.5} name="ring" volume={0.16} />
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
          <Reveal at={0.43} se={2.04} size={86}>
            Has a teammate ever got a yes you didn't?
          </Reveal>
        </div>
        <Reveal at={2.64} se={3.39} size={62} color={C.amber} italic>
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
