import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {C, SANS} from '../theme';
import {King, Sfx} from '../components';
import {Reveal} from '../day37/Outro';
import {CL, INOUT, OUT, mix, useT} from './kit';
import {Shell} from './shell';
import {Check, FLOOR, Person, SK, Txt, useT2} from './stick';

/* 5. Punch line in the dimmed room: on the left a grey nominee card with an empty line,
   on the right an amber nominee card that says YOU and gets a green tick on "Say it". */
const NomCard: React.FC<{x: number; name?: string; p: number; tick: number}> = ({x, name, p, tick}) => (
  <g opacity={p} transform={`translate(${x + 140} ${FLOOR - 120}) scale(${0.9 + 0.1 * p}) translate(${-(x + 140)} ${-(FLOOR - 120)})`}>
    <rect x={x + 16} y={FLOOR - 236} width={280} height={220} rx={14} fill="#000" opacity={0.3} filter="url(#sk-shadow)" />
    <rect x={x} y={FLOOR - 250} width={280} height={220} rx={14} fill={name ? SK.amber : '#cfcabd'} stroke={SK.ink} strokeWidth={9} />
    <Txt x={x + 140} y={FLOOR - 190} size={32} anchor="middle" color={name ? SK.ink : '#55524a'}>
      NOMINEE
    </Txt>
    <path d={`M${x + 40},${FLOOR - 170} H${x + 240}`} stroke={name ? SK.ink : '#55524a'} strokeWidth={5} strokeLinecap="round" />
    {name ? (
      <Txt x={x + 140} y={FLOOR - 82} size={72} anchor="middle">
        {name}
      </Txt>
    ) : (
      <path d={`M${x + 50},${FLOOR - 90} H${x + 230}`} stroke="#55524a" strokeWidth={6} strokeDasharray="14 12" strokeLinecap="round" />
    )}
    {name ? <Check x={x + 222} y={FLOOR - 64} p={tick} s={0.9} /> : null}
  </g>
);

export const Punch: React.FC = () => {
  const {t} = useT();
  const a = interpolate(t, [0.4, 0.8], [0, 1], CL);
  const b = interpolate(t, [3.55, 3.95], [0, 1], CL);
  const tick = interpolate(t, [4.4, 4.75], [0, 1], CL);
  return (
    <>
      <Shell dim={0.42} shots={[{t: 0, x: 540, y: 900, z: 1.0}, {t: 5.3, x: 540, y: 900, z: 1.04}]}>
        <NomCard x={170} p={a} tick={0} />
        <NomCard x={630} name="YOU" p={b} tick={tick} />
      </Shell>
      <AbsoluteFill style={{padding: '420px 110px 0 90px', gap: 34, display: 'flex', flexDirection: 'column'}}>
        <Reveal at={0.49} se={3.18} size={92}>
          Your boss can't put your name forward if you never said it.
        </Reveal>
        <Reveal at={3.59} se={4.85} size={92} color={C.amber} italic mark={{word: 'list.', color: C.white, at: 4.6}}>
          Say it before the next list.
        </Reveal>
      </AbsoluteFill>
      <Sfx at={0.49} name="pop" volume={0.22} />
      <Sfx at={3.59} name="pop" volume={0.3} />
      <Sfx at={4.4} name="ping" volume={0.18} />
    </>
  );
};

/* 6. End card: the question with you thinking under it, then the logo. */
export const End: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const out = interpolate(t, [3.3, 3.6], [1, 0], {...CL, easing: INOUT});
  const logo = interpolate(t, [3.6, 4.2], [0, 1], {...CL, easing: OUT});
  const wave = Math.sin(t2 * 8) * 30;
  return (
    <>
      <Shell dim={0.5} shots={[{t: 0, x: 540, y: 900, z: 1.0}, {t: 8.0, x: 540, y: 900, z: 1.04}]}>
        <g opacity={out}>
          <Person x={540} k={0.38} shirt={SK.red} facing={1} front={{x: 64, y: -36}} mood="smile" look={-0.3} seed={1} />
        </g>
        <g opacity={logo}>
          <Person x={540} k={0.38} shirt={SK.red} facing={-1} back={{x: -150 + wave * 0.5, y: -190 - wave * 0.4}} mood="smile" seed={1} />
        </g>
      </Shell>
      <AbsoluteFill style={{padding: '390px 90px 0 90px', gap: 28, display: 'flex', flexDirection: 'column', opacity: out, translate: `0px ${(1 - out) * -40}px`}}>
        <div style={{maxWidth: 880}}>
          <Reveal at={0.46} se={1.87} size={86}>
            What did your teammate get picked for?
          </Reveal>
        </div>
        <Reveal at={2.39} se={3.2} size={62} color={C.amber} italic>
          Tell me in the comments.
        </Reveal>
      </AbsoluteFill>
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 290, opacity: logo, translate: `0px ${(1 - logo) * 40}px`}}>
        <div style={{scale: String(mix(0.6, 1, logo)), rotate: `${mix(-12, 0, logo)}deg`}}>
          <King size={120} />
        </div>
        <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 88, letterSpacing: interpolate(t, [3.65, 4.55], [24, 12], {...CL, easing: OUT}), color: C.white, marginTop: 30, whiteSpace: 'nowrap'}}>OFFICE MAFIA</div>
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 40, color: 'rgba(255,255,255,0.8)', marginTop: 30, opacity: interpolate(t, [4.05, 4.55], [0, 1], {...CL, easing: OUT})}}>Full playbook: link on the channel</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, color: C.amber, marginTop: 12, opacity: interpolate(t, [4.25, 4.75], [0, 1], {...CL, easing: OUT})}}>officemafia.gumroad.com</div>
      </AbsoluteFill>
      <Sfx at={0.46} name="pop" volume={0.2} />
      <Sfx at={3.6} name="pop" volume={0.35} />
    </>
  );
};
