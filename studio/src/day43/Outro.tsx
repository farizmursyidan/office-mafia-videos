import React from 'react';
import {AbsoluteFill, Easing, interpolate} from 'remotion';
import {C, SANS} from '../theme';
import {King, Sfx} from '../components';
import {Reveal} from '../day37/Outro';
import {CL, INOUT, OUT, mix, useT} from './kit';
import {Shell} from './shell';
import {Suitcase} from './Hook';
import {Check, FLOOR, Person, SK, Txt, useT2} from './stick';

/* 5. Punch line in the dimmed room: the left suitcase gets a red CANCELLED stamp,
   the right one gets an amber check. */
export const Punch: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const cancel = interpolate(t, [1.75, 2.1], [0, 1], {...CL, easing: Easing.bezier(0.3, 1.4, 0.5, 1)});
  const sag = interpolate(t2, [2.1, 2.6], [0, 1], {...CL, easing: INOUT});
  const ok = interpolate(t, [5.0, 5.45], [0, 1], {...CL, easing: INOUT});
  return (
    <>
      <Shell dim={0.42} shots={[{t: 0, x: 540, y: 900, z: 1.0}, {t: 6.1, x: 540, y: 900, z: 1.05}]}>
        <g transform={`rotate(${-sag * 6} 290 ${FLOOR})`} opacity={1 - sag * 0.35}>
          <Suitcase x={290} w={190} />
        </g>
        {cancel > 0 ? (
          <g transform={`translate(300 960) rotate(-10) scale(${0.6 + 0.4 * cancel})`} opacity={cancel}>
            <rect x={-150} y={-36} width={300} height={68} rx={10} fill={SK.white} stroke={SK.red} strokeWidth={8} />
            <Txt x={0} y={14} size={40} anchor="middle" color={SK.red}>
              CANCELLED
            </Txt>
          </g>
        ) : null}
        <Suitcase x={790} w={190} />
        <Check x={850} y={920} p={ok} color={SK.amber} s={1.6} />
      </Shell>
      <AbsoluteFill style={{padding: '420px 100px 0 90px', gap: 34, display: 'flex', flexDirection: 'column'}}>
        <Reveal at={0.45} se={2.88} size={84}>
          Say yes at five, and you lose your holiday.
        </Reveal>
        <Reveal at={3.48} se={5.47} size={84} color={C.amber} italic mark={{word: 'decides.', color: C.white, at: 5.3}}>
          Name the trade-off, and your boss decides.
        </Reveal>
      </AbsoluteFill>
      <Sfx at={0.45} name="pop" volume={0.22} />
      <Sfx at={1.75} name="hit" volume={0.25} />
      <Sfx at={3.48} name="pop" volume={0.3} />
      <Sfx at={5.0} name="ring" volume={0.18} />
    </>
  );
};

/* 6. End card: the question with you thinking under it, then the logo. */
export const End: React.FC = () => {
  const {t} = useT();
  const out = interpolate(t, [4.05, 4.35], [1, 0], {...CL, easing: INOUT});
  const logo = interpolate(t, [4.35, 4.95], [0, 1], {...CL, easing: OUT});
  const wave = Math.sin(t * 8) * 30;
  return (
    <>
      <Shell dim={0.5} shots={[{t: 0, x: 540, y: 900, z: 1.0}, {t: 9.3, x: 540, y: 900, z: 1.04}]}>
        <g opacity={out}>
          <Person x={540} k={0.38} shirt={SK.red} facing={1} front={{x: 64, y: -36}} mood="smile" look={-0.3} seed={1} />
        </g>
        <g opacity={logo}>
          <Person x={540} k={0.38} shirt={SK.red} facing={-1} back={{x: -150 + wave * 0.5, y: -190 - wave * 0.4}} mood="smile" seed={1} />
        </g>
      </Shell>
      <AbsoluteFill style={{padding: '390px 90px 0 90px', gap: 28, display: 'flex', flexDirection: 'column', opacity: out, translate: `0px ${(1 - out) * -40}px`}}>
        <div style={{maxWidth: 900}}>
          <Reveal at={0.65} se={2.65} size={78}>
            Has your boss ever dumped work on you before a break?
          </Reveal>
        </div>
        <Reveal at={3.11} se={3.93} size={62} color={C.amber} italic>
          Tell me in the comments.
        </Reveal>
      </AbsoluteFill>
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 290, opacity: logo, translate: `0px ${(1 - logo) * 40}px`}}>
        <div style={{scale: String(mix(0.6, 1, logo)), rotate: `${mix(-12, 0, logo)}deg`}}>
          <King size={120} />
        </div>
        <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 88, letterSpacing: interpolate(t, [4.4, 5.3], [24, 12], {...CL, easing: OUT}), color: C.white, marginTop: 30, whiteSpace: 'nowrap'}}>OFFICE MAFIA</div>
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 40, color: 'rgba(255,255,255,0.8)', marginTop: 30, opacity: interpolate(t, [4.3, 4.8], [0, 1], {...CL, easing: OUT})}}>Full playbook: link on the channel</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, color: C.amber, marginTop: 12, opacity: interpolate(t, [4.6, 5.1], [0, 1], {...CL, easing: OUT})}}>officemafia.gumroad.com</div>
      </AbsoluteFill>
      <Sfx at={0.65} name="pop" volume={0.2} />
      <Sfx at={4.35} name="pop" volume={0.35} />
    </>
  );
};
