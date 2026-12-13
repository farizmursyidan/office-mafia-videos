import React from 'react';
import {AbsoluteFill, Easing, interpolate} from 'remotion';
import {C, SANS} from '../theme';
import {King, Sfx} from '../components';
import {Reveal} from '../day37/Outro';
import {CL, INOUT, OUT, mix, useT} from './kit';
import {Shell} from './shell';
import {FLOOR, Person, SK, Scribble, Txt, useT2} from './stick';

const POP = Easing.bezier(0.3, 1.4, 0.5, 1);

const Card: React.FC<{x: number; label: string; color?: string; fill?: string}> = ({x, label, color = SK.ink, fill = SK.white}) => (
  <g>
    <rect x={x + 14} y={FLOOR - 176} width={300} height={160} rx={12} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
    <rect x={x} y={FLOOR - 190} width={300} height={160} rx={12} fill={fill} stroke={SK.ink} strokeWidth={9} />
    <path d={`M${x + 4},${FLOOR - 186} H${x + 296} V${FLOOR - 150} H${x + 4} Z`} fill={SK.red} />
    <path d={`M${x},${FLOOR - 150} H${x + 300}`} stroke={SK.ink} strokeWidth={7} />
    <Txt x={x + 150} y={FLOOR - 70} size={50} anchor="middle" color={color}>
      {label}
    </Txt>
  </g>
);

/* 6. Punch line in the dimmed room: a skipped "1:1" card gets scribbled out and fades,
   the protected "1:1" card gets an amber "PRIORITY" pin. */
export const Punch: React.FC = () => {
  const {t} = useT();
  const strike = interpolate(t, [1.2, 1.6], [0, 1], {...CL, easing: INOUT});
  const fadeL = interpolate(t, [1.6, 2.2], [1, 0.4], CL);
  const pin = interpolate(t, [3.6, 3.95], [0, 1], {...CL, easing: POP});
  return (
    <>
      <Shell dim={0.42} shots={[{t: 0, x: 540, y: 900, z: 1.0}, {t: 5.1, x: 540, y: 900, z: 1.05}]}>
        <g opacity={fadeL}>
          <Card x={150} label="1:1" color="#6b665c" fill="#d9d3c4" />
          <Scribble x1={180} x2={420} y={FLOOR - 86} p={strike} w={12} />
        </g>
        <Card x={630} label="1:1" />
        {pin > 0 ? (
          <g transform={`translate(780 ${FLOOR - 196}) rotate(-6) scale(${pin})`}>
            <rect x={-130} y={-36} width={260} height={72} rx={36} fill={SK.amber} stroke={SK.ink} strokeWidth={7} />
            <Txt x={0} y={13} size={36} anchor="middle">
              PRIORITY
            </Txt>
          </g>
        ) : null}
      </Shell>
      <AbsoluteFill style={{padding: '400px 100px 0 90px', gap: 30, display: 'flex', flexDirection: 'column'}}>
        <Reveal at={0.49} se={1.98} size={92}>
          Skip the meeting, and you're optional.
        </Reveal>
        <Reveal at={2.42} se={4.21} size={92} color={C.amber} italic mark={{word: 'priority.', color: C.white, at: 4.0}}>
          Protect the meeting, and you're a priority.
        </Reveal>
      </AbsoluteFill>
      <Sfx at={0.49} name="pop" volume={0.22} />
      <Sfx at={1.2} name="snip" volume={0.25} />
      <Sfx at={2.42} name="pop" volume={0.3} />
      <Sfx at={3.6} name="ping" volume={0.18} />
    </>
  );
};

/* 7. End card: the question with you thinking under it, then the logo. */
export const End: React.FC = () => {
  const {t} = useT();
  const out = interpolate(t, [3.15, 3.45], [1, 0], {...CL, easing: INOUT});
  const logo = interpolate(t, [3.45, 4.05], [0, 1], {...CL, easing: OUT});
  const wave = Math.sin(t * 8) * 30;
  return (
    <>
      <Shell dim={0.5} shots={[{t: 0, x: 540, y: 900, z: 1.0}, {t: 8.5, x: 540, y: 900, z: 1.04}]}>
        <g opacity={out}>
          <Person x={540} k={0.38} shirt={SK.red} facing={1} front={{x: 64, y: -36}} mood="smile" look={-0.3} seed={1} />
        </g>
        <g opacity={logo}>
          <Person x={540} k={0.38} shirt={SK.red} facing={-1} back={{x: -150 + wave * 0.5, y: -190 - wave * 0.4}} mood="smile" seed={1} />
        </g>
      </Shell>
      <AbsoluteFill style={{padding: '390px 90px 0 90px', gap: 28, display: 'flex', flexDirection: 'column', opacity: out, translate: `0px ${(1 - out) * -40}px`}}>
        <div style={{maxWidth: 880}}>
          <Reveal at={0.48} se={1.81} size={86}>
            How often does your boss cancel on you?
          </Reveal>
        </div>
        <Reveal at={2.21} se={2.95} size={62} color={C.amber} italic>
          Tell me in the comments.
        </Reveal>
      </AbsoluteFill>
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 290, opacity: logo, translate: `0px ${(1 - logo) * 40}px`}}>
        <div style={{scale: String(mix(0.6, 1, logo)), rotate: `${mix(-12, 0, logo)}deg`}}>
          <King size={120} />
        </div>
        <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 88, letterSpacing: interpolate(t, [3.5, 4.4], [24, 12], {...CL, easing: OUT}), color: C.white, marginTop: 30, whiteSpace: 'nowrap'}}>OFFICE MAFIA</div>
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 40, color: 'rgba(255,255,255,0.8)', marginTop: 30, opacity: interpolate(t, [3.9, 4.4], [0, 1], {...CL, easing: OUT})}}>Full playbook: link on the channel</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, color: C.amber, marginTop: 12, opacity: interpolate(t, [4.1, 4.6], [0, 1], {...CL, easing: OUT})}}>officemafia.gumroad.com</div>
      </AbsoluteFill>
      <Sfx at={0.48} name="pop" volume={0.2} />
      <Sfx at={3.45} name="pop" volume={0.35} />
    </>
  );
};
