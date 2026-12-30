import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {C, SANS} from '../theme';
import {King, Sfx} from '../components';
import {Reveal} from '../day37/Outro';
import {CL, INOUT, OUT, mix, useT} from './kit';
import {Shell} from './shell';
import {POP, Request} from './Hook';
import {FLOOR, Person, SK, Scribble, Txt} from './stick';

/* 5. Punch line in the dimmed room: a dice (luck) gets scribbled out,
   a dated request on the right gets an amber APPROVED stamp on "with a reason". */
const Dice: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => {
  const pips = [
    [-1, -1],
    [1, -1],
    [0, 0],
    [-1, 1],
    [1, 1],
  ];
  return (
    <g transform={`translate(${x} ${y}) rotate(-10)`}>
      <rect x={-s / 2 + 14} y={-s / 2 + 16} width={s} height={s} rx={s * 0.18} fill="#000" opacity={0.3} filter="url(#sk-shadow)" />
      <rect x={-s / 2} y={-s / 2} width={s} height={s} rx={s * 0.18} fill="#cfcabd" stroke={SK.ink} strokeWidth={9} />
      {pips.map(([a, b], i) => (
        <circle key={i} cx={a * s * 0.26} cy={b * s * 0.26} r={s * 0.08} fill="#55524a" />
      ))}
    </g>
  );
};

export const Punch: React.FC = () => {
  const {t} = useT();
  const a = interpolate(t, [0.3, 0.7], [0, 1], CL);
  const cut = interpolate(t, [1.25, 1.65], [0, 1], {...CL, easing: INOUT});
  const b = interpolate(t, [2.2, 2.6], [0, 1], CL);
  const stamp = interpolate(t, [3.4, 3.65], [0, 1], {...CL, easing: POP});
  return (
    <>
      <Shell dim={0.42} shots={[{t: 0, x: 540, y: 900, z: 1.0}, {t: 4.8, x: 540, y: 900, z: 1.04}]}>
        <g opacity={a}>
          <Dice x={300} y={FLOOR - 130} s={190} />
          <Scribble x1={170} x2={430} y={FLOOR - 130} p={cut} w={14} />
        </g>
        <g opacity={b}>
          <Request x={640} y={FLOOR - 290} w={220} h={260} rot={4} />
          <Txt x={750} y={FLOOR - 52} size={30} anchor="middle" color={SK.red} opacity={b}>
            JAN 5
          </Txt>
          {stamp > 0 ? (
            <g opacity={stamp} transform={`translate(760 ${FLOOR - 140}) rotate(-12) scale(${interpolate(stamp, [0, 1], [1.8, 1])})`}>
              <rect x={-124} y={-38} width={248} height={76} rx={10} fill="rgba(232,165,42,0.94)" stroke={SK.ink} strokeWidth={8} />
              <Txt x={0} y={15} size={38} anchor="middle">
                APPROVED
              </Txt>
            </g>
          ) : null}
        </g>
      </Shell>
      <AbsoluteFill style={{padding: '420px 100px 0 90px', gap: 34, display: 'flex', flexDirection: 'column'}}>
        <Reveal at={0.44} se={1.62} size={94}>
          Your teammate didn't get lucky.
        </Reveal>
        <Reveal at={2.23} se={3.85} size={94} color={C.amber} italic mark={{word: 'reason.', color: C.white, at: 3.7}}>
          They asked early, with a reason.
        </Reveal>
      </AbsoluteFill>
      <Sfx at={0.44} name="pop" volume={0.22} />
      <Sfx at={1.25} name="snip" volume={0.24} />
      <Sfx at={2.23} name="pop" volume={0.3} />
      <Sfx at={3.4} name="hit" volume={0.22} />
    </>
  );
};

/* 6. End card: the question with you thinking under it, then the logo. */
export const End: React.FC = () => {
  const {t} = useT();
  const out = interpolate(t, [4.15, 4.45], [1, 0], {...CL, easing: INOUT});
  const logo = interpolate(t, [4.45, 5.05], [0, 1], {...CL, easing: OUT});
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
        <div style={{maxWidth: 880}}>
          <Reveal at={0.51} se={2.29} size={86}>
            Has a teammate ever got a trip you asked for?
          </Reveal>
        </div>
        <Reveal at={3.07} se={4.0} size={62} color={C.amber} italic>
          Tell me in the comments.
        </Reveal>
      </AbsoluteFill>
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 290, opacity: logo, translate: `0px ${(1 - logo) * 40}px`}}>
        <div style={{scale: String(mix(0.6, 1, logo)), rotate: `${mix(-12, 0, logo)}deg`}}>
          <King size={120} />
        </div>
        <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 88, letterSpacing: interpolate(t, [4.5, 5.4], [24, 12], {...CL, easing: OUT}), color: C.white, marginTop: 30, whiteSpace: 'nowrap'}}>OFFICE MAFIA</div>
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 40, color: 'rgba(255,255,255,0.8)', marginTop: 30, opacity: interpolate(t, [4.9, 5.4], [0, 1], {...CL, easing: OUT})}}>Full playbook: link on the channel</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, color: C.amber, marginTop: 12, opacity: interpolate(t, [5.1, 5.6], [0, 1], {...CL, easing: OUT})}}>officemafia.gumroad.com</div>
      </AbsoluteFill>
      <Sfx at={0.51} name="pop" volume={0.2} />
      <Sfx at={4.45} name="pop" volume={0.35} />
    </>
  );
};
