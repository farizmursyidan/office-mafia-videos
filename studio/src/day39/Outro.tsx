import React from 'react';
import {AbsoluteFill, Easing, interpolate} from 'remotion';
import {C, SANS} from '../theme';
import {King, Sfx} from '../components';
import {Reveal} from '../day37/Outro';
import {CL, INOUT, OUT, mix, useT} from './kit';
import {Shell} from './shell';
import {Coin, FLOOR, Person, SK, Txt} from './stick';

const POP = Easing.bezier(0.3, 1.4, 0.5, 1);

/* 6. Punch line in the dimmed room: a grey CHORE crate gets squashed by a falling weight,
   an amber IOU note pops up with a coin. */
export const Punch: React.FC = () => {
  const {t} = useT();
  const drop = interpolate(t, [0.9, 1.25], [0, 1], {...CL, easing: Easing.in(Easing.quad)});
  const squash = interpolate(t, [1.25, 1.45], [0, 1], {...CL, easing: OUT});
  const iou = interpolate(t, [2.6, 2.95], [0, 1], {...CL, easing: POP});
  const coin = interpolate(t, [3.2, 3.5], [0, 1], {...CL, easing: POP});
  const crateH = 190 * (1 - 0.28 * squash);
  return (
    <>
      <Shell dim={0.42} shots={[{t: 0, x: 540, y: 900, z: 1.0}, {t: 4.2, x: 540, y: 900, z: 1.05}]}>
        {/* the chore crate */}
        <g>
          <rect x={196} y={FLOOR - crateH + 14} width={250} height={crateH} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
          <rect x={180} y={FLOOR - crateH} width={250} height={crateH} rx={10} fill="#cfcac0" stroke={SK.ink} strokeWidth={9} />
          <Txt x={305} y={FLOOR - crateH / 2 + 15} size={44} anchor="middle" color="#6b665c">
            CHORE
          </Txt>
          {/* falling weight */}
          <g opacity={drop > 0 ? 1 : 0} transform={`translate(305 ${mix(760, FLOOR - crateH - 60, drop)})`}>
            <path d="M-80,60 L-56,-50 H56 L80,60 Z" fill="#2c2f38" stroke={SK.ink} strokeWidth={9} strokeLinejoin="round" />
            <path d="M-28,-50 Q0,-96 28,-50" fill="none" stroke={SK.ink} strokeWidth={10} />
            <Txt x={0} y={30} size={40} anchor="middle" color={SK.white}>
              10T
            </Txt>
          </g>
        </g>
        {/* the IOU note */}
        {iou > 0 ? (
          <g transform={`translate(780 ${FLOOR - 110}) rotate(-6) scale(${iou})`}>
            <rect x={-130} y={-96} width={270} height={196} rx={12} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
            <rect x={-140} y={-110} width={270} height={196} rx={12} fill={SK.amber} stroke={SK.ink} strokeWidth={9} />
            <Txt x={-5} y={-22} size={64} anchor="middle">
              IOU
            </Txt>
            <Txt x={-5} y={40} size={32} anchor="middle" weight={700}>
              one week off
            </Txt>
          </g>
        ) : null}
        {coin > 0 ? (
          <g transform={`translate(960 ${FLOOR - 40}) scale(${coin})`}>
            <Coin x={0} y={0} r={40} />
          </g>
        ) : null}
      </Shell>
      <AbsoluteFill style={{padding: '420px 110px 0 90px', gap: 34, display: 'flex', flexDirection: 'column'}}>
        <Reveal at={0.49} se={1.86} size={100}>
          Get picked, and it's a chore.
        </Reveal>
        <Reveal at={2.35} se={3.64} size={100} color={C.amber} italic mark={{word: 'one.', color: C.white, at: 3.5}}>
          Volunteer, and they owe you one.
        </Reveal>
      </AbsoluteFill>
      <Sfx at={0.49} name="pop" volume={0.22} />
      <Sfx at={1.25} name="hit" volume={0.28} />
      <Sfx at={2.35} name="pop" volume={0.3} />
      <Sfx at={2.6} name="ping" volume={0.2} />
      <Sfx at={3.2} name="ring" volume={0.16} />
    </>
  );
};

/* 7. End card: the question with you thinking under it, then the logo. */
export const End: React.FC = () => {
  const {t} = useT();
  const out = interpolate(t, [2.95, 3.25], [1, 0], {...CL, easing: INOUT});
  const logo = interpolate(t, [3.25, 3.85], [0, 1], {...CL, easing: OUT});
  const wave = Math.sin(t * 8) * 30;
  return (
    <>
      <Shell dim={0.5} shots={[{t: 0, x: 540, y: 900, z: 1.0}, {t: 8.1, x: 540, y: 900, z: 1.04}]}>
        <g opacity={out}>
          <Person x={540} k={0.38} shirt={SK.red} facing={1} front={{x: 64, y: -36}} mood="smile" look={-0.3} seed={1} />
        </g>
        <g opacity={logo}>
          <Person x={540} k={0.38} shirt={SK.red} facing={-1} back={{x: -150 + wave * 0.5, y: -190 - wave * 0.4}} mood="smile" seed={1} />
        </g>
      </Shell>
      <AbsoluteFill style={{padding: '390px 90px 0 90px', gap: 28, display: 'flex', flexDirection: 'column', opacity: out, translate: `0px ${(1 - out) * -40}px`}}>
        <div style={{maxWidth: 880}}>
          <Reveal at={0.53} se={1.64} size={86}>
            Are you working over the holidays?
          </Reveal>
        </div>
        <Reveal at={2.07} se={2.82} size={62} color={C.amber} italic>
          Tell me in the comments.
        </Reveal>
      </AbsoluteFill>
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 290, opacity: logo, translate: `0px ${(1 - logo) * 40}px`}}>
        <div style={{scale: String(mix(0.6, 1, logo)), rotate: `${mix(-12, 0, logo)}deg`}}>
          <King size={120} />
        </div>
        <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 88, letterSpacing: interpolate(t, [3.3, 4.2], [24, 12], {...CL, easing: OUT}), color: C.white, marginTop: 30, whiteSpace: 'nowrap'}}>OFFICE MAFIA</div>
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 40, color: 'rgba(255,255,255,0.8)', marginTop: 30, opacity: interpolate(t, [3.7, 4.2], [0, 1], {...CL, easing: OUT})}}>Full playbook: link on the channel</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, color: C.amber, marginTop: 12, opacity: interpolate(t, [3.9, 4.4], [0, 1], {...CL, easing: OUT})}}>officemafia.gumroad.com</div>
      </AbsoluteFill>
      <Sfx at={0.53} name="pop" volume={0.2} />
      <Sfx at={3.25} name="pop" volume={0.35} />
    </>
  );
};
